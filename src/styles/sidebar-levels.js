/* ==========================================================================
 * 两级侧栏（2026-11-27 排版反馈：收起应只收工作区，图标轨常驻——仿 Codex）。
 *
 * 宿主语义（AppFrame/README）：macOS 收起 = 整列隐藏（collapsedWidth 0），
 * 壳层在左上角挂 shell.leading 座（重开 + New Session 悬浮控件）顶替。
 * 本模块把收起态**重释**为两级形态：
 *  - 最左 56px 图标轨常驻（rail.js 的收起变体负责轨内布局）；
 *  - 只收 sidebar 对应的工作区（regionArea，轨内网格第二列塌陷）；
 *  - shell.leading 座隐藏（重开/新会话由轨内 toggle 与新会话芯片承担），
 *    内容让位带 --dsh-frame-leading-clearance 从 160px 收窄到 80px
 *    （红绿灯至 x68 + 呼吸）。
 *
 * 实现要点（全部 CSS 重释，不动宿主状态机，禁用即回滚）：
 *  - 收起时宿主把 sidebarCol visibility:hidden + translate(-100%) 且轨道宽
 *    归零（darwin/windows）；此处把 sidebarCol 重置为 56px 常驻浮层
 *    （z-index 盖在 centerCol 之上），centerCol 左衬垫补 64px = 轨 56 + 沟槽 8；
 *  - root 内联宽度收起时被宿主冻结为 lastWideWidth（实测 280px），轨内布局
 *    由 rail.js 的 .collapsed 变体把 root 钉回 56px（width:56px !important）；
 *  - 其它平台（web）收起轨道本就是 56px，只需 8px 基准衬垫，无需 64px 补偿。
 *
 * 结构门控（fail-closed，与 rail.js 同约定）：唯一 :has() 结构签名
 * （frame > sidebarCol > sidebar root）声明一次，状态变体 & 属性选择器表达。
 * 纯函数，选择器全部来自 dom-contract.js。
 * ========================================================================== */
import { APPFRAME as F, FRAME_ATTRS as FA, SIDEBAR as S } from "../dom-contract.js";

/** @returns {string} 两级侧栏样式表全文（单门控嵌套结构）。 */
export function sidebarLevelsCss() {
  const gate =
    "html:not(" + S.windowsTitlebar + ") " + F.frame +
    ":not(" + FA.sidebarDrawer + "):has(> " + F.sidebarCol + " > " + S.root + ")";
  return [
    "/* ===== @local/codex-style \u00b7 \u4e24\u7ea7\u4fa7\u680f\uff08\u56fe\u6807\u8f68\u5e38\u9a7b\uff0c\u53ea\u6536\u5de5\u4f5c\u533a\uff0c\u5355\u95e8\u63a7\uff09 ===== */",
    "@supports selector(:has(*)) and selector(&) {",
    gate + " {",
    // 收起态：图标轨常驻（覆盖宿主「整列滑出隐藏」），56px 浮层压在会话卡地表上
    "  &" + FA.sidebarCollapsed + " > " + F.sidebarCol + " { visibility: visible; transform: none; width: 56px; overflow: visible; z-index: 2; }",
    // 收起态卡片左衬垫 = 轨 56 + 沟槽 8（仅 darwin：轨道归零的平台才需要）
    "  html[data-platform=darwin] &" + FA.sidebarCollapsed + " > " + F.centerCol + " { padding-left: 64px; }",
    // shell.leading 悬浮控件由轨内 toggle / 新会话芯片取代；让位带收窄到红绿灯
    "  &" + FA.sidebarCollapsed + " > " + F.leadingSeat + " { display: none; }",
    "  &" + FA.sidebarCollapsed + " { --dsh-frame-leading-clearance: 80px; }",
    "}",
    "}",
  ].join("\n");
}
