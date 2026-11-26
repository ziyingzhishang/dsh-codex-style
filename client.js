/* ==========================================================================
 * @local/codex-style@1.10.2 — Client 工件（由 scripts/build.mjs 从 src/ 生成）
 * 本文件是构建产物：请勿直接编辑。修改 src/ 后运行 `npm run build`。
 * src-manifest: {"src/dom-contract.js":"200139130eff8bea5487bc1d2cef3632c238a43e176427b12d16b725a1ee3fbf","src/entry.js":"c428f53f3bcadce1f9fda1c12fea9787d89d5c53e383c8b96680b6d216c4cb10","src/features/composer-resize.js":"cf32da8605edfec0b3996a2d4e10ca9021a96be416132d9e06425dcc17f043ad","src/styles/composer.js":"5be43f0fc4f83ca1238588e19d4145eb6af601925e4c7b0ca127665a72bd3d6c","src/styles/conversation-card.js":"0080f0c47e0b32a2f38d8fd3d8344bf0acbf89b397bf03f3b259c3254406daf6","src/styles/fonts.js":"6f21a9823b12a6985a4cf1aa1746aa598d10123a50fe05679b2d3ba6e000499f","src/styles/rail.js":"0d0c46ef13306c613dba7ade7c7b110c8b871e56b4a88c793261cdbd499350a3","src/styles/sidebar-levels.js":"ebfebaccd87e22c12e4c169b6f4fd9e447e1e6bc5ce6c47e5d5d3654b0311d78","src/stylesheet.js":"b3f2c14402bde133fe2660dab6f30f1eb14eeefb04069af0f07f30678006491a","src/theme-tokens.js":"d1962660fb0e89a3c2c0f945bcf72d76bde0021a7040843a68407d9c54b41f79"}
 * ========================================================================== */
window.__ModuleLoader__.load({
  id: "@local/codex-style",
  factory() {
    var __codexStyle = (() => {
      var __defProp = Object.defineProperty;
      var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
      var __getOwnPropNames = Object.getOwnPropertyNames;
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
      var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

      // src/entry.js
      var entry_exports = {};
      __export(entry_exports, {
        createPlugin: () => createPlugin,
        plugin: () => plugin
      });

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
        panelIcon: ".kB3qhq_panelIcon",
        railMark: ".kB3qhq_railMark",
        logoRow: ".kB3qhq_logoRow",
        brand: ".kB3qhq_brand",
        brandName: ".kB3qhq_brandName",
        newSession: ".kB3qhq_newSession",
        newSessionRow: ".kB3qhq_newSessionRow",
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
        connectionRoot: "._16cyo_indicator",
        connectionIcon: "._16cyo_icon",
        connectionLabel: "._16cyo_label",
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
      var APPFRAME = {
        frame: ".PIRFFq_frame",
        sidebarCol: ".PIRFFq_sidebarCol",
        centerCol: ".PIRFFq_centerCol",
        mainPanel: ".PIRFFq_mainPanel",
        leadingSeat: ".PIRFFq_leadingSeat"
      };
      var FRAME_ATTRS = {
        sidebarCollapsed: "[data-sidebar-collapsed]",
        sidebarDrawer: "[data-sidebar-drawer]",
        rightbarInstant: "[data-rightbar-instant]",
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
        frameTopClearance: "--dsh-frame-top-clearance"
      };
      var OWN = {
        hot: "cx-composer-hot",
        dragging: "cx-composer-dragging"
      };
      var STORAGE_KEYS = {
        composerHeight: "cx-composer-height"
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
        "--dsw-alias-button-info-hover": { light: "#D24A2E", dark: "#F06A4D" },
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
        /* ---- 菜单 / 浮层 ---- */
        "--dsw-menu-surface-fill": { light: "#FFFFFFF2", dark: "#2A2722F2" },
        "--dsw-alias-menu-group-header-fill": { light: "#F6F3EBF7", dark: "#22201CF7" },
        "--dsw-alias-toast-bg": { light: "#2B2822", dark: "#F5F1E8" },
        "--dsw-alias-toast-label": { light: "#FBFAF7", dark: "#1A1815" },
        "--dsw-alias-tooltip-bg": { light: "#2B2822", dark: "#F5F1E8" },
        "--dsw-alias-tooltip-key-bg": { light: "#464136", dark: "#FFF6E8" },
        "--dsw-alias-switch-thumb": { light: "#FFFFFF", dark: "#B8B0A0" },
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
      function railCss() {
        const gate = "html:not(" + SIDEBAR.windowsTitlebar + ") " + SIDEBAR.root + ":not(" + SIDEBAR.shortcutModal + "):has(> " + SIDEBAR.scrollRegion + " > " + SIDEBAR.scrollArea + " > " + SIDEBAR.panelList + ")";
        return [
          "/* ===== @local/codex-style \xB7 Codex \u5F0F\u56FE\u6807\u8F68\uFF08\u5355\u95E8\u63A7\u7ED3\u6784\u7B7E\u540D\u81EA\u68C0\uFF0C\u5931\u914D\u81EA\u52A8\u6574\u4F53\u56DE\u9000\uFF09 ===== */",
          "@supports selector(:has(*)) and selector(&) {",
          "@media (min-width: 768px) {",
          gate + " {",
          // ---- root 两列网格 ----
          "  display: grid; grid-template-columns: 56px minmax(0, 1fr); grid-template-rows: auto auto minmax(0, 1fr) auto; padding: 6px 8px 6px 0; --cx-icon: 24px; --cx-icon-dense: 20px;",
          "  & > * { grid-column: 2; }",
          "  & > " + SIDEBAR.topStrip + " { grid-column: 1 / -1; grid-row: 1; }",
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
          // :is(.collapsed, .fading)——宿主收起过渡期只挂 .fading、终态挂 .collapsed，
          // 两态统一按收起处理；root 内联宽度收起时被冻结为 lastWideWidth
          // （实测 280px），此处钉回 56px；工作区列塌陷、新会话转 40×36 图标芯片。
          //
          // 2026-11-28 顶带让位修正（用户反馈：折叠开关与 Logo 穿透红绿灯档）。
          // 窗体顶带事实（lib/main.js trafficLightPosition {x:16,y:18} + AppFrame
          // 自述 "traffic lights to x 68"）：三灯 12px 圆、8px 间距占 x16..68、
          // y18..30（灯心 y=24），OS 绘制永远压在网页之上——轨内容必须让到
          // --dsh-frame-top-clearance（AppFrame 常驻发布 48px）之下。
          // 折叠开关不在轨内：由窗口 chrome 档 shell.leading 原生座承担
          // （sidebar-levels.js：放大图标右侧 x88、灯心中线 y24）；轨顶只留品牌
          // 鲸鱼（宿主「logo 即开关」惯例，静止/悬停均保持鲸面 = logo 语义）。
          // 收起态 root 改 flex 纵排：单列 56px 轨，DOM 序即视觉序，不再硬绑行号。
          "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") { display: flex; flex-direction: column; padding: 6px 0; width: 56px !important; }",
          // 全部子项钉 56px：root 宽度过渡（280→56）期间轨内容不横移
          "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") > * { width: 56px; }",
          // darwin 窗体顶带让位。平台范围用结构等价锁定：topStrip 仅 darwin 桌面
          // 挂载（SidebarRoot: darwinDesktop && topStrip）⇒ :has(> topStrip) 即
          // 平台签名。注意：html[...] & 前缀不能用在这里——本门控以 html 开头，
          // 组合会成 html… html… 永不匹配（v1.10.1 陷阱同款；smoke 有回归锁）。
          // 终态（collapsed）：顶带 48px 让位 + 开关鲸鱼芯片（40×36 与轨内芯片
          // 同规；24px 鲸居中 → 恒在 y60..84）；鲸面钉死（悬停不换面）：展开图标
          // 在窗口 chrome 档（shell.leading 原生座），轨顶恒为 logo。
          "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.topStrip + " { margin: 0; height: auto; padding: var(" + VARS.frameTopClearance + ", 48px) 0 4px; justify-content: center; }",
          "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.topStrip + " > " + SIDEBAR.toggle + " { width: 40px; height: 36px; border-radius: 10px; }",
          "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.topStrip + " " + SIDEBAR.panelIcon + " { display: none; }",
          "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.topStrip + " " + SIDEBAR.railMark + " { display: inline-flex; }",
          // 过渡态（fading，wide=true 品牌鲸在 logoRow）与终态同像素接力：
          // 鲸鱼恒在 (x16..40, y60..84)——logoRow 自 48+6 起排、下垫 10px 使行高
          // 与终态顶带行 88px 等价，收起全程 logo 不跳位
          "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.fading + " > " + SIDEBAR.topStrip + " { display: none; }",
          "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.fading + " > " + SIDEBAR.logoRow + " { margin: 0; padding: calc(var(" + VARS.frameTopClearance + ", 48px) + 6px) 0 10px; }",
          "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.logoRow + " { display: none; }",
          // 新会话芯片：行容器入轨（按钮不是 root 直接子项，定位挂行容器），
          // 按钮收 40×36 图标芯片（此前规则挂按钮上是死选择器，芯片溢出到会话区）
          "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") > " + SIDEBAR.newSessionRow + " { margin: 4px auto 8px; justify-content: center; align-items: center; gap: 4px; }",
          "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") " + SIDEBAR.newSession + " { width: 40px; height: 36px; margin: 0; padding: 0; gap: 0; border-radius: 10px; }",
          "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") " + SIDEBAR.newSession + " svg { width: var(--cx-icon); height: var(--cx-icon); flex: none; }",
          "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") " + SIDEBAR.newSessionLabel + ", &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") " + SIDEBAR.newSessionShortcut + " { display: none; }",
          "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") " + SIDEBAR.scrollArea + " { grid-template-columns: 56px 0; }",
          "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") " + SIDEBAR.regionArea + " { display: none; }",
          // 轨不另铺底色：图标轨与内容列、窗体保持同一表面（统一地表），
          // 层级表达交给交互态 token 与悬停浮层（2026-11-26 会诊 F2）。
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
          // ---- 悬停名称浮层（仅悬停时显示；文本取真实 aria-label）----
          // 排版对齐宿主 12px/18px 行盒节奏（此前 1.4→16.8px 非整数行盒），
          // padding/margin 对齐 4dp 网格（2026-11-26 会诊）。
          "  @supports (anchor-name: --cx-panel-hover) {",
          "    & " + SIDEBAR.panelRow + ":hover, & " + CORDIS.hoverBadge + ":hover, & " + INDICATOR.connectionRoot + ":hover, & " + INDICATOR.updateRoot + ":hover { anchor-name: --cx-panel-hover; }",
          "    & " + SIDEBAR.panelRow + ":hover::after, & " + CORDIS.hoverBadge + ":hover::after, & " + INDICATOR.connectionRoot + ":hover::after, & " + INDICATOR.updateRoot + ":hover::after { content: attr(aria-label); position: fixed; position-anchor: --cx-panel-hover; position-area: right; margin-left: 8px; white-space: nowrap; pointer-events: none; z-index: 80; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-toast-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
          "  }",
          "  @supports not (anchor-name: --cx-panel-hover) {",
          "    & " + SIDEBAR.panelRow + ":hover::after, & " + CORDIS.hoverBadge + ":hover::after, & " + INDICATOR.connectionRoot + ":hover::after, & " + INDICATOR.updateRoot + ":hover::after { content: attr(aria-label); position: absolute; left: calc(100% + 8px); top: 50%; transform: translateY(-50%); white-space: nowrap; pointer-events: none; z-index: 80; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-toast-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
          "  }",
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
          // 连接指示器同规处理（瞬态出现时同样只显图标，悬停浮层给文案）
          "  & " + INDICATOR.connectionRoot + " { width: 40px; height: 36px; padding: 0; margin: 0; border-radius: 10px; display: flex; align-items: center; justify-content: center; }",
          "  & " + INDICATOR.connectionIcon + " { width: var(--cx-icon); height: var(--cx-icon); display: flex; align-items: center; justify-content: center; }",
          "  & " + INDICATOR.connectionLabel + " { display: none; }",
          "  @supports (anchor-name: --cx-account-hover) {",
          "    & " + ACCOUNT.trigger + ":hover { anchor-name: --cx-account-hover; }",
          "    & " + ACCOUNT.trigger + ":hover " + ACCOUNT.label + " { display: block; position: fixed; position-anchor: --cx-account-hover; position-area: top; margin-bottom: 8px; white-space: nowrap; pointer-events: none; z-index: 80; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-toast-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
          "  }",
          "  @supports not (anchor-name: --cx-account-hover) {",
          "    & " + ACCOUNT.trigger + ":hover " + ACCOUNT.label + " { display: block; position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%); white-space: nowrap; pointer-events: none; z-index: 80; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-toast-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
          "  }",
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
          // 隐藏式把手（M3 drag handle 规格：32×4px 圆角药丸、水平居中）：
          // 12px 上沿热区全宽命中（含卡片外 6px，WCAG 2.5.8 向 24px 目标靠拢），
          // 可见部分仅为中央 32×4px 药丸——远离两侧圆角弧线、永不悬空；悬停浮现、
          // 拖动高亮为品牌色。（padding + background-clip: content-box 布点，全整数
          // 像素，高低分屏同锐利。圆角 4px 经 padding 内缩后内容框圆角 = 4−2 = 2px，
          // 恰为 M3 drag handle 的 2dp 规格——2026-11-26 会诊修正：旧值 2px 内缩后
          // 内容圆角为 0，药丸实渲直角。）
          "  &::before { content: ''; position: absolute; left: 0; right: 0; top: -6px; height: 12px; box-sizing: border-box; padding: 4px calc(50% - 16px); background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 40%, transparent); background-clip: content-box; border-radius: 4px; opacity: 0; transition: opacity 120ms ease; pointer-events: auto; cursor: ns-resize; }",
          "  &." + OWN.hot + "::before, &." + OWN.dragging + "::before { opacity: 1; }",
          "  &." + OWN.dragging + "::before { background-color: var(--dsw-alias-state-business-primary); }",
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
          "  & > " + APPFRAME.centerCol + " { background: var(--dsw-specific-sidebar-fill); }",
          // mainPanel = 卡本体：零外边距全面贴边，靠侧栏一侧两角 16px 圆角
          "  & > " + APPFRAME.centerCol + " > " + APPFRAME.mainPanel + " { background: var(--dsw-alias-bg-base); border-radius: 16px 0 0 16px; }",
          // darwin：弧口露出的地表与侧栏同一暖玻璃材质（tint），地表一体
          "  html[data-platform=darwin] & > " + APPFRAME.centerCol + " { background: var(--dsw-specific-sidebar-tint); }",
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
          // 收起态：图标轨常驻（覆盖宿主「整列滑出隐藏」），56px 浮层压在会话卡上
          "  " + plat + FRAME_ATTRS.sidebarCollapsed + " > " + APPFRAME.sidebarCol + " { visibility: visible; transform: none; width: 56px; overflow: visible; z-index: 2; }",
          // 收起态会话区左缘让位 56px 给常驻轨（darwin 轨道归零；贴边无沟槽）
          "  html[data-platform=darwin] &" + FRAME_ATTRS.sidebarCollapsed + " > " + APPFRAME.centerCol + " { padding-left: 56px; }",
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
          "}",
          "}"
        ].join("\n");
      }
      __name(sidebarLevelsCss, "sidebarLevelsCss");

      // src/features/composer-resize.js
      var MIN_HEIGHT = 84;
      var STRIP = 6;
      var REVALIDATE_MS = 250;
      function clampHeight(px) {
        const max = Math.max(MIN_HEIGHT, Math.round(Math.min(window.innerHeight * 0.4, 480)));
        return Math.min(Math.max(px, MIN_HEIGHT), max);
      }
      __name(clampHeight, "clampHeight");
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
          top = card.getBoundingClientRect().top;
          valid = true;
          checkedAt = Date.now();
        }, "read");
        return {
          /** 命中判定；force=true 强制重读（拖拽起手必须用新坐标）。 */
          hit(e, force = false) {
            if (force || !valid || Date.now() - checkedAt > REVALIDATE_MS) read();
            return e.clientY >= top - strip && e.clientY <= top + strip;
          },
          dispose() {
            for (const fn of cleanups) fn();
          }
        };
      }
      __name(createTopEdgeProbe, "createTopEdgeProbe");
      function bindComposer(card, scrollEl, store) {
        const probe = createTopEdgeProbe(card, STRIP);
        const state = {
          dragging: false,
          hot: false,
          startY: 0,
          startH: 0,
          pendingY: 0,
          frame: 0
        };
        const saved = store.read();
        if (saved > 0) scrollEl.style.height = clampHeight(saved) + "px";
        const setHot = /* @__PURE__ */ __name((on) => {
          if (state.hot === on) return;
          state.hot = on;
          card.classList.toggle(OWN.hot, on);
        }, "setHot");
        const applyDragFrame = /* @__PURE__ */ __name(() => {
          state.frame = 0;
          scrollEl.style.height = clampHeight(state.startH + (state.startY - state.pendingY)) + "px";
        }, "applyDragFrame");
        const onMove = /* @__PURE__ */ __name((e) => {
          if (state.dragging) {
            state.pendingY = e.clientY;
            if (!state.frame) state.frame = /** @type {number} */
            nextFrame(applyDragFrame);
            return;
          }
          setHot(probe.hit(e));
        }, "onMove");
        const onDown = /* @__PURE__ */ __name((e) => {
          if (e.button !== 0 || !probe.hit(e, true)) return;
          state.dragging = true;
          state.startY = e.clientY;
          state.pendingY = e.clientY;
          state.startH = scrollEl.clientHeight;
          setHot(true);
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
          const h = clampHeight(scrollEl.clientHeight);
          scrollEl.style.height = h + "px";
          store.write(h);
        }, "endDrag");
        const onDbl = /* @__PURE__ */ __name((e) => {
          if (!probe.hit(e)) return;
          scrollEl.style.height = "";
          store.clear();
        }, "onDbl");
        const onLeave = /* @__PURE__ */ __name(() => {
          if (!state.dragging) setHot(false);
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
        const store = createHeightStore(STORAGE_KEYS.composerHeight);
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
          for (const el of document.querySelectorAll(COMPOSER.scroll)) {
            const card = el.closest(COMPOSER.card);
            if (card && !bindings.has(card)) bindings.set(card, bindComposer(card, el, store));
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
      return __toCommonJS(entry_exports);
    })();

    return __codexStyle.plugin;
  },
});
