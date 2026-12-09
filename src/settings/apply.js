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

/* ==========================================================================
 * UI 偏好属性（密度 / 动效 / 抓手 / 浮层状态点）
 *
 * 为什么用 body 属性而不是把样式全写进外观层：这些是「结构性开关」，
 * 各自的样式规则住在它们自己的样式表里（rail / session-flyout / composer），
 * 属性只是开关位——一处属性、多处消费，避免样式层与视觉层重复维护。
 * 卸载时只移除本插件设置过的属性，不动宿主自己的 data-*。
 * ========================================================================== */

/** 属性名 → 设置字段；值映射见 toAttrs。 */
const UI_ATTRS = Object.freeze({
  density: "data-cx-density",
  motion: "data-cx-motion",
  grabber: "data-cx-grabber",
  flyoutDots: "data-cx-flyout-dots",
  ts: "data-cx-ts",
  digest: "data-cx-digest",
});

/**
 * 设置值 → 属性值（null 表示移除属性 = 默认行为）。
 * @param {any} values 设置值。
 * @returns {Record<string, string|null>} 属性值表。
 */
function toAttrs(values) {
  return {
    density: values.density === "compact" ? "compact" : null,
    motion: values.motion === "reduced" ? "reduced" : null,
    grabber: values.grabber === false ? "off" : null,
    flyoutDots: values.flyoutDots === false ? "off" : null,
    ts: values.ts === true ? "on" : null,
    digest: values.digest === true ? "on" : null,
  };
}

/**
 * 安装 UI 偏好属性层。
 * @param {any} values 初始设置。
 * @returns {{set: (values: any) => void, dispose: () => void}} 层句柄。
 */
export function installUiAttributes(values) {
  const touched = new Set();
  const apply = (next) => {
    if (typeof document === "undefined" || document.body === null) return;
    const attrs = toAttrs(next);
    for (const [field, name] of Object.entries(UI_ATTRS)) {
      const value = attrs[field];
      try {
        if (value === null) {
          if (touched.has(name)) {
            document.body.removeAttribute(name);
            touched.delete(name);
          }
        } else {
          document.body.setAttribute(name, value);
          touched.add(name);
        }
      } catch (_error) {
        /* 属性写入失败不影响其余功能 */
      }
    }
  };
  apply(values);
  return {
    set: apply,
    dispose() {
      if (typeof document === "undefined" || document.body === null) return;
      for (const name of touched) {
        try {
          document.body.removeAttribute(name);
        } catch (_error) {
          /* 忽略 */
        }
      }
      touched.clear();
    },
  };
}
