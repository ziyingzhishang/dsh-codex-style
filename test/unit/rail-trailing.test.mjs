/**
 * 回归锁：DSH 0.3.0 在 panelRow 内恒渲染 flow 内 panelTrailing
 * （宿主 CSS margin-left:auto），会把图标轨芯片的 justify-content:center
 * 顶掉、图标推到行左缘（2026-12-13 真机错位根因）。本测试锁住两件事：
 *  1. 契约表收录 panelTrailing（单一变更面纪律）；
 *  2. rail 样式对 panelTrailing 显式 display:none（中和在位），
 *     且芯片几何 / 行居中规则仍在（防止"修错位修丢居中"）。
 */
import assert from "node:assert/strict";
import { railCss } from "../../src/styles/rail.js";
import { SIDEBAR } from "../../src/dom-contract.js";

const css = railCss();

assert.ok(
  css.includes(SIDEBAR.panelTrailing),
  "rail 样式必须引用契约表 panelTrailing（不得手写哈希类名）"
);
assert.match(
  css,
  new RegExp(SIDEBAR.panelTrailing.replace(/[-]/g, "\\-") + " \\{ display: none; \\}"),
  "panelTrailing 必须被 display:none 中和（flow 内 auto margin 是错位根因）"
);
assert.ok(css.includes(SIDEBAR.panelEntry + " { width: 40px"), "芯片几何规则不得在中和改动中丢失");
assert.ok(
  css.includes(SIDEBAR.panelRow + " { width: 100%; height: 100%"),
  "行几何规则不得在中和改动中丢失"
);
assert.ok(
  css.includes(SIDEBAR.panelTitle + " { display: none; }"),
  "标题隐藏规则不得在中和改动中丢失"
);

console.log("rail-trailing test OK");
