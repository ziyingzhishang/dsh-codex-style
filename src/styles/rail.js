/* ==========================================================================
 * Codex 式图标轨布局（纯 CSS 重排，仅展开桌面态）。
 *
 * 结构自检（fail-closed 门控）：整套规则挂在唯一的 :has() 结构签名下
 * （root > scrollRegion > scrollArea > panelList，0.2.2 的嵌套形态），签名
 * 以 CSS 嵌套父选择器声明一次，全部子规则自动继承——上游改结构或类名时
 * 签名失配 → 整套规则不生效 → 完整回退原生布局，杜绝"类名还在、结构变了"
 * 的半生效错乱。门控文本全文件只出现一次，升级适配只改父选择器一行。
 *
 * 性能说明：嵌套在解析时展开为扁平选择器（展开器 + 展开基线已入仓：
 * scripts/check-nesting-equivalence.mjs 挂 npm test，& 作用域漂移会被
 * 基线 diff 显式拦截），匹配成本不变；确定收益 = 样式表体积 ~61%↓
 * （旧版 scope 串 ~130 字符 × 55 条规则的重复蒸发）+ 选择器解析一次化。
 * :has() 失效求值是否被 Blink 跨规则去重取决于引擎内部，标注为次要收益。
 *
 * 落位：root 改两列 grid（56px 轨 | 内容栏）；scrollArea 改写为"轨 | 内容"
 * 两列并取消共享滚动，入口列纵向自滚，工作区列独立滚动。
 * 悬停名称浮层用真实 aria-label 文本；优先 CSS 锚定定位（fixed，不受滚动
 * 裁剪），不支持锚定时退回行内绝对定位。折叠导轨 / 窄屏抽屉 / Windows
 * 标题栏态 / <768px 不重排。
 *
 * 纯函数：无副作用，选择器类名全部来自 dom-contract.js。
 * ========================================================================== */
import { SIDEBAR as S, ACCOUNT as A, INDICATOR as I, CORDIS as C } from "../dom-contract.js";

/** @returns {string} 图标轨样式表全文（单门控嵌套结构）。 */
export function railCss() {
  // 唯一门控：结构签名失配 ⇒ 整块规则失效 ⇒ 完整回退原生布局。
  // 注意：收起态（collapsed）与收起过渡态（fading，宿主状态机
  // `wide = !collapsed || !settled` 实测：过渡期只挂 .fading 不挂 .collapsed）
  // 都**在**门控内（2026-11-27 两级侧栏）——旧 :not(.fading) 恰在收起瞬间
  // 把整套规则踢出门控，是「收起连轨一起消失」的根因之一。
  const gate =
    "html:not(" + S.windowsTitlebar + ") " + S.root +
    ":not(" + S.shortcutModal + ")" +
    ":has(> " + S.scrollRegion + " > " + S.scrollArea + " > " + S.panelList + ")";
  return [
    "/* ===== @local/codex-style \u00b7 Codex \u5f0f\u56fe\u6807\u8f68\uff08\u5355\u95e8\u63a7\u7ed3\u6784\u7b7e\u540d\u81ea\u68c0\uff0c\u5931\u914d\u81ea\u52a8\u6574\u4f53\u56de\u9000\uff09 ===== */",
    "@supports selector(:has(*)) and selector(&) {",
    "@media (min-width: 768px) {",
    gate + " {",
    // ---- root 两列网格 ----
    "  display: grid; grid-template-columns: 56px minmax(0, 1fr); grid-template-rows: auto auto minmax(0, 1fr) auto; padding: 6px 8px 6px 0; --cx-icon: 24px; --cx-icon-dense: 20px;",
    "  & > * { grid-column: 2; }",
    "  & > " + S.topStrip + " { grid-column: 1 / -1; grid-row: 1; }",
    // 轨顶：logo（仅图标）+ 折叠按钮竖排
    "  & > " + S.logoRow + " { grid-column: 1; grid-row: 2; flex-direction: column; justify-content: flex-start; align-items: center; height: auto; gap: 4px; margin: 0; padding: 8px 0 4px; overflow: visible; }",
    "  & " + S.brandName + " { display: none; }",
    "  & " + S.brand + " { padding: 0; margin: 0; }",
    "  & > " + S.newSession + " { grid-column: 2; grid-row: 2; align-self: center; margin: 6px 4px 6px 12px; }",
    "  & > " + S.scrollRegion + " { grid-column: 1 / -1; grid-row: 3; min-height: 0; margin-top: 0; }",
    "  & " + S.scrollFade + " { display: none; }",
    // ---- scrollArea 改写为“轨 | 内容”两列，取消共享滚动 ----
    "  & " + S.scrollArea + " { grid-template-columns: 56px minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); overflow: visible; margin: 0; align-content: stretch; }",
    "  & " + S.scrollArea + "::before, & " + S.scrollArea + "::after { display: none; }",
    // 轨身：入口芯片列，纵向自滚
    "  & " + S.scrollArea + " > " + S.panelList + " { grid-area: 1 / 1 / 2 / 2; min-height: 0; align-items: center; gap: 4px; margin: 0; padding: 8px 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }",
    "  & " + S.scrollArea + " > " + S.panelList + "::-webkit-scrollbar { width: 0; }",
    // 内容栏：工作区独立滚动
    "  & " + S.scrollArea + " > " + S.regionArea + " { grid-area: 1 / 2 / 2 / 3; min-height: 0; overflow-y: auto; overflow-x: hidden; padding-left: 8px; }",
    // ---- 两级收起（2026-11-27）：收起=只收工作区，图标轨常驻（仿 Codex）----
    // :is(.collapsed, .fading)——宿主收起过渡期只挂 .fading、终态挂 .collapsed，
    // 两态统一按收起处理；root 内联宽度收起时被冻结为 lastWideWidth
    // （实测 280px），此处钉回 56px；工作区列塌陷、新会话转 40×36 图标芯片。
    "  &:is(" + S.collapsed + ", " + S.fading + ") { padding: 6px 0; width: 56px !important; grid-template-rows: auto auto auto minmax(0, 1fr) auto; }",
    "  &:is(" + S.collapsed + ", " + S.fading + ") > " + S.logoRow + " { grid-row: 2; margin: 0; }",
    "  &:is(" + S.collapsed + ", " + S.fading + ") > " + S.newSession + " { grid-column: 1; grid-row: 3; width: 40px; height: 36px; align-self: center; margin: 4px auto 8px; padding: 0; gap: 0; border-radius: 10px; }",
    "  &:is(" + S.collapsed + ", " + S.fading + ") " + S.newSessionLabel + ", &:is(" + S.collapsed + ", " + S.fading + ") " + S.newSessionShortcut + " { display: none; }",
    "  &:is(" + S.collapsed + ", " + S.fading + ") > " + S.scrollRegion + " { grid-row: 4; }",
    "  &:is(" + S.collapsed + ", " + S.fading + ") > " + S.footArea + " { grid-row: 5; }",
    "  &:is(" + S.collapsed + ", " + S.fading + ") " + S.scrollArea + " { grid-template-columns: 56px 0; }",
    "  &:is(" + S.collapsed + ", " + S.fading + ") " + S.regionArea + " { display: none; }",
    // 轨不另铺底色：图标轨与内容列、窗体保持同一表面（统一地表），
    // 层级表达交给交互态 token 与悬停浮层（2026-11-26 会诊 F2）。
    // ---- 入口：panelEntry 即 40\u00d736 图标芯片 ----
    "  & " + S.panelEntry + " { width: 40px; height: 36px; flex: none; margin: 0 auto; padding: 0; border: none; border-radius: 10px; display: flex; align-items: center; justify-content: center; position: relative; background-clip: initial; }",
    "  & " + S.panelEntryWide + " > :first-child { flex: none; }",
    "  & " + S.panelRow + " { width: 100%; height: 100%; min-height: 0; margin: 0; padding: 0; border: none; border-radius: 10px; justify-content: center; background: transparent; }",
    "  & " + S.panelTitle + " { display: none; }",
    // unpin 命中盒 24×24（WCAG 2.5.8 最小指针目标），图标仍 12px
    "  & " + S.panelUnpin + " { top: -4px; right: -4px; width: 24px; height: 24px; }",
    "  & " + S.moreAnchor + " { width: 40px; height: 36px; margin: 0 auto; display: flex; align-items: center; justify-content: center; }",
    // 入口较多时自动加密（32px 高 = 24px 图标 + 上下各 4px，M3 密集比例）
    "  & " + S.panelList + ":has(> :nth-child(9)) " + S.panelEntry + ", & " + S.panelList + ":has(> :nth-child(9)) " + S.moreAnchor + " { height: 32px; }",
    // ---- 图标尺寸分级（UI 行业规范取值，见 smoke 断言）----
    // 主导航轨 = 24px：Material 系统图标标准 24dp（20dp 仅密集桌面变体）、
    // Lucide/Feather 原生 24×24 画布、Fluent 主导航 24px；
    // 标题栏 28×28 小按钮 = 20px（Material 密集桌面变体，四边 4px）；
    // 取消固定角标 = 12px（24 网格半格）。
    // 高分/低分屏适配：全部取整数尺寸且 24 网格 1:1——2px 描边在 1×/1.5×/2×
    // 屏上的设备像素均为整数（24→24/36/48，描边 2→2/3/4），低分屏不发虚、
    // 高分屏矢量天然清晰；另对低分屏位图做锐化补偿。
    "  & > " + S.logoRow + " svg, & > " + S.logoRow + " img, & " + S.panelList + " svg, & " + S.panelList + " img, & > " + S.footArea + " svg, & > " + S.footArea + " img, & > " + S.newSession + " svg { width: var(--cx-icon); height: var(--cx-icon); flex: none; }",
    "  & > " + S.topStrip + " svg { width: var(--cx-icon-dense); height: var(--cx-icon-dense); flex: none; }",
    "  & " + S.panelGlyph + " { width: var(--cx-icon); height: var(--cx-icon); display: inline-flex; align-items: center; justify-content: center; flex: none; }",
    "  & " + S.panelEntry + " " + S.panelUnpin + " svg { width: calc(var(--cx-icon) / 2); height: calc(var(--cx-icon) / 2); }",
    "  & " + A.avatar + " { width: var(--cx-icon); height: var(--cx-icon); border-radius: 50%; overflow: hidden; flex: none; }",
    // 低分屏（≤1.5×）位图补偿：缩放位图按对比度优化渲染，避免软糊
    "  @media (max-resolution: 1.5dppx) {",
    "    & > " + S.logoRow + " img, & " + S.panelList + " img, & > " + S.footArea + " img { image-rendering: -webkit-optimize-contrast; }",
    "  }",
    // ---- 悬停名称浮层（仅悬停时显示；文本取真实 aria-label）----
    // 排版对齐宿主 12px/18px 行盒节奏（此前 1.4→16.8px 非整数行盒），
    // padding/margin 对齐 4dp 网格（2026-11-26 会诊）。
    "  @supports (anchor-name: --cx-panel-hover) {",
    "    & " + S.panelRow + ":hover, & " + C.hoverBadge + ":hover, & " + I.connectionRoot + ":hover, & " + I.updateRoot + ":hover { anchor-name: --cx-panel-hover; }",
    "    & " + S.panelRow + ":hover::after, & " + C.hoverBadge + ":hover::after, & " + I.connectionRoot + ":hover::after, & " + I.updateRoot + ":hover::after { content: attr(aria-label); position: fixed; position-anchor: --cx-panel-hover; position-area: right; margin-left: 8px; white-space: nowrap; pointer-events: none; z-index: 80; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-toast-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
    "  }",
    "  @supports not (anchor-name: --cx-panel-hover) {",
    "    & " + S.panelRow + ":hover::after, & " + C.hoverBadge + ":hover::after, & " + I.connectionRoot + ":hover::after, & " + I.updateRoot + ":hover::after { content: attr(aria-label); position: absolute; left: calc(100% + 8px); top: 50%; transform: translateY(-50%); white-space: nowrap; pointer-events: none; z-index: 80; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-toast-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
    "  }",
    // ---- 轨底：全部按钮收进左轨 56px 列并竖排（操作按钮在上、账户头像在最底）----
    "  & > " + S.footArea + " { grid-column: 1; grid-row: 4; width: 56px; flex-direction: column; align-items: center; gap: 4px; }",
    "  & > " + S.footArea + " > " + S.footerActions + " { flex-direction: column; align-items: center; gap: 4px; width: 100%; min-width: 0; padding: 0; display: flex; }",
    "  & > " + S.footArea + " > " + S.settingsArea + " { width: 56px; flex: none; display: flex; align-items: center; justify-content: center; overflow: visible; }",
    // Cordis 插件面板按钮（sidebar.footer.action 占位）：仿其折叠导轨形态，收为图标芯片
    "  & " + C.layer + " { width: 100%; display: flex; justify-content: center; }",
    "  & " + C.footerButtons + " { flex-direction: column; align-items: center; gap: 4px; }",
    "  & " + C.badge + " { width: 40px; height: 36px; margin: 0; padding: 0; gap: 0; border-radius: 10px; display: flex; align-items: center; justify-content: center; position: relative; }",
    "  & " + C.badgeLabel + " { display: none; }",
    "  & " + C.badgeCount + " { position: absolute; top: 2px; right: 4px; margin: 0; font-size: 11px; line-height: 15px; }",
    // 触发器定宽 40px 后在 56px 轨内需自动边距居中（否则块级默认左贴 = 头像偏左）
    "  & " + A.trigger + " { width: 40px; height: 36px; margin: 0 auto; padding: 0; display: flex; align-items: center; justify-content: center; border-radius: 10px; position: relative; }",
    "  & " + A.label + " { display: none; }",
    // ---- 账户行竖排：升级/连接指示器叠在头像上方（不再与头像挤在同一行）----
    // 上游账户行是横向 flex（头像+连接指示器+升级指示器同排），56px 轨内必挤爆；
    // column-reverse 将 DOM 序 [头像,连接,升级] 反排为视觉序 [升级,连接,头像]，
    // 头像恒在轨底、状态芯片依次叠在其上方。
    // 【已知取舍·WCAG 1.3.2/2.4.3】视觉序与 DOM/焦点序相反（键盘 Tab 自头像
    // 向上走）。换取「头像恒在轨底」的设计硬需求；状态芯片为纯展示指示器、
    // 文案由 aria-label 承载，视觉信息不依赖阅读顺序，可感影响有限（2026-11-26
    // 会诊记录在案；若后续要合规，需推动上游调整 DOM 序）。
    "  & " + A.triggerRow + " { flex-direction: column-reverse; align-items: center; gap: 4px; width: 100%; margin: 0; }",
    // 升级指示器收为 40×36 图标芯片：默认只显图标、不显文字（悬停 Tooltip 显示详情）
    "  & " + I.updateRoot + " { width: 40px; height: 36px; padding: 0; margin: 0; border-radius: 10px; display: flex; align-items: center; justify-content: center; grid-template-columns: none; }",
    "  & " + I.updateIcon + " { width: var(--cx-icon); height: var(--cx-icon); display: flex; align-items: center; justify-content: center; }",
    "  & " + I.updateLabel + " { display: none; }",
    // 连接指示器同规处理（瞬态出现时同样只显图标，悬停浮层给文案）
    "  & " + I.connectionRoot + " { width: 40px; height: 36px; padding: 0; margin: 0; border-radius: 10px; display: flex; align-items: center; justify-content: center; }",
    "  & " + I.connectionIcon + " { width: var(--cx-icon); height: var(--cx-icon); display: flex; align-items: center; justify-content: center; }",
    "  & " + I.connectionLabel + " { display: none; }",
    "  @supports (anchor-name: --cx-account-hover) {",
    "    & " + A.trigger + ":hover { anchor-name: --cx-account-hover; }",
    "    & " + A.trigger + ":hover " + A.label + " { display: block; position: fixed; position-anchor: --cx-account-hover; position-area: top; margin-bottom: 8px; white-space: nowrap; pointer-events: none; z-index: 80; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-toast-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
    "  }",
    "  @supports not (anchor-name: --cx-account-hover) {",
    "    & " + A.trigger + ":hover " + A.label + " { display: block; position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%); white-space: nowrap; pointer-events: none; z-index: 80; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-toast-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
    "  }",
    "}",
    "}",
    "}",
  ].join("\n");
}
