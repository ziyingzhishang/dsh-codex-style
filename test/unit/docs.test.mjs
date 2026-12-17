/**
 * 文档门禁（F-09）自检：
 *   node test/unit/docs.test.mjs
 *
 * 1. 真实仓库：修完文档后 validateDocs(ROOT) 必须绿，且图片 4/4、palette 8/8、
 *    语言切换链接 >= 1、Docs 表链接 >= 4 —— 确认检查条目真的解析到、不是空跑。
 * 2. 最小合成 fixture：先确认干净 fixture 绿，再逐项注入坏切换链接 / 错语言图片 /
 *    版本漂移 / 缺 palette 真值 / 旧术语 / 未标注 (Chinese) / 坏 stub，断言各自报出
 *    带文件名与行号的错误。fixture 建在 os.tmpdir() 下并在 finally 清理，不污染仓库。
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EXPECTED_ASSETS, formatReport, validateDocs } from "../../scripts/check-docs.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const VERSION = "9.9.9";

let failures = 0;
const ok = (msg) => console.log("ok:", msg);
const fail = (msg) => {
  failures++;
  console.log("FAIL:", msg);
};
const check = (msg, cond) => (cond ? ok(msg) : fail(msg));
const eq = (msg, actual, expected) => {
  const a = JSON.stringify(actual);
  const b = JSON.stringify(expected);
  if (a === b) ok(msg);
  else fail(`${msg}\n  actual:   ${a}\n  expected: ${b}`);
};

// ---------- 1. 真实仓库 ----------

{
  const result = validateDocs(ROOT);
  if (!result.ok) console.log(formatReport(result));
  check("real repo: docs gate is green", result.ok);
  eq("real repo: English README has 4 local images", result.stats.images.en, 4);
  eq("real repo: Chinese README has 4 local images", result.stats.images.zhCN, 4);
  eq("real repo: docs/assets/en has 4 files", result.stats.assetFiles.en, 4);
  eq("real repo: docs/assets/zh-CN has 4 files", result.stats.assetFiles.zhCN, 4);
  eq("real repo: parsed 8 palette label.en values", result.stats.palettes.expected, 8);
  eq("real repo: all 8 palette names appear", result.stats.palettes.found, 8);
  eq("real repo: palette names follow palette.js order", result.stats.palettes.names, [
    "Paper",
    "Sepia",
    "Sage",
    "Mint",
    "Slate",
    "Graphite",
    "Indigo",
    "Native",
  ]);
  check(
    "real repo: language switch links parsed (>=1 each way)",
    result.stats.languageLinks.en >= 1 && result.stats.languageLinks.zhCN >= 1
  );
  check("real repo: Docs table links parsed (>=4)", result.stats.docs.tableLinks >= 4);
  check("real repo: Chinese doc links detected (>=1)", result.stats.docs.chineseLinks >= 1);
  eq(
    "real repo: every Chinese doc link is marked",
    result.stats.docs.marked,
    result.stats.docs.chineseLinks
  );
  check("real repo: assertions actually ran (>40)", result.assertions > 40);
  eq("real repo: no deprecated term hits", result.stats.deprecatedHits, 0);
}

// ---------- 合成 fixture ----------

const EN_INTRO =
  "This fixture repository describes a warm interface theme for a desktop application. It exists only to exercise the documentation gate: the wording below is deliberately plain, every link is local, and each screenshot sits beside its own language directory so the gate can tell whether the referenced file is in the right place.";

const EN_README = [
  "English | [简体中文](./README.zh-CN.md)",
  "",
  "# Fixture Codex-style theme documentation",
  "",
  "[![changelog](https://img.shields.io/badge/changelog-9.9.9-informational)](./CHANGELOG.md)",
  "",
  EN_INTRO,
  "",
  "![Fixture conversation view in the light theme](docs/assets/en/screenshot-light.png)",
  "",
  "The Color page shows eight palette cards in order: Paper, Sepia, Sage, Mint, Slate, Graphite, Indigo, and Native. Each card previews both light and dark surfaces, and the accent color is picked separately.",
  "",
  "![Fixture settings page with eight palette cards](docs/assets/en/settings.png)",
  "",
  "Switching palettes animates the settings page and the main view together.",
  "",
  "![Fixture palette switching animation](docs/assets/en/palette-demo.gif)",
  "",
  "The dark theme keeps the same accent while lowering surface contrast.",
  "",
  "![Fixture conversation view in the dark theme](docs/assets/en/screenshot-dark.png)",
  "",
  `The package is at current **${VERSION}**, and the changelog badge above follows the same number.`,
  "",
  "## Docs",
  "",
  "| Doc | Contents |",
  "| --- | --- |",
  "| [CHANGELOG.md](./CHANGELOG.md) (Chinese) | What changed in each version |",
  "| [docs/architecture.md](./docs/architecture.md) (Chinese) | Theme layering and fallback rules |",
  "| [docs/releasing.md](./docs/releasing.md) (Chinese) | Maintainer release checklist |",
  "| [docs/verify/](./docs/verify) (Chinese) | On-device verification evidence |",
  "",
  "Maintainer docs are currently written in Chinese.",
  "",
  "## License",
  "",
  "MIT",
  "",
].join("\n");

const ZH_README = [
  "[English](./README.md) | 简体中文",
  "",
  "# Fixture Codex 风格主题文档",
  "",
  "[![changelog](https://img.shields.io/badge/changelog-9.9.9-informational)](./CHANGELOG.md)",
  "",
  "这是一份仅用于验证文档门禁的中文说明。它刻意写得平实简短：描述一个暖色界面主题，说明八套调色板、四张界面截图以及它们各自的存放位置，并给出门禁应当识别的语言切换链接与版本号。正文使用中文书写，意在让语言阈值判断出这一份是中文文档，而不是误把英文内容当成中文。风格、布局、回退与验证等内容全部只是占位文字，并不指向任何真实产品，也不会作为发布内容使用。",
  "",
  "![浅色主题下的对话界面](docs/assets/zh-CN/screenshot-light.png)",
  "",
  "八套调色板依次为纸张、琥珀纸、苔绿、薄荷、青灰、石墨、靛蓝与原生，每张卡片同时展示浅色与深色两种外观。切换调色板时，设置页与主界面会一起换色，深色主题下则保持同一个强调色并降低表面层的对比。",
  "",
  "![八套调色板的外观设置页](docs/assets/zh-CN/settings.png)",
  "",
  "一键切换调色板时，设置页与主界面会同时换色。",
  "",
  "![切换调色板的动图](docs/assets/zh-CN/palette-demo.gif)",
  "",
  "深色主题下保持同一个强调色，同时降低表面层的对比。",
  "",
  "![深色主题下的对话界面](docs/assets/zh-CN/screenshot-dark.png)",
  "",
  `当前 **${VERSION}** 是本仓库的版本号，与徽章、变更日志保持一致。`,
  "",
  "## 文档",
  "",
  "| 文档 | 内容 |",
  "| --- | --- |",
  "| [CHANGELOG.md](./CHANGELOG.md) | 每个版本改了什么 |",
  "| [docs/architecture.md](./docs/architecture.md) | 插件分层与回退机制 |",
  "",
].join("\n");

const STUB = [
  "This README has moved to [README.md](./README.md).",
  "",
  "中文说明：默认英文版见 [README.md](./README.md)，中文版见 [README.zh-CN.md](./README.zh-CN.md)。",
  "",
].join("\n");

const ZH_FILLER =
  "这是一段用于验证文档门禁的中文占位内容，重复出现是为了让语言判定能够稳定地识别出这是一篇中文文档，而不是英文内容。";

const CHANGELOG = [
  "# 更新日志",
  "",
  `## [${VERSION}] — 2026-12-17`,
  "",
  "### 修复",
  "",
  "- 修复文档中的版本号漂移：当前版本声明、徽章与变更日志互相对齐。",
  `- ${ZH_FILLER}`,
  `- ${ZH_FILLER}`,
  "",
].join("\n");

const DOCS_FILES = {
  "CHANGELOG.md": CHANGELOG,
  "docs/architecture.md": `# 架构说明\n\n${ZH_FILLER}\n\n${ZH_FILLER}\n\n${ZH_FILLER}\n`,
  "docs/releasing.md": `# 发版清单\n\n${ZH_FILLER}\n\n${ZH_FILLER}\n\n${ZH_FILLER}\n`,
  "docs/verify/note.html": `<html><body><p>${ZH_FILLER}</p><p>${ZH_FILLER}</p><p>${ZH_FILLER}</p></body></html>\n`,
};

function write(root, rel, content) {
  const abs = path.join(root, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content);
}

function read(root, rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

/** 在临时目录建一份「修好后」的最小 fixture：结构、阈值与真实仓库契约一致。 */
function createFixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "dsh-docs-gate-"));
  write(
    root,
    "package.json",
    JSON.stringify({ name: "docs-gate-fixture", version: VERSION }, null, 2)
  );
  write(root, "README.md", EN_README);
  write(root, "README.zh-CN.md", ZH_README);
  write(root, "README.en.md", STUB);
  for (const [rel, content] of Object.entries(DOCS_FILES)) write(root, rel, content);
  // palette.js 直接取真实源码：门禁的 label.en 解析必须跟着真源走，而不是抄一份名单。
  write(root, "src/theme/palette.js", read(ROOT, "src/theme/palette.js"));
  for (const dir of ["docs/assets/en", "docs/assets/zh-CN"]) {
    for (const name of EXPECTED_ASSETS) write(root, `${dir}/${name}`, "fixture asset\n");
  }
  return root;
}

/** 建 fixture → 施加变更 → validateDocs → 清理。 */
function fixtureWith(mutate) {
  const root = createFixture();
  try {
    if (mutate) mutate(root);
    return validateDocs(root);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function edit(root, rel, transform) {
  const next = transform(read(root, rel));
  write(root, rel, next);
  return next;
}

function hasCode(result, code) {
  return result.errors.some((e) => e.code === code);
}

function errorFor(result, code) {
  return result.errors.find((e) => e.code === code);
}

/** 该失败：至少报出某个 code，且每条错误都带文件 + 行号 + 原因。 */
function expectFailure(label, result, codes) {
  for (const code of codes) {
    check(`${label}: reports ${code}`, hasCode(result, code));
  }
  check(
    `${label}: every error is locatable (file + line + reason)`,
    result.errors.length > 0 &&
      result.errors.every(
        (e) =>
          typeof e.file === "string" &&
          e.file.length > 0 &&
          Number.isInteger(e.line) &&
          e.line >= 1 &&
          typeof e.reason === "string" &&
          e.reason.length > 0 &&
          typeof e.code === "string" &&
          e.code.length > 0
      )
  );
  if (result.ok) fail(`${label}: expected a failure but validateDocs returned ok`);
}

function lineOf(text, needle) {
  const index = text.indexOf(needle);
  return index === -1 ? -1 : text.slice(0, index).split("\n").length;
}

// ---------- 2. 干净 fixture：必须绿，且解析条目非零 ----------

{
  const result = fixtureWith(null);
  if (!result.ok) console.log(formatReport(result));
  check("fixture: clean fixture is green", result.ok);
  eq("fixture: images en 4 / zh 4", [result.stats.images.en, result.stats.images.zhCN], [4, 4]);
  eq(
    "fixture: asset dirs 4 / 4",
    [result.stats.assetFiles.en, result.stats.assetFiles.zhCN],
    [4, 4]
  );
  eq(
    "fixture: palette names parsed 8 / found 8",
    [result.stats.palettes.expected, result.stats.palettes.found],
    [8, 8]
  );
  check(
    "fixture: language switches parsed both ways",
    result.stats.languageLinks.en >= 1 && result.stats.languageLinks.zhCN >= 1
  );
  eq(
    "fixture: Docs table has 4 links, all Chinese, all marked",
    [result.stats.docs.tableLinks, result.stats.docs.chineseLinks, result.stats.docs.marked],
    [4, 4, 4]
  );
  check("fixture: many assertions actually ran (>50)", result.assertions > 50);
  eq("fixture: no deprecated hits", result.stats.deprecatedHits, 0);
}

// ---------- 3. 语言切换：坏目标 / 自环 / 缺失 ----------

{
  const result = fixtureWith((root) =>
    edit(root, "README.md", (s) => s.replace("(./README.zh-CN.md)", "(./README.en.md)"))
  );
  expectFailure("switch: Chinese label points to README.en.md", result, ["SWITCH_WRONG_TARGET"]);
  const error = errorFor(result, "SWITCH_WRONG_TARGET");
  eq("switch: wrong-target error is at README.md:1", [error?.file, error?.line], ["README.md", 1]);
}

{
  const result = fixtureWith((root) =>
    edit(root, "README.zh-CN.md", (s) =>
      s.replace("[English](./README.md)", "[English](./README.zh-CN.md)")
    )
  );
  expectFailure("switch: Chinese README English link self-loops", result, ["SWITCH_SELF_LINK"]);
}

{
  const result = fixtureWith((root) =>
    edit(root, "README.zh-CN.md", (s) =>
      s.replace("[English](./README.md) | 简体中文", "English | 简体中文")
    )
  );
  expectFailure("switch: missing zh-CN → en switch", result, ["SWITCH_MISSING"]);
}

// ---------- 4. 图片：错语言目录 / alt 语言 / 空 alt / 数量 / 外链 ----------

{
  const original = EN_README;
  const result = fixtureWith((root) =>
    edit(root, "README.md", (s) =>
      s.replace("docs/assets/en/screenshot-light.png", "docs/assets/zh-CN/screenshot-light.png")
    )
  );
  expectFailure("image: English README points at zh-CN asset", result, ["IMAGE_WRONG_DIR"]);
  const error = errorFor(result, "IMAGE_WRONG_DIR");
  eq(
    "image: wrong-dir error has the image's line",
    error?.line,
    lineOf(original, "![Fixture conversation view in the light theme]")
  );
  eq("image: wrong-dir error names README.md", error?.file, "README.md");
}

{
  const result = fixtureWith((root) => {
    edit(root, "README.md", (s) =>
      s.replace("![Fixture conversation view in the light theme]", "![fixture 浅色对话界面]")
    );
    edit(root, "README.zh-CN.md", (s) =>
      s.replace("![浅色主题下的对话界面]", "![Light theme conversation view]")
    );
  });
  expectFailure("image: alt language mismatches", result, ["IMAGE_ALT_LANGUAGE"]);
  eq(
    "image: both READMEs report alt-language errors",
    result.errors.filter((e) => e.code === "IMAGE_ALT_LANGUAGE").length,
    2
  );
}

{
  const result = fixtureWith((root) =>
    edit(root, "README.md", (s) =>
      s.replace("![Fixture conversation view in the light theme]", "![]")
    )
  );
  expectFailure("image: empty alt", result, ["IMAGE_ALT_EMPTY"]);
}

{
  const result = fixtureWith((root) =>
    edit(root, "README.md", (s) =>
      s.replace(
        "![Fixture settings page with eight palette cards](docs/assets/en/settings.png)\n\n",
        ""
      )
    )
  );
  expectFailure("image: only 3 images left", result, ["IMAGE_COUNT", "IMAGE_SET"]);
  eq(
    "image: IMAGE_COUNT says found 3",
    /found 3/.test(errorFor(result, "IMAGE_COUNT")?.reason),
    true
  );
}

{
  const result = fixtureWith((root) =>
    edit(root, "README.md", (s) =>
      s.replace(
        "docs/assets/en/screenshot-light.png",
        "https://raw.githubusercontent.com/example/repo/main/docs/assets/en/screenshot-light.png"
      )
    )
  );
  expectFailure("image: raw.githubusercontent external screenshot", result, ["EXTERNAL_IMAGE"]);
}

{
  const result = fixtureWith((root) => {
    const path1 = path.join(root, "docs/assets/en/extra.png");
    fs.writeFileSync(path1, "extra\n");
  });
  expectFailure("assets: extra file in docs/assets/en", result, ["ASSET_DIR_COUNT", "ASSET_SET"]);
}

{
  const result = fixtureWith((root) => {
    fs.unlinkSync(path.join(root, "docs/assets/zh-CN/palette-demo.gif"));
  });
  expectFailure("assets: missing zh-CN file", result, [
    "ASSET_DIR_COUNT",
    "ASSET_SET",
    "IMAGE_MISSING",
  ]);
}

// ---------- 5. 版本漂移 / 徽章 / CHANGELOG ----------

{
  const result = fixtureWith((root) => {
    edit(root, "package.json", (s) => {
      const pkg = JSON.parse(s);
      pkg.version = "9.9.10";
      return JSON.stringify(pkg, null, 2);
    });
  });
  expectFailure("version: package.json drift", result, [
    "VERSION_BADGE_MISMATCH",
    "CURRENT_VERSION_MISMATCH",
    "CHANGELOG_SECTION_MISSING",
  ]);
  eq(
    "version: both READMEs report a stale badge",
    result.errors.filter((e) => e.code === "VERSION_BADGE_MISMATCH").length,
    2
  );
}

{
  const result = fixtureWith((root) =>
    edit(root, "README.md", (s) =>
      s.replace("changelog-9.9.9-informational", "changelog-9.9.8-informational")
    )
  );
  expectFailure("version: stale changelog badge", result, ["VERSION_BADGE_MISMATCH"]);
  eq(
    "version: badge error points at the badge line",
    errorFor(result, "VERSION_BADGE_MISMATCH")?.line,
    lineOf(EN_README, "changelog-9.9.9-informational")
  );
}

{
  const result = fixtureWith((root) =>
    edit(root, "CHANGELOG.md", (s) => s.replace("## [9.9.9]", "## [9.9.8]"))
  );
  expectFailure("version: CHANGELOG missing version section", result, [
    "CHANGELOG_SECTION_MISSING",
  ]);
}

// ---------- 6. palette 真值 / 旧术语 ----------

{
  const result = fixtureWith((root) =>
    edit(root, "README.md", (s) => s.replace("Paper, Sepia, Sage", "Paper, Sage"))
  );
  expectFailure("palette: missing Sepia in English README", result, ["PALETTE_NAME_MISSING"]);
  eq(
    "palette: missing-name error names Sepia",
    /Sepia/.test(errorFor(result, "PALETTE_NAME_MISSING")?.reason),
    true
  );
}

{
  const result = fixtureWith((root) =>
    edit(root, "README.md", (s) => `${s}\n\nOld labels: Amber Paper and ROOMY.\n`)
  );
  expectFailure("terms: deprecated term returns", result, ["DEPRECATED_TERM"]);
  check("terms: case-insensitive match catches ROOMY", result.stats.deprecatedHits >= 2);
  check(
    "terms: deprecated-term error carries a line number > 1",
    (errorFor(result, "DEPRECATED_TERM")?.line ?? 0) > 1
  );
}

{
  const result = fixtureWith((root) =>
    edit(
      root,
      "README.md",
      (s) =>
        `${s}\n\n\`Moss\` and \`Amber Paper\` stay in inline code.\n\n\`\`\`md\nPalette tab\nroomy\ncrisp\ndefined\nbackground temperature\n\`\`\`\n\n<!-- Amber Paper in an HTML comment -->\n`
    )
  );
  check("terms: code blocks / inline code / HTML comments are not flagged", result.ok);
}

// ---------- 7. Docs 表 (Chinese) 标注 ----------

{
  const result = fixtureWith((root) =>
    edit(root, "README.md", (s) =>
      s
        .replaceAll(" (Chinese)", "")
        .replace("\nMaintainer docs are currently written in Chinese.\n", "\n")
    )
  );
  expectFailure("docs: Chinese links without any marking", result, ["DOCS_CHINESE_UNMARKED"]);
  eq(
    "docs: all 4 unmarked Chinese links are reported",
    result.errors.filter((e) => e.code === "DOCS_CHINESE_UNMARKED").length,
    4
  );
}

{
  const result = fixtureWith((root) =>
    edit(root, "README.md", (s) => s.replaceAll(" (Chinese)", ""))
  );
  check("docs: table note covers unmarked rows", result.ok);
}

// ---------- 8. stub / 默认语言 ----------

{
  const result = fixtureWith((root) =>
    edit(root, "README.en.md", (s) => s.replaceAll("README.md", "README.zh-CN.md"))
  );
  expectFailure("stub: no longer links to README.md", result, ["STUB_TARGET_MISSING"]);
}

{
  const result = fixtureWith((root) =>
    edit(root, "README.en.md", (s) => `${s}\n\nline four\n\nline five\n`)
  );
  expectFailure("stub: more than 3 non-empty lines", result, ["STUB_LINES"]);
}

{
  const result = fixtureWith((root) => write(root, "README.md", ZH_README));
  expectFailure("language: Chinese README installed as default README.md", result, [
    "DEFAULT_LANGUAGE_EN",
    "TITLE_LANGUAGE",
  ]);
}

// ---------- 9. 自检收尾 ----------

if (failures > 0) {
  console.error(`\n${failures} DOCS GATE CHECKS FAILED`);
  process.exit(1);
}
console.log("\nALL DOCS GATE CHECKS PASSED");
