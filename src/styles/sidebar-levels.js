/* ==========================================================================
 * 两级侧栏（2026-11-27 排版反馈：收起应只收工作区，图标轨常驻——仿 Codex）。
 *
 * 宿主语义（AppFrame/README + SidebarRoot 状态机实测）：macOS 收起 = 整列
 * 隐藏（collapsedWidth 0）+ shell.leading 座（重开 + New Session）顶替。
 * 本模块把收起态**重释**为两级形态：
 *  - 最左 56px 图标轨常驻（rail.js 的收起变体负责轨内布局）；
 *  - 只收 sidebar 对应的工作区（regionArea 塌陷）；
 *  - shell.leading 座 = 窗口 chrome 档的折叠开关（2026-11-28 回归）：
 *    放大图标右侧（AppFrame 自述 "traffic lights to x 68, controls at
 *    x 88"）、灯心中线对齐；座内 New Session 隐藏（新会话由轨内芯片承担）。
 *
 * 红绿灯几何（lib/main.js trafficLightPosition {x:16,y:18} + AppFrame 自述
 * "traffic lights to x 68"）：三灯 12px 圆、8px 间距 → x16..68、y18..30，
 * 灯心 y=24。28px 控件 top:10px 即中线 24 精确对齐（宿主 top:11px=标题行
 * 节奏中心 25，自述与灯 level；本插件按用户"水平中线对齐"取灯心 24）。
 * 全屏无红绿灯（html[data-fullscreen]，preload 镜像窗口态）：无 chrome 档，
 * 座（left:12px）会压在轨上 → 隐藏，轨内鲸鱼开关即折叠开关。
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
 * ==========================================================================
 */
import { APPFRAME as F, FRAME_ATTRS as FA, LEADING as L, SIDEBAR as S } from "../dom-contract.js";

/** @returns {string} 两级侧栏样式表全文（单门控嵌套结构）。 */
export function sidebarLevelsCss() {
  // 唯一门控：frame > sidebarCol 内含 sidebar root（root 层级放宽为后代，
  // 兼容 slot 潜在包装层；轨内结构由 rail.js 门控另行自检）
  const gate =
    F.frame + ":not(" + FA.sidebarDrawer + "):has(> " + F.sidebarCol + " " + S.root + ")";
  const plat = "html:not(" + S.windowsTitlebar + ") &";
  return [
    "/* ===== @ziyingzhishang/dsh-codex-style \u00b7 \u4e24\u7ea7\u4fa7\u680f\uff08\u56fe\u6807\u8f68\u5e38\u9a7b\uff0c\u53ea\u6536\u5de5\u4f5c\u533a\uff0c\u5355\u95e8\u63a7\uff09 ===== */",
    "@supports selector(:has(*)) and selector(&) {",
    gate + " {",
    // 轨道最小 56px（2026-11-29 图标闪烁根因修复，全态声明）：
    // 收起态宿主的轨道 inline 尺寸是 0，本插件让轨常驻 56px。旧写法把 56px
    // 只在 [data-sidebar-collapsed] 上声明 ⇒ 展开瞬间该规则失效、而轨道过渡
    // 从 0 起算 ⇒ 列宽先被压回 0（图标被 overflow:hidden 裁掉 = "先消失"），
    // 再随轨道动画涨回 56px（"再出现"）。改为 min-width：展开时列宽
    // = max(轨道宽, 56) 恒 ≥ 56，图标自始至终不被裁剪；收起时列宽随轨道
    // 收窄到 56 后停住（不再瞬间从 280 跳到 56，顺带消掉收起瞬间的左侧空洞）。
    "  " + plat + " > " + F.sidebarCol + " { min-width: var(--cx-rail-w, 56px); }",
    // 收起态：图标轨常驻（覆盖宿主「整列滑出隐藏」），56px 浮层压在会话卡上。
    // z-index 130（2026-08 修复「tip 被会话列表浮层遮挡」）：宿主的悬停 tip 是
    // 轨内按钮的子节点，一旦本列形成层叠上下文（旧值 2）就整体被压在层 2；
    // 而最近会话浮层挂在 body 上 z-index 120 ⇒ tip 恒被浮层盖住。抬到 130 后
    // 轨内所有浮层（tip / 宿主 Tooltip z-index 100）高于浮层、低于宿主模态
    // （z-index 1000+）；本列盒宽仍为 56px 轨道，纵向不影响浮层本身的可读性。
    "  " +
      plat +
      FA.sidebarCollapsed +
      " > " +
      F.sidebarCol +
      " { visibility: visible; transform: none; overflow: visible; z-index: 130; }",
    // 收起态会话区左缘让位 56px 给常驻轨（darwin 轨道归零；贴边无沟槽）
    // 让位 padding 过渡（300ms ease-in-out，与轨道宽度同曲线）：会话卡左缘 =
    // 轨道宽 + padding 恒等于 root 右缘 —— 收起/展开全程侧栏与卡片贴边无沟槽。
    // 过渡声明必须同时存在于「展开态」（基准规则）与「收起态」（差值规则），
    // 否则展开方向 after 状态没有过渡声明 → padding 56→0 会硬跳（卡左缘闪跳）。
    "  html[data-platform=darwin] & > " +
      F.centerCol +
      " { transition: padding-left var(--ds-transition-duration-slow) var(--ds-ease-in-out), background-color var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
    "  html[data-platform=darwin] &" +
      FA.sidebarCollapsed +
      " > " +
      F.centerCol +
      " { padding-left: var(--cx-rail-w, 56px); }",
    // root 自身的宽度/底色过渡：宿主只在 [data-animating] 期间给 width 过渡，
    // 且不含 background-color。这里补齐两属性并镜像宿主的拖拽豁免——否则
    // 展开时 after 状态没有 bg 过渡声明，轨底色会从 bg-base 硬跳回 tint。
    "  &" +
      FA.animating +
      ":not(" +
      FA.dragging +
      ") > " +
      F.sidebarCol +
      " " +
      S.root +
      " { transition: width var(--ds-transition-duration-slow) var(--ds-ease-in-out), background-color var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
    // 窗口 chrome 档（2026-11-28）：折叠开关回归宿主 shell.leading 原生座——
    // 放大图标右侧（灯组止于 x68、座 x88）、灯心中线 y24 对齐（top:10px）；
    // 座内 New Session 隐藏（新会话由轨内芯片承担），只留重开钮
    "  html[data-platform=darwin]:not([data-fullscreen]) &" +
      FA.sidebarCollapsed +
      " > " +
      F.leadingSeat +
      " { top: 10px; }",
    "  html[data-platform=darwin]:not([data-fullscreen]) &" +
      FA.sidebarCollapsed +
      " > " +
      F.leadingSeat +
      " " +
      L.iconButton +
      ":not(" +
      L.opener +
      ") { display: none; }",
    // 全屏无红绿灯、无 chrome 档：座（left:12px）会压在常驻轨上 → 隐藏，
    // 轨内鲸鱼开关即折叠开关（rail.js 收起变体）
    "  html[data-platform=darwin][data-fullscreen] &" +
      FA.sidebarCollapsed +
      " > " +
      F.leadingSeat +
      " { display: none; }",
    // 让位带 80px（2026-11-28 复核后保留）：灯止 x68、座 88..116 + 8px 空气
    // = 124px 自框架左缘；会话标题起点 = mainPanel(56) + 让位值 = 136 > 124
    // （ConversationRoot 头部自带 20px padding + titleRow 让位 clearance−20，
    // 合计恰为 clearance——宿主公式同源）
    "  " + plat + FA.sidebarCollapsed + " { --dsh-frame-leading-clearance: 80px; }",
    // 减动效偏好：让位 padding 与 root 宽度/底色过渡一并关掉（宿主 grid 过渡同款）
    "  @media (prefers-reduced-motion: reduce) {",
    "    html[data-platform=darwin] & > " +
      F.centerCol +
      ", &" +
      FA.animating +
      " > " +
      F.sidebarCol +
      " " +
      S.root +
      " { transition: none !important; }",
    "  }",
    "}",
    "}",
  ].join("\n");
}
