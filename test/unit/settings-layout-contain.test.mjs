/* ==========================================================================
 * 设置页尺寸包含（container-type）位置回归测试（纯字符串断言，无 DOM 依赖）。
 * 运行：node test/unit/settings-layout-contain.test.mjs
 *
 * 背景（2026-12-09 真机事故）：设置页根节点 `.cx-settings` 自己带
 * `container-type: inline-size`，而插件页把它当成 `.detailSection`（column flex）
 * 的 flex item；`margin: 0 auto` 让横向 auto 边距吃掉 flex 拉伸，盒子退化成
 * shrink-to-fit，inline-size 尺寸包含再把 max-content 记成 0 → 整页塌成 0 宽，
 * 视觉上「只显示很窄的一条」竖排文字。
 *
 * 因此这里锁住三条不变量：
 *   1. 根规则必须有 width: 100%（不依赖父级 flex 拉伸）；
 *   2. 根规则禁止出现 container-type（尺寸包含必须下沉）；
 *   3. 尺寸包含只挂在 .cx-settings-container 上，且 DOM 里确实包了这一层。
 * ========================================================================== */
import { readFileSync } from "node:fs";
import { appearancePanelCss } from "../../src/styles/appearance-panel.js";
import { OWN } from "../../src/dom-contract.js";

let failures = 0;
const check = (label, actual, expected) => {
  if (actual === expected) {
    console.log("ok:", label);
  } else {
    failures++;
    console.log("FAIL:", label, "— got", JSON.stringify(actual), "want", JSON.stringify(expected));
  }
};
const PKG_DIR = new URL("../..", import.meta.url).pathname.replace(/\/$/, "");
const uiSrc = readFileSync(`${PKG_DIR}/src/settings/ui.js`, "utf8");
const css = String(appearancePanelCss());

/** 取第一条 `SELECTOR { ... }` 规则体（不处理嵌套，样式表里根规则是平铺的）。 */
const ruleBody = (selector) => {
  const at = css.indexOf(selector + " {");
  if (at < 0) return null;
  const open = css.indexOf("{", at);
  const close = css.indexOf("}", open);
  return css.slice(open + 1, close);
};

const rootBody = ruleBody("." + OWN.settings);
check("根规则存在", rootBody === null, false);
check(
  "根规则有 width: 100%（不再依赖父级 flex 拉伸）",
  /(^|\n)\s*width:\s*100%;/.test(rootBody ?? ""),
  true
);
check("根规则禁止 container-type（钉死事故根因）", /container-type/.test(rootBody ?? ""), false);
check("根规则禁止 container-name（同上）", /container-name/.test(rootBody ?? ""), false);

const wrapBody = ruleBody("." + OWN.settings + " .cx-settings-container");
check("内层容器规则存在", wrapBody === null, false);
check(
  "内层容器承载 container-type: inline-size",
  /container-type:\s*inline-size;/.test(wrapBody ?? ""),
  true
);

check(
  "DOM 里确实包了 .cx-settings-container 一层",
  uiSrc.includes('className: "cx-settings-container"'),
  true
);

// 内容区（panel）不应再自带尺寸包含：它会继承内层容器，自己再加一层会改变断点语义。
const panelBody = ruleBody("." + OWN.settings + "-panel");
check("panel 不自带 container-type", /container-type/.test(panelBody ?? ""), false);

// 英文调色板卡：Graphite + Low contrast 在原单行 flex 里放不下，标签被缩成省略号
// （CDP 实测 label clientWidth 38 / scrollWidth 49）。meta 必须允许 hint 换行，
// 且保留横向 4px 间距；换行后两行等高的 4×2 色板卡仍保持整齐。
const paletteMetaBody = ruleBody("." + OWN.settings + " .cx-settings-palette-meta");
check("色板 meta 规则存在", paletteMetaBody === null, false);
check(
  "色板 meta 允许文案换行（英文标签不再被压缩成省略号）",
  /(^|\n)\s*flex-wrap:\s*wrap;/.test(paletteMetaBody ?? ""),
  true
);
check(
  "色板 meta 保留横向 4px 间距并提供 2px 行距",
  /(^|\n)\s*gap:\s*2px\s+4px;/.test(paletteMetaBody ?? ""),
  true
);

if (failures > 0) {
  console.log("\n" + failures + " CHECK(S) FAILED");
  process.exit(1);
}
console.log("\nALL SETTINGS LAYOUT CONTAIN CHECKS PASSED");
