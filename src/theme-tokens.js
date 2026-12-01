/* ==========================================================================
 * 暖色 Codex 风格 token 层（纯数据模块）。
 *
 * 每项为 { light, dark }：与 ThemeRuntime.validateOverrides 契约一致，
 * 禁止裸字符串；两模式相同时重复书写该值。全部为具体 CSS 颜色值，
 * 不引用其它变量，保证层内自洽、可被 body.style.setProperty 直接写入。
 * ========================================================================== */

export const TOKENS = {
  /* ---- 表面 ---- */
  "--dsw-alias-bg-base": { light: "#F4F2EC", dark: "#1A1815" },
  "--dsw-alias-bg-layer-1": { light: "#FFFFFF", dark: "#22201C" },
  "--dsw-alias-bg-layer-2": { light: "#FAF8F3", dark: "#2A2722" },
  "--dsw-alias-bg-layer-3": { light: "#F1EEE6", dark: "#332F29" },
  "--dsw-alias-bg-overlay": { light: "#FFFFFF", dark: "#2E2B25" },
  "--dsw-alias-bg-module-platform": { light: "#EDEAE1", dark: "#2F2B25" },
  "--dsw-alias-bg-multi-select": { light: "#EDEAE1", dark: "#2F2B25" },
  "--dsw-alias-bg-skeleton": { light: "#0000000a", dark: "#ffffff14" },

  /* ---- 边框 ---- */
  "--dsw-alias-border-l1": { light: "#E7E1D4", dark: "#FFFFFF14" },
  "--dsw-alias-border-l2": { light: "#D8D1C0", dark: "#FFFFFF24" },
  "--dsw-alias-border-l3": { light: "#C9C1AE", dark: "#FFFFFF33" },
  "--dsw-alias-border-l4": { light: "#B5AC96", dark: "#FFFFFF4D" },

  /* ---- 品牌与按钮（浅色墨黑药丸按钮 / 深色暖白药丸按钮） ---- */
  "--dsw-alias-brand-primary": { light: "#191712", dark: "#F5F1E8" },
  "--dsw-alias-brand-primary-invert": { light: "#FBFAF7", dark: "#1A1815" },
  "--dsw-alias-brand-text": { light: "#191712", dark: "#F5F1E8" },
  "--dsw-alias-button-contrast-fill": { light: "#2B2822", dark: "#F5F1E8" },
  "--dsw-alias-button-elevated-fill": { light: "#FFFFFF", dark: "#2A2722" },
  "--dsw-alias-button-floating-fill": { light: "#FFFFFF", dark: "#2A2722" },
  "--dsw-alias-button-floating-hover": { light: "#F0EDE4", dark: "#332F29" },
  "--dsw-alias-button-primary-hover": { light: "#33302A", dark: "#FFFBF2" },
  "--dsw-alias-button-primary-dimmed": { light: "#F0EDE4", dark: "#332F29" },
  "--dsw-alias-button-info-fill": { light: "#C7452B", dark: "#EA5D3E" },
  /* 浅色侧 hover 比 fill **更深**（#D24A2E 是更浅的红，既有"悬停变亮"的反直觉感，
   * 也让白字落到 4.23:1 低于 AA）。改为 #BB3E25：白字 5.48:1、本插件
   * label-primary-inverted 5.25:1，且与 fill 的明度落差给出明确的悬停反馈。
   * 深色侧 hover 保持"变亮"（暗底上的惯常方向），白字 3.06:1 —— 信息按钮在
   * 上游是**图标按钮**（InputBar 发送箭头，white glyph），故 3:1 非文本底线成立，
   * 契约按此分层（见 smoke 4b）。 */
  "--dsw-alias-button-info-hover": { light: "#BB3E25", dark: "#F06A4D" },

  /* ---- 交互态 ---- */
  "--dsw-alias-interactive-bg-hover": { light: "#1917120A", dark: "#FFFFFF14" },
  "--dsw-alias-interactive-bg-hover-solid": { light: "#EDE9DF", dark: "#332F29" },
  "--dsw-alias-interactive-bg-hover-accent": { light: "#E8583A1F", dark: "#E8583A33" },
  "--dsw-alias-interactive-bg-hover-danger": { light: "#E5534B0F", dark: "#E5534B26" },
  "--dsw-alias-interactive-bg-active": { light: "#19171214", dark: "#FFFFFF24" },

  /* ---- 文字 ---- */
  "--dsw-alias-label-primary": { light: "#191712", dark: "#F5F1E8" },
  "--dsw-alias-label-primary-inverted": { light: "#FBFAF7", dark: "#24211C" },
  "--dsw-alias-label-primary-foreground": { light: "#FBFAF7", dark: "#1A1815" },
  /* 对比度契约（smoke 强制）：label 层各级在 bg-base/sidebar/white 三面上
   * 均 ≥ WCAG AA 4.5:1（2026-11-26 重算；sidebar 面为最苛刻约束）。 */
  "--dsw-alias-label-secondary": { light: "#554F40", dark: "#B8B0A0" },
  "--dsw-alias-label-tertiary": { light: "#665F52", dark: "#A69E8C" },
  "--dsw-alias-label-caption": { light: "#6D6553", dark: "#9A9284" },
  "--dsw-alias-label-dimmed": { light: "#D8D2C4", dark: "#4A453C" },
  "--dsw-alias-label-deep-diving": { light: "#B3421F", dark: "#F08A66" },
  "--dsw-alias-link": { light: "#B23A20", dark: "#F0765A" },

  /* ---- 状态色 ---- */
  "--dsw-alias-state-business-primary": { light: "#E8583A", dark: "#F0765A" },
  "--dsw-alias-state-business-tertiary": { light: "#FBE8E2", dark: "#4A2A20" },
  "--dsw-alias-state-error-primary": { light: "#B9322E", dark: "#F07068" },
  "--dsw-alias-state-error-secondary": { light: "#E06A64", dark: "#E5534B" },
  "--dsw-alias-state-success-primary": { light: "#236B3A", dark: "#5CB875" },
  "--dsw-alias-state-success-secondary": { light: "#5CB875", dark: "#4E9E62" },
  "--dsw-alias-state-success-tertiary": { light: "#E6F2E7", dark: "#22301F" },
  "--dsw-alias-state-warn-primary": { light: "#E0912E", dark: "#E8A33D" },
  "--dsw-alias-state-warn-secondary": { light: "#EBAA4D", dark: "#D18F2E" },
  "--dsw-alias-state-warn-tertiary": { light: "#F9EEDC", dark: "#3A2E17" },
  "--dsw-alias-state-warn-label": { light: "#8A5714", dark: "#E8A33D" },
  "--dsw-alias-state-idle-primary": { light: "#D8D2C4", dark: "#4A453C" },

  /* ---- Markdown / 代码 ---- */
  "--dsw-alias-markdown-code-block": { light: "#F3F0E8", dark: "#232019" },
  "--dsw-alias-markdown-code-block-banner": { light: "#ECE8DD", dark: "#2A261E" },
  "--dsw-alias-markdown-inline-code": { light: "#EDE9DE", dark: "#2C2820" },
  "--dsw-alias-markdown-citation": { light: "#EDE9DE", dark: "#2C2820" },
  "--dsw-alias-markdown-tag": { light: "#EAE5D8", dark: "#2C2820" },
  "--dsw-alias-markdown-placeholder": { light: "#E3DED0", dark: "#2C2820" },
  "--dsw-alias-markdown-code-segment-selected": { light: "#FFFFFF", dark: "#332F29" },
  "--dsw-alias-markdown-code-segment-unselected": { light: "#E9E4D6", dark: "#26231C" },

  /* ---- 侧栏 / 组件专属 ---- */
  "--dsw-specific-sidebar-fill": { light: "#EBE7DC", dark: "#151310" },
  "--dsw-specific-sidebar-nav-item-hover": { light: "#E1DCCD", dark: "#22201C" },
  "--dsw-specific-sidebar-nav-item-active": { light: "#DCD5C2", dark: "#2A2722" },
  "--dsw-specific-sidebar-nav-item-active-accent": { light: "#F2DDD3", dark: "#4A2A20" },
  "--dsw-specific-bubble": { light: "#EDE9DE", dark: "#26231C" },
  "--dsw-specific-bubble-highlight": { light: "#E2DCC9", dark: "#332F29" },
  "--dsw-specific-input-major": { light: "#FFFFFF", dark: "#22201C" },
  "--dsw-specific-login-input": { light: "#F4F2EC", dark: "#1A1815" },
  "--dsw-specific-selector": { light: "#EDE9DE", dark: "#2F2B25" },
  "--dsw-specific-tip": { light: "#EDE9DE", dark: "#2F2B25" },

  /* ---- macOS vibrancy 侧栏（design-platform.css:492-510 覆盖）----
   * 宿主默认 wash/tint 为蓝/紫冷色晕（rgb(122 155 240)/rgb(143 137 184)），
   * 与暖 Codex 主题直接色相冲突（"sidebar 颜色奇怪"根因之一）。此处按宿主
   * 既定 alpha 强度（tint 40%/50%、glass 55%/30%/15%/20%）换成暖色或全透明：
   * 侧栏与窗体回归同一表面，无渐变晕。禁用即回滚（overrideTokens disposer）。 */
  "--dsw-specific-sidebar-tint": { light: "#EBE7DC66", dark: "#15131080" },
  "--dsw-specific-sidebar-wash-top": { light: "#00000000", dark: "#00000000" },
  "--dsw-specific-sidebar-wash-top-clear": { light: "#00000000", dark: "#00000000" },
  "--dsw-specific-sidebar-wash-bottom": { light: "#00000000", dark: "#00000000" },
  "--dsw-specific-sidebar-wash-bottom-clear": { light: "#00000000", dark: "#00000000" },
  "--dsw-specific-sidebar-glass-fill": { light: "#FCFAF58C", dark: "#FFFFFF26" },
  "--dsw-specific-sidebar-glass-hover": { light: "#FCFAF54D", dark: "#FFFFFF33" },

  /* ---- 菜单 / 浮层 ----
   * --dsw-specific-menu（F6，2026-11-27）：宿主在非 darwin 下把它指向
   * --dsw-menu-surface-fill（已由本插件暖化），但 **darwin 会硬编码冷白**
   * `html[data-platform='darwin'] body { --dsw-specific-menu: rgba(248,249,250,.94) }`
   * ——暖主题里 macOS 菜单/右键菜单因此仍是冷白。这里按宿主既定透明度约定
   * （0.94）覆盖为暖色；body 内联样式优先级高于宿主该规则，禁用即回滚。 */
  "--dsw-specific-menu": { light: "#FCFAF5F0", dark: "#2A2722F0" },
  "--dsw-menu-surface-fill": { light: "#FFFFFFF2", dark: "#2A2722F2" },
  "--dsw-alias-menu-group-header-fill": { light: "#F6F3EBF7", dark: "#22201CF7" },
  "--dsw-alias-toast-bg": { light: "#2B2822", dark: "#F5F1E8" },
  "--dsw-alias-toast-label": { light: "#FBFAF7", dark: "#1A1815" },
  "--dsw-alias-tooltip-bg": { light: "#2B2822", dark: "#F5F1E8" },
  // 【v1.10.8 修正】宿主 --dsw-alias-tooltip-label 在两种主题下都是冷白
  // （design-platform.css:304/458 = neutral-bluish-00），靠深色 tooltip 底
  // 才读得出来；本插件把 dark 的 tooltip 底暖化成了 #F5F1E8（近白）却没接管
  // label ⇒ 深色主题下宿主 Tooltip 白字白底、完全不可见（用户 2026-11-30
  // 反馈"悬浮 tips 文字与背景融为一体"）。浅色底 #2B2822 保持白字可读。
  "--dsw-alias-tooltip-label": { light: "#FBFAF7", dark: "#1A1815" },
  "--dsw-alias-tooltip-key-bg": { light: "#464136", dark: "#FFF6E8" },
  "--dsw-alias-switch-thumb": { light: "#FFFFFF", dark: "#B8B0A0" },

  /* ---- 最近会话浮层（rail 图标悬停快速切换；自有 --cx-* 随主题双档发布）----
   * 与 menu 同料：暖白/暖墨纸面 + 发丝描边 + 大圆角，靠 alpha 面 + 投影漂浮。
   * 行悬停用暖灰、当前会话用珊瑚点标记（不改文字色，保持标题对比 ≥ AA）。 */
  "--cx-flyout-surface": { light: "#FFFDF8FA", dark: "#2A2620FA" },
  "--cx-flyout-border": { light: "#E7E1D4", dark: "#FFFFFF24" },
  "--cx-flyout-row-hover": { light: "#F1EDE4", dark: "#FFFFFF12" },
  "--cx-flyout-text": { light: "#24211C", dark: "#F2EDE2" },
  "--cx-flyout-text-dim": { light: "#6F6A5E", dark: "#A39C8F" },
  "--cx-flyout-accent": { light: "#C34E33", dark: "#F08A6B" },
  "--cx-flyout-dot": { light: "#C34E33", dark: "#F08A6B" },

  /* ---- 滚动条 ---- */
  "--dsw-alias-scrollbar-bg-l1": { light: "#D8D2C4", dark: "#4A453C" },
  "--dsw-alias-scrollbar-bg-l2": { light: "#D8D2C4", dark: "#4A453C" },
  "--dsw-alias-scrollbar-hover-l1": { light: "#BFB7A6", dark: "#5C564A" },
  "--dsw-alias-scrollbar-hover-l2": { light: "#BFB7A6", dark: "#5C564A" },

  /* ---- 回合触发条 / 设置卡片 ---- */
  "--dsw-alias-turn-trigger-bg": { light: "#F3F0E8", dark: "#232019" },
  "--dsw-alias-turn-trigger-bg-hover": { light: "#EDE9DF", dark: "#2C2820" },
  "--dsw-alias-settings-card-fill": { light: "#FFFFFF", dark: "#2A2722" },
  "--dsw-alias-settings-card-stroke": { light: "#E7E1D4", dark: "#FFFFFF24" },
};
