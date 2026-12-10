/* ==========================================================================
 * 偏好层样式：动效减弱（手动开关 + 系统偏好）。
 *
 * 为什么统一用「近乎零时长」而不是 display:none/animation:none：
 *  - 直接砍掉 transition 会让「结束回调」等依赖 transitionend 的宿主逻辑
 *    永远收不到事件；把时长压到 0.001ms 仍会派发，行为链不中断。
 *  - 只压时长与迭代次数，保留终态几何，布局不会因为动画被跳过而错位。
 *
 * 作用域：body 属性（用户手动「减弱」）与 prefers-reduced-motion 媒体查询
 * 两路。后者始终生效——这是无障碍基线，不随用户开关放宽。
 * ========================================================================== */

import { OWN_ATTRS } from "../dom-contract.js";

/** 选择器前缀：用户手动开关（属性名见 OWN_ATTRS）。 */
const MANUAL = "body[" + OWN_ATTRS.motion + '="reduced"]';

/** 一条「压平动效」规则体（逗号分隔的多选择器共用）。 */
function flatten(prefix) {
  return [
    prefix + " *,",
    prefix + " *::before,",
    prefix + " *::after {",
    "  animation-duration: 0.001ms !important;",
    "  animation-delay: 0ms !important;",
    "  animation-iteration-count: 1 !important;",
    "  transition-duration: 0.001ms !important;",
    "  transition-delay: 0ms !important;",
    "  scroll-behavior: auto !important;",
    "}",
  ].join("\n");
}

/** @returns {string} 偏好层样式表全文。 */
export function preferencesCss() {
  return [
    "/* codex-style preferences: reduced motion */",
    flatten(MANUAL),
    "@media (prefers-reduced-motion: reduce) {",
    flatten("body"),
    "}",
  ].join("\n");
}
