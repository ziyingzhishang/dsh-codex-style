/* ==========================================================================
 * 外观覆盖层：把「字体 / 字号」写成一张可热更新的 <style>。
 *
 * 为什么用 !important：宿主的字体变量是**启动时写在 body 内联样式**上的
 * （ui-theme 的 bootstrap 从 body.style 读取），内联声明优先级高于普通样式表；
 * 只有 author !important 能稳定盖住它，并让「恢复默认」= 删掉声明即回到宿主值。
 * 为什么改 textContent 而不是重建标签：一次改动只触发样式重算，不触碰
 * 插件资源账本（样式表数量恒定，smoke 按标记断言）。
 * ========================================================================== */
import { SOURCE } from "../dom-contract.js";
import { appearanceLayerCss } from "./model.js";

/**
 * 安装外观覆盖样式表。
 * @param {any} values 初始设置。
 * @returns {{set: (values: any) => void, dispose: () => void}} 覆盖层句柄。
 */
export function installAppearanceLayer(values) {
  if (typeof document === "undefined") {
    return { set() {}, dispose() {} };
  }
  const el = document.createElement("style");
  el.setAttribute("data-plugin", SOURCE);
  el.setAttribute("data-plugin-css", SOURCE + "/appearance");
  el.textContent = appearanceLayerCss(values);
  document.head.appendChild(el);
  return {
    set(next) {
      try {
        el.textContent = appearanceLayerCss(next);
      } catch (_error) {
        /* 样式写入失败不影响插件其余功能 */
      }
    },
    dispose() {
      try {
        el.remove();
      } catch (_error) {
        /* 已被宿主清理时忽略 */
      }
    },
  };
}
