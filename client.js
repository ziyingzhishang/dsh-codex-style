/* ==========================================================================
 * @local/codex-style@1.11.6 — Client 工件（由 scripts/build.mjs 从 src/ 生成）
 * 本文件是构建产物：请勿直接编辑。修改 src/ 后运行 `npm run build`。
 * src-manifest: {"src/dom-contract.js":"a3a852ece8510ccf4b8818cca126b83371a3895f39b753159010975292f2e90f","src/entry.js":"f9078a98bdf3f2cc30f93f38379533d2004e860db5f8644e5cc39052f8cf7f41","src/features/composer-resize.js":"f801f300f4519dab53d7ff4723fdb65994a6ad26ba3fab20d45c528b28752d1e","src/features/panel-switch.js":"877dbfbf6db9faaab8af9619a176b72bbf9173b02be24b6207c5cd79e7b93286","src/features/session-flyout.js":"9aedf593cedd71642d00a9719ed896df6ee574498b269f788b96ff4104e91f87","src/settings/apply.js":"3f1378c1bb1f9c99edb8d681e3c36c89a1b8db02dcf13a39129ec2d61a4d413f","src/settings/copy.js":"14c8f89051614cd1f1e98a6062674d7cce6a5d5079366cb27944e6ed8f872e67","src/settings/files.js":"91b791b7cc54bd9c6ec7ff1b099205930d95503dd05f638c958280e7e56713ad","src/settings/model.js":"7a39336987255ef442c3afd720630123821c85995b3fb40acfa75cfad60d93e2","src/settings/register.js":"94b538316a08de5ff8ba4ddd8ae500728591f84c356e86aa055d8c29a23f4fd5","src/settings/ui.js":"8af35a03d1e8a886f876a7dba35f15b6e8307b28bb0d206c53fb1acffff98009","src/styles/appearance-panel.js":"30deb4acbb7da9b158ad7b7a61bfe1d6767a6de4b7dc93496445eca9242ba5c7","src/styles/composer.js":"75e2e361200ae87ef5e61dc7fdb3e7a582334ccc480376cbacfb50abcae61ee8","src/styles/conversation-card.js":"70ed32a6268b8b32f389e3d9d1eb9db90d963157a41de69e7cab68db7db97332","src/styles/fonts.js":"6f21a9823b12a6985a4cf1aa1746aa598d10123a50fe05679b2d3ba6e000499f","src/styles/panel-switch.js":"627c13dab37364a04e7b627fb77fbe1a38d8d0e51d23ef045076197f42d69c1f","src/styles/rail.js":"76cf1be7aab060706ac6c8b97a2f6a85286f8b2969b8584e8be160ee58710fd7","src/styles/session-flyout.js":"786a8a8cc79c7f11a65cf07e3c7c2c50d61c1c118980a89fdef10ce1c67eb4ef","src/styles/sidebar-levels.js":"817843ac253362b427da5d8d08b1f18eee50d0327a64b6c42415a1b50606c587","src/stylesheet.js":"b3f2c14402bde133fe2660dab6f30f1eb14eeefb04069af0f07f30678006491a","src/theme-tokens.js":"8ba386c1e47a34ba7d780284f155a7b4b1fb6a13148c8f6519fd3e047eda89f7"}
 * ========================================================================== */
window.__ModuleLoader__.load({
  id: "@local/codex-style",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    var __create = Object.create;
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __getProtoOf = Object.getPrototypeOf;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
    var __export = (target, all) => {
      for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

    // src/entry.js
    var entry_exports = {};
    __export(entry_exports, {
      createPlugin: () => createPlugin,
      plugin: () => plugin
    });
    module.exports = __toCommonJS(entry_exports);

    // src/dom-contract.js
    var SOURCE = "@local/codex-style";
    var SIDEBAR = {
      root: ".kB3qhq_root",
      collapsed: ".kB3qhq_collapsed",
      fading: ".kB3qhq_fading",
      shortcutModal: "[data-shortcut-modal]",
      windowsTitlebar: "[data-windows-titlebar]",
      topStrip: ".kB3qhq_topStrip",
      toggle: ".kB3qhq_toggle",
      iconButton: ".kB3qhq_iconButton",
      panelIcon: ".kB3qhq_panelIcon",
      railMark: ".kB3qhq_railMark",
      logoRow: ".kB3qhq_logoRow",
      brand: ".kB3qhq_brand",
      brandName: ".kB3qhq_brandName",
      newSession: ".kB3qhq_newSession",
      newSessionRow: ".kB3qhq_newSessionRow",
      railIn: ".kB3qhq_railIn",
      newSessionContent: ".kB3qhq_newSessionContent",
      newSessionLabel: ".kB3qhq_newSessionLabel",
      newSessionShortcut: ".kB3qhq_newSessionShortcut",
      scrollRegion: ".kB3qhq_scrollRegion",
      scrollArea: ".kB3qhq_scrollArea",
      scrollFade: ".kB3qhq_scrollFade",
      panelList: ".kB3qhq_panelList",
      regionArea: ".kB3qhq_regionArea",
      panelEntry: ".kB3qhq_panelEntry",
      panelEntryWide: ".kB3qhq_panelEntryWide",
      panelRow: ".kB3qhq_panelRow",
      panelTitle: ".kB3qhq_panelTitle",
      panelUnpin: ".kB3qhq_panelUnpin",
      panelGlyph: ".kB3qhq_panelGlyph",
      moreAnchor: ".kB3qhq_moreAnchor",
      footArea: ".kB3qhq_footArea",
      footerActions: ".kB3qhq_footerActions",
      settingsArea: ".kB3qhq_settingsArea"
    };
    var LEADING = {
      controls: ".xoYuoq_controls",
      iconButton: ".xoYuoq_iconButton",
      opener: "[data-sidebar-opener]"
    };
    var ACCOUNT = {
      trigger: ".hjANda_trigger",
      label: ".hjANda_label",
      avatar: ".hjANda_avatar",
      triggerRow: "._77Pn0W_triggerRow"
    };
    var INDICATOR = {
      connectionRoot: ":is([data-phase], [role='status'][aria-label])",
      connectionIcon: "span[aria-hidden='true']",
      connectionLabel: "span:not([aria-hidden])",
      updateRoot: ".G-tjAW_indicator",
      updateIcon: ".G-tjAW_icon",
      updateLabel: ".G-tjAW_indicator > span + span"
    };
    var CORDIS = {
      layer: ".sB3NaG_layer",
      footerButtons: ".sB3NaG_footerButtons",
      badge: ".sB3NaG_badge",
      badgeLabel: ".sB3NaG_badgeLabel",
      badgeCount: ".sB3NaG_badgeCount",
      hoverBadge: "[data-cordis-badge]"
    };
    var COMPOSER = {
      card: "[data-composer-card]",
      scroll: ".JZLxKW_scroll",
      input: ".JZLxKW_input"
    };
    var CONVERSATION = {
      root: "[data-conversation-session]",
      sessionAttr: "data-conversation-session"
    };
    var APPFRAME = {
      frame: ".PIRFFq_frame",
      sidebarCol: ".PIRFFq_sidebarCol",
      centerCol: ".PIRFFq_centerCol",
      mainPanel: ".PIRFFq_mainPanel",
      leadingSeat: ".PIRFFq_leadingSeat"
    };
    var MAIN_PANEL = {
      globalPanel: "data-global-panel"
    };
    var FRAME_ATTRS = {
      sidebarCollapsed: "[data-sidebar-collapsed]",
      sidebarDrawer: "[data-sidebar-drawer]",
      rightbarInstant: "[data-rightbar-instant]",
      animating: "[data-animating]",
      dragging: "[data-dragging]",
      rightbarFullscreen: "[data-rightbar-fullscreen]"
    };
    var VARS = {
      fontFamilyText: "--dsh-font-family-text",
      fontFamilyCode: "--dsh-font-family-code",
      fontFamilyTextDefault: "--dsh-font-family-text-default",
      fontFamilyCodeDefault: "--dsh-font-family-code-default",
      fontPreview: "--dsw-font",
      fontMonoPreview: "--dsw-font-mono",
      contentFontDelta: "--dsh-content-font-delta",
      /** 会话正文字号（px，宿主写在 body 内联样式上；delta 由它派生）。 */
      contentFontSize: "--dsh-content-font-size",
      /** 代码字号（px，宿主写在 body 内联样式上；markdown 代码 delta 由它派生）。 */
      codeFontSize: "--dsh-code-font-size",
      frameTopClearance: "--dsh-frame-top-clearance"
    };
    var OWN_VARS = {
      icon: "--cx-icon",
      iconDense: "--cx-icon-dense",
      fontText: "--cx-font-text",
      fontCode: "--cx-font-code",
      anchorPanelHover: "--cx-panel-hover",
      railDelta: "--cx-rail-delta",
      /** 最近会话浮层（styles/session-flyout.js 消费；值随主题载入 theme-tokens.js）。 */
      flyoutSurface: "--cx-flyout-surface",
      flyoutBorder: "--cx-flyout-border",
      flyoutRowHover: "--cx-flyout-row-hover",
      flyoutText: "--cx-flyout-text",
      flyoutTextDim: "--cx-flyout-text-dim",
      flyoutAccent: "--cx-flyout-accent",
      flyoutDot: "--cx-flyout-dot",
      /** 浮层内容内边距（结构性像素值，只在此声明一次；列表用它把滑块推到右框）。 */
      flyoutInset: "--cx-flyout-inset",
      /** 输入框上沿抓手的描件色（composer.js 消费：渐细条的实色端；拖动换品牌色）。 */
      handleColor: "--cx-handle-color",
      /**
       * 抓手的水平位置（composer.js 的 background-position 消费，行为 JS 写入）。
       * 缺省不写 ⇒ CSS 回落 center；写了就是 px 长度，药丸跟随指针（2026-12-03）。
       */
      handlePos: "--cx-handle-pos"
    };
    var OWN = {
      hot: "cx-composer-hot",
      dragging: "cx-composer-dragging",
      panelSwitch: "cx-panel-switch",
      /** 最近会话浮层（rail 图标悬停快速切换）。 */
      flyout: "cx-session-flyout",
      /** 浮层打开期间挂在 body 上：撤掉宿主 Tooltip，保证同一位置只有一层浮层。 */
      flyoutOpen: "cx-flyout-open",
      /** 外观设置面板根（settings.section 与 plugins.bundle.config 共用同一视图）。 */
      settings: "cx-settings",
      /** 左下角（账户所在地上方）的外观设置入口按钮。 */
      settingsEntry: "cx-appearance-entry",
      /** 侧栏左上角自定义 logo 的 img（注册到 sidebar.brand.mark）。 */
      brandImage: "cx-brand-image"
    };
    var STORAGE_KEYS = {
      composerHeight: "cx-composer-height",
      /** 多卡片槽位键前缀：`<prefix><slot>`（CR-5，2026-11-27）。 */
      composerHeightSlot: "cx-composer-height-slot-",
      /** 外观设置（logo / 字体 / 字号；损坏或缺失即回默认，不阻断插件）。 */
      appearance: "cx-appearance-settings"
    };

    // src/theme-tokens.js
    var TOKENS = {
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
      "--dsw-alias-settings-card-stroke": { light: "#E7E1D4", dark: "#FFFFFF24" }
    };

    // src/stylesheet.js
    function insertStylesheet(css) {
      if (typeof document === "undefined") return function() {
      };
      const el = document.createElement("style");
      el.setAttribute("data-plugin", SOURCE);
      el.textContent = css;
      document.head.appendChild(el);
      return function() {
        el.remove();
      };
    }
    __name(insertStylesheet, "insertStylesheet");

    // src/styles/rail.js
    function railGate() {
      return "html:not(" + SIDEBAR.windowsTitlebar + ") " + SIDEBAR.root + ":not(" + SIDEBAR.shortcutModal + "):has(> " + SIDEBAR.scrollRegion + " > " + SIDEBAR.scrollArea + " > " + SIDEBAR.panelList + ")";
    }
    __name(railGate, "railGate");
    function railCss() {
      const gate = railGate();
      const conn = ACCOUNT.triggerRow + " > " + INDICATOR.connectionRoot;
      const tipHostGated = [SIDEBAR.panelRow, SIDEBAR.moreAnchor];
      const tipAll = tipHostGated.concat([CORDIS.hoverBadge, conn, "." + OWN.settingsEntry]);
      const tipAnchorSel = tipAll.map((s) => "& " + s + ":hover").join(", ");
      const tipAfterSel = tipAll.map((s) => "& " + s + ":hover::after").join(", ");
      const tipSuppressSel = tipHostGated.map((s) => "&" + SIDEBAR.collapsed + ":not(" + SIDEBAR.fading + ") " + s + ":hover::after").join(", ");
      return [
        "/* ===== @local/codex-style \xB7 Codex \u5F0F\u56FE\u6807\u8F68\uFF08\u5355\u95E8\u63A7\u7ED3\u6784\u7B7E\u540D\u81EA\u68C0\uFF0C\u5931\u914D\u81EA\u52A8\u6574\u4F53\u56DE\u9000\uFF09 ===== */",
        // 轨内容纵向接力关键帧（单行形式：嵌套展开器按整行跳过 @keyframes）
        "@keyframes cx-rail-settle { to { transform: translateY(var(--cx-rail-delta, 42px)); } }",
        "@keyframes cx-rail-rise { from { transform: translateY(var(--cx-rail-delta, 42px)); } }",
        "@keyframes cx-rail-chip-in { from { opacity: 0; } }",
        "@keyframes cx-rail-chip-out { from { opacity: 0; transform: translateY(var(--cx-rail-delta, 42px)); } }",
        "@supports selector(:has(*)) and selector(&) {",
        "@media (min-width: 768px) {",
        gate + " {",
        // ---- root 两列网格 ----
        // --cx-rail-delta：宽态↔收起态图标轨的纵向位移（42px，推导见下方收起块）
        // position: relative：折叠开关（absolute）的包含块。用 root 而不是 topStrip，
        // 因为 topStrip 的盒子在两态不同（宽态 margin-top -6px / margin-right -8px，
        // 收齐态 margin 0）——挂在 topStrip 上会让芯片几何随盒子跳 6~8px。
        "  display: grid; grid-template-columns: 56px minmax(0, 1fr); grid-template-rows: auto auto minmax(0, 1fr) auto; padding: 6px 8px 6px 0; position: relative; --cx-icon: 24px; --cx-icon-dense: 20px; --cx-rail-delta: 42px;",
        "  & > * { grid-column: 2; }",
        "  & > " + SIDEBAR.topStrip + " { grid-column: 1 / -1; grid-row: 1; }",
        // ---- 折叠开关运动学（2026-12-02 用户反馈：展开时开关先"穿"到 chrome 线
        // 最左、再跟着宽度动画滑回展开位）------------------------------------------
        // 根因（实机几何取证，非猜测）：开关在 darwin 挂在 topStrip 里，宿主用
        // 常规流排版——宽态 `justify-content:flex-end`（右上角），收起态靠本插件
        // 的 padding-top 让位（轨顶 chrome 带下方）。两态的**位置来源完全不同**
        // （一个是 flex 右对齐、一个由 padding 撑出），而 topStrip 自身没有过渡：
        // 展开瞬间 topStrip 换回宽态布局 ⇒ 开关在一帧内被搬到「56px 宽条带的右端
        // = 窗口 chrome 线的最左」（x≈28、y≈11、28×28），随后只有 sidebar 宽度在
        // 动画，右对齐的开关被"带着"滑到 x≈244 —— 读起来就是「先穿出限制回到最
        // 左侧，再跟随动画回到展开位」。收起方向对称：过渡期 .fading 仍是宽态几何，
        // settle 换轨布局时开关再跳一次（该方向被 .fading>* 的淡出掩住，故用户只
        // 报展开方向）。
        //
        // 修法：开关脱离 topStrip 的常规流（absolute），两态几何**由本插件显式
        // 声明**并对同一组属性（top / right / width / height / transform）声明过渡。
        // 于是：
        //   · 展开方向的起点 = 收起态芯片的真实几何（轨顶 x8、y54、40×36），
        //     终点 = 宿主右上角（x244、y11、28×28）——首帧不再跳；
        //   · 横向仍随 sidebar 宽度动画滑动（right 锚在条带右缘），纵向与尺寸走
        //     同一条 300ms 曲线，开关沿"右下→左上"的对角收敛，不经过红绿灯带
        //     （轨迹自检：t=0.1 时 y≈46 > 灯带下沿 30）；
        //   · 收起方向把 .fading 也钉成芯片几何 ⇒ settle 换轨时零位移（终点连续）。
        // 两态稳态几何与改动前逐像素一致（244,11,28×28 / 8,54,40×36，smoke 锁）。
        // 平台签名用结构等价 `:has(> topStrip)`（topStrip 仅 darwin 桌面挂载）。
        "  & > " + SIDEBAR.topStrip + " > " + SIDEBAR.toggle + " { position: absolute; top: 11px; right: 12px; width: 28px; height: 28px; transition: top var(--ds-transition-duration-slow) var(--ds-ease-in-out), right var(--ds-transition-duration-slow) var(--ds-ease-in-out), width var(--ds-transition-duration-slow) var(--ds-ease-in-out), height var(--ds-transition-duration-slow) var(--ds-ease-in-out), transform var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
        // 轨顶：logo（仅图标）+ 折叠按钮竖排
        "  & > " + SIDEBAR.logoRow + " { grid-column: 1; grid-row: 2; flex-direction: column; justify-content: flex-start; align-items: center; height: auto; gap: 4px; margin: 0; padding: 8px 0 4px; overflow: visible; }",
        "  & " + SIDEBAR.brandName + " { display: none; }",
        "  & " + SIDEBAR.brand + " { padding: 0; margin: 0; }",
        // 新会话按钮包在 newSessionRow 行容器内（按钮不是 root 的直接子项），
        // 网格定位必须挂行容器——此前挂在按钮上是死选择器（2026-11-28 修正）
        "  & > " + SIDEBAR.newSessionRow + " { grid-column: 2; grid-row: 2; }",
        "  & > " + SIDEBAR.scrollRegion + " { grid-column: 1 / -1; grid-row: 3; min-height: 0; margin-top: 0; }",
        "  & " + SIDEBAR.scrollFade + " { display: none; }",
        // ---- scrollArea 改写为“轨 | 内容”两列，取消共享滚动 ----
        "  & " + SIDEBAR.scrollArea + " { grid-template-columns: 56px minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); overflow: visible; margin: 0; align-content: stretch; }",
        "  & " + SIDEBAR.scrollArea + "::before, & " + SIDEBAR.scrollArea + "::after { display: none; }",
        // 轨身：入口芯片列，纵向自滚
        "  & " + SIDEBAR.scrollArea + " > " + SIDEBAR.panelList + " { grid-area: 1 / 1 / 2 / 2; min-height: 0; align-items: center; gap: 4px; margin: 0; padding: 8px 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }",
        "  & " + SIDEBAR.scrollArea + " > " + SIDEBAR.panelList + "::-webkit-scrollbar { width: 0; }",
        // 内容栏：工作区独立滚动
        "  & " + SIDEBAR.scrollArea + " > " + SIDEBAR.regionArea + " { grid-area: 1 / 2 / 2 / 3; min-height: 0; overflow-y: auto; overflow-x: hidden; padding-left: 8px; }",
        // ---- 两级收起（2026-11-27）：收起=只收工作区，图标轨常驻（仿 Codex）----
        // 收起动画连续化（2026-11-28 用户反馈"图标先消失又滑入、跃变严重"）：
        // 宿主原生收起是两段式——0..150ms 冻结宽态布局整体淡出（.fading>* 的
        // opacity 0），settle 时换轨布局、再从 translateX(49px) 滑入 150ms（.railIn
        // 动画）。本插件双层布局里图标轨在宽态/收起态**同在 56px 左列**（芯片恒在
        // x8..48），只有纵向节奏因「鲸鱼芯片 + 新会话芯片」叠入轨顶而整体下移 42px
        // ——照搬宿主两段式就会被读成"图标先消失、又滑进侧栏"。此处改为单段连续：
        //   1) 过渡期（.fading）保持宽态 grid 布局：工作区溶解、轨图标/鲸鱼全程不透明；
        //   2) 图标轨在过渡期内 translateY(+42px) 滑到轨位（150ms，与淡出同窗），
        //      settle 换布局时图标已在轨位 → 布局切换天然不可见；新会话芯片在
        //      settle 淡入（120ms），此时图标已让出它的位置，不会互相穿越；
        //   3) 中和宿主 .railIn 的 translateX(49px) 滑入（没动过的东西不该再飞一次）；
        //   4) 展开方向对称（宽态 cx-rail-rise：+42px → 0，从收起位滑回）。
        // 42px 推导（两态布局常量，--cx-rail-delta）：收起 6 + 88（顶带 48 让位 +
        // 36 芯片 + 4）+ 48（新会话行）= 142 起排；宽态 6 + 46（宿主顶带 52px − 6px
        // 上负边距）+ 48（行 2）= 100 起排 ⇒ 差 42px。
        //
        // 2026-11-28 顶带让位修正（用户反馈：折叠开关与 Logo 穿透红绿灯档）。
        // 窗体顶带事实（lib/main.js trafficLightPosition {x:16,y:18} + AppFrame
        // 自述 "traffic lights to x 68"）：三灯 12px 圆、8px 间距占 x16..68、
        // y18..30（灯心 y=24），OS 绘制永远压在网页之上——轨内容必须让到
        // --dsh-frame-top-clearance（AppFrame 常驻发布 48px）之下。
        // 折叠开关不在轨内：窗口 chrome 档 shell.leading 原生座承担（x88、灯心
        // 中线）；轨顶只留品牌鲸鱼（宿主「logo 即开关」惯例，悬停不换面）。
        // 收起态 root 改 flex 纵排：单列 56px 轨，DOM 序即视觉序，不再硬绑行号。
        //
        // 底色过渡（2026-11-28 用户反馈"折叠后 sidebar 与会话区有明显色差"）：
        // 收起态 root 铺 --dsw-alias-bg-base（= 会话卡填充），与侧栏默认
        // --dsw-specific-sidebar-fill 之间做 background-color 过渡；展开即回落到
        // 宿主 darwin 透明地表（tint 叠 vibrancy），恢复原底色。
        "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") { width: 56px !important; background: var(--dsw-alias-bg-base); transition: width var(--ds-transition-duration-slow) var(--ds-ease-in-out), background-color var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
        // 过渡期：轨永久元素不淡出（覆盖宿主 .fading > * 的整体淡出——它把"本该
        // 留在原地"的图标和鲸鱼一起抹掉）；工作区（regionArea）自行溶解 150ms
        "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") > " + SIDEBAR.logoRow + ", &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") > " + SIDEBAR.scrollRegion + ", &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") > " + SIDEBAR.footArea + " { opacity: 1; transition: none; }",
        "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") " + SIDEBAR.regionArea + " { opacity: 0; transition: opacity 150ms var(--ds-ease-in-out); }",
        // 终态：轨道布局（flex 纵排 + 56px 钉宽，宽度过渡 280→56 期间轨内容不横移）
        "  &" + SIDEBAR.collapsed + " { display: flex; flex-direction: column; padding: 6px 0; }",
        "  &" + SIDEBAR.collapsed + " > * { width: 56px; }",
        // darwin 窗体顶带让位。平台范围用结构等价锁定：topStrip 仅 darwin 桌面
        // 挂载（SidebarRoot: darwinDesktop && topStrip）⇒ :has(> topStrip) 即
        // 平台签名。注意：html[...] & 前缀不能用在这里——本门控以 html 开头，
        // 组合会成 html… html… 永不匹配（v1.10.1 陷阱同款；smoke 有回归锁）。
        // 终态：顶带 48px 让位 + 开关鲸鱼芯片（40×36；24px 鲸居中 → 恒在 y60..84）。
        // 鲸面钉死（悬停不换面）：展开图标在窗口 chrome 档，轨顶恒为 logo。
        // 收起态顶带：高度 = 窗口 chrome 让位 + 芯片高 + 4px 呼吸（原为
        // padding-top 撑高，芯片是常规流子项；改成 absolute 后必须显式声明高度，
        // 否则顶带塌成 0 会把轨顶后续行顶上来）。全屏（clearance→0）自动退化为 40px。
        "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.topStrip + " { margin: 0; height: calc(var(" + VARS.frameTopClearance + ", 48px) + 40px); padding: 0; }",
        // 芯片几何（收起稳态 + 收起过渡期共用：settle 换轨时零位移，见上方运动学注释）
        "  &:has(> " + SIDEBAR.topStrip + "):is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") > " + SIDEBAR.topStrip + " > " + SIDEBAR.toggle + " { top: calc(6px + var(" + VARS.frameTopClearance + ", 48px)); right: 8px; width: 40px; height: 36px; transform: none; border-radius: 10px; }",
        "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.topStrip + " " + SIDEBAR.panelIcon + " { display: none; }",
        "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.topStrip + " " + SIDEBAR.railMark + " { display: inline-flex; }",
        // 鲸鱼像素接力：宽态鲸在 logoRow（y60..84），终态顶带芯片同像素 → 换手不可见
        "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.logoRow + " { display: none; }",
        // 新会话芯片：行容器入轨（按钮不是 root 直接子项，定位挂行容器），
        // 按钮收 40×36 图标芯片（此前规则挂按钮上是死选择器，芯片溢出到会话区）
        "  &" + SIDEBAR.collapsed + " > " + SIDEBAR.newSessionRow + " { margin: 4px auto 8px; justify-content: center; align-items: center; gap: 4px; }",
        "  &" + SIDEBAR.collapsed + " " + SIDEBAR.newSession + " { width: 40px; height: 36px; margin: 0; padding: 0; gap: 0; border-radius: 10px; }",
        "  &" + SIDEBAR.collapsed + " " + SIDEBAR.newSession + " svg { width: var(--cx-icon); height: var(--cx-icon); flex: none; }",
        "  &" + SIDEBAR.collapsed + " " + SIDEBAR.newSessionLabel + ", &" + SIDEBAR.collapsed + " " + SIDEBAR.newSessionShortcut + " { display: none; }",
        "  &" + SIDEBAR.collapsed + " " + SIDEBAR.scrollArea + " { grid-template-columns: 56px 0; }",
        "  &" + SIDEBAR.collapsed + " " + SIDEBAR.regionArea + " { display: none; }",
        // ---- 轨内容纵向接力（替代宿主淡出+滑入，2026-11-28）----
        // 收起过渡期：图标轨从宽态位滑到轨位（+42px，150ms 与工作区溶解同窗）；
        // settle 时新会话芯片淡入（.railIn 仅实时收起挂载，冷启动收起态不播）；
        // 宿主 railIn 的 translateX(49px) 滑入全部中和
        "  &" + SIDEBAR.railIn + " " + SIDEBAR.panelList + ", &" + SIDEBAR.railIn + " " + SIDEBAR.regionArea + ", &" + SIDEBAR.railIn + " " + SIDEBAR.footArea + ", &" + SIDEBAR.railIn + " " + SIDEBAR.iconButton + ", &" + SIDEBAR.railIn + " " + SIDEBAR.newSession + " { animation: none; }",
        "  &.fading " + SIDEBAR.panelList + " { animation: cx-rail-settle 150ms var(--ds-ease-in-out) both; }",
        "  &" + SIDEBAR.railIn + " > " + SIDEBAR.newSessionRow + " { animation: cx-rail-chip-in 120ms var(--ds-ease-in-out) both; }",
        // 展开方向（宽态）：图标从收起位（+42px）滑回宽态位；新会话按钮淡入并上滑归位
        "  &:not(" + SIDEBAR.collapsed + "):not(" + SIDEBAR.fading + ") " + SIDEBAR.panelList + " { animation: cx-rail-rise 150ms var(--ds-ease-in-out) both; }",
        "  &:not(" + SIDEBAR.collapsed + "):not(" + SIDEBAR.fading + ") > " + SIDEBAR.newSessionRow + " { animation: cx-rail-chip-out 150ms var(--ds-ease-in-out) both; }",
        // 减动效偏好：过渡与接力动画全部关掉（宿主 prefers-reduced-motion 同款处理）
        "  @media (prefers-reduced-motion: reduce) {",
        "    &, & > " + SIDEBAR.scrollRegion + ", & > " + SIDEBAR.newSessionRow + ", & > " + SIDEBAR.logoRow + ", & > " + SIDEBAR.footArea + ", & " + SIDEBAR.panelList + ", & " + SIDEBAR.regionArea + ", & > " + SIDEBAR.topStrip + " > " + SIDEBAR.toggle + " { transition: none !important; animation: none !important; }",
        "  }",
        // 轨不另铺「第三种底色」：展开态沿用宿主透明地表（tint 叠 vibrancy），
        // 收起态与内容列统一为 bg-base（见上方收起块）——层级表达交给交互态
        // token 与悬停浮层（2026-11-26 会诊 F2 的"统一地表"契约仍成立）。
        // ---- 入口：panelEntry 即 40\u00d736 图标芯片 ----
        "  & " + SIDEBAR.panelEntry + " { width: 40px; height: 36px; flex: none; margin: 0 auto; padding: 0; border: none; border-radius: 10px; display: flex; align-items: center; justify-content: center; position: relative; background-clip: initial; }",
        "  & " + SIDEBAR.panelEntryWide + " > :first-child { flex: none; }",
        "  & " + SIDEBAR.panelRow + " { width: 100%; height: 100%; min-height: 0; margin: 0; padding: 0; border: none; border-radius: 10px; justify-content: center; background: transparent; }",
        "  & " + SIDEBAR.panelTitle + " { display: none; }",
        // unpin 命中盒 24×24（WCAG 2.5.8 最小指针目标），图标仍 12px
        "  & " + SIDEBAR.panelUnpin + " { top: -4px; right: -4px; width: 24px; height: 24px; }",
        "  & " + SIDEBAR.moreAnchor + " { width: 40px; height: 36px; margin: 0 auto; display: flex; align-items: center; justify-content: center; }",
        // 入口较多时自动加密（32px 高 = 24px 图标 + 上下各 4px，M3 密集比例）
        "  & " + SIDEBAR.panelList + ":has(> :nth-child(9)) " + SIDEBAR.panelEntry + ", & " + SIDEBAR.panelList + ":has(> :nth-child(9)) " + SIDEBAR.moreAnchor + " { height: 32px; }",
        // ---- 图标尺寸分级（UI 行业规范取值，见 smoke 断言）----
        // 主导航轨 = 24px：Material 系统图标标准 24dp（20dp 仅密集桌面变体）、
        // Lucide/Feather 原生 24×24 画布、Fluent 主导航 24px；
        // 标题栏 28×28 小按钮 = 20px（Material 密集桌面变体，四边 4px）；
        // 取消固定角标 = 12px（24 网格半格）。
        // 高分/低分屏适配：全部取整数尺寸且 24 网格 1:1——2px 描边在 1×/1.5×/2×
        // 屏上的设备像素均为整数（24→24/36/48，描边 2→2/3/4），低分屏不发虚、
        // 高分屏矢量天然清晰；另对低分屏位图做锐化补偿。
        "  & > " + SIDEBAR.logoRow + " svg, & > " + SIDEBAR.logoRow + " img, & " + SIDEBAR.panelList + " svg, & " + SIDEBAR.panelList + " img, & > " + SIDEBAR.footArea + " svg, & > " + SIDEBAR.footArea + " img { width: var(--cx-icon); height: var(--cx-icon); flex: none; }",
        "  & > " + SIDEBAR.topStrip + " svg { width: var(--cx-icon-dense); height: var(--cx-icon-dense); flex: none; }",
        // 鲸鱼品牌标识恒 24px（品牌画布规范），不随密集按钮图标 20px 缩
        "  & > " + SIDEBAR.topStrip + " " + SIDEBAR.railMark + " svg, & > " + SIDEBAR.topStrip + " " + SIDEBAR.railMark + " img { width: var(--cx-icon); height: var(--cx-icon); flex: none; }",
        "  & " + SIDEBAR.panelGlyph + " { width: var(--cx-icon); height: var(--cx-icon); display: inline-flex; align-items: center; justify-content: center; flex: none; }",
        "  & " + SIDEBAR.panelEntry + " " + SIDEBAR.panelUnpin + " svg { width: calc(var(--cx-icon) / 2); height: calc(var(--cx-icon) / 2); }",
        "  & " + ACCOUNT.avatar + " { width: var(--cx-icon); height: var(--cx-icon); border-radius: 50%; overflow: hidden; flex: none; }",
        // 低分屏（≤1.5×）位图补偿：缩放位图按对比度优化渲染，避免软糊
        "  @media (max-resolution: 1.5dppx) {",
        "    & > " + SIDEBAR.logoRow + " img, & " + SIDEBAR.panelList + " img, & > " + SIDEBAR.footArea + " img { image-rendering: -webkit-optimize-contrast; }",
        "  }",
        // ---- 悬停名称浮层（文本取真实 aria-label）----
        // 排版对齐宿主 12px/18px 行盒节奏（此前 1.4→16.8px 非整数行盒），
        // padding/margin 对齐 4dp 网格（2026-11-26 会诊）。
        //
        // 【双浮层修正 2026-11-27】宿主对轨内按钮自带 Tooltip（已安装 asar 实测）：
        //  · panelEntry 内 panelRow / moreAnchor：Tooltip{delayMs:500, disabled:wide}
        //    → 展开态（宿主 wide=true，本布局 = 未收起）禁用、收起稳态启用；
        //  · 升级指示器与账户触发器：Tooltip 常开（side:top）→ 插件不再自绘；
        //  · 连接指示器与 Cordis 徽章：宿主无 Tooltip → 插件自绘是唯一浮层。
        // 于是浮层分两组；收起稳态另补一条 content:none 撤掉 hostGated 那组，
        // 做到「任何状态下同一元素只有一层浮层」。
        "  @supports (anchor-name: --cx-panel-hover) {",
        "    " + tipAnchorSel + " { anchor-name: --cx-panel-hover; }",
        "    " + tipAfterSel + " { content: attr(aria-label); position: fixed; position-anchor: --cx-panel-hover; position-area: right; margin-left: 8px; white-space: nowrap; pointer-events: none; z-index: 80; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-tooltip-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
        "  }",
        "  @supports not (anchor-name: --cx-panel-hover) {",
        "    " + tipAfterSel + " { content: attr(aria-label); position: absolute; left: calc(100% + 8px); top: 50%; transform: translateY(-50%); white-space: nowrap; pointer-events: none; z-index: 80; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-tooltip-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
        "  }",
        // 收起稳态：宿主 Tooltip 启用 → 撤掉插件自绘（transition 期 .fading 不撤，
        // 那一段宿主 wide 仍为 true，插件浮层仍是唯一来源，避免闪断）
        "  " + tipSuppressSel + " { content: none; }",
        // ---- 轨底：全部按钮收进左轨 56px 列并竖排（操作按钮在上、账户头像在最底）----
        "  & > " + SIDEBAR.footArea + " { grid-column: 1; grid-row: 4; width: 56px; flex-direction: column; align-items: center; gap: 4px; }",
        "  & > " + SIDEBAR.footArea + " > " + SIDEBAR.footerActions + " { flex-direction: column; align-items: center; gap: 4px; width: 100%; min-width: 0; padding: 0; display: flex; }",
        "  & > " + SIDEBAR.footArea + " > " + SIDEBAR.settingsArea + " { width: 56px; flex: none; display: flex; align-items: center; justify-content: center; overflow: visible; }",
        // Cordis 插件面板按钮（sidebar.footer.action 占位）：仿其折叠导轨形态，收为图标芯片
        "  & " + CORDIS.layer + " { width: 100%; display: flex; justify-content: center; }",
        "  & " + CORDIS.footerButtons + " { flex-direction: column; align-items: center; gap: 4px; }",
        "  & " + CORDIS.badge + " { width: 40px; height: 36px; margin: 0; padding: 0; gap: 0; border-radius: 10px; display: flex; align-items: center; justify-content: center; position: relative; }",
        "  & " + CORDIS.badgeLabel + " { display: none; }",
        "  & " + CORDIS.badgeCount + " { position: absolute; top: 2px; right: 4px; margin: 0; font-size: 11px; line-height: 15px; }",
        // 触发器定宽 40px 后在 56px 轨内需自动边距居中（否则块级默认左贴 = 头像偏左）
        "  & " + ACCOUNT.trigger + " { width: 40px; height: 36px; margin: 0 auto; padding: 0; display: flex; align-items: center; justify-content: center; border-radius: 10px; position: relative; }",
        "  & " + ACCOUNT.label + " { display: none; }",
        // ---- 账户行竖排：升级/连接指示器叠在头像上方（不再与头像挤在同一行）----
        // 上游账户行是横向 flex（头像+连接指示器+升级指示器同排），56px 轨内必挤爆；
        // column-reverse 将 DOM 序 [头像,连接,升级] 反排为视觉序 [升级,连接,头像]，
        // 头像恒在轨底、状态芯片依次叠在其上方。
        // 【已知取舍·WCAG 1.3.2/2.4.3】视觉序与 DOM/焦点序相反（键盘 Tab 自头像
        // 向上走）。换取「头像恒在轨底」的设计硬需求；状态芯片为纯展示指示器、
        // 文案由 aria-label 承载，视觉信息不依赖阅读顺序，可感影响有限（2026-11-26
        // 会诊记录在案；若后续要合规，需推动上游调整 DOM 序）。
        "  & " + ACCOUNT.triggerRow + " { flex-direction: column-reverse; align-items: center; gap: 4px; width: 100%; margin: 0; }",
        // 升级指示器收为 40×36 图标芯片：默认只显图标、不显文字（悬停 Tooltip 显示详情）
        "  & " + INDICATOR.updateRoot + " { width: 40px; height: 36px; padding: 0; margin: 0; border-radius: 10px; display: flex; align-items: center; justify-content: center; grid-template-columns: none; }",
        "  & " + INDICATOR.updateIcon + " { width: var(--cx-icon); height: var(--cx-icon); display: flex; align-items: center; justify-content: center; }",
        "  & " + INDICATOR.updateLabel + " { display: none; }",
        // 连接指示器同规处理。锚点是通用状态属性，作用域必须收窄到账户行直接
        // 子级（conn）——否则会误伤页面别处的 [data-phase]/[role=status] 元素。
        // 修正前（v1.10.5）这里挂的是上游构建哈希类名，在已安装 asar 中 0 命中，
        // 三条规则静默失效 ⇒ 宿主 ~110px 文案 pill 塞进 56px 轨列被裁。
        // 实机 A/B（真 Chromium + 真宿主 CSS，2026-11-27）：
        //   修前：pill 156×28、x=-50（左溢出轨外）、文案可见、账户行 scrollWidth 106>56；
        //   修后：40×36、x=8（轨内居中）、文案 display:none、scrollWidth 56==56。
        "  & " + conn + " { width: 40px; height: 36px; padding: 0; margin: 0; border-radius: 10px; display: flex; align-items: center; justify-content: center; }",
        "  & " + conn + " > " + INDICATOR.connectionIcon + " { width: var(--cx-icon); height: var(--cx-icon); display: flex; align-items: center; justify-content: center; }",
        "  & " + conn + " > " + INDICATOR.connectionLabel + " { display: none; }",
        // 账户触发器悬停浮层交给宿主：宿主 settings trigger 的 Tooltip 常开
        // （label=trigger），插件自绘一层就会出现双浮层（2026-11-27 修正）。
        // 账户名在设置面板内可见；轨内只保留头像（A.label 仍隐藏）。
        "}",
        "}",
        "}"
      ].join("\n");
    }
    __name(railCss, "railCss");

    // src/styles/fonts.js
    function fontCss() {
      return [
        "/* ===== @local/codex-style \xB7 \u5B57\u4F53\u6808\uFF08\u897F\u6587/\u4E2D\u6587\u914D\u5BF9 \xB7 \u8BBE\u7F6E\u4F18\u5148\uFF09 ===== */",
        "body {",
        "  /* \u9ED8\u8BA4\u914D\u5BF9\u6808\uFF1A\u897F\u6587\u5728\u524D\uFF08SF Pro / Segoe UI\uFF09\uFF0C\u4E2D\u6587\u5728\u540E\uFF08\u82F9\u65B9 / \u96C5\u9ED1\uFF09 */",
        "  --cx-font-text: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif;",
        "  --cx-font-code: 'SF Mono', ui-monospace, 'JetBrains Mono', 'Fira Code', Menlo, Consolas, 'Liberation Mono', Courier, 'PingFang SC', 'Microsoft YaHei';",
        "  /* \u5E94\u7528\u9ED8\u8BA4\u6808\u91CD\u5B9A\u5411\u5230\u914D\u5BF9\u6808\uFF08\u6B63\u6587/\u4EE3\u7801\u5408\u6210\u53D8\u91CF\u968F\u4E4B\u9075\u5FAA\uFF09 */",
        "  --dsh-font-family-text-default: var(--cx-font-text);",
        "  --dsh-font-family-code-default: var(--cx-font-code);",
        "  /* \u6587\u4EF6/\u6587\u6863\u9884\u89C8\u7F3A\u5931\u53D8\u91CF\u8865\u9F50\uFF1A\u8BBE\u7F6E\uFF08--dsh-font-family-*\uFF09\u4F18\u5148\uFF0C\u515C\u5E95\u914D\u5BF9\u6808 */",
        "  --dsw-font: var(--dsh-font-family-text, var(--cx-font-text)), var(--cx-font-text);",
        "  --dsw-font-mono: var(--dsh-font-family-code, var(--cx-font-code)), var(--cx-font-code);",
        "}"
      ].join("\n");
    }
    __name(fontCss, "fontCss");

    // src/styles/composer.js
    var HANDLE = { width: 64, taper: "20%", inset: 12 };
    function composerCss() {
      const gate = COMPOSER.card + ":has(" + COMPOSER.scroll + " " + COMPOSER.input + ")";
      const minH = "calc(3 * (24px + var(--dsh-content-font-delta, 0px)) + 12px)";
      return [
        "/* ===== @local/codex-style \xB7 \u8F93\u5165\u6846 3 \u884C\u9ED8\u8BA4 + \u4E0A\u6CBF\u62D6\u62FD + 40vh \u5C01\u9876\uFF08\u5355\u95E8\u63A7\u5D4C\u5957\uFF09 ===== */",
        // 探测组合（arch-6）：:has() 与 CSS 嵌套（selector(&)）都可用才生效——
        // 只探 :has() 会让 Safari 15.4-17.1 等「有 :has 无嵌套」引擎半生效错乱。
        "@supports selector(:has(*)) and selector(&) {",
        gate + " {",
        "  & " + COMPOSER.scroll + " { min-height: " + minH + "; max-height: min(40vh, 480px); }",
        "  & " + COMPOSER.input + " { min-height: " + minH + "; }",
        // 隐藏式把手（M3 drag handle 家族的 4px 细条，2026-12-03 会诊改版）：
        // 12px 上沿热区全宽命中不变（含卡片外 6px，WCAG 2.5.8 向 24px 目标靠拢），
        // 可见部分改为 **跟随指针** 的 64×4px 渐细条（几何常量见文件头 HANDLE）——
        //  ① 长度 64px：M3 规范药丸为 32×4，用户两轮反馈「改长一些」后定版 2×；
        //     离卡片两侧圆角弧线 ≥ 数十 px，不会悬空出轮廓；整数尺寸，DSF1/2 同锐利。
        //  ② 两端渐细 20%（≈13px 线性渐变）替代 border-radius：圆角药丸需要
        //     三图层拼接（左右半圆帽 + 中段矩形），而渐变单层即可；且旧版
        //     padding + background-clip: content-box 的内缩取整会把圆角吃成直角
        //     （2026-11-26 会诊实渲复现），渐变不存在这条退化路径。
        //  ③ 位置走 --cx-handle-pos（行为 JS 每个指针位置写一次，值 = 药丸左缘 px）：
        //     background-position 的 X 分量直接吃这个变量，缺省回落 center——
        //     无指针事件（键盘/触屏首帧/静态截帧）时仍居中，不会跑到卡片外。
        //  ④ 颜色走 --cx-handle-color 自定义属性：悬停/拖动切换只需换一个变量，
        //     不与 background-image 的几何规则纠缠（拖动品牌色不改变形状）。
        // 渐变两端用 transparent 到实色：Chromium 的渐变插值按预乘 alpha，
        // 不会出现向黑色的灰边。
        "  &::before { content: ''; position: absolute; left: 0; right: 0; top: -6px; height: 12px; box-sizing: border-box; background-image: linear-gradient(90deg, transparent 0, var(" + OWN_VARS.handleColor + ") " + HANDLE.taper + ", var(" + OWN_VARS.handleColor + ") " + (100 - parseFloat(HANDLE.taper)) + "%, transparent 100%); background-size: " + HANDLE.width + "px 4px; background-repeat: no-repeat; background-position: var(" + OWN_VARS.handlePos + ", center) 4px; " + OWN_VARS.handleColor + ": color-mix(in srgb, var(--dsw-alias-label-tertiary) 40%, transparent); opacity: 0; transition: opacity 120ms ease; pointer-events: auto; cursor: ns-resize; }",
        "  &." + OWN.hot + "::before, &." + OWN.dragging + "::before { opacity: 1; }",
        "  &." + OWN.dragging + "::before { " + OWN_VARS.handleColor + ": var(--dsw-alias-state-business-primary); }",
        // 拖动期间锁光标与选区：范围收窄到卡片子树（2026-11-26 会诊 CR-2——旧版
        // html.cls + * 后代选择器对全文档样式失效，1200 行 transcript 下恰落拖拽
        // 首帧）。类改由 JS 挂在卡片上，失效范围 = 卡片 ~30 个元素；拖出卡片范围
        // 的光标形态由指针捕获语义承担（实测偏差如可见，可回退 html 单层无 * 规则）。
        // user-select 仅兜底（onDown 已 preventDefault 取消拖选默认行为）。
        "  &." + OWN.dragging + ", &." + OWN.dragging + " * { cursor: ns-resize !important; user-select: none !important; }",
        "}",
        "}"
      ].join("\n");
    }
    __name(composerCss, "composerCss");

    // src/styles/conversation-card.js
    function cardCss() {
      const gate = APPFRAME.frame + ":has(> " + APPFRAME.centerCol + " > " + APPFRAME.mainPanel + ")";
      return [
        "/* ===== @local/codex-style \xB7 \u4F1A\u8BDD\u533A\u5185\u5BB9\u5361\uFF08\u96F6\u5916\u8FB9\u8DDD\u8D34\u8FB9\uFF0C\u5355\u95E8\u63A7\uFF0C\u5931\u914D\u56DE\u9000\uFF09 ===== */",
        "@supports selector(:has(*)) and selector(&) {",
        gate + " {",
        // centerCol = 地表衬垫：只在圆角弧口露出地表材质（无外边距/内边距）
        // 收起态（2026-11-28 用户反馈"折叠后 sidebar 与会话区有明显色差"）：地表与
        // 会话卡统一为 bg-base，并做 background-color 过渡（展开回落地表原色）；
        // darwin 规则同特异性前缀，避免被下面的 tint 规则盖掉
        "  & > " + APPFRAME.centerCol + " { background: var(--dsw-specific-sidebar-fill); transition: background-color var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
        "  &" + FRAME_ATTRS.sidebarCollapsed + " > " + APPFRAME.centerCol + " { background: var(--dsw-alias-bg-base); }",
        "  html[data-platform=darwin] &" + FRAME_ATTRS.sidebarCollapsed + " > " + APPFRAME.centerCol + " { background: var(--dsw-alias-bg-base); }",
        // mainPanel = 卡本体：零外边距全面贴边，靠侧栏一侧两角 16px 圆角
        "  & > " + APPFRAME.centerCol + " > " + APPFRAME.mainPanel + " { background: var(--dsw-alias-bg-base); border-radius: 16px 0 0 16px; }",
        // darwin：弧口露出的地表与侧栏同一暖玻璃材质（tint），地表一体
        "  html[data-platform=darwin] & > " + APPFRAME.centerCol + " { background: var(--dsw-specific-sidebar-tint); }",
        "  @media (prefers-reduced-motion: reduce) {",
        "    & > " + APPFRAME.centerCol + " { transition: none; }",
        "  }",
        "}",
        "}"
      ].join("\n");
    }
    __name(cardCss, "cardCss");

    // src/styles/sidebar-levels.js
    function sidebarLevelsCss() {
      const gate = APPFRAME.frame + ":not(" + FRAME_ATTRS.sidebarDrawer + "):has(> " + APPFRAME.sidebarCol + " " + SIDEBAR.root + ")";
      const plat = "html:not(" + SIDEBAR.windowsTitlebar + ") &";
      return [
        "/* ===== @local/codex-style \xB7 \u4E24\u7EA7\u4FA7\u680F\uFF08\u56FE\u6807\u8F68\u5E38\u9A7B\uFF0C\u53EA\u6536\u5DE5\u4F5C\u533A\uFF0C\u5355\u95E8\u63A7\uFF09 ===== */",
        "@supports selector(:has(*)) and selector(&) {",
        gate + " {",
        // 轨道最小 56px（2026-11-29 图标闪烁根因修复，全态声明）：
        // 收起态宿主的轨道 inline 尺寸是 0，本插件让轨常驻 56px。旧写法把 56px
        // 只在 [data-sidebar-collapsed] 上声明 ⇒ 展开瞬间该规则失效、而轨道过渡
        // 从 0 起算 ⇒ 列宽先被压回 0（图标被 overflow:hidden 裁掉 = "先消失"），
        // 再随轨道动画涨回 56px（"再出现"）。改为 min-width：展开时列宽
        // = max(轨道宽, 56) 恒 ≥ 56，图标自始至终不被裁剪；收起时列宽随轨道
        // 收窄到 56 后停住（不再瞬间从 280 跳到 56，顺带消掉收起瞬间的左侧空洞）。
        "  " + plat + " > " + APPFRAME.sidebarCol + " { min-width: 56px; }",
        // 收起态：图标轨常驻（覆盖宿主「整列滑出隐藏」），56px 浮层压在会话卡上
        "  " + plat + FRAME_ATTRS.sidebarCollapsed + " > " + APPFRAME.sidebarCol + " { visibility: visible; transform: none; overflow: visible; z-index: 2; }",
        // 收起态会话区左缘让位 56px 给常驻轨（darwin 轨道归零；贴边无沟槽）
        // 让位 padding 过渡（300ms ease-in-out，与轨道宽度同曲线）：会话卡左缘 =
        // 轨道宽 + padding 恒等于 root 右缘 —— 收起/展开全程侧栏与卡片贴边无沟槽。
        // 过渡声明必须同时存在于「展开态」（基准规则）与「收起态」（差值规则），
        // 否则展开方向 after 状态没有过渡声明 → padding 56→0 会硬跳（卡左缘闪跳）。
        "  html[data-platform=darwin] & > " + APPFRAME.centerCol + " { transition: padding-left var(--ds-transition-duration-slow) var(--ds-ease-in-out), background-color var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
        "  html[data-platform=darwin] &" + FRAME_ATTRS.sidebarCollapsed + " > " + APPFRAME.centerCol + " { padding-left: 56px; }",
        // root 自身的宽度/底色过渡：宿主只在 [data-animating] 期间给 width 过渡，
        // 且不含 background-color。这里补齐两属性并镜像宿主的拖拽豁免——否则
        // 展开时 after 状态没有 bg 过渡声明，轨底色会从 bg-base 硬跳回 tint。
        "  &" + FRAME_ATTRS.animating + ":not(" + FRAME_ATTRS.dragging + ") > " + APPFRAME.sidebarCol + " " + SIDEBAR.root + " { transition: width var(--ds-transition-duration-slow) var(--ds-ease-in-out), background-color var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
        // 窗口 chrome 档（2026-11-28）：折叠开关回归宿主 shell.leading 原生座——
        // 放大图标右侧（灯组止于 x68、座 x88）、灯心中线 y24 对齐（top:10px）；
        // 座内 New Session 隐藏（新会话由轨内芯片承担），只留重开钮
        "  html[data-platform=darwin]:not([data-fullscreen]) &" + FRAME_ATTRS.sidebarCollapsed + " > " + APPFRAME.leadingSeat + " { top: 10px; }",
        "  html[data-platform=darwin]:not([data-fullscreen]) &" + FRAME_ATTRS.sidebarCollapsed + " > " + APPFRAME.leadingSeat + " " + LEADING.iconButton + ":not(" + LEADING.opener + ") { display: none; }",
        // 全屏无红绿灯、无 chrome 档：座（left:12px）会压在常驻轨上 → 隐藏，
        // 轨内鲸鱼开关即折叠开关（rail.js 收起变体）
        "  html[data-platform=darwin][data-fullscreen] &" + FRAME_ATTRS.sidebarCollapsed + " > " + APPFRAME.leadingSeat + " { display: none; }",
        // 让位带 80px（2026-11-28 复核后保留）：灯止 x68、座 88..116 + 8px 空气
        // = 124px 自框架左缘；会话标题起点 = mainPanel(56) + 让位值 = 136 > 124
        // （ConversationRoot 头部自带 20px padding + titleRow 让位 clearance−20，
        // 合计恰为 clearance——宿主公式同源）
        "  " + plat + FRAME_ATTRS.sidebarCollapsed + " { --dsh-frame-leading-clearance: 80px; }",
        // 减动效偏好：让位 padding 与 root 宽度/底色过渡一并关掉（宿主 grid 过渡同款）
        "  @media (prefers-reduced-motion: reduce) {",
        "    html[data-platform=darwin] & > " + APPFRAME.centerCol + ", &" + FRAME_ATTRS.animating + " > " + APPFRAME.sidebarCol + " " + SIDEBAR.root + " { transition: none !important; }",
        "  }",
        "}",
        "}"
      ].join("\n");
    }
    __name(sidebarLevelsCss, "sidebarLevelsCss");

    // src/styles/panel-switch.js
    function panelSwitchCss() {
      const gate = APPFRAME.frame + ":has(> " + APPFRAME.centerCol + " > " + APPFRAME.mainPanel + ")";
      return [
        "/* ===== @local/codex-style \xB7 \u9762\u677F\u5207\u6362\u77AC\u79FB\uFF08\u5355\u95E8\u63A7\uFF0C\u5931\u914D\u56DE\u9000\u5BBF\u4E3B\u7F13\u52A8\uFF09 ===== */",
        "@supports selector(:has(*)) and selector(&) {",
        gate + " {",
        // 只在 features/panel-switch.js 打标期间生效；!important 因为要盖过
        // 宿主 .frame[data-animating] 的轨道过渡（同类选择器、宿主晚注入）。
        "  &." + OWN.panelSwitch + " { transition: none !important; }",
        "}",
        "}"
      ].join("\n");
    }
    __name(panelSwitchCss, "panelSwitchCss");

    // src/styles/session-flyout.js
    var FLYOUT = {
      root: ".cx-flyout",
      rootClass: "cx-flyout",
      head: ".cx-flyout-head",
      headClass: "cx-flyout-head",
      list: ".cx-flyout-list",
      listClass: "cx-flyout-list",
      row: ".cx-flyout-row",
      rowClass: "cx-flyout-row",
      title: ".cx-flyout-title",
      titleClass: "cx-flyout-title",
      meta: ".cx-flyout-meta",
      metaClass: "cx-flyout-meta",
      dot: ".cx-flyout-dot",
      dotClass: "cx-flyout-dot",
      /** 行尾运行态指示器容器（运行中 / 已结束未打开 的 6px 状态点）。 */
      status: ".cx-flyout-status",
      statusClass: "cx-flyout-status",
      statusDot: ".cx-flyout-status-dot",
      statusDotClass: "cx-flyout-status-dot",
      /** 状态点取值属性：running（运行中）/ done（结束未打开）。 */
      statusStateAttr: "data-cx-status",
      empty: ".cx-flyout-empty",
      emptyClass: "cx-flyout-empty",
      all: ".cx-flyout-all",
      allClass: "cx-flyout-all",
      /** 行上的会话 id 属性（点击/键盘处理时读回）。 */
      rowIdAttr: "data-cx-session-id",
      /** 目录分组容器（一个工作区/目录一组，role=group）。 */
      group: ".cx-flyout-group",
      groupClass: "cx-flyout-group",
      /** 分组标识行（目录名 + 会话数）。 */
      groupHead: ".cx-flyout-group-head",
      groupHeadClass: "cx-flyout-group-head",
      groupName: ".cx-flyout-group-name",
      groupNameClass: "cx-flyout-group-name",
      groupCount: ".cx-flyout-group-count",
      groupCountClass: "cx-flyout-group-count"
    };
    function sessionFlyoutCss() {
      const F = FLYOUT;
      return [
        "/* ===== @local/codex-style \xB7 \u6700\u8FD1\u4F1A\u8BDD\u6D6E\u5C42\uFF08rail \u56FE\u6807\u60AC\u505C\u5FEB\u901F\u5207\u6362\uFF09 ===== */",
        // 浮层打开期间让位宿主 Tooltip：宿主「新会话」按钮自带 500ms Tooltip，
        // 与本浮层同一位置（轨右），不撤就会双层叠字（2026-11-27 双浮层修正在
        // 轨内浮层的同名约定，此处沿用到 body 级浮层）。
        "body." + OWN.flyoutOpen + ' [role="tooltip"] { display: none !important; }',
        F.root + " {",
        // 内容内边距只在这里定义一次：列表要用等量负外边距把滚动条推到右框上。
        "  position: fixed; z-index: 120; box-sizing: border-box; width: 296px; max-height: min(62vh, 464px); --cx-flyout-inset: 6px; padding: var(--cx-flyout-inset); display: flex; flex-direction: column; gap: 2px;",
        "  border: 1px solid var(--cx-flyout-border); border-radius: 14px;",
        "  background: var(--cx-flyout-surface);",
        "  box-shadow: 0 18px 44px rgba(28, 22, 12, 0.18), 0 2px 8px rgba(28, 22, 12, 0.10);",
        "  backdrop-filter: blur(24px) saturate(1.08); -webkit-backdrop-filter: blur(24px) saturate(1.08);",
        "  color: var(--cx-flyout-text); font-size: 12px; line-height: 18px; font-family: inherit;",
        "  overscroll-behavior: contain;",
        "  animation: cx-flyout-in 120ms var(--ds-ease-in-out, ease-out) both;",
        "}",
        "@keyframes cx-flyout-in { from { opacity: 0; transform: translateX(-4px); } }",
        F.head + " { padding: 6px 10px 4px; font-size: 12px; line-height: 18px; letter-spacing: 0.02em; color: var(--cx-flyout-text-dim); user-select: none; }",
        // 行距：32px 行高 + 0 间隙 ⇒ 行距 32px（40 → 32，v1.11.4）；指针目标由
        // 行高 32px 兜底（≥ 24px，WCAG 2.5.8；M3 dense menu item 即 32dp）。
        // 滚动条：细（thin）+ 默认 transparent 全透明，指针进入列表才显形。
        // 不用 scrollbar-gutter: stable——transparent 只改漆色不删占位，溢出时槽位
        // 本来就一直占着，悬停显形不会挤行宽；加了 stable 反而在**不溢出**的短列表
        // 上也白占一条（实测 4 行时右缩进 17px vs 左 6px，明显偏斜），故去掉。
        // 贴右：负右边距吃掉 root 内边距 → 列表盒贴到浮层右框（滑块随之贴边）；
        // 等量右内边距补回行盒位置 ⇒ 行、滑块、文字基线都不动，只挪滑块。
        // 只走 Chromium 121+ 标准属性：本应用 Electron 为 Chromium 152，标准属性一旦
        // 设置即忽略 ::-webkit-scrollbar，故不维护第二套伪元素样式（避免死代码）。
        F.list + " { display: flex; flex-direction: column; gap: 0; min-height: 0; overflow-y: auto; overflow-x: hidden;",
        "  margin-right: calc(var(--cx-flyout-inset) * -1); padding-right: var(--cx-flyout-inset);",
        "  scrollbar-width: thin; scrollbar-color: transparent transparent; }",
        F.list + ":hover, " + F.list + ":focus-within { scrollbar-color: var(--dsw-alias-scrollbar-bg-l1) transparent; }",
        // 目录分组：组离上一组一条发丝线（第一组不加），组头一行 11px 暖灰标签；
        // 行数右对齐并走 tabular-nums，组头高度不随数字位数跳动。
        F.group + " + " + F.group + " { border-top: 1px solid var(--cx-flyout-border); margin-top: 2px; }",
        F.groupHead + " { display: flex; align-items: center; gap: 6px; padding: 5px 10px 2px; color: var(--cx-flyout-text-dim); user-select: none; }",
        F.groupName + " { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; line-height: 16px; letter-spacing: 0.03em; }",
        F.groupCount + " { flex: none; font-size: 11px; line-height: 16px; color: var(--cx-flyout-text-dim); font-variant-numeric: tabular-nums; opacity: 0.75; }",
        F.row + " {",
        "  display: flex; align-items: center; gap: 8px; width: 100%; min-height: 32px; box-sizing: border-box;",
        "  margin: 0; padding: 3px 10px; border: 0; border-radius: 8px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer;",
        "}",
        F.row + ":hover, " + F.row + ":focus-visible { background: var(--cx-flyout-row-hover); }",
        F.row + ":focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: -2px; }",
        F.dot + " { flex: none; width: 5px; height: 5px; border-radius: 50%; background: var(--cx-flyout-dot); visibility: hidden; }",
        F.row + '[aria-current="true"] ' + F.dot + " { visibility: visible; }",
        F.title + " { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; line-height: 18px; }",
        F.meta + " { flex: none; font-size: 11px; line-height: 16px; color: var(--cx-flyout-text-dim); font-variant-numeric: tabular-nums; }",
        // 运行态指示器：6px 点（与宿主 status dots 同尺寸）钉在行尾固定 10px 槽里
        // ——槽位常驻（无状态时点 visibility:hidden），状态切换不会让时间/标题左右跳。
        // 运行中＝brand 蓝 + 1.6s 脉冲（呼吸式，不抢标题）；结束未打开＝成功绿常亮。
        F.status + " { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 10px; }",
        F.statusDot + " { display: block; width: 6px; height: 6px; border-radius: 50%; visibility: hidden; }",
        F.statusDot + "[" + FLYOUT.statusStateAttr + "] { visibility: visible; }",
        F.statusDot + "[" + FLYOUT.statusStateAttr + '="running"] { background: var(--dsw-alias-state-business-primary); animation: cx-flyout-pulse 1.6s ease-in-out infinite; }',
        F.statusDot + "[" + FLYOUT.statusStateAttr + '="done"] { background: var(--dsw-alias-state-success-primary); }',
        "@keyframes cx-flyout-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.35; transform: scale(0.72); } }",
        F.empty + " { padding: 14px 10px 16px; font-size: 12px; line-height: 18px; color: var(--cx-flyout-text-dim); }",
        F.all + " {",
        "  display: flex; align-items: center; justify-content: center; width: 100%; min-height: 34px; box-sizing: border-box;",
        "  margin: 2px 0 0; padding: 6px 10px; border: 0; border-top: 1px solid var(--cx-flyout-border); border-radius: 0 0 9px 9px;",
        "  background: transparent; color: var(--cx-flyout-accent); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer;",
        "}",
        F.all + ":hover, " + F.all + ":focus-visible { background: var(--cx-flyout-row-hover); }",
        F.all + ":focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: -2px; }",
        "@media (prefers-reduced-motion: reduce) {",
        "  " + F.root + " { animation: none !important; }",
        "  " + F.statusDot + " { animation: none !important; }",
        "}"
      ].join("\n");
    }
    __name(sessionFlyoutCss, "sessionFlyoutCss");

    // src/features/composer-resize.js
    var MIN_ROWS = 3;
    var LINE_HEIGHT = 24;
    var VERTICAL_PADDING = 12;
    var BASE_CONTENT_FONT_SIZE = 14;
    var STRIP = 6;
    var REVALIDATE_MS = 250;
    function contentFontDelta() {
      try {
        const size = parseFloat(
          /** @type {HTMLElement} */
          document.body.style.getPropertyValue(VARS.contentFontSize)
        );
        return Number.isFinite(size) ? size - BASE_CONTENT_FONT_SIZE : 0;
      } catch (_) {
        return 0;
      }
    }
    __name(contentFontDelta, "contentFontDelta");
    function minHeight() {
      return MIN_ROWS * (LINE_HEIGHT + contentFontDelta()) + VERTICAL_PADDING;
    }
    __name(minHeight, "minHeight");
    function clampHeight(px, min) {
      const max = Math.max(min, Math.round(Math.min(window.innerHeight * 0.4, 480)));
      return Math.min(Math.max(px, min), max);
    }
    __name(clampHeight, "clampHeight");
    function heightKeyFor(slot) {
      return slot <= 1 ? STORAGE_KEYS.composerHeight : STORAGE_KEYS.composerHeightSlot + slot;
    }
    __name(heightKeyFor, "heightKeyFor");
    function nextFrame(fn) {
      return typeof requestAnimationFrame === "function" ? requestAnimationFrame(fn) : setTimeout(fn, 16);
    }
    __name(nextFrame, "nextFrame");
    function cancelFrame(handle) {
      if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(handle);
      else clearTimeout(handle);
    }
    __name(cancelFrame, "cancelFrame");
    function createHeightStore(key) {
      return {
        read() {
          try {
            return parseInt(localStorage.getItem(key) || "", 10) || 0;
          } catch (_) {
            return 0;
          }
        },
        write(px) {
          try {
            localStorage.setItem(key, String(px));
          } catch (_) {
          }
        },
        clear() {
          try {
            localStorage.removeItem(key);
          } catch (_) {
          }
        }
      };
    }
    __name(createHeightStore, "createHeightStore");
    function createTopEdgeProbe(card, strip) {
      let top = 0;
      let left = 0;
      let width = 0;
      let valid = false;
      let checkedAt = 0;
      const invalidate = /* @__PURE__ */ __name(() => {
        valid = false;
      }, "invalidate");
      const cleanups = [];
      if (typeof ResizeObserver === "function") {
        const ro = new ResizeObserver(invalidate);
        ro.observe(card);
        cleanups.push(() => ro.disconnect());
      }
      if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
        window.addEventListener("resize", invalidate);
        cleanups.push(() => window.removeEventListener("resize", invalidate));
        window.addEventListener("scroll", invalidate, { capture: true, passive: true });
        cleanups.push(() => window.removeEventListener("scroll", invalidate, { capture: true }));
      }
      const read = /* @__PURE__ */ __name(() => {
        const rect = card.getBoundingClientRect();
        top = rect.top;
        left = rect.left;
        width = rect.width;
        valid = true;
        checkedAt = Date.now();
      }, "read");
      const ensure = /* @__PURE__ */ __name((force) => {
        if (force || !valid || Date.now() - checkedAt > REVALIDATE_MS) read();
      }, "ensure");
      return {
        /** 命中判定；force=true 强制重读（拖拽起手必须用新坐标）。 */
        hit(e, force = false) {
          ensure(force);
          return e.clientY >= top - strip && e.clientY <= top + strip;
        },
        /**
         * 药丸左缘 px（指针水平居中，钳制在卡片圆角安全区内）。
         * @returns {number | null} null = 无法定位（宽度未知/卡片比药丸还窄），
         *   调用方应删掉位置变量、回落 CSS 的 center。
         */
        anchorX(e, force = false) {
          ensure(force);
          if (!Number.isFinite(e.clientX)) return null;
          if (!Number.isFinite(width) || width <= 0) return null;
          const min = HANDLE.inset;
          const max = width - HANDLE.width - HANDLE.inset;
          if (max < min) return null;
          const raw = e.clientX - left - HANDLE.width / 2;
          return Math.round(Math.min(Math.max(raw, min), max));
        },
        dispose() {
          for (const fn of cleanups) fn();
        }
      };
    }
    __name(createTopEdgeProbe, "createTopEdgeProbe");
    function bindComposer(card, scrollEl, slot) {
      const probe = createTopEdgeProbe(card, STRIP);
      const store = createHeightStore(heightKeyFor(slot));
      const state = {
        dragging: false,
        hot: false,
        startY: 0,
        startH: 0,
        pendingY: 0,
        frame: 0,
        /** 起手时快照的动态下限：拖拽期间字号变化不影响本次拖动的手感。 */
        min: minHeight(),
        /** 最近一次写入的抓手左缘（px；null = 未写/已删）。仅在值变化时碰样式。 */
        pos: null
      };
      const saved = store.read();
      if (saved > 0) scrollEl.style.height = clampHeight(saved, minHeight()) + "px";
      const setHot = /* @__PURE__ */ __name((on) => {
        if (state.hot === on) return;
        state.hot = on;
        card.classList.toggle(OWN.hot, on);
      }, "setHot");
      const applyDragFrame = /* @__PURE__ */ __name(() => {
        state.frame = 0;
        scrollEl.style.height = clampHeight(state.startH + (state.startY - state.pendingY), state.min) + "px";
      }, "applyDragFrame");
      const setHandlePos = /* @__PURE__ */ __name((x) => {
        if (state.pos === x) return;
        state.pos = x;
        const style = (
          /** @type {HTMLElement} */
          card.style
        );
        if (style === void 0 || typeof style.setProperty !== "function") return;
        if (x === null) style.removeProperty(OWN_VARS.handlePos);
        else style.setProperty(OWN_VARS.handlePos, x + "px");
      }, "setHandlePos");
      const onMove = /* @__PURE__ */ __name((e) => {
        const active = state.dragging || probe.hit(e);
        setHot(active);
        if (active) setHandlePos(probe.anchorX(e));
        if (!state.dragging) return;
        state.pendingY = e.clientY;
        if (!state.frame) state.frame = /** @type {number} */
        nextFrame(applyDragFrame);
      }, "onMove");
      const onDown = /* @__PURE__ */ __name((e) => {
        if (e.button !== 0 || !probe.hit(e, true)) return;
        state.dragging = true;
        state.startY = e.clientY;
        state.pendingY = e.clientY;
        state.startH = scrollEl.clientHeight;
        state.min = minHeight();
        setHot(true);
        setHandlePos(probe.anchorX(e, true));
        card.classList.add(OWN.dragging);
        try {
          card.setPointerCapture(e.pointerId);
        } catch (_) {
        }
        e.preventDefault();
      }, "onDown");
      const endDrag = /* @__PURE__ */ __name((e) => {
        if (!state.dragging) return;
        state.dragging = false;
        if (state.frame) {
          cancelFrame(state.frame);
          state.frame = 0;
        }
        try {
          card.releasePointerCapture(e.pointerId);
        } catch (_) {
        }
        card.classList.remove(OWN.dragging);
        const h = clampHeight(scrollEl.clientHeight, state.min);
        scrollEl.style.height = h + "px";
        store.write(h);
      }, "endDrag");
      const onDbl = /* @__PURE__ */ __name((e) => {
        if (!probe.hit(e)) return;
        scrollEl.style.height = "";
        store.clear();
      }, "onDbl");
      const onLeave = /* @__PURE__ */ __name(() => {
        if (state.dragging) return;
        setHot(false);
        setHandlePos(null);
      }, "onLeave");
      card.addEventListener("pointermove", onMove, { passive: true });
      card.addEventListener("pointerdown", onDown);
      card.addEventListener("pointerup", endDrag, { passive: true });
      card.addEventListener("pointercancel", endDrag, { passive: true });
      card.addEventListener("pointerleave", onLeave, { passive: true });
      card.addEventListener("dblclick", onDbl, { passive: true });
      return {
        scrollEl,
        dispose() {
          if (state.frame) cancelFrame(state.frame);
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerdown", onDown);
          card.removeEventListener("pointerup", endDrag);
          card.removeEventListener("pointercancel", endDrag);
          card.removeEventListener("pointerleave", onLeave);
          card.removeEventListener("dblclick", onDbl);
          card.classList.remove(OWN.hot, OWN.dragging);
          setHandlePos(null);
          scrollEl.style.height = "";
          probe.dispose();
        }
      };
    }
    __name(bindComposer, "bindComposer");
    function installComposerResize() {
      const canRun = typeof document !== "undefined" && typeof document.querySelector === "function";
      if (!canRun) return function() {
      };
      const bindings = /* @__PURE__ */ new Map();
      let scanQueued = false;
      let disposed = false;
      const scan = /* @__PURE__ */ __name(() => {
        scanQueued = false;
        if (disposed) return;
        for (const [card, binding] of [...bindings]) {
          if (!card.isConnected || !binding.scrollEl.isConnected) {
            binding.dispose();
            bindings.delete(card);
          }
        }
        const scrolls = (
          /** @type {HTMLElement[]} */
          [...document.querySelectorAll(COMPOSER.scroll)]
        );
        for (let i = 0; i < scrolls.length; i++) {
          const el = scrolls[i];
          const card = el.closest(COMPOSER.card);
          if (card && !bindings.has(card)) bindings.set(card, bindComposer(card, el, i + 1));
        }
      }, "scan");
      const scheduleScan = /* @__PURE__ */ __name(() => {
        if (scanQueued) return;
        scanQueued = true;
        queueMicrotask(scan);
      }, "scheduleScan");
      scan();
      let observer = null;
      if (typeof MutationObserver !== "undefined") {
        observer = new MutationObserver((records) => {
          for (const record of records) {
            if (record.type === "childList") {
              for (const node of record.addedNodes) {
                const el = (
                  /** @type {Element} */
                  node
                );
                if (el.nodeType === 1 && (el.matches(COMPOSER.card) || el.querySelector(COMPOSER.card))) {
                  scheduleScan();
                  return;
                }
              }
            }
          }
          for (const [card, binding] of bindings) {
            if (!card.isConnected || !binding.scrollEl.isConnected) {
              scheduleScan();
              return;
            }
          }
        });
        observer.observe(document.documentElement, { childList: true, subtree: true });
      }
      return function() {
        disposed = true;
        if (observer) observer.disconnect();
        for (const binding of bindings.values()) binding.dispose();
        bindings.clear();
      };
    }
    __name(installComposerResize, "installComposerResize");

    // src/features/panel-switch.js
    var SETTLE_MS = 450;
    var RESCAN_MS = 150;
    var MAX_RESCANS = 40;
    function installPanelSwitchGuard(options) {
      const settleMs = options && typeof options.settleMs === "number" && options.settleMs >= 0 ? options.settleMs : SETTLE_MS;
      if (typeof document === "undefined" || typeof MutationObserver !== "function") {
        return function() {
        };
      }
      let observer = null;
      let settleTimer = null;
      let rescanTimer = null;
      let disposed = false;
      let rescans = 0;
      function mark() {
        if (disposed) return;
        const frame = document.querySelector(APPFRAME.frame);
        if (!frame) return;
        if (settleTimer !== null) clearTimeout(settleTimer);
        frame.classList.add(OWN.panelSwitch);
        settleTimer = setTimeout(function() {
          settleTimer = null;
          const live = document.querySelector(APPFRAME.frame) || frame;
          live.classList.remove(OWN.panelSwitch);
        }, settleMs);
      }
      __name(mark, "mark");
      function attach() {
        rescanTimer = null;
        if (disposed || observer !== null) return;
        const panel = document.querySelector(APPFRAME.mainPanel);
        if (!panel) {
          if (rescans++ >= MAX_RESCANS) return;
          rescanTimer = setTimeout(attach, RESCAN_MS);
          return;
        }
        observer = new MutationObserver(function(records) {
          if (disposed) return;
          for (let i = 0; i < records.length; i++) {
            if (records[i].attributeName === MAIN_PANEL.globalPanel) {
              mark();
              return;
            }
          }
        });
        observer.observe(panel, {
          attributes: true,
          attributeFilter: [MAIN_PANEL.globalPanel]
        });
      }
      __name(attach, "attach");
      attach();
      return function() {
        if (disposed) return;
        disposed = true;
        if (rescanTimer !== null) clearTimeout(rescanTimer);
        if (settleTimer !== null) clearTimeout(settleTimer);
        rescanTimer = null;
        settleTimer = null;
        if (observer !== null) {
          observer.disconnect();
          observer = null;
        }
        const frame = document.querySelector(APPFRAME.frame);
        if (frame) frame.classList.remove(OWN.panelSwitch);
      };
    }
    __name(installPanelSwitchGuard, "installPanelSwitchGuard");

    // src/features/session-flyout.js
    var OPEN_DELAY_MS = 320;
    var FOCUS_OPEN_DELAY_MS = 120;
    var CLOSE_DELAY_MS = 180;
    var MAX_ROWS = 10;
    var GAP_X = 8;
    var FLYOUT_WIDTH = 296;
    var FLYOUT_MAX_HEIGHT = 464;
    var FLYOUT_MAX_HEIGHT_RATIO = 0.62;
    var EDGE = 12;
    var RAIL_MEDIA = "(min-width: 768px)";
    function formatRelativeTime(updatedAt, now, copy) {
      const stamp = typeof updatedAt === "number" && Number.isFinite(updatedAt) ? updatedAt : 0;
      const delta = Math.max(0, now - stamp);
      const minute = 60 * 1e3;
      const hour = 60 * minute;
      const day = 24 * hour;
      if (stamp === 0) return copy.justNow;
      if (delta < minute) return copy.justNow;
      if (delta < hour) return copy.minutes(Math.floor(delta / minute));
      if (delta < day) return copy.hours(Math.floor(delta / hour));
      if (delta < 30 * day) return copy.days(Math.floor(delta / day));
      return copy.date(new Date(stamp));
    }
    __name(formatRelativeTime, "formatRelativeTime");
    function lookupStatus(statuses, id) {
      if (statuses === void 0 || statuses === null) return void 0;
      if (typeof statuses.get === "function") {
        const entry2 = statuses.get(id);
        return entry2 === void 0 || entry2 === null ? void 0 : entry2;
      }
      const entry = statuses[id];
      return entry === void 0 || entry === null ? void 0 : entry;
    }
    __name(lookupStatus, "lookupStatus");
    function pickRecentSessions(snapshot, options) {
      const rows = [];
      if (snapshot === void 0 || snapshot === null) return rows;
      if (!Array.isArray(snapshot.ids) || snapshot.byId === void 0) return rows;
      const opts = options || {};
      const archived = opts.archived instanceof Set ? opts.archived : new Set(opts.archived || []);
      const currentId = typeof opts.currentId === "string" ? opts.currentId : null;
      const limit = typeof opts.limit === "number" && opts.limit > 0 ? opts.limit : MAX_ROWS;
      const byId = snapshot.byId;
      const statuses = opts.statuses;
      for (const id of snapshot.ids) {
        const row = byId[id];
        if (row === void 0 || row === null) continue;
        if (row.blank === true) continue;
        if (row.origin === "subagent") continue;
        if (archived.has(id)) continue;
        const status = lookupStatus(statuses, id);
        const running = status !== void 0 && typeof status.running === "boolean" ? status.running : row.running === true;
        rows.push({
          id,
          title: typeof row.displayTitle === "string" && row.displayTitle !== "" ? row.displayTitle : id,
          updatedAt: typeof row.updatedAt === "number" ? row.updatedAt : 0,
          // 宿主列表快照自带会话的项目目录（dsh-api-session-controller 的
          // projectList：`cwd` 为可选字段），分组只依赖它，不额外取服务。
          cwd: typeof row.cwd === "string" && row.cwd !== "" ? row.cwd : null,
          current: id === currentId,
          running: running === true,
          completed: running !== true && status !== void 0 && status.completionUnread === true
        });
      }
      rows.sort(function(left, right) {
        if (right.updatedAt !== left.updatedAt) return right.updatedAt - left.updatedAt;
        return left.id < right.id ? -1 : left.id > right.id ? 1 : 0;
      });
      return rows.slice(0, limit);
    }
    __name(pickRecentSessions, "pickRecentSessions");
    function directoryNameOf(path) {
      if (typeof path !== "string") return "";
      const trimmed = path.replace(/[\\/]+$/, "");
      if (trimmed === "") return typeof path === "string" ? path : "";
      const cut = Math.max(trimmed.lastIndexOf("/"), trimmed.lastIndexOf("\\"));
      const name = cut === -1 ? trimmed : trimmed.slice(cut + 1);
      return name === "" ? trimmed : name;
    }
    __name(directoryNameOf, "directoryNameOf");
    function normalizePath(path) {
      return typeof path === "string" ? path.replace(/\\/g, "/").replace(/\/+$/, "") : "";
    }
    __name(normalizePath, "normalizePath");
    function groupRecentSessions(rows, workspaceSnapshot, ungroupedLabel) {
      const groups = [];
      if (!Array.isArray(rows) || rows.length === 0) return groups;
      const items = workspaceSnapshot !== void 0 && workspaceSnapshot !== null && Array.isArray(workspaceSnapshot.items) ? workspaceSnapshot.items : [];
      const ownerBySession = /* @__PURE__ */ new Map();
      const byPath = /* @__PURE__ */ new Map();
      for (const workspace of items) {
        if (workspace === void 0 || workspace === null) continue;
        if (Array.isArray(workspace.sessionIds)) {
          for (const sessionId of workspace.sessionIds) ownerBySession.set(sessionId, workspace);
        }
        const workspacePath = normalizePath(workspace.path);
        if (workspacePath !== "") byPath.set(workspacePath, workspace);
      }
      const index = /* @__PURE__ */ new Map();
      for (const row of rows) {
        const cwdPath = normalizePath(row.cwd);
        const workspace = ownerBySession.get(row.id) || (cwdPath === "" ? void 0 : byPath.get(cwdPath));
        const key = workspace !== void 0 && typeof workspace.workspaceId === "string" && workspace.workspaceId !== "" ? "ws:" + workspace.workspaceId : cwdPath !== "" ? "dir:" + cwdPath : "ungrouped";
        const label = workspace !== void 0 && typeof workspace.title === "string" && workspace.title !== "" ? workspace.title : cwdPath !== "" ? directoryNameOf(row.cwd) : ungroupedLabel;
        const path = workspace !== void 0 && typeof workspace.path === "string" && workspace.path !== "" ? workspace.path : cwdPath;
        let group = index.get(key);
        if (group === void 0) {
          group = { key, label, path, rows: [] };
          index.set(key, group);
          groups.push(group);
        }
        group.rows.push(row);
      }
      return groups;
    }
    __name(groupRecentSessions, "groupRecentSessions");
    function scrollMovesAnchor(target, button) {
      if (button === null || button === void 0) return true;
      if (target === null || target === void 0) return true;
      if (typeof target.contains !== "function") return true;
      try {
        return target.contains(button) === true;
      } catch (error) {
        return true;
      }
    }
    __name(scrollMovesAnchor, "scrollMovesAnchor");
    function copyFor(lang) {
      const isZh = typeof lang === "string" && lang.toLowerCase().indexOf("zh") === 0;
      if (isZh) {
        return {
          title: "\u6700\u8FD1\u4F1A\u8BDD",
          all: "\u5168\u90E8\u4F1A\u8BDD",
          empty: "\u6682\u65E0\u6700\u8FD1\u4F1A\u8BDD",
          ungrouped: "\u672A\u5206\u7EC4",
          running: "\u8FD0\u884C\u4E2D",
          completed: "\u8FD0\u884C\u7ED3\u675F\uFF0C\u672A\u6253\u5F00",
          justNow: "\u521A\u521A",
          minutes: /* @__PURE__ */ __name((n) => n + " \u5206\u949F\u524D", "minutes"),
          hours: /* @__PURE__ */ __name((n) => n + " \u5C0F\u65F6\u524D", "hours"),
          days: /* @__PURE__ */ __name((n) => n + " \u5929\u524D", "days"),
          date: /* @__PURE__ */ __name((d) => d.getFullYear() + " \u5E74 " + (d.getMonth() + 1) + " \u6708 " + d.getDate() + " \u65E5", "date")
        };
      }
      return {
        title: "Recent sessions",
        all: "All sessions",
        empty: "No recent sessions",
        ungrouped: "Ungrouped",
        running: "Running",
        completed: "Finished, not opened",
        justNow: "just now",
        minutes: /* @__PURE__ */ __name((n) => n + "m ago", "minutes"),
        hours: /* @__PURE__ */ __name((n) => n + "h ago", "hours"),
        days: /* @__PURE__ */ __name((n) => n + "d ago", "days"),
        date: /* @__PURE__ */ __name((d) => d.toISOString().slice(0, 10), "date")
      };
    }
    __name(copyFor, "copyFor");
    function installSessionFlyout(ctx) {
      const doc = typeof document === "undefined" ? void 0 : document;
      const canRun = doc !== void 0 && typeof doc.querySelector === "function" && typeof doc.addEventListener === "function" && typeof window !== "undefined" && typeof window.addEventListener === "function";
      if (!canRun) return function() {
      };
      let state = null;
      let openTimer = null;
      let closeTimer = null;
      let disposed = false;
      const service = /* @__PURE__ */ __name((name) => {
        if (ctx === void 0 || ctx === null || typeof ctx.get !== "function") return void 0;
        try {
          return ctx.get(name, false);
        } catch (error) {
          return void 0;
        }
      }, "service");
      let copy = copyFor(doc.documentElement ? doc.documentElement.lang : "");
      const cancelOpen = /* @__PURE__ */ __name(() => {
        if (openTimer !== null) {
          window.clearTimeout(openTimer);
          openTimer = null;
        }
      }, "cancelOpen");
      const cancelClose = /* @__PURE__ */ __name(() => {
        if (closeTimer !== null) {
          window.clearTimeout(closeTimer);
          closeTimer = null;
        }
      }, "cancelClose");
      const isRailMode = /* @__PURE__ */ __name((button) => {
        const root = button.closest(SIDEBAR.root);
        if (root === null) return false;
        if (!root.classList.contains(SIDEBAR.collapsed.slice(1))) return false;
        if (root.hasAttribute(SIDEBAR.shortcutModal.slice(1, -1))) return false;
        if (doc.documentElement.hasAttribute(SIDEBAR.windowsTitlebar.slice(1, -1))) return false;
        if (typeof window.matchMedia === "function" && !window.matchMedia(RAIL_MEDIA).matches) return false;
        return true;
      }, "isRailMode");
      const statusesSnapshot = /* @__PURE__ */ __name(() => {
        const uiSession = service("uiSession");
        if (uiSession === void 0 || uiSession === null) return void 0;
        const source = uiSession.sessionStatus;
        if (source === void 0 || source === null || typeof source.getSnapshot !== "function") return void 0;
        try {
          return source.getSnapshot();
        } catch (error) {
          return void 0;
        }
      }, "statusesSnapshot");
      const currentSessionId = /* @__PURE__ */ __name(() => {
        const root = doc.querySelector(CONVERSATION.root);
        const id = root === null ? null : root.getAttribute(CONVERSATION.sessionAttr);
        return typeof id === "string" && id !== "" ? id : null;
      }, "currentSessionId");
      const activate = /* @__PURE__ */ __name((id) => {
        const uiWorkspace = service("uiWorkspace");
        if (uiWorkspace === void 0 || uiWorkspace === null || typeof uiWorkspace.openSession !== "function") return false;
        try {
          uiWorkspace.openSession(id);
          return true;
        } catch (error) {
          return false;
        }
      }, "activate");
      const buildShell = /* @__PURE__ */ __name((includeAll) => {
        const root = doc.createElement("div");
        root.className = FLYOUT.rootClass;
        root.setAttribute("role", "dialog");
        root.setAttribute("aria-label", copy.title);
        root.setAttribute("data-cx-flyout", "");
        const head = doc.createElement("div");
        head.className = FLYOUT.headClass;
        head.textContent = copy.title;
        const list = doc.createElement("div");
        list.className = FLYOUT.listClass;
        list.setAttribute("role", "group");
        list.setAttribute("aria-label", copy.title);
        root.appendChild(head);
        root.appendChild(list);
        let all = null;
        if (includeAll) {
          all = doc.createElement("button");
          all.type = "button";
          all.className = FLYOUT.allClass;
          all.textContent = copy.all;
          root.appendChild(all);
        }
        return { root, list, all };
      }, "buildShell");
      const buildRow = /* @__PURE__ */ __name((entry) => {
        const row = doc.createElement("button");
        row.type = "button";
        row.className = FLYOUT.rowClass;
        row.setAttribute(FLYOUT.rowIdAttr, entry.id);
        if (entry.current) row.setAttribute("aria-current", "true");
        const dot = doc.createElement("span");
        dot.className = FLYOUT.dotClass;
        dot.setAttribute("aria-hidden", "true");
        const title = doc.createElement("span");
        title.className = FLYOUT.titleClass;
        title.textContent = entry.title;
        const meta = doc.createElement("span");
        meta.className = FLYOUT.metaClass;
        meta.textContent = formatRelativeTime(entry.updatedAt, Date.now(), copy);
        row.appendChild(dot);
        row.appendChild(title);
        row.appendChild(meta);
        const runState = entry.running === true ? "running" : entry.completed === true ? "done" : null;
        const status = doc.createElement("span");
        status.className = FLYOUT.statusClass;
        const statusDot = doc.createElement("span");
        statusDot.className = FLYOUT.statusDotClass;
        if (runState !== null) {
          statusDot.setAttribute(FLYOUT.statusStateAttr, runState);
          statusDot.setAttribute("role", "img");
          statusDot.setAttribute("aria-label", runState === "running" ? copy.running : copy.completed);
        } else {
          statusDot.setAttribute("aria-hidden", "true");
        }
        status.appendChild(statusDot);
        row.appendChild(status);
        row.addEventListener("click", () => {
          activate(entry.id);
          close();
        });
        return row;
      }, "buildRow");
      const buildGroup = /* @__PURE__ */ __name((group) => {
        const box = doc.createElement("div");
        box.className = FLYOUT.groupClass;
        box.setAttribute("role", "group");
        box.setAttribute("aria-label", group.label + " (" + group.rows.length + ")");
        const head = doc.createElement("div");
        head.className = FLYOUT.groupHeadClass;
        if (group.path !== "") head.title = group.path;
        const name = doc.createElement("span");
        name.className = FLYOUT.groupNameClass;
        name.textContent = group.label;
        const count = doc.createElement("span");
        count.className = FLYOUT.groupCountClass;
        count.textContent = String(group.rows.length);
        head.appendChild(name);
        head.appendChild(count);
        box.appendChild(head);
        for (const entry of group.rows) box.appendChild(buildRow(entry));
        return box;
      }, "buildGroup");
      const bindStatuses = /* @__PURE__ */ __name(() => {
        if (state === null || state.statusesBound === true) return;
        const uiSession = service("uiSession");
        if (uiSession === void 0 || uiSession === null) return;
        const source = uiSession.sessionStatus;
        if (source === void 0 || source === null || typeof source.subscribe !== "function") return;
        try {
          const stop = source.subscribe(paint);
          if (typeof stop === "function") {
            state.stops.push(stop);
            state.statusesBound = true;
          }
        } catch (error) {
        }
      }, "bindStatuses");
      const paint = /* @__PURE__ */ __name(() => {
        if (state === null || disposed) return;
        if (typeof state.button.isConnected === "boolean" && !state.button.isConnected) {
          close();
          return;
        }
        const sessions = service("sessions");
        const list = sessions === void 0 || sessions === null ? void 0 : sessions.list;
        const snapshot = list !== void 0 && list !== null && typeof list.getSnapshot === "function" ? list.getSnapshot() : void 0;
        const workspaces = service("workspaces");
        const workspaceList = workspaces === void 0 || workspaces === null ? void 0 : workspaces.list;
        const workspaceSnapshot = workspaceList !== void 0 && workspaceList !== null && typeof workspaceList.getSnapshot === "function" ? workspaceList.getSnapshot() : void 0;
        const archived = workspaceSnapshot !== void 0 && Array.isArray(workspaceSnapshot.archivedSessionIds) ? workspaceSnapshot.archivedSessionIds : [];
        const statuses = statusesSnapshot();
        const rows = pickRecentSessions(snapshot, { archived, currentId: currentSessionId(), limit: MAX_ROWS, statuses });
        const fragment = doc.createDocumentFragment();
        if (rows.length === 0) {
          const empty = doc.createElement("div");
          empty.className = FLYOUT.emptyClass;
          empty.textContent = copy.empty;
          fragment.appendChild(empty);
        } else {
          const groups = groupRecentSessions(rows, workspaceSnapshot, copy.ungrouped);
          for (const group of groups) fragment.appendChild(buildGroup(group));
        }
        state.list.replaceChildren(fragment);
        bindStatuses();
      }, "paint");
      const place = /* @__PURE__ */ __name((button, root) => {
        const rect = button.getBoundingClientRect();
        const viewportHeight = window.innerHeight || 800;
        const viewportWidth = window.innerWidth || 1200;
        const estimate = Math.min(viewportHeight * FLYOUT_MAX_HEIGHT_RATIO, FLYOUT_MAX_HEIGHT);
        let top = rect.top;
        if (top + estimate > viewportHeight - EDGE) top = Math.max(EDGE, viewportHeight - EDGE - estimate);
        let left = rect.right + GAP_X;
        if (left + FLYOUT_WIDTH > viewportWidth - EDGE) left = Math.max(EDGE, viewportWidth - EDGE - FLYOUT_WIDTH);
        root.style.left = Math.round(left) + "px";
        root.style.top = Math.round(top) + "px";
      }, "place");
      const open = /* @__PURE__ */ __name((button) => {
        if (disposed) return;
        if (state !== null && state.button === button) {
          paint();
          return;
        }
        close();
        const sessions = service("sessions");
        const uiWorkspace = service("uiWorkspace");
        const canNavigate = uiWorkspace !== void 0 && uiWorkspace !== null && typeof uiWorkspace.openSession === "function";
        if (sessions === void 0 || sessions === null || !canNavigate) return;
        const layout = service("layout");
        const canExpand = layout !== void 0 && layout !== null && typeof layout.toggleSidebar === "function";
        copy = copyFor(doc.documentElement ? doc.documentElement.lang : "");
        const shell = buildShell(canExpand);
        state = { button, root: shell.root, list: shell.list, stops: [], observer: null, statusesBound: false };
        if (shell.all !== null) {
          shell.all.addEventListener("click", () => {
            close();
            try {
              layout.toggleSidebar();
            } catch (error) {
            }
          });
        }
        paint();
        doc.body.appendChild(shell.root);
        place(button, shell.root);
        doc.body.classList.add(OWN.flyoutOpen);
        const list = sessions.list;
        if (list !== void 0 && list !== null && typeof list.subscribe === "function") {
          try {
            const stop = list.subscribe(paint);
            if (typeof stop === "function") state.stops.push(stop);
          } catch (error) {
          }
        }
        const root = button.closest(SIDEBAR.root);
        if (root !== null && typeof MutationObserver === "function") {
          state.observer = new MutationObserver(() => {
            if (state === null || root.classList.contains(SIDEBAR.collapsed.slice(1))) return;
            close();
          });
          state.observer.observe(root, { attributes: true, attributeFilter: ["class"] });
        }
      }, "open");
      const close = /* @__PURE__ */ __name(() => {
        cancelOpen();
        cancelClose();
        if (state === null) return;
        const current = state;
        state = null;
        if (current.observer !== null) current.observer.disconnect();
        for (const stop of current.stops) {
          try {
            stop();
          } catch (error) {
          }
        }
        if (current.root.parentNode !== null) current.root.parentNode.removeChild(current.root);
        doc.body.classList.remove(OWN.flyoutOpen);
      }, "close");
      const scheduleOpen = /* @__PURE__ */ __name((button, delay) => {
        cancelOpen();
        cancelClose();
        openTimer = window.setTimeout(() => {
          openTimer = null;
          if (disposed) return;
          open(button);
        }, delay === void 0 ? OPEN_DELAY_MS : delay);
      }, "scheduleOpen");
      const scheduleClose = /* @__PURE__ */ __name(() => {
        cancelOpen();
        cancelClose();
        closeTimer = window.setTimeout(() => {
          closeTimer = null;
          close();
        }, CLOSE_DELAY_MS);
      }, "scheduleClose");
      const moveFocus = /* @__PURE__ */ __name((step) => {
        if (state === null) return;
        const rows = Array.prototype.slice.call(state.root.querySelectorAll(FLYOUT.row));
        if (rows.length === 0) return;
        const index = rows.indexOf(doc.activeElement);
        const next = index === -1 ? 0 : Math.min(rows.length - 1, Math.max(0, index + step));
        if (typeof rows[next].focus === "function") rows[next].focus();
      }, "moveFocus");
      const onPointerOver = /* @__PURE__ */ __name((event) => {
        if (disposed) return;
        const target = event.target;
        if (target === null || target === void 0 || typeof target.closest !== "function") return;
        if (state !== null && state.root.contains(target)) {
          cancelClose();
          return;
        }
        const button = target.closest(SIDEBAR.newSession);
        if (button === null || !isRailMode(button)) return;
        cancelClose();
        if (state !== null && state.button === button) return;
        scheduleOpen(button);
      }, "onPointerOver");
      const onPointerOut = /* @__PURE__ */ __name((event) => {
        if (disposed) return;
        const target = event.target;
        if (target === null || target === void 0 || typeof target.closest !== "function") return;
        const inTrigger = target.closest(SIDEBAR.newSession) !== null;
        const inFlyout = state !== null && state.root.contains(target);
        if (!inTrigger && !inFlyout) return;
        scheduleClose();
      }, "onPointerOut");
      const onPointerDown = /* @__PURE__ */ __name((event) => {
        if (disposed || state === null) return;
        const target = event.target;
        if (target === null || target === void 0 || typeof target.closest !== "function") return;
        if (state.root.contains(target)) return;
        close();
      }, "onPointerDown");
      const onClick = /* @__PURE__ */ __name((event) => {
        if (disposed || state === null) return;
        const target = event.target;
        if (target !== null && target !== void 0 && typeof state.root.contains === "function" && state.root.contains(target)) return;
        close();
      }, "onClick");
      const onKeyDown = /* @__PURE__ */ __name((event) => {
        if (disposed) return;
        const target = event.target;
        if (target === null || target === void 0 || typeof target.closest !== "function") return;
        if (state === null) {
          if (event.key !== "ArrowDown") return;
          const button = target.closest(SIDEBAR.newSession);
          if (button === null || !isRailMode(button)) return;
          event.preventDefault();
          open(button);
          moveFocus(1);
          return;
        }
        if (event.key === "Escape") {
          event.preventDefault();
          const button = state.button;
          close();
          if (typeof button.focus === "function") button.focus();
          return;
        }
        if (state.root.contains(target) || target.closest(SIDEBAR.newSession) === state.button) {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            moveFocus(event.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (event.key === "Tab") close();
        }
      }, "onKeyDown");
      const onFocusIn = /* @__PURE__ */ __name((event) => {
        if (disposed) return;
        const target = event.target;
        if (target === null || target === void 0 || typeof target.closest !== "function") return;
        if (state !== null && state.root.contains(target)) {
          cancelClose();
          return;
        }
        const button = target.closest(SIDEBAR.newSession);
        if (button === null) {
          if (state !== null) close();
          return;
        }
        if (!isRailMode(button)) return;
        cancelClose();
        scheduleOpen(button, FOCUS_OPEN_DELAY_MS);
      }, "onFocusIn");
      const onResize = /* @__PURE__ */ __name(() => {
        if (state !== null) close();
      }, "onResize");
      const onScroll = /* @__PURE__ */ __name((event) => {
        if (state === null || disposed) return;
        const target = event.target;
        if (target !== null && target !== void 0 && typeof state.root.contains === "function" && state.root.contains(target)) return;
        if (!scrollMovesAnchor(target, state.button)) return;
        close();
      }, "onScroll");
      doc.addEventListener("pointerover", onPointerOver, { passive: true });
      doc.addEventListener("pointerout", onPointerOut, { passive: true });
      doc.addEventListener("pointerdown", onPointerDown, true);
      doc.addEventListener("click", onClick, true);
      doc.addEventListener("keydown", onKeyDown, true);
      doc.addEventListener("focusin", onFocusIn, true);
      doc.addEventListener("scroll", onScroll, { capture: true, passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      return function() {
        if (disposed) return;
        disposed = true;
        close();
        doc.removeEventListener("pointerover", onPointerOver);
        doc.removeEventListener("pointerout", onPointerOut);
        doc.removeEventListener("pointerdown", onPointerDown, true);
        doc.removeEventListener("click", onClick, true);
        doc.removeEventListener("keydown", onKeyDown, true);
        doc.removeEventListener("focusin", onFocusIn, true);
        doc.removeEventListener("scroll", onScroll, { capture: true });
        window.removeEventListener("resize", onResize);
      };
    }
    __name(installSessionFlyout, "installSessionFlyout");

    // src/settings/register.js
    var import_react = __toESM(require("react"), 1);

    // src/styles/appearance-panel.js
    function appearancePanelCss() {
      const root = "." + OWN.settings;
      const entry = "." + OWN.settingsEntry;
      const brand = "." + OWN.brandImage;
      return [
        "/* ===== \u5916\u89C2\u8BBE\u7F6E\uFF08settings.section / plugins.bundle.config \u5171\u7528\uFF09 ===== */",
        root + " {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 16px;",
        "  padding: 8px 0 24px;",
        "  font-size: 13px;",
        "  line-height: 22px;",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-head h2 {",
        "  margin: 0;",
        "  font-size: 15px;",
        "  font-weight: 600;",
        "  line-height: 24px;",
        "}",
        root + " .cx-settings-intro {",
        "  margin: 2px 0 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12px;",
        "  line-height: 19px;",
        "}",
        root + " .cx-settings-card {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 12px;",
        "  padding: 14px 16px;",
        "  border: 0.5px solid var(--dsw-alias-settings-card-stroke);",
        "  border-radius: var(--dsw-radius-xl);",
        "  background: var(--dsw-alias-settings-card-fill);",
        "}",
        root + " .cx-settings-card-head {",
        "  display: flex;",
        "  align-items: flex-start;",
        "  justify-content: space-between;",
        "  gap: 12px;",
        "}",
        root + " .cx-settings-card-title {",
        "  margin: 0;",
        "  font-size: 13px;",
        "  font-weight: 600;",
        "  line-height: 22px;",
        "}",
        root + " .cx-settings-card-desc {",
        "  margin: 2px 0 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12px;",
        "  line-height: 18px;",
        "}",
        root + " .cx-settings-logo-row {",
        "  display: flex;",
        "  align-items: stretch;",
        "  gap: 12px;",
        "  min-width: 0;",
        "}",
        root + " .cx-settings-logo-preview {",
        "  flex: none;",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: center;",
        "  width: 52px;",
        "  height: 52px;",
        "  border: 0.5px solid var(--dsw-alias-border-l2);",
        "  border-radius: var(--dsw-radius-md);",
        "  background: var(--dsw-alias-bg-base);",
        "  overflow: hidden;",
        "}",
        root + " .cx-settings-logo-preview img {",
        "  display: block;",
        "  max-width: 44px;",
        "  max-height: 44px;",
        "  object-fit: contain;",
        "}",
        root + " .cx-settings-logo-empty {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11px;",
        "}",
        root + " .cx-settings-drop {",
        "  flex: 1 1 auto;",
        "  min-width: 0;",
        "  display: flex;",
        "  flex-direction: column;",
        "  align-items: flex-start;",
        "  justify-content: center;",
        "  gap: 2px;",
        "  min-height: 52px;",
        "  padding: 8px 12px;",
        "  border: 1px dashed var(--dsw-alias-border-l3);",
        "  border-radius: var(--dsw-radius-md);",
        "  background: transparent;",
        "  color: inherit;",
        "  font: inherit;",
        "  text-align: left;",
        "  cursor: pointer;",
        "  box-sizing: border-box;",
        "}",
        root + " .cx-settings-drop:hover {",
        "  background: var(--dsw-alias-interactive-bg-hover);",
        "  border-color: var(--dsw-alias-border-l4);",
        "}",
        root + " .cx-settings-drop[data-dragging='true'] {",
        "  background: var(--dsw-alias-interactive-bg-hover-accent);",
        "  border-color: var(--dsw-alias-state-business-primary);",
        "}",
        root + " .cx-settings-drop[data-busy='true'] {",
        "  cursor: progress;",
        "  opacity: 0.7;",
        "}",
        root + " .cx-settings-drop-title {",
        "  font-size: 13px;",
        "  line-height: 20px;",
        "}",
        root + " .cx-settings-drop-hint {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12px;",
        "  line-height: 18px;",
        "}",
        root + " .cx-settings-tools {",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: space-between;",
        "  gap: 12px;",
        "}",
        root + " .cx-settings-status {",
        "  min-width: 0;",
        "  overflow: hidden;",
        "  text-overflow: ellipsis;",
        "  white-space: nowrap;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12px;",
        "}",
        root + " .cx-settings-actions {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 8px;",
        "  flex: none;",
        "}",
        root + " .cx-settings-btn {",
        "  display: inline-flex;",
        "  align-items: center;",
        "  justify-content: center;",
        "  gap: 6px;",
        "  height: 28px;",
        "  padding: 0 10px;",
        "  border: 0.5px solid var(--dsw-alias-border-l2);",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  color: var(--dsw-alias-label-primary);",
        "  font: inherit;",
        "  font-size: 12px;",
        "  line-height: 1;",
        "  cursor: pointer;",
        "  white-space: nowrap;",
        "}",
        root + " .cx-settings-btn:hover:not([disabled]) {",
        "  background: var(--dsw-alias-interactive-bg-hover);",
        "}",
        root + " .cx-settings-btn[disabled] {",
        "  opacity: 0.5;",
        "  cursor: default;",
        "}",
        root + " .cx-settings-btn-ghost {",
        "  border-color: transparent;",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-secondary);",
        "}",
        root + " .cx-settings-btn-ghost:hover:not([disabled]) {",
        "  color: var(--dsw-alias-label-primary);",
        "  background: var(--dsw-alias-interactive-bg-hover);",
        "}",
        root + " .cx-settings-field {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 5px;",
        "}",
        root + " .cx-settings-field-head {",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: space-between;",
        "  gap: 8px;",
        "}",
        root + " .cx-settings-label {",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-size: 12px;",
        "  line-height: 18px;",
        "}",
        root + " .cx-settings-input {",
        "  width: 100%;",
        "  height: 30px;",
        "  padding: 0 10px;",
        "  border: 0.5px solid var(--dsw-alias-border-l2);",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: var(--dsw-alias-bg-base);",
        "  color: var(--dsw-alias-label-primary);",
        "  font: inherit;",
        "  font-size: 13px;",
        "  box-sizing: border-box;",
        "}",
        root + " .cx-settings-input::placeholder {",
        "  color: var(--dsw-alias-label-tertiary);",
        "}",
        root + " .cx-settings-input:focus-visible {",
        "  outline: 2px solid var(--dsw-alias-state-business-primary);",
        "  outline-offset: 0;",
        "  border-color: transparent;",
        "}",
        root + " .cx-settings-range {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 10px;",
        "}",
        root + " .cx-settings-range input[type='range'] {",
        "  flex: 1 1 auto;",
        "  min-width: 0;",
        "  margin: 0;",
        "  accent-color: var(--dsw-alias-brand-primary);",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-value {",
        "  flex: none;",
        "  min-width: 84px;",
        "  text-align: right;",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-size: 12px;",
        "  font-variant-numeric: tabular-nums;",
        "}",
        root + " .cx-settings-preview {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 4px;",
        "  padding: 10px 12px;",
        "  border: 0.5px solid var(--dsw-alias-border-l1);",
        "  border-radius: var(--dsw-radius-md);",
        "  background: var(--dsw-alias-bg-base);",
        "}",
        root + " .cx-settings-preview-title {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11px;",
        "  line-height: 16px;",
        "}",
        root + " .cx-settings-preview-text {",
        "  font-family: var(--dsh-font-family-text, var(--dsw-font-family));",
        "  font-size: var(--dsh-content-font-size, 14px);",
        "  line-height: 1.55;",
        "  overflow: hidden;",
        "  text-overflow: ellipsis;",
        "  white-space: nowrap;",
        "}",
        root + " .cx-settings-preview-code {",
        "  font-family: var(--ds-font-family-code);",
        "  font-size: var(--dsh-code-font-size, 11px);",
        "  line-height: 1.6;",
        "  color: var(--dsw-alias-label-secondary);",
        "  overflow: hidden;",
        "  text-overflow: ellipsis;",
        "  white-space: nowrap;",
        "}",
        root + " .cx-settings-note {",
        "  margin: 0;",
        "  color: var(--dsw-alias-state-warn-primary);",
        "  font-size: 12px;",
        "  line-height: 18px;",
        "}",
        root + " .cx-settings-footer {",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: space-between;",
        "  gap: 12px;",
        "  flex-wrap: wrap;",
        "}",
        root + " .cx-settings-footer-note {",
        "  margin: 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12px;",
        "  line-height: 18px;",
        "}",
        /* 摘要视图（插件详情页的 folded 视图） */
        root + "-summary {",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-size: 13px;",
        "}",
        /* ===== 左下角入口（sidebar.footer.action） =====
         * 形态与行为对齐 sidebar 其他图标：纯图标、无文字；命中图标轨结构签名时
         * 收成 40×36 图标芯片（24px 图标，与 Cordis 徽章/主导航入口同规格），
         * 原生布局回退时是 28×28 小图标按钮（与标题栏 iconButton 同规格）。
         * 悬停名称浮层由 rail.js 的自绘组统一提供（同 Cordis 徽章，读 aria-label）。 */
        entry + " {",
        "  flex: none;",
        "  display: inline-flex;",
        "  align-items: center;",
        "  justify-content: center;",
        "  width: 28px;",
        "  height: 28px;",
        "  padding: 0;",
        "  border: 0;",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-secondary);",
        "  font: inherit;",
        "  line-height: 0;",
        "  cursor: pointer;",
        "}",
        entry + " svg {",
        "  flex: none;",
        "  width: 16px;",
        "  height: 16px;",
        "}",
        entry + ":hover {",
        "  background: var(--dsw-alias-interactive-bg-hover);",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        entry + ":focus-visible {",
        "  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));",
        "  outline-offset: -2px;",
        "}",
        /* 结构门控内（图标轨布局生效）：与 footArea 其它图标芯片同规格。 */
        "@supports selector(:has(*)) {",
        "  @media (min-width: 768px) {",
        "    " + railGate() + " " + entry + " {",
        "      width: 40px;",
        "      height: 36px;",
        "      margin: 0 auto;",
        "      border-radius: 10px;",
        "    }",
        "    " + railGate() + " " + entry + " svg {",
        "      width: 24px;",
        "      height: 24px;",
        "    }",
        "  }",
        "}",
        /* ===== 自定义标志（sidebar.brand.mark 占用者） ===== */
        brand + " {",
        "  display: block;",
        "  border-radius: 6px;",
        "  object-fit: contain;",
        "  pointer-events: none;",
        "}"
      ].join("\n");
    }
    __name(appearancePanelCss, "appearancePanelCss");

    // src/settings/model.js
    var APPEARANCE_VERSION = 1;
    var APPEARANCE_DEFAULTS = Object.freeze({
      logo: null,
      textFont: "",
      codeFont: "",
      textSize: null,
      codeSize: null
    });
    var SIZE_SPECS = Object.freeze({
      text: Object.freeze({ min: 10, max: 22, fallback: 14 }),
      code: Object.freeze({ min: 10, max: 16, fallback: 11 })
    });
    var FONT_PRESETS = Object.freeze({
      text: Object.freeze([
        { label: "\u7CFB\u7EDF\u65E0\u886C\u7EBF", value: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif" },
        { label: "\u7CFB\u7EDF\u886C\u7EBF", value: "'Songti SC', 'Noto Serif SC', Georgia, serif" },
        { label: "Inter", value: "Inter, -apple-system, 'PingFang SC', sans-serif" },
        { label: "\u82F9\u65B9 / PingFang", value: "'PingFang SC', -apple-system, sans-serif" }
      ]),
      code: Object.freeze([
        { label: "SF Mono", value: "'SF Mono', Menlo, monospace" },
        { label: "Menlo", value: "Menlo, monospace" },
        { label: "JetBrains Mono", value: "'JetBrains Mono', 'SF Mono', monospace" },
        { label: "Fira Code", value: "'Fira Code', 'SF Mono', monospace" }
      ])
    });
    var LOGO_LIMITS = Object.freeze({
      maxBytes: 2 * 1024 * 1024,
      maxEdge: 256,
      maxDataUrlLength: 600 * 1024,
      maxNameLength: 120
    });
    var FONT_FORBIDDEN = /[;{}<>\\\u0000-\u001f\u007f]/;
    function normalizeFont(value) {
      if (typeof value !== "string") return "";
      const trimmed = value.replace(/\s+/g, " ").trim().slice(0, 300);
      if (!trimmed) return "";
      if (FONT_FORBIDDEN.test(trimmed) || /url\(/i.test(trimmed)) return "";
      return trimmed;
    }
    __name(normalizeFont, "normalizeFont");
    function normalizeSize(value, role) {
      const spec = SIZE_SPECS[role];
      const number = typeof value === "number" ? value : Number(value);
      if (!Number.isInteger(number)) return null;
      if (number < spec.min || number > spec.max) return null;
      return number;
    }
    __name(normalizeSize, "normalizeSize");
    function normalizeLogo(value) {
      if (value === null || typeof value !== "object") return null;
      const { dataUrl, name } = (
        /** @type {Record<string, unknown>} */
        value
      );
      if (typeof dataUrl !== "string" || !/^data:image\/[a-z0-9.+-]+[;,]/i.test(dataUrl)) return null;
      if (dataUrl.length > LOGO_LIMITS.maxDataUrlLength) return null;
      const safeName = typeof name === "string" ? name.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, LOGO_LIMITS.maxNameLength) : "";
      return { dataUrl, name: safeName };
    }
    __name(normalizeLogo, "normalizeLogo");
    function normalizeAppearance(raw) {
      const source = raw !== null && typeof raw === "object" ? (
        /** @type {Record<string, unknown>} */
        raw
      ) : {};
      return Object.freeze({
        logo: normalizeLogo(source.logo),
        textFont: normalizeFont(source.textFont),
        codeFont: normalizeFont(source.codeFont),
        textSize: normalizeSize(source.textSize, "text"),
        codeSize: normalizeSize(source.codeSize, "code")
      });
    }
    __name(normalizeAppearance, "normalizeAppearance");
    function sameAppearance(left, right) {
      return left.textFont === right.textFont && left.codeFont === right.codeFont && left.textSize === right.textSize && left.codeSize === right.codeSize && left.logo?.dataUrl === right.logo?.dataUrl && left.logo?.name === right.logo?.name;
    }
    __name(sameAppearance, "sameAppearance");
    function appearanceLayerCss(values) {
      const lines = ["/* @local/codex-style appearance layer */", "body {"];
      if (values.textFont) lines.push(`  --dsh-font-family-text: ${values.textFont} !important;`);
      if (values.codeFont) lines.push(`  --dsh-font-family-code: ${values.codeFont} !important;`);
      if (values.textSize !== null) lines.push(`  --dsh-content-font-size: ${values.textSize}px !important;`);
      if (values.codeSize !== null) lines.push(`  --dsh-code-font-size: ${values.codeSize}px !important;`);
      lines.push("}");
      return lines.join("\n");
    }
    __name(appearanceLayerCss, "appearanceLayerCss");
    function readRaw(storage) {
      if (storage === void 0) return null;
      try {
        return storage.getItem(STORAGE_KEYS.appearance);
      } catch (_error) {
        return null;
      }
    }
    __name(readRaw, "readRaw");
    function createAppearanceStore(options = {}) {
      const storage = options.storage;
      let storageError = false;
      let values = APPEARANCE_DEFAULTS;
      const stored = readRaw(storage);
      if (stored !== null) {
        try {
          const parsed = JSON.parse(stored);
          values = normalizeAppearance(parsed?.value ?? parsed);
          if (parsed?.v !== void 0 && parsed.v !== APPEARANCE_VERSION) {
            storageError = false;
          }
        } catch (_error) {
          values = APPEARANCE_DEFAULTS;
        }
      }
      let snapshot = Object.freeze({ values, storageError });
      const listeners = /* @__PURE__ */ new Set();
      const publish = /* @__PURE__ */ __name(() => {
        snapshot = Object.freeze({ values, storageError });
        for (const listener of listeners) {
          try {
            listener();
          } catch (_error) {
          }
        }
      }, "publish");
      const persist = /* @__PURE__ */ __name(() => {
        if (storage === void 0) {
          storageError = true;
          return;
        }
        try {
          storage.setItem(STORAGE_KEYS.appearance, JSON.stringify({ v: APPEARANCE_VERSION, value: values }));
          storageError = false;
        } catch (_error) {
          storageError = true;
        }
      }, "persist");
      return {
        getSnapshot: /* @__PURE__ */ __name(() => snapshot, "getSnapshot"),
        subscribe(listener) {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
        update(patch) {
          const next = normalizeAppearance({ ...values, ...patch });
          if (sameAppearance(next, values) && storageError === false) return;
          values = next;
          persist();
          publish();
        },
        setLogo(logo) {
          const normalized = normalizeLogo(logo);
          if (normalized === null) return;
          values = Object.freeze({ ...values, logo: normalized });
          persist();
          publish();
        },
        clearLogo() {
          if (values.logo === null) return;
          values = Object.freeze({ ...values, logo: null });
          persist();
          publish();
        },
        reset() {
          values = APPEARANCE_DEFAULTS;
          persist();
          publish();
        }
      };
    }
    __name(createAppearanceStore, "createAppearanceStore");
    function safeStorage() {
      try {
        if (typeof localStorage === "undefined") return void 0;
        localStorage.getItem(STORAGE_KEYS.appearance);
        return localStorage;
      } catch (_error) {
        return void 0;
      }
    }
    __name(safeStorage, "safeStorage");

    // src/settings/apply.js
    function installAppearanceLayer(values) {
      if (typeof document === "undefined") {
        return { set() {
        }, dispose() {
        } };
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
          }
        },
        dispose() {
          try {
            el.remove();
          } catch (_error) {
          }
        }
      };
    }
    __name(installAppearanceLayer, "installAppearanceLayer");

    // src/settings/copy.js
    var COPY = {
      zh: {
        nav: "Codex \u98CE\u683C",
        entry: "\u5916\u89C2\u8BBE\u7F6E",
        title: "Codex \u98CE\u683C\u5916\u89C2",
        intro: "\u81EA\u5B9A\u4E49\u4FA7\u680F\u6807\u5FD7\u4E0E\u754C\u9762\u5B57\u4F53\u3002\u6539\u52A8\u5373\u65F6\u751F\u6548\uFF0C\u53EA\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\u3002",
        logoTitle: "\u6807\u5FD7",
        logoDesc: "\u66FF\u6362\u5DE6\u680F\u5DE6\u4E0A\u89D2\u7684\u9ED8\u8BA4\u6807\u5FD7\uFF1B\u5EFA\u8BAE\u65B9\u5F62\u3001\u900F\u660E\u80CC\u666F\u7684 PNG \u6216 SVG\uFF0C\u4F1A\u81EA\u52A8\u7F29\u653E\u5230 256px\u3002",
        logoChoose: "\u9009\u62E9\u56FE\u7247",
        logoDrop: "\u62D6\u5165\u56FE\u7247\uFF0C\u6216\u70B9\u51FB\u9009\u62E9",
        logoDropHint: "PNG / JPG / SVG / WebP\uFF0C\u4E0D\u8D85\u8FC7 2MB",
        logoReset: "\u6062\u590D\u9ED8\u8BA4",
        logoAria: "\u4E0A\u4F20\u4FA7\u680F\u6807\u5FD7",
        logoCurrent: "\u5F53\u524D\uFF1A{name}",
        logoDefault: "\u4F7F\u7528\u9ED8\u8BA4\u6807\u5FD7",
        logoUploading: "\u6B63\u5728\u5904\u7406\u56FE\u7247\u2026",
        logoErrorType: "\u4E0D\u652F\u6301\u7684\u56FE\u7247\u683C\u5F0F\uFF0C\u8BF7\u9009\u62E9 PNG / JPG / SVG / WebP\u3002",
        logoErrorSize: "\u56FE\u7247\u592A\u5927\uFF08\u4E0A\u9650 2MB\uFF09\uFF0C\u8BF7\u538B\u7F29\u540E\u518D\u8BD5\u3002",
        logoErrorRead: "\u56FE\u7247\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u6362\u4E00\u5F20\u518D\u8BD5\u3002",
        logoErrorLarge: "\u56FE\u7247\u5904\u7406\u7ED3\u679C\u8FC7\u5927\uFF0C\u8BF7\u4F7F\u7528\u66F4\u7B80\u5355\u7684\u56FE\u5F62\u3002",
        fontTitle: "\u5B57\u4F53",
        fontDesc: "\u7559\u7A7A\u8868\u793A\u8DDF\u968F\u5BBF\u4E3B\u9ED8\u8BA4\uFF1B\u53EF\u5199\u591A\u4E2A\u5B57\u4F53\u540D\uFF0C\u7528\u9017\u53F7\u5206\u9694\uFF08\u897F\u6587\u5728\u524D\u3001\u4E2D\u6587\u5728\u540E\uFF09\u3002",
        textFontLabel: "\u6B63\u6587\u5B57\u4F53",
        codeFontLabel: "\u4EE3\u7801\u5B57\u4F53",
        fontPlaceholder: "\u8DDF\u968F\u5BBF\u4E3B",
        sizeTextLabel: "\u6B63\u6587\u5B57\u53F7",
        sizeCodeLabel: "\u4EE3\u7801\u5B57\u53F7",
        sizeDefault: "\u8DDF\u968F\u5BBF\u4E3B\uFF08{px}px\uFF09",
        sizeValue: "{px}px",
        reset: "\u6062\u590D\u9ED8\u8BA4",
        previewTitle: "\u9884\u89C8",
        previewText: "\u6B63\u6587\u793A\u4F8B \xB7 The quick brown fox jumps over 0123456789",
        previewCode: "const answer = 42 // \u4EE3\u7801\u793A\u4F8B",
        footerReset: "\u5168\u90E8\u6062\u590D\u9ED8\u8BA4",
        footerNote: "\u53EA\u5F71\u54CD\u672C\u673A\u754C\u9762\uFF1B\u63D2\u4EF6\u88AB\u7981\u7528\u6216\u6E05\u9664\u540E\u7ACB\u5373\u6062\u590D\u5BBF\u4E3B\u5916\u89C2\u3002",
        storageError: "\u8BBE\u7F6E\u65E0\u6CD5\u5199\u5165\u672C\u673A\u5B58\u50A8\uFF08\u53EF\u80FD\u662F\u9690\u79C1\u6A21\u5F0F\u6216\u7A7A\u95F4\u4E0D\u8DB3\uFF09\uFF0C\u672C\u6B21\u6539\u52A8\u4EC5\u5728\u5F53\u524D\u9875\u9762\u751F\u6548\u3002",
        summary: "\u5916\u89C2\uFF1A\u81EA\u5B9A\u4E49\u4FA7\u680F\u6807\u5FD7\u4E0E\u754C\u9762\u5B57\u4F53"
      },
      en: {
        nav: "Codex style",
        entry: "Appearance",
        title: "Codex style appearance",
        intro: "Customize the sidebar mark and interface fonts. Changes apply immediately and stay on this device.",
        logoTitle: "Sidebar mark",
        logoDesc: "Replaces the default mark at the top-left of the sidebar. A square, transparent PNG or SVG works best; it is scaled to 256px.",
        logoChoose: "Choose image",
        logoDrop: "Drop an image, or click to choose",
        logoDropHint: "PNG / JPG / SVG / WebP, up to 2MB",
        logoReset: "Use default",
        logoAria: "Upload sidebar mark",
        logoCurrent: "Current: {name}",
        logoDefault: "Using the default mark",
        logoUploading: "Processing image\u2026",
        logoErrorType: "Unsupported image format. Choose PNG / JPG / SVG / WebP.",
        logoErrorSize: "Image is too large (2MB max). Compress it and try again.",
        logoErrorRead: "The image could not be read. Try another one.",
        logoErrorLarge: "The processed image is too large. Try a simpler graphic.",
        fontTitle: "Fonts",
        fontDesc: "Leave empty to follow the host default; separate several family names with commas (Western first, Chinese last).",
        textFontLabel: "Text font",
        codeFontLabel: "Code font",
        fontPlaceholder: "Host default",
        sizeTextLabel: "Text size",
        sizeCodeLabel: "Code size",
        sizeDefault: "Host default ({px}px)",
        sizeValue: "{px}px",
        reset: "Reset",
        previewTitle: "Preview",
        previewText: "Body sample \xB7 The quick brown fox jumps over 0123456789",
        previewCode: "const answer = 42 // code sample",
        footerReset: "Reset all",
        footerNote: "This only affects the local interface; disabling or removing the plugin restores the host look.",
        storageError: "Settings could not be written to local storage (private mode or quota). Changes last for this page only.",
        summary: "Appearance: custom sidebar mark and interface fonts"
      }
    };
    function copyKey(active) {
      return typeof active === "string" && /^en\b/i.test(active) ? "en" : "zh";
    }
    __name(copyKey, "copyKey");
    function makeTranslate(locale) {
      const current = /* @__PURE__ */ __name(() => {
        try {
          const snapshot = typeof locale?.getSnapshot === "function" ? locale.getSnapshot() : locale?.getLocale?.();
          if (typeof snapshot?.active === "string" && snapshot.active) return snapshot.active;
        } catch (_error) {
        }
        if (typeof document !== "undefined" && typeof document.documentElement?.lang === "string") {
          return document.documentElement.lang;
        }
        return "zh-CN";
      }, "current");
      return (key, params) => {
        const dict = COPY[copyKey(current())] || COPY.zh;
        const template = dict[key] ?? COPY.zh[key] ?? key;
        if (!params) return template;
        return template.replace(
          /\{(\w+)\}/g,
          (match, name) => name in params ? String(params[name]) : match
        );
      };
    }
    __name(makeTranslate, "makeTranslate");

    // src/settings/files.js
    var LOGO_ERRORS = Object.freeze({
      type: "logo-error-type",
      size: "logo-error-size",
      read: "logo-error-read",
      large: "logo-error-large"
    });
    var ALLOWED_TYPES = /* @__PURE__ */ new Set(["image/png", "image/jpeg", "image/svg+xml", "image/webp"]);
    function mimeOf(file) {
      if (typeof file.type === "string" && ALLOWED_TYPES.has(file.type)) return file.type;
      const name = typeof file.name === "string" ? file.name.toLowerCase() : "";
      if (name.endsWith(".svg")) return "image/svg+xml";
      if (name.endsWith(".png")) return "image/png";
      if (name.endsWith(".jpg") || name.endsWith(".jpeg")) return "image/jpeg";
      if (name.endsWith(".webp")) return "image/webp";
      return typeof file.type === "string" ? file.type : "";
    }
    __name(mimeOf, "mimeOf");
    function validateLogoFile(file) {
      if (file === null || typeof file !== "object") throw new Error(LOGO_ERRORS.read);
      const mime = mimeOf(file);
      if (!ALLOWED_TYPES.has(mime)) throw new Error(LOGO_ERRORS.type);
      if (typeof file.size === "number" && file.size > LOGO_LIMITS.maxBytes) throw new Error(LOGO_ERRORS.size);
      return mime;
    }
    __name(validateLogoFile, "validateLogoFile");
    async function readSvg(file) {
      let text;
      try {
        text = typeof file.text === "function" ? await file.text() : await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result ?? ""));
          reader.onerror = () => reject(new Error(LOGO_ERRORS.read));
          reader.readAsText(file);
        });
      } catch (_error) {
        throw new Error(LOGO_ERRORS.read);
      }
      if (!/<svg[\s>]/i.test(text)) throw new Error(LOGO_ERRORS.type);
      const dataUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(text);
      if (dataUrl.length > LOGO_LIMITS.maxDataUrlLength) throw new Error(LOGO_ERRORS.large);
      return dataUrl;
    }
    __name(readSvg, "readSvg");
    async function readRaster(file, mime) {
      const view = typeof document !== "undefined" ? document.defaultView : null;
      const createObjectURL = view && typeof view.URL?.createObjectURL === "function" ? view.URL.createObjectURL.bind(view.URL) : void 0;
      const revokeObjectURL = view && typeof view.URL?.revokeObjectURL === "function" ? view.URL.revokeObjectURL.bind(view.URL) : void 0;
      if (createObjectURL === void 0 || typeof Image === "undefined") throw new Error(LOGO_ERRORS.read);
      const url = createObjectURL(file);
      try {
        const image = await new Promise((resolve, reject) => {
          const element = new Image();
          element.onload = () => resolve(element);
          element.onerror = () => reject(new Error(LOGO_ERRORS.read));
          element.src = url;
        });
        const width = image.naturalWidth || image.width;
        const height = image.naturalHeight || image.height;
        if (!width || !height) throw new Error(LOGO_ERRORS.read);
        const canvas = document.createElement("canvas");
        for (const maxEdge of [LOGO_LIMITS.maxEdge, Math.floor(LOGO_LIMITS.maxEdge * 0.75), Math.floor(LOGO_LIMITS.maxEdge / 2)]) {
          const scale = Math.min(1, maxEdge / Math.max(width, height));
          canvas.width = Math.max(1, Math.round(width * scale));
          canvas.height = Math.max(1, Math.round(height * scale));
          const context = canvas.getContext("2d");
          if (context === null) throw new Error(LOGO_ERRORS.read);
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.imageSmoothingEnabled = true;
          context.imageSmoothingQuality = "high";
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL("image/png");
          if (dataUrl.length <= LOGO_LIMITS.maxDataUrlLength) return dataUrl;
        }
        throw new Error(LOGO_ERRORS.large);
      } catch (error) {
        if (error instanceof Error && error.message.startsWith("logo-error-")) throw error;
        throw new Error(LOGO_ERRORS.read);
      } finally {
        if (revokeObjectURL !== void 0) revokeObjectURL(url);
      }
    }
    __name(readRaster, "readRaster");
    async function readLogoFile(file) {
      const mime = validateLogoFile(file);
      const dataUrl = mime === "image/svg+xml" ? await readSvg(file) : await readRaster(file, mime);
      const rawName = typeof file.name === "string" ? file.name : "";
      const name = rawName.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, LOGO_LIMITS.maxNameLength);
      return { dataUrl, name };
    }
    __name(readLogoFile, "readLogoFile");

    // src/settings/ui.js
    var LOGO_ERROR_COPY = {
      [LOGO_ERRORS.type]: "logoErrorType",
      [LOGO_ERRORS.size]: "logoErrorSize",
      [LOGO_ERRORS.read]: "logoErrorRead",
      [LOGO_ERRORS.large]: "logoErrorLarge"
    };
    function createAppearanceUi(React2, options) {
      const { store, t, locale } = options;
      const h = React2.createElement;
      const useExternal = typeof React2.useSyncExternalStore === "function" ? React2.useSyncExternalStore : null;
      function useAppearanceSnapshot() {
        const subscribe = React2.useCallback((listener) => store.subscribe(listener), []);
        const getSnapshot = React2.useCallback(() => store.getSnapshot(), []);
        if (useExternal !== null) return useExternal(subscribe, getSnapshot);
        return useFallback(subscribe, getSnapshot);
      }
      __name(useAppearanceSnapshot, "useAppearanceSnapshot");
      function useFallback(subscribe, getSnapshot) {
        const [value, setValue] = React2.useState(getSnapshot);
        React2.useEffect(() => {
          const off = subscribe(() => setValue(getSnapshot()));
          setValue(getSnapshot());
          return off;
        }, [subscribe, getSnapshot]);
        return value;
      }
      __name(useFallback, "useFallback");
      function useLocaleRevision() {
        const subscribe = React2.useCallback((listener) => {
          if (locale === void 0 || locale === null || typeof locale.subscribe !== "function") return () => {
          };
          return locale.subscribe(listener);
        }, []);
        const getRevision = React2.useCallback(() => {
          if (locale === void 0 || locale === null || typeof locale.getSnapshot !== "function") return 0;
          const snapshot = locale.getSnapshot();
          if (typeof snapshot?.revision === "number") return snapshot.revision;
          return typeof snapshot?.active === "string" ? snapshot.active : 0;
        }, []);
        if (useExternal !== null) return useExternal(subscribe, getRevision);
        return 0;
      }
      __name(useLocaleRevision, "useLocaleRevision");
      function SlidersIcon({ size = 16 }) {
        return h(
          "svg",
          {
            viewBox: "0 0 16 16",
            width: size,
            height: size,
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.4,
            strokeLinecap: "round",
            "aria-hidden": true
          },
          h("path", { d: "M2 4.5h7" }),
          h("path", { d: "M12.6 4.5H14" }),
          h("circle", { cx: 10.8, cy: 4.5, r: 1.6 }),
          h("path", { d: "M2 11.5h2.2" }),
          h("path", { d: "M7.8 11.5H14" }),
          h("circle", { cx: 5.6, cy: 11.5, r: 1.6 })
        );
      }
      __name(SlidersIcon, "SlidersIcon");
      function FontRow({ field, labelKey, presetKey, listId }) {
        const snapshot = useAppearanceSnapshot();
        const stored = snapshot.values[field];
        const [draft, setDraft] = React2.useState(null);
        const shown = draft === null ? stored : draft;
        return h(
          "div",
          { className: "cx-settings-field" },
          h(
            "div",
            { className: "cx-settings-field-head" },
            h("span", { className: "cx-settings-label" }, t(labelKey)),
            h("button", {
              type: "button",
              className: "cx-settings-btn cx-settings-btn-ghost",
              disabled: stored === "",
              onClick: /* @__PURE__ */ __name(() => {
                setDraft(null);
                store.update({ [field]: "" });
              }, "onClick")
            }, t("reset"))
          ),
          h("input", {
            className: "cx-settings-input",
            type: "text",
            list: listId,
            spellCheck: false,
            autoComplete: "off",
            placeholder: t("fontPlaceholder"),
            value: shown,
            onChange: /* @__PURE__ */ __name((event) => {
              const raw = event.currentTarget.value;
              setDraft(raw);
              store.update({ [field]: raw });
            }, "onChange"),
            onBlur: /* @__PURE__ */ __name(() => setDraft(null), "onBlur"),
            "aria-label": t(labelKey)
          })
        );
      }
      __name(FontRow, "FontRow");
      function SizeRow({ role, field, labelKey }) {
        const snapshot = useAppearanceSnapshot();
        const spec = SIZE_SPECS[role];
        const value = snapshot.values[field];
        const sliderValue = value === null ? spec.fallback : value;
        return h(
          "div",
          { className: "cx-settings-field" },
          h(
            "div",
            { className: "cx-settings-field-head" },
            h("span", { className: "cx-settings-label" }, t(labelKey)),
            h("button", {
              type: "button",
              className: "cx-settings-btn cx-settings-btn-ghost",
              disabled: value === null,
              onClick: /* @__PURE__ */ __name(() => store.update({ [field]: null }), "onClick")
            }, t("reset"))
          ),
          h(
            "div",
            { className: "cx-settings-range" },
            h("input", {
              type: "range",
              min: spec.min,
              max: spec.max,
              step: 1,
              value: sliderValue,
              onChange: /* @__PURE__ */ __name((event) => store.update({ [field]: normalizeSize(Number(event.currentTarget.value), role) }), "onChange"),
              "aria-label": t(labelKey),
              "aria-valuetext": value === null ? t("sizeDefault", { px: spec.fallback }) : t("sizeValue", { px: value })
            }),
            h(
              "span",
              { className: "cx-settings-value" },
              value === null ? t("sizeDefault", { px: spec.fallback }) : t("sizeValue", { px: value })
            )
          )
        );
      }
      __name(SizeRow, "SizeRow");
      function LogoCard() {
        const snapshot = useAppearanceSnapshot();
        const logo = snapshot.values.logo;
        const inputRef = React2.useRef(null);
        const [busy, setBusy] = React2.useState(false);
        const [dragging, setDragging] = React2.useState(false);
        const [errorKey, setErrorKey] = React2.useState("");
        const handleFile = React2.useCallback(async (file) => {
          if (!file) return;
          setBusy(true);
          setErrorKey("");
          try {
            store.setLogo(await readLogoFile(file));
          } catch (error) {
            const key = LOGO_ERROR_COPY[
              /** @type {Error} */
              error?.message
            ] ?? "logoErrorRead";
            setErrorKey(key);
          } finally {
            setBusy(false);
          }
        }, []);
        const openPicker = /* @__PURE__ */ __name(() => {
          if (busy) return;
          inputRef.current?.click();
        }, "openPicker");
        return h(
          "section",
          { className: "cx-settings-card" },
          h(
            "div",
            { className: "cx-settings-card-head" },
            h(
              "div",
              null,
              h("h3", { className: "cx-settings-card-title" }, t("logoTitle")),
              h("p", { className: "cx-settings-card-desc" }, t("logoDesc"))
            )
          ),
          h(
            "div",
            { className: "cx-settings-logo-row" },
            h(
              "div",
              { className: "cx-settings-logo-preview" },
              logo === null ? h("span", { className: "cx-settings-logo-empty", "aria-hidden": true }, "\u2014") : h("img", { src: logo.dataUrl, alt: "", decoding: "async" })
            ),
            h(
              "button",
              {
                type: "button",
                className: "cx-settings-drop",
                "data-dragging": dragging ? "true" : "false",
                "data-busy": busy ? "true" : "false",
                "aria-label": t("logoAria"),
                onClick: openPicker,
                onDragOver: /* @__PURE__ */ __name((event) => {
                  event.preventDefault();
                  if (!dragging) setDragging(true);
                }, "onDragOver"),
                onDragLeave: /* @__PURE__ */ __name(() => setDragging(false), "onDragLeave"),
                onDrop: /* @__PURE__ */ __name((event) => {
                  event.preventDefault();
                  setDragging(false);
                  const file = event.dataTransfer?.files?.[0];
                  void handleFile(file);
                }, "onDrop")
              },
              h("span", { className: "cx-settings-drop-title" }, busy ? t("logoUploading") : t("logoDrop")),
              h("span", { className: "cx-settings-drop-hint" }, t("logoDropHint"))
            )
          ),
          h(
            "div",
            { className: "cx-settings-tools" },
            h(
              "span",
              { className: "cx-settings-status" },
              logo === null ? t("logoDefault") : t("logoCurrent", { name: logo.name || "image" })
            ),
            h(
              "div",
              { className: "cx-settings-actions" },
              h("button", {
                type: "button",
                className: "cx-settings-btn",
                disabled: busy,
                onClick: openPicker
              }, t("logoChoose")),
              h("button", {
                type: "button",
                className: "cx-settings-btn cx-settings-btn-ghost",
                disabled: logo === null || busy,
                onClick: /* @__PURE__ */ __name(() => {
                  setErrorKey("");
                  store.clearLogo();
                }, "onClick")
              }, t("logoReset"))
            )
          ),
          errorKey ? h("p", { className: "cx-settings-note", role: "alert" }, t(errorKey)) : null,
          h("input", {
            ref: inputRef,
            type: "file",
            accept: "image/png,image/jpeg,image/svg+xml,image/webp",
            style: { display: "none" },
            tabIndex: -1,
            "aria-hidden": true,
            onChange: /* @__PURE__ */ __name((event) => {
              const input = event.currentTarget;
              const file = input.files?.[0];
              input.value = "";
              void handleFile(file);
            }, "onChange")
          })
        );
      }
      __name(LogoCard, "LogoCard");
      function FontCard() {
        const snapshot = useAppearanceSnapshot();
        const listIds = { text: "cx-font-text-list", code: "cx-font-code-list" };
        return h(
          "section",
          { className: "cx-settings-card" },
          h(
            "div",
            { className: "cx-settings-card-head" },
            h(
              "div",
              null,
              h("h3", { className: "cx-settings-card-title" }, t("fontTitle")),
              h("p", { className: "cx-settings-card-desc" }, t("fontDesc"))
            )
          ),
          h(
            "datalist",
            { id: listIds.text },
            FONT_PRESETS.text.map((preset) => h("option", { key: preset.value, value: preset.value }, preset.label))
          ),
          h(
            "datalist",
            { id: listIds.code },
            FONT_PRESETS.code.map((preset) => h("option", { key: preset.value, value: preset.value }, preset.label))
          ),
          h(FontRow, { field: "textFont", labelKey: "textFontLabel", presetKey: "text", listId: listIds.text }),
          h(FontRow, { field: "codeFont", labelKey: "codeFontLabel", presetKey: "code", listId: listIds.code }),
          h(SizeRow, { role: "text", field: "textSize", labelKey: "sizeTextLabel" }),
          h(SizeRow, { role: "code", field: "codeSize", labelKey: "sizeCodeLabel" }),
          h(
            "div",
            { className: "cx-settings-preview", "aria-hidden": true },
            h("span", { className: "cx-settings-preview-title" }, t("previewTitle")),
            h("span", { className: "cx-settings-preview-text" }, t("previewText")),
            h("span", { className: "cx-settings-preview-code" }, t("previewCode"))
          ),
          snapshot.storageError ? h("p", { className: "cx-settings-note", role: "status" }, t("storageError")) : null
        );
      }
      __name(FontCard, "FontCard");
      function AppearancePage() {
        const snapshot = useAppearanceSnapshot();
        useLocaleRevision();
        return h(
          "div",
          { className: OWN.settings, "data-codex-settings": "" },
          h(
            "header",
            { className: "cx-settings-head" },
            h("h2", null, t("title")),
            h("p", { className: "cx-settings-intro" }, t("intro"))
          ),
          h(LogoCard),
          h(FontCard),
          h(
            "footer",
            { className: "cx-settings-footer" },
            h("p", { className: "cx-settings-footer-note" }, t("footerNote")),
            h("button", {
              type: "button",
              className: "cx-settings-btn",
              disabled: snapshot.values.logo === null && snapshot.values.textFont === "" && snapshot.values.codeFont === "" && snapshot.values.textSize === null && snapshot.values.codeSize === null,
              onClick: /* @__PURE__ */ __name(() => store.reset(), "onClick")
            }, t("footerReset"))
          )
        );
      }
      __name(AppearancePage, "AppearancePage");
      function AppearanceSection(props) {
        if (props?.view === "summary") {
          return h("span", { className: OWN.settings + "-summary" }, t("summary"));
        }
        return h(AppearancePage);
      }
      __name(AppearanceSection, "AppearanceSection");
      function BrandMark({ size }) {
        const snapshot = useAppearanceSnapshot();
        const logo = snapshot.values.logo;
        if (logo === null) return null;
        const px = typeof size === "number" && size > 0 ? size : 24;
        return h("img", {
          className: OWN.brandImage,
          src: logo.dataUrl,
          alt: "",
          width: px,
          height: px,
          draggable: false,
          decoding: "async",
          style: { width: px + "px", height: px + "px" }
        });
      }
      __name(BrandMark, "BrandMark");
      function SettingsEntry({ openSettings }) {
        useLocaleRevision();
        const label = t("entry");
        return h(
          "button",
          {
            type: "button",
            className: OWN.settingsEntry,
            "aria-label": label,
            "aria-haspopup": "dialog",
            onClick: /* @__PURE__ */ __name((event) => {
              event.preventDefault();
              event.stopPropagation();
              if (typeof openSettings === "function") openSettings();
            }, "onClick")
          },
          h(SlidersIcon, { size: 24 })
        );
      }
      __name(SettingsEntry, "SettingsEntry");
      function SectionIcon({ size }) {
        return h(SlidersIcon, { size: typeof size === "number" && size > 0 ? size : 16 });
      }
      __name(SectionIcon, "SectionIcon");
      return { AppearanceSection, BrandMark, SettingsEntry, SectionIcon };
    }
    __name(createAppearanceUi, "createAppearanceUi");

    // src/settings/register.js
    var SECTION_ORDER = 25;
    var BUNDLE_KEY = SOURCE;
    var ENTRY_ORDER = 40;
    function serviceOf(ctx, name) {
      try {
        if (typeof ctx.get === "function") return ctx.get(name, false);
        return ctx[name];
      } catch (_error) {
        return void 0;
      }
    }
    __name(serviceOf, "serviceOf");
    function topModalName() {
      if (typeof document === "undefined" || typeof document.querySelectorAll !== "function") return null;
      try {
        const dialogs = document.querySelectorAll("[data-shortcut-modal]");
        const top = dialogs[dialogs.length - 1];
        if (top === void 0) return null;
        const name = top.getAttribute("data-shortcut-modal");
        return name && name.length > 0 ? name : "other";
      } catch (_error) {
        return null;
      }
    }
    __name(topModalName, "topModalName");
    function invokeSettingsOpen(ctx) {
      const shortcuts = serviceOf(ctx, "shortcuts");
      if (shortcuts === void 0 || shortcuts === null) return false;
      const registry = shortcuts.registry;
      const invoke = typeof shortcuts.invoke === "function" ? shortcuts.invoke.bind(shortcuts) : registry !== void 0 && registry !== null && typeof registry.invoke === "function" ? registry.invoke.bind(registry) : void 0;
      if (invoke === void 0) return false;
      const commands = registry?.commands;
      if (commands !== void 0 && commands !== null && typeof commands.has === "function" && !commands.has("settings.open")) {
        return false;
      }
      invoke("settings.open", { modal: topModalName() });
      return true;
    }
    __name(invokeSettingsOpen, "invokeSettingsOpen");
    function openSettingsHome(ctx) {
      if (topModalName() === "settings") return;
      try {
        if (invokeSettingsOpen(ctx)) return;
      } catch (_error) {
      }
      try {
        const navigation = serviceOf(ctx, "pluginNavigation");
        const layout = serviceOf(ctx, "layout");
        if (navigation !== void 0 && navigation !== null && typeof navigation.openBundle === "function") {
          navigation.openBundle(BUNDLE_KEY);
          return;
        }
        if (layout !== void 0 && layout !== null && typeof layout.selectPanel === "function") {
          layout.selectPanel("plugins");
        }
      } catch (_error) {
      }
    }
    __name(openSettingsHome, "openSettingsHome");
    function installAppearance(ctx) {
      const store = createAppearanceStore({ storage: safeStorage() });
      const locale = serviceOf(ctx, "locale");
      const t = makeTranslate(locale);
      const slots = serviceOf(ctx, "slots");
      const disposers = [];
      const layer = installAppearanceLayer(store.getSnapshot().values);
      disposers.push(() => layer.dispose());
      disposers.push(store.subscribe(() => layer.set(store.getSnapshot().values)));
      disposers.push(insertStylesheet(appearancePanelCss()));
      const ui = createAppearanceUi(import_react.default, { store, t, locale });
      if (slots !== void 0 && slots !== null && typeof slots.inject === "function" && typeof slots.register === "function") {
        const inject = /* @__PURE__ */ __name((key, callback) => {
          try {
            const disposer = slots.inject(key, () => callback());
            if (typeof disposer === "function") disposers.push(disposer);
          } catch (error) {
            console.error("[codex-style] appearance slot injection failed:", key, error);
          }
        }, "inject");
        const register = /* @__PURE__ */ __name((options, component) => {
          const disposer = slots.register(
            /** @type {any} */
            options,
            component
          );
          if (typeof disposer === "function") disposers.push(disposer);
        }, "register");
        inject("settings.section", () => register({
          name: "settings.section",
          id: "codex-style",
          order: SECTION_ORDER,
          label: /* @__PURE__ */ __name(() => t("nav"), "label"),
          inject: /* @__PURE__ */ __name(() => ({ store, t, locale }), "inject")
        }, ui.AppearanceSection));
        inject("settings.section.icon", () => register({
          name: "settings.section.icon",
          id: "codex-style",
          order: SECTION_ORDER
        }, ui.SectionIcon));
        inject("plugins.bundle.config", () => register({
          name: "plugins.bundle.config",
          key: BUNDLE_KEY,
          inject: /* @__PURE__ */ __name(() => ({ store, t, locale }), "inject")
        }, ui.AppearanceSection));
        inject("sidebar.brand.mark", () => {
          let unregister;
          const sync = /* @__PURE__ */ __name(() => {
            const hasLogo = store.getSnapshot().values.logo !== null;
            if (hasLogo && unregister === void 0) {
              unregister = slots.register({ name: "sidebar.brand.mark", priority: -1 }, ui.BrandMark);
            } else if (!hasLogo && unregister !== void 0) {
              unregister();
              unregister = void 0;
            }
          }, "sync");
          const off = store.subscribe(sync);
          sync();
          return () => {
            off();
            if (unregister !== void 0) {
              unregister();
              unregister = void 0;
            }
          };
        });
        inject("sidebar.footer.action", () => register({
          name: "sidebar.footer.action",
          id: "codex-appearance",
          order: ENTRY_ORDER,
          inject: /* @__PURE__ */ __name(() => ({ openSettings: /* @__PURE__ */ __name(() => openSettingsHome(ctx), "openSettings") }), "inject")
        }, ui.SettingsEntry));
      }
      return function() {
        const errors = [];
        for (let index = disposers.length - 1; index >= 0; index--) {
          try {
            disposers[index]();
          } catch (error) {
            errors.push(error);
          }
        }
        if (errors.length > 0) {
          throw new Error("codex-style: appearance dispose \u94FE\u6709 " + errors.length + " \u4E2A disposer \u629B\u9519", { cause: errors });
        }
      };
    }
    __name(installAppearance, "installAppearance");

    // src/entry.js
    var INSTALLABLES = [
      { label: "font stack fix", install: /* @__PURE__ */ __name(() => insertStylesheet(fontCss()), "install") },
      { label: "Codex icon rail", install: /* @__PURE__ */ __name(() => insertStylesheet(railCss()), "install") },
      {
        label: "composer resize",
        install: /* @__PURE__ */ __name(() => {
          const releaseCss = insertStylesheet(composerCss());
          const releaseFeature = installComposerResize();
          return function() {
            releaseFeature();
            releaseCss();
          };
        }, "install")
      },
      { label: "conversation card", install: /* @__PURE__ */ __name(() => insertStylesheet(cardCss()), "install") },
      { label: "two-level sidebar", install: /* @__PURE__ */ __name(() => insertStylesheet(sidebarLevelsCss()), "install") },
      {
        label: "panel switch settle",
        install: /* @__PURE__ */ __name(() => {
          const releaseCss = insertStylesheet(panelSwitchCss());
          const releaseFeature = installPanelSwitchGuard();
          return function() {
            releaseFeature();
            releaseCss();
          };
        }, "install")
      },
      {
        // 最近会话浮层：样式 + 行为；服务缺失（宿主版本差异）时行为模块自行
        // no-op（fail-open），样式表仍挂载（无浮层即无消费者，不影响宿主）。
        label: "recent-session flyout",
        install: /* @__PURE__ */ __name((ctx) => {
          const releaseCss = insertStylesheet(sessionFlyoutCss());
          const releaseFeature = installSessionFlyout(ctx);
          return function() {
            releaseFeature();
            releaseCss();
          };
        }, "install")
      },
      {
        // 外观设置（logo / 字体 / 字号）：store + 覆盖样式层 + Slot 注册。
        // 宿主服务缺失时逐项跳过（fail-open），样式表仍挂载。
        label: "appearance settings",
        install: /* @__PURE__ */ __name((ctx) => installAppearance(ctx), "install")
      },
      {
        label: "warm theme tokens",
        install: /* @__PURE__ */ __name((ctx) => ctx.theme && typeof ctx.theme.overrideTokens === "function" ? ctx.theme.overrideTokens(SOURCE, TOKENS) : void 0, "install")
      }
    ];
    var EFFECT_LABEL = "codex-style: " + INSTALLABLES.map((x) => x.label).join(" + ");
    function disposeAll(disposers) {
      const errors = [];
      for (let i = disposers.length - 1; i >= 0; i--) {
        const dispose = disposers[i];
        if (typeof dispose !== "function") continue;
        try {
          dispose();
        } catch (e) {
          errors.push(e);
        }
      }
      if (errors.length) {
        throw new Error(
          "codex-style: dispose \u94FE\u6709 " + errors.length + " \u4E2A disposer \u629B\u9519\uFF08\u5176\u4F59\u5747\u5DF2\u91CA\u653E\uFF09",
          { cause: errors }
        );
      }
    }
    __name(disposeAll, "disposeAll");
    function installAll(ctx) {
      const disposers = [];
      try {
        for (const item of INSTALLABLES) {
          const dispose = item.install(ctx);
          if (typeof dispose === "function") disposers.push(dispose);
        }
      } catch (e) {
        try {
          disposeAll(disposers);
        } catch (_) {
        }
        throw e;
      }
      return function() {
        disposeAll(disposers);
      };
    }
    __name(installAll, "installAll");
    function createPlugin() {
      return {
        inject: ["theme"],
        apply(ctx) {
          if (typeof ctx.effect !== "function") return;
          ctx.effect(function() {
            return installAll(ctx);
          }, EFFECT_LABEL);
        }
      };
    }
    __name(createPlugin, "createPlugin");
    var plugin = createPlugin();

    return module.exports.plugin !== undefined ? module.exports.plugin : module.exports;
  },
});
