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
 *
 * loading / 进度指示（宿主 StateDot ongoing 转圈、各 spinner 图标）是
 * **功能信息**而不是装饰动效：把它们压成 1 帧后，界面上就只剩一个静态
 * 圆环，看不出任务还在跑。所以压平规则显式豁免这些子树（KEEP_MOTION），
 * 其余 transition / 动画仍照旧压平。
 * ========================================================================== */

import { OWN_ATTRS } from "../dom-contract.js";

/** 选择器前缀：用户手动开关（属性名见 OWN_ATTRS）。 */
const MANUAL = "body[" + OWN_ATTRS.motion + '="reduced"]';

/**
 * 减弱档里**不压平**的 loading / 进度指示（含其子树）。
 *  - [data-state="ongoing"]：宿主 StateDot 的 ongoing 转圈（侧栏进行中、
 *    终端运行态、工具运行步等），旋转层都是它的后代；
 *  - [class*="spinner" i]：宿主 CSS Module 的 spinner 图标（更新检查、登录、
 *    附件上传 …，编译后类名形如 G-tjAW_spinner）；
 *  - [role="progressbar"] / [aria-busy="true"]：语义化的进度与忙碌指示。
 */
const KEEP_MOTION = [
  '[data-state="ongoing"]',
  '[class*="spinner" i]',
  '[role="progressbar"]',
  '[aria-busy="true"]',
];

/** 生成 `:not(…):not(… *)` 链：命中任一豁免子树（含后代）即不匹配。 */
function keepMotion() {
  return KEEP_MOTION.map((selector) => ":not(" + selector + "):not(" + selector + " *)").join("");
}

/** 一条「压平动效」规则体（逗号分隔的多选择器共用）。 */
function flatten(prefix) {
  const keep = keepMotion();
  return [
    prefix + " *" + keep + ",",
    prefix + " *" + keep + "::before,",
    prefix + " *" + keep + "::after {",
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
