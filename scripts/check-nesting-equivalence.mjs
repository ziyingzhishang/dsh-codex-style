/**
 * 嵌套展开等价性检查（2026-11-26 会诊 arch-5 入仓）。
 *
 * 背景：v1.8.2 把 rail/composer 扁平 CSS 改为单门控嵌套结构时，「展开后与
 * 旧版逐字等价」的证明是 /tmp/flatten-css.py 的一次性取证（rail 51↔51、
 * composer 6↔6、零差异）。本工具把展开器固化入仓，并锁定一份**展开基线**：
 *
 *  - 一致性检查（默认）：当前 src/ 生成的嵌套 CSS 展开后必须与
 *    test/nesting-baseline.json 逐条一致——任何人调整嵌套层级（& 作用域）
 *    或增删规则，都会在此显式暴露，须经 code review 后重生成基线；
 *  - 重生成基线：node scripts/check-nesting-equivalence.mjs --write-baseline
 *    （基线更新 = 对选择器语义变更的一次显式确认，不是随手掩盖）。
 *
 * 展开器只支持本插件使用的 CSS 嵌套方言：门控块内的 & 前缀子规则、
 * 声明行、以及嵌套 @supports/@media 包装（方言刻意保持极小，拒绝长尾语法，
 * 失败即报错——不静默吞掉理解不了的结构）。@keyframes 例外：它不参与选择器
 * 展开（作用于无选择器的关键帧），约定单行书写并整行跳过。
 *
 * 运行：node scripts/check-nesting-equivalence.mjs（无依赖；npm test 挂载）
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { railCss } from "../src/styles/rail.js";
import { composerCss } from "../src/styles/composer.js";
import { cardCss } from "../src/styles/conversation-card.js";

const PKG_DIR = new URL("..", import.meta.url).pathname.replace(/\/$/, "");
const BASELINE = join(PKG_DIR, "test", "nesting-baseline.json");

/** 解析一行生成式 CSS 的类别。 */
function classify(line) {
  const t = line.trim();
  if (!t || t.startsWith("/*")) return { kind: "comment" };
  if (t === "}") return { kind: "close" };
  // 单行 @keyframes（见文件头方言说明）：不参与选择器展开，整行跳过
  if (t.startsWith("@keyframes")) return { kind: "keyframes" };
  if (t.endsWith("{") && !t.includes("}")) return { kind: "open", head: t.slice(0, -1).trim() };
  if (t.startsWith("@")) throw new Error("不支持的跨行 at-rule：" + t.slice(0, 60));
  const m = t.match(/^([^{}]+)\{(.*)\}$/);
  if (m) return { kind: "rule", head: m[1].trim(), decls: m[2].trim() };
  if (t.endsWith(";") || t.includes(":")) return { kind: "decl", decls: t };
  throw new Error("无法解析的 CSS 行：" + t.slice(0, 60));
}

/**
 * 顶层逗号切分选择器列表：括号 `()`/方括号 `[]` 内与引号内的逗号**不切**。
 * 修复 2026-11-27 基线污染：旧实现 `head.split(",")` 会把
 * `&:is(.a, .b) > .c` 切成两段（`&:is(.a` 与 `.b) > .c`），基线随之记录
 * 6 条语法非法的键，等于这几条收起态 :is() 规则从未被契约覆盖。
 * 括号不配对即抛错——本展开器刻意保持"理解不了就报错"的方言。
 */
function splitSelectorList(head) {
  const parts = [];
  let depth = 0;
  let quote = "";
  let cur = "";
  for (const ch of head) {
    if (quote) {
      cur += ch;
      if (ch === quote) quote = "";
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === "(" || ch === "[") depth++;
    else if (ch === ")" || ch === "]") {
      depth--;
      if (depth < 0) throw new Error("选择器括号不配对：" + head.slice(0, 80));
    } else if (ch === "," && depth === 0) {
      parts.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  if (depth !== 0) throw new Error("选择器括号不闭合：" + head.slice(0, 80));
  if (cur.trim()) parts.push(cur.trim());
  return parts.filter(Boolean);
}

/** 展开单个样式表 → Map<"at-chain | selector", 排序后的声明串>。 */
function expand(css) {
  const out = new Map();
  const stack = []; // 混合栈：{ type: "rule", selector } 或 { type: "at", head }（LIFO 关闭）
  const add = (selector, decls) => {
    const atChain = stack
      .filter((e) => e.type === "at")
      .map((e) => e.head)
      .join(" ");
    const key = atChain + " | " + selector;
    const merged = out.get(key) ? out.get(key) + " " + decls : decls;
    out.set(
      key,
      merged
        .split(";")
        .map((s) => s.trim())
        .filter(Boolean)
        .sort()
        .join("; ")
    );
  };
  const parentRule = () => [...stack].reverse().find((e) => e.type === "rule");
  for (const raw of css.split("\n")) {
    const line = classify(raw);
    if (line.kind === "comment" || line.kind === "keyframes") continue;
    if (line.kind === "close") {
      if (!stack.length) throw new Error("多余的 }");
      stack.pop(); // 严格 LIFO：rule 与嵌套 @media 同栈
      continue;
    }
    if (line.kind === "open") {
      if (line.head.startsWith("@")) stack.push({ type: "at", head: line.head });
      else stack.push({ type: "rule", selector: line.head });
      continue;
    }
    if (line.kind === "decl") {
      const parent = parentRule();
      if (!parent) throw new Error("声明不在任何规则内：" + raw.slice(0, 60));
      add(parent.selector, line.decls);
      continue;
    }
    // rule：& 前缀子规则或门控块外的独立规则
    // （同一选择器可合法出现在多条规则中——如 .dragging::before 的 opacity
    // 与 background 分写；此处归一化合并声明，语义漂移由基线 diff 兜住）
    const parent = parentRule();
    const parts = splitSelectorList(line.head);
    for (const part of parts) {
      let full;
      if (part.includes("&")) {
        if (!parent) throw new Error("& 子规则不在父规则内：" + part.slice(0, 60));
        // & 可出现在任意位置（如 html[data-platform=darwin] & > .x）
        full = part.split("&").join(parent.selector);
      } else {
        full = part;
      }
      add(full, line.decls);
    }
  }
  if (stack.length) throw new Error("括号不闭合");
  return out;
}

/** 对象稳定序列化（键排序）。 */
function serialize(obj) {
  return JSON.stringify(
    Object.fromEntries(Object.entries(obj).sort(([a], [b]) => (a < b ? -1 : 1))),
    null,
    2
  );
}

const sheets = {
  "rail.css": expand(railCss()),
  "composer.css": expand(composerCss()),
  "conversation-card.css": expand(cardCss()),
};

const current = serialize(
  Object.assign(
    {},
    ...Object.entries(sheets).map(([k, v]) => {
      const prefixed = new Map();
      for (const [sel, decls] of v) prefixed.set(k + " :: " + sel, decls);
      return Object.fromEntries(prefixed);
    })
  )
);

if (process.argv.includes("--write-baseline")) {
  writeFileSync(BASELINE, current + "\n");
  const counts = Object.entries(sheets)
    .map(([k, v]) => `${k}=${v.size}`)
    .join(", ");
  console.log(`baseline 已重生成（${counts}）。请在 code review 中确认选择器语义变更。`);
  process.exit(0);
}

let baselineText;
try {
  baselineText = readFileSync(BASELINE, "utf8").trim();
} catch {
  console.error("FAIL: 基线缺失，请先运行 --write-baseline 并提交 test/nesting-baseline.json");
  process.exit(1);
}
if (baselineText === current.trim()) {
  const counts = Object.entries(sheets)
    .map(([k, v]) => `${k}=${v.size}`)
    .join(", ");
  console.log(`ok: 嵌套展开与基线逐条一致（${counts}）`);
  process.exit(0);
}
// 漂移报告：逐键 diff
const base = JSON.parse(baselineText);
const cur = JSON.parse(current);
let drift = 0;
for (const key of new Set([...Object.keys(base), ...Object.keys(cur)])) {
  if (!(key in base)) {
    drift++;
    console.log("  新增:", key);
  } else if (!(key in cur)) {
    drift++;
    console.log("  删除:", key);
  } else if (base[key] !== cur[key]) {
    drift++;
    console.log("  声明变更:", key);
  }
}
console.error(
  `FAIL: 嵌套展开与基线漂移 ${drift} 处。若变更是有意的，请确认后运行 --write-baseline。`
);
process.exit(1);
