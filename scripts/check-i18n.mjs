/**
 * i18n 门禁：词典文件之外禁止硬编码 CJK 字符串字面量（防界面文案散写回代码）。
 *
 * 豁免：词典文件（settings/copy.js、settings/model.js、theme/palette.js、
 * features/session-flyout.js——这里的 CJK 就是文案本体）与 styles/**（样式
 * 字符串内嵌的 CSS 注释不是界面文案）。注释不面向用户，不检查。
 *
 * 自校验：每次运行先用内置样例验证「违规能抓到」「注释不误报」，自校验
 * 不过则脚本自身报错退出（防扫描静默失效导致的假阴性）。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const CJK = /[\u4e00-\u9fff]/;

/** 词典文件：这里的 CJK 字面量就是文案本体，豁免。 */
const COPY_FILES = new Set([
  path.join(SRC, "settings", "copy.js"),
  path.join(SRC, "settings", "model.js"),
  path.join(SRC, "theme", "palette.js"),
  path.join(SRC, "features", "session-flyout.js"),
]);

/** 样式模块：字符串内嵌 CSS 注释，豁免。 */
const COPY_DIRS = [path.join(SRC, "styles")];

/**
 * 找出代码中的 CJK 字符串字面量（跳过整行注释；与盘点口径一致）。
 * @param {string} code 源文件内容。
 * @returns {Array<{line: number, text: string}>} 违规列表。
 */
function findCjkLiterals(code) {
  const out = [];
  code.split("\n").forEach((line, i) => {
    const t = line.trim();
    if (t.startsWith("//") || t.startsWith("*") || t.startsWith("/*")) return;
    const literals = line.match(/(["'`])(?:[^"'`\\]|\\.)*\1/g) || [];
    for (const s of literals) {
      if (CJK.test(s)) {
        out.push({ line: i + 1, text: t.slice(0, 100) });
        break;
      }
    }
  });
  return out;
}

// ---------- 自校验：植入样例必须被抓住，注释不得误报 ----------
if (findCjkLiterals('const a = "你好";\nconst b = "plain";\n').length !== 1) {
  console.error("check-i18n self-test failed: planted violation not caught");
  process.exit(1);
}
if (findCjkLiterals("// 中文注释\n/* 中文块 */\n * 中文行\n").length !== 0) {
  console.error("check-i18n self-test failed: comment false positive");
  process.exit(1);
}

// ---------- 扫描 src ----------
function walk(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) =>
      entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]
    );
}
const violations = [];
let scanned = 0;
for (const file of walk(SRC).filter((f) => f.endsWith(".js"))) {
  if (COPY_FILES.has(file) || COPY_DIRS.some((d) => file.startsWith(d + path.sep))) continue;
  scanned++;
  for (const v of findCjkLiterals(fs.readFileSync(file, "utf8"))) {
    violations.push(`${path.relative(ROOT, file)}:${v.line}: ${v.text}`);
  }
}
if (violations.length > 0) {
  console.error(`check-i18n: 发现 ${violations.length} 处词典外硬编码 CJK 字符串字面量：`);
  for (const v of violations) console.error("  " + v);
  console.error("修复：文案移入对应词典文件（如 src/settings/copy.js），经 t() 取用。");
  process.exit(1);
}
console.log(`check-i18n: ok (${scanned} files scanned, self-test passed)`);
