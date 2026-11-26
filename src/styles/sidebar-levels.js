/* ==========================================================================
 * 两级侧栏（2026-11-27 排版反馈：收起应只收工作区，图标轨常驻——仿 Codex）。
 *
 * 宿主语义（AppFrame/README + SidebarRoot 状态机实测）：macOS 收起 = 整列
 * 隐藏（collapsedWidth 0）+ shell.leading 座（重开 + New Session）顶替。
 * 本模块把收起态**重释**为两级形态：
 *  - 最左 56px 图标轨常驻（rail.js 的收起变体负责轨内布局）；
 *  - 只收 sidebar 对应的工作区（regionArea 塌陷）；
 *  - shell.leading 座隐藏（重开/新会话由轨内 toggle 与新会话芯片承担），
 *    内容让位带 --dsh-frame-leading-clearance 160→80px（红绿灯至 x68）。
 *
 * 2026-11-27 回归修正（两处实锤 bug）：
 *  1. 平台条件不得前置在以 html 开头的门控上（展开成 `html… html…` 永不
 *     匹配）——门控只保留 frame 结构签名，平台条件用 `html[...] &` 前缀；
 *  2. 宿主收起过渡期 root 只挂 .fading 不挂 .collapsed（状态机
 *     `wide = !collapsed || !settled` 实测），轨门控不得 :not(.fading)
 *     自杀；收起态一律让位 56px 给常驻轨（贴边模型下这不是外边距）。
 *
 * 实现全部为 CSS 重释，不动宿主状态机，禁用即回滚。纯函数，选择器
 * 全部来自 dom-contract.js。
 * ========================================================================== */
import { APPFRAME as F, FRAME_ATTRS as FA, SIDEBAR as S } from "../dom-contract.js";

/** @returns {string} 两级侧栏样式表全文（单门控嵌套结构）。 */
export function sidebarLevelsCss() {
  // 唯一门控：frame > sidebarCol 内含 sidebar root（root 层级放宽为后代，
  // 兼容 slot 潜在包装层；轨内结构由 rail.js 门控另行自检）
  const gate = F.frame + ":not(" + FA.sidebarDrawer + "):has(> " + F.sidebarCol + " " + S.root + ")";
  const plat = "html:not(" + S.windowsTitlebar + ") &";
  return [
    "/* ===== @local/codex-style \u00b7 \u4e24\u7ea7\u4fa7\u680f\uff08\u56fe\u6807\u8f68\u5e38\u9a7b\uff0c\u53ea\u6536\u5de5\u4f5c\u533a\uff0c\u5355\u95e8\u63a7\uff09 ===== */",
    "@supports selector(:has(*)) and selector(&) {",
    gate + " {",
    // 收起态：图标轨常驻（覆盖宿主「整列滑出隐藏」），56px 浮层压在会话卡上
    "  " + plat + FA.sidebarCollapsed + " > " + F.sidebarCol + " { visibility: visible; transform: none; width: 56px; overflow: visible; z-index: 2; }",
    // 收起态会话区左缘让位 56px 给常驻轨（darwin 轨道归零；贴边无沟槽）
    "  html[data-platform=darwin] &" + FA.sidebarCollapsed + " > " + F.centerCol + " { padding-left: 56px; }",
    // shell.leading 悬浮控件由轨内 toggle / 新会话芯片取代；让位带收窄到红绿灯
    "  " + plat + FA.sidebarCollapsed + " > " + F.leadingSeat + " { display: none; }",
    "  " + plat + FA.sidebarCollapsed + " { --dsh-frame-leading-clearance: 80px; }",
    "}",
    "}",
  ].join("\n");
}
