/* ==========================================================================
 * 面板 ⇄ 会话 切换的轨道瞬移（2026-11-30 用户反馈：从插件页返回主会话时
 * 会话区「从右往左滑入」/ 会话卡整块滑入）。
 *
 * 根因（实机取证，web 端同源复现）：
 *  - 宿主打开全局面板时把右侧栏整轨收掉（grid-template-columns 第三轨
 *    720px → 0），返回会话时再把轨要回来；
 *  - 轨道「收/开」会翻转 AppFrame 的 trackToggle ⇒ 宿主挂上
 *    [data-animating]，`.frame[data-animating] { transition:
 *    grid-template-columns … }`（AppFrame.module.css:16）于是把这次
 *    轨道变化缓动 300ms；
 *  - 中列宽度随之 1576 → 880 缓动，会话卡（mainPanel 撑满中列）的右缘
 *    被右侧栏一路推向左 —— 观感就是「整张卡从右往左滑进来」。
 *
 * 这不是用户的「展开/收起侧栏」意图，而是切换内容时的布局副作用：面板内容
 * 是瞬间换的，轨道却慢慢追 300ms，两者不同步才有滑动感。本插件在面板态
 * 翻转的那一瞬给 frame 打上 `cx-panel-switch`（features/panel-switch.js
 * 的 MutationObserver，微任务里赶在样式重算前落地），此规则把轨道过渡一并
 * 关掉 ⇒ 返回会话变成「内容 + 布局同帧瞬移」，不再有拖影。
 *
 * 侧栏自身的展开/收起过渡不受影响：那时面板态没翻转，不会被标记。
 *
 * 结构门控（fail-closed，与 conversation-card.js 同约定）：唯一 :has()
 * 结构签名声明一次，嵌套继承；签名失配 ⇒ 整块失效 ⇒ 回退宿主缓动。
 * ========================================================================== */
import { APPFRAME as F, OWN } from "../dom-contract.js";

/** @returns {string} 面板切换瞬移样式表全文（单门控嵌套结构）。 */
export function panelSwitchCss() {
  const gate = F.frame + ":has(> " + F.centerCol + " > " + F.mainPanel + ")";
  return [
    "/* ===== @ziyingzhishang/dsh-codex-style \u00b7 \u9762\u677f\u5207\u6362\u77ac\u79fb\uff08\u5355\u95e8\u63a7\uff0c\u5931\u914d\u56de\u9000\u5bbf\u4e3b\u7f13\u52a8\uff09 ===== */",
    "@supports selector(:has(*)) and selector(&) {",
    gate + " {",
    // 只在 features/panel-switch.js 打标期间生效；!important 因为要盖过
    // 宿主 .frame[data-animating] 的轨道过渡（同类选择器、宿主晚注入）。
    "  &." + OWN.panelSwitch + " { transition: none !important; }",
    "}",
    "}",
  ].join("\n");
}
