/**
 * 上游契约体检：把 src/dom-contract.js 里的每个上游类名 / 属性锚点拿到
 * **已安装的 DSH asar** 里逐个验证存在性。
 *
 * 为什么要有这个工具（2026-11-27 教训）：
 *   v1.10.5 的 `._16cyo_indicator` 在 asar 里字节级 0 命中——规则语法完全
 *   合法、smoke 全绿，但**运行时静默失效**（宿主 156px 的连接 pill 塞进
 *   56px 轨列）。这类缺陷没有任何静态检查能抓到，只有在真安装物上做
 *   字面量存在性验证。DSH 升级后请先跑本工具，再改布局。
 *
 * 用法：
 *   node scripts/audit-host-contract.mjs [asar路径 | 已解包目录]
 *   默认 asar：/Applications/DeepSeek Harness.app/Contents/Resources/app.asar
 *   目录输入用于官方 npm 客户端包（例如把 dsh-client-ui-* 的 tgz 解包后传入）。
 *   自 1.15.10 起每个上游类名按 HOST_CLASS_ALIASES 做「旧前缀 OR 新前缀」
 *   的语义体检：两代宿主任一命中即通过，避免把兼容旧桌面误报成死选择器。
 *   退出码：0 = 全部命中；1 = 有死选择器（打印清单）
 *
 * 双向体检（2026-12-13 教训）：v1.15.5 的签名门控在 0.3.0 下**全部命中**
 *   （类名、嵌套链都在），但宿主在 panelRow 内新增了 flow 内子节点
 *   panelTrailing（margin-left:auto），把图标轨芯片的居中顶掉——单向
 *   「契约⊆宿主」体检对此完全失明。故本工具同时输出**宿主新增类名清单**
 *   （宿主有、契约表无）：升级后逐项过目，panelList/panelRow/panelEntry
 *   结构内的 flow 内新节点是高危类（发现即先补中和规则 + 契约条目）。
 *
 * 只读：绝不对 asar 做任何写入；不做缓存，单次扫描约 1~2s。
 */
import { closeSync, openSync, readFileSync, readSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { HOST_CLASS_ALIASES } from "../src/dom-contract.js";

const PKG_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_ASAR = "/Applications/DeepSeek Harness.app/Contents/Resources/app.asar";
const targetPath = process.argv[2] || DEFAULT_ASAR;

/** 从契约源码里抽出待验证字面量（类名 token 与属性锚点）。 */
function collectTokens() {
  const src = readFileSync(join(PKG_DIR, "src", "dom-contract.js"), "utf8");
  const strings = [...src.matchAll(/"([^"\n]*)"/g), ...src.matchAll(/'([^'\n]*)'/g)].map(
    (m) => m[1]
  );
  const classes = new Set();
  const attrs = new Set();
  for (const s of strings) {
    // 只认形如 ".xxx_hash"（上游 CSS Module 编译名）的类名；cx- 前缀是本插件自有
    for (const m of s.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) {
      const cls = m[1];
      if (/^cx-/.test(cls)) continue; // 自有命名空间，宿主里当然没有
      if (!/^[_a-zA-Z][\w-]*_[\w-]+$/.test(cls) && !/^[A-Za-z]-[\w-]+$/.test(cls)) continue; // 形如 kBjQq_name / G-tjAW_x
      classes.add(cls);
    }
    // 属性锚点：[data-xxx] / [data-xxx="v"]
    for (const m of s.matchAll(/\[\s*([a-zA-Z-]+)/g)) attrs.add(m[1]);
  }
  return { classes: [...classes].sort(), attrs: [...attrs].sort() };
}

/** 读取 asar 内全部候选资产（客户端 bundle / CSS）。 */
function readAsarAssets() {
  const fd = openSync(targetPath, "r");
  const head = Buffer.alloc(16);
  readSync(fd, head, 0, 16, 0);
  const headerSize = head.readUInt32LE(12);
  const hb = Buffer.alloc(headerSize);
  readSync(fd, hb, 0, headerSize, 16);
  const header = JSON.parse(hb.toString("utf8").replace(/\0+$/, ""));
  const dataOffset = 16 + headerSize;
  const want =
    /@deepseek-ai\/(dsh-client-[^/]+|dsh-web-frontend)\/(lib|dist|src)\/.*\.(js|mjs|css)$/;
  const assets = [];
  (function walk(node, path) {
    for (const [k, v] of Object.entries(node.files || {})) {
      const q = path + "/" + k;
      if (v.files) {
        walk(v, q);
        continue;
      }
      const offset = Number(v.offset);
      if (!want.test(q) || !Number.isFinite(offset) || v.size > 14e6) continue;
      const buf = Buffer.alloc(v.size);
      readSync(fd, buf, 0, v.size, dataOffset + offset);
      assets.push({ path: q, text: buf.toString("utf8") });
    }
  })(header, "");
  closeSync(fd);
  return assets;
}

/** 读取已解包目录里的客户端 JS/CSS 资产。 */
function readDirectoryAssets() {
  const assets = [];
  (function walk(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (/\.(js|mjs|css)$/.test(entry.name) && statSync(full).size <= 14e6) {
        assets.push({ path: full, text: readFileSync(full, "utf8") });
      }
    }
  })(targetPath);
  return assets;
}

const { classes, attrs } = collectTokens();
let assets;
let targetKind;
try {
  targetKind = statSync(targetPath).isDirectory() ? "directory" : "asar";
  assets = targetKind === "directory" ? readDirectoryAssets() : readAsarAssets();
} catch (e) {
  console.error(
    `无法读取宿主${targetKind === "directory" ? "目录" : " asar"}（${targetPath}）：${e.message}`
  );
  process.exit(2);
}
const blob = assets.map((a) => a.text).join("\n");

const esc = (s) => s.replace(/[-]/g, "\\-");
const hasClass = (cls) => new RegExp(`(^|[^\\w-])${esc(cls)}([^\\w-]|$)`).test(blob);
const splitClass = (cls) => {
  const cut = cls.lastIndexOf("_");
  return cut <= 0 ? null : { prefix: cls.slice(0, cut), suffix: cls.slice(cut + 1) };
};
/** 新前缀 → 旧前缀（反向查找）。 */
const legacyPrefix = new Map(Object.entries(HOST_CLASS_ALIASES).map(([old, next]) => [next, old]));
/** 这个词在 0.3.0-rc.4 下的等价类名（含自身）。 */
function classAlternatives(cls) {
  const parts = splitClass(cls);
  if (parts === null) return [cls];
  const aliases = [cls];
  if (HOST_CLASS_ALIASES[parts.prefix]) {
    aliases.push(`${HOST_CLASS_ALIASES[parts.prefix]}_${parts.suffix}`);
  }
  if (legacyPrefix.has(parts.prefix))
    aliases.push(`${legacyPrefix.get(parts.prefix)}_${parts.suffix}`);
  return aliases;
}

const missing = [];
let legacyHits = 0;
let nextHits = 0;
for (const cls of classes) {
  const alternatives = classAlternatives(cls);
  if (!alternatives.some(hasClass)) missing.push(cls);
  // 统计本宿主实际落在哪一代：旧类名（自身） / 别名（0.3.0-rc.4 前缀）。
  if (hasClass(cls)) legacyHits++;
  if (alternatives.slice(1).some(hasClass)) nextHits++;
}
// 属性锚点两类：字面属性（data-* / role / aria-* 等）与契约里写死的动态属性
// 属性锚点两种写法都要认：声明式 [data-x] 与宿主 bundle 里的 "data-x":value /
// dataset.x / getAttribute("data-x")。前后各自加引号/括号/空白边界，避免误判。
// 属性锚点既可能出现在 JS 字符串里，也可能出现在 CSS 的 [data-x] 选择器里。
// 两侧必须都接受方括号，否则官方 npm 包源码里的属性会被误报为缺失。
const attrRe = (a) => new RegExp(`(^|[\\s{,'"(\\[])${a}([\\s=,}:;"')\\]]|$)`);
const missingAttrs = attrs.filter((a) => !attrRe(a).test(blob));

// 反向体检：按哈希前缀分组，找「宿主有、契约表无」的类名（信息性，不计退出码）。
// 前缀 = 最后一个下划线之前（_77Pn0W_triggerRow 这类自带下划线前缀也适用）。
const contractByPrefix = new Map();
for (const cls of classes) {
  const parts = splitClass(cls);
  if (parts === null) continue;
  for (const prefix of [
    parts.prefix,
    ...(HOST_CLASS_ALIASES[parts.prefix] ? [HOST_CLASS_ALIASES[parts.prefix]] : []),
  ]) {
    if (!contractByPrefix.has(prefix)) contractByPrefix.set(prefix, new Set());
    contractByPrefix.get(prefix).add(parts.suffix);
  }
}
const newInHost = [];
for (const [prefix, suffixes] of contractByPrefix) {
  const re = new RegExp(`(^|[^\\w-])${esc(prefix)}_([A-Za-z][\\w-]*)`, "g");
  const seen = new Set();
  for (const m of blob.matchAll(re)) seen.add(m[2]);
  for (const suffix of seen) {
    if (!suffixes.has(suffix)) newInHost.push(`${prefix}_${suffix}`);
  }
}
newInHost.sort();

const scanned = (assets.reduce((n, a) => n + a.text.length, 0) / 1e6).toFixed(1);
console.log(`${targetKind === "directory" ? "目录" : "asar"}: ${targetPath}`);
console.log(`资产: ${assets.length} 个 / ${scanned} MB`);
console.log(
  `上游类名: ${classes.length} 个（${Object.keys(HOST_CLASS_ALIASES).length} 组双前缀） → 兼容命中 ${classes.length - missing.length}，缺失 ${missing.length}`
);
console.log(`本宿主命中: 旧前缀 ${legacyHits} 个 / 新前缀 ${nextHits} 个（每类任一代命中即通过）`);
console.log(
  `属性锚点: ${attrs.length} 个 → 命中 ${attrs.length - missingAttrs.length}，缺失 ${missingAttrs.length}`
);
if (missing.length) {
  console.log("\n缺失类名（选择器将静默失效，必须先修契约再改布局）：");
  for (const m of missing) console.log("  ." + m);
}
if (missingAttrs.length) {
  console.log("\n缺失属性锚点（可能是动态属性或宿主改名）：");
  for (const m of missingAttrs) console.log("  [" + m + "]");
}
if (newInHost.length) {
  console.log(
    "\n宿主新增类名（契约表未收录，逐项过目；panelList/panelRow/panelEntry 内的 flow 内新节点为高危）："
  );
  for (const m of newInHost) console.log("  ." + m);
} else {
  console.log("\n宿主新增类名: 无");
}
const ok = missing.length === 0 && missingAttrs.length === 0;
console.log(ok ? "\nOK: 契约表与已安装 DSH 完全对齐" : "\nFAIL: 契约与已安装 DSH 不一致");
process.exit(ok ? 0 : 1);
