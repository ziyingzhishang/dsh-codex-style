/* ==========================================================================
 * 样式表生命周期：把 CSS 文本挂进宿主文档（data-plugin 标记），
 * 卸载链路（ctx.effect 销毁函数）与宿主清理双重保障。
 * ========================================================================== */
import { SOURCE } from "./dom-contract.js";

/**
 * 插入一张包自有样式表。
 * @param {string} css 样式表全文。
 * @returns {() => void} 移除该样式表的销毁函数（幂等安全）。
 */
export function insertStylesheet(css) {
  if (typeof document === "undefined") return function () {};
  const el = document.createElement("style");
  el.setAttribute("data-plugin", SOURCE);
  el.textContent = css;
  document.head.appendChild(el);
  return function () {
    el.remove();
  };
}
