/* ==========================================================================
 * @ziyingzhishang/dsh-codex-style@1.15.10 — Client 工件（由 scripts/build.mjs 从 src/ 生成）
 * 本文件是构建产物：请勿直接编辑。修改 src/ 后运行 `npm run build`。
 * src-manifest: {"src/dom-contract.js":"787cfe4b56888d601b7cd4077bf275015955347997ba617373945d79b96bbd2c","src/entry.js":"9e8623374ed03a5b67d6dc727057b291a98efda73cfbfe5252b8b39ee2bbfd56","src/features/composer-resize.js":"1aafbd8f87374c8cc16cfc1346d1aefce2fe9a7c81b5e35c2c18f8201da7df73","src/features/panel-switch.js":"877dbfbf6db9faaab8af9619a176b72bbf9173b02be24b6207c5cd79e7b93286","src/features/selfcheck.js":"ac70f8f9c566419e97c0b0b28d5986f7b2785d6f1f8a62ddf440cdc4f9c3559e","src/features/session-flyout.js":"364a2989368ed44ae092ae0689a4ef1dbe4b8567c905753e96760b3378e1d202","src/host-languages.js":"536b1bf59fc3670ee0f2bf30b658846cb365e31197ee726953e4260b758ceb9e","src/i18n.js":"81f8d8f5c3e0fdd9668cc6bc35c300e238b2b2819dd8a0d3b25f293c2b7ff80c","src/settings/apply.js":"adb92389e5bab0ec3f7eee1b52f3a24bcab9c7d1bcacc735893c327a6182981e","src/settings/copy.js":"8575efa123b2f4ce964276398d6312f6f3ac4e0a7e2b3e6101c139f7927f1c2b","src/settings/files.js":"5889e93a4b84f3ebf692d7c15d62375c5620cd2f8d663c3e5151f1ea25bb25b5","src/settings/model.js":"19d872dbaacbe4579f3fdad1ad87dc353f67237acce9a297f02cb367b6d1964a","src/settings/register.js":"11a1c1e6c246c1beb15bafc4afafb45d799c6fbe9c87e72d4b7e9d36cf84aa5d","src/settings/tabs.js":"ae1fdfe28cf7fd4a5baacb3de5b15764ac4b2e8327debb0bf52ce5a59ec6ccde","src/settings/theme.js":"10bad4d94c2ddb71e2d67ab04f471de84b68d910c575ddc0fc30e65227113354","src/settings/ui.js":"ed715311c0f06cb8586d983e43a701bb2a01628482baffa408abe668d86a77ae","src/styles/appearance-panel.js":"8ccf0779290cbd8b4ec93812517566be723a61c63b10c4f139f0634f58381fc4","src/styles/composer.js":"33f771aea4dead543400f045c197cfc03ff834868a1190de5a6d19c2c3969a92","src/styles/conversation-card.js":"fbae06ff2f9f11ef90bb70339000431cd0d49c2b9ec1e6caafa77ab27f6866f4","src/styles/fonts.js":"9453e6b26a6bcfbff9fd5cafb78338ccd5cc3bbb0c5931ae15b03e953c05b594","src/styles/message-extras.js":"553757901fe6ca07625f79252ec95bd84181bcc6d39f35118312774608a2cece","src/styles/panel-switch.js":"6e3d55cf1f28ac8d4dc2249b0b4c9953da93cd40e119eb2f81a8b02d3087bc63","src/styles/preferences.js":"3fed8a9f7b70489ca83623318da86695683c15d8e83028053f4f8adfbe65e51a","src/styles/rail.js":"ac9767ff17c759cbaab062580c0bcdd94f6ba487eae11d79f88b2c6ce2fe3d65","src/styles/session-flyout.js":"8bc29f1204bb2d468252c2449c40dba74afc5acb07f674edc71e2589be58a2da","src/styles/sidebar-levels.js":"181bd266a49de40a13d73bfd03a77d2e9549d774cf9593793de56fdd44ccf0cc","src/stylesheet.js":"b3f2c14402bde133fe2660dab6f30f1eb14eeefb04069af0f07f30678006491a","src/theme/color.js":"75fdff1b4f0c1c2662f5f5f1a147f4bef77906d6f17c554e35bbadce93fc00cd","src/theme/palette.js":"bf854de948ef74c70b58832e5fe0b7b85d3528760fb701c05ff18135042057bc","src/theme-tokens.js":"8ba386c1e47a34ba7d780284f155a7b4b1fb6a13148c8f6519fd3e047eda89f7"}
 * ========================================================================== */
window.__ModuleLoader__.load({
  id: "@ziyingzhishang/dsh-codex-style",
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
    var SOURCE = "@ziyingzhishang/dsh-codex-style";
    var HOST_CLASS_ALIASES = Object.freeze({
      kB3qhq: "hHd-Xa",
      xoYuoq: "IW6AQa",
      hjANda: "yHnPSG",
      _77Pn0W: "VOzbGW",
      "G-tjAW": "DOUpOa",
      sB3NaG: "Nqubda",
      ZITbJG: "xzv4MW",
      ijfCxa: "lcKema",
      JZLxKW: "uV2eYG",
      PIRFFq: "pI_x6G"
    });
    var HOST_CLASS_TOKEN = /\.(-?[_a-zA-Z][\w-]*)_([A-Za-z][\w-]*)/g;
    function withHostAliases(selector) {
      return selector.replace(HOST_CLASS_TOKEN, (whole, prefix, suffix) => {
        const alias = HOST_CLASS_ALIASES[prefix];
        return alias ? `:is(.${prefix}_${suffix}, .${alias}_${suffix})` : whole;
      });
    }
    __name(withHostAliases, "withHostAliases");
    function hostTable(entries) {
      return Object.freeze(
        Object.fromEntries(Object.entries(entries).map(([key, value]) => [key, withHostAliases(value)]))
      );
    }
    __name(hostTable, "hostTable");
    var SIDEBAR = hostTable({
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
      panelEntryActive: ".kB3qhq_panelEntryActive",
      panelRow: ".kB3qhq_panelRow",
      panelTitle: ".kB3qhq_panelTitle",
      /** 0.3.0 新增：panelRow 恒渲染的 flow 内尾槽（宿主给 margin-left:auto + flex:none）。
       *  auto margin 会先于 justify-content 吃掉全部自由空间，图标轨必须中和（见 styles/rail.js）。 */
      panelTrailing: ".kB3qhq_panelTrailing",
      panelUnpin: ".kB3qhq_panelUnpin",
      panelGlyph: ".kB3qhq_panelGlyph",
      moreAnchor: ".kB3qhq_moreAnchor",
      footArea: ".kB3qhq_footArea",
      footerActions: ".kB3qhq_footerActions",
      settingsArea: ".kB3qhq_settingsArea"
    });
    var SIDEBAR_CURRENT_ROOT = "." + HOST_CLASS_ALIASES["kB3qhq"] + "_root";
    var LEADING = hostTable({
      controls: ".xoYuoq_controls",
      iconButton: ".xoYuoq_iconButton",
      opener: "[data-sidebar-opener]"
    });
    var ACCOUNT = hostTable({
      trigger: ".hjANda_trigger",
      label: ".hjANda_label",
      avatar: ".hjANda_avatar",
      triggerRow: "._77Pn0W_triggerRow"
    });
    var INDICATOR = hostTable({
      connectionRoot: ":is([data-phase], [role='status'][aria-label])",
      connectionIcon: "span[aria-hidden='true']",
      connectionLabel: "span:not([aria-hidden])",
      updateRoot: ".G-tjAW_indicator",
      updateIcon: ".G-tjAW_icon",
      updateLabel: ".G-tjAW_indicator > span + span"
    });
    var CORDIS = hostTable({
      layer: ".sB3NaG_layer",
      footerButtons: ".sB3NaG_footerButtons",
      badge: ".sB3NaG_badge",
      badgeLabel: ".sB3NaG_badgeLabel",
      badgeCount: ".sB3NaG_badgeCount",
      hoverBadge: "[data-cordis-badge]"
    });
    var MESSAGE = hostTable({
      actionsBar: ".ZITbJG_actions",
      action: ".ZITbJG_action",
      reasoningRoot: ".ijfCxa_root",
      reasoningSummary: ".ijfCxa_summary",
      reasoningSeparator: ".ijfCxa_separator"
    });
    var COMPOSER = hostTable({
      card: "[data-composer-card]",
      scroll: ".JZLxKW_scroll",
      input: ".JZLxKW_input"
    });
    var CONVERSATION = Object.freeze({
      root: "[data-conversation-session]",
      sessionAttr: "data-conversation-session"
    });
    var APPFRAME = hostTable({
      frame: ".PIRFFq_frame",
      sidebarCol: ".PIRFFq_sidebarCol",
      centerCol: ".PIRFFq_centerCol",
      mainPanel: ".PIRFFq_mainPanel",
      leadingSeat: ".PIRFFq_leadingSeat"
    });
    var MAIN_PANEL = Object.freeze({
      globalPanel: "data-global-panel"
    });
    var FRAME_ATTRS = Object.freeze({
      sidebarCollapsed: "[data-sidebar-collapsed]",
      sidebarDrawer: "[data-sidebar-drawer]",
      rightbarInstant: "[data-rightbar-instant]",
      animating: "[data-animating]",
      dragging: "[data-dragging]",
      rightbarFullscreen: "[data-rightbar-fullscreen]"
    });
    var RIGHTBAR = Object.freeze({
      panelOpen: "[data-sidebar-right-open]"
    });
    var VARS = Object.freeze({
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
    });
    var OWN_VARS = Object.freeze({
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
      /** 色板卡深色半区里的「纸带」pill 色（ui.js 按每档 ink 注入，appearance-panel.js 消费）。 */
      palPill: "--cx-pal-pill",
      /** 强调色色点（ui.js 按档注入；自定义档不注入，回退品牌色）。 */
      accentDot: "--cx-accent-dot",
      /**
       * 抓手的水平位置（composer.js 的 background-position 消费，行为 JS 写入）。
       * 缺省不写 ⇒ CSS 回落 center；写了就是 px 长度，药丸跟随指针（2026-12-03）。
       */
      handlePos: "--cx-handle-pos",
      /**
       * 图标轨宽度（px）。model.js 的 appearanceLayerCss 只对 compact/wide 两档
       * 显式写出；standard 档不写声明，rail.js / sidebar-levels.js 里的
       * `var(--cx-rail-w, 56px)` 直接回落到 56px = 历史基线，逐像素无回归。
       */
      railWidth: "--cx-rail-w",
      /** 设置页实时预览的内边距/行距（偏好层按密度改写）。 */
      previewPad: "--cx-preview-pad",
      previewGap: "--cx-preview-gap",
      /**
       * 样张（设置页迷你预览）自己的联动变量：settings/model.js 的 previewStyle
       * 按设置值算出内联变量，ui.js 写到预览窗口上，appearance-panel.js 用
       * var(..., 原型基线) 消费。
       * 只有非默认档才写值 —— 默认档一律回落到原型像素基线，保住像素对比 0 差异。
       */
      previewTextScale: "--cx-pv-text-scale",
      previewCodeScale: "--cx-pv-code-scale",
      previewLineHeight: "--cx-pv-line-height",
      /** 气泡宽度占比（列宽档）。 */
      previewMeasure: "--cx-pv-measure",
      previewRadiusLg: "--cx-pv-radius-lg",
      previewRadiusMsg: "--cx-pv-radius-msg",
      previewRadiusMd: "--cx-pv-radius-md",
      previewRadiusSm: "--cx-pv-radius-sm",
      /** 侧栏轨宽度（随 rail 档等比缩放 46px 基线）。 */
      previewRailWidth: "--cx-pv-rail-w",
      previewTsColor: "--cx-pv-ts-color",
      previewTsSize: "--cx-pv-ts-size",
      /**
       * 设置页卡片圆角（v1.15.0 统一原型 settings-v4 定稿 16px）。
       * 宿主 --dsw-radius-md 实测为 12px，直接用它卡片会显扁，故只用自有 token，
       * 不再跟随宿主圆角档，避免宿主升档时设置页卡片被悄悄改形。
       */
      cardRadius: "--cx-card-radius"
    });
    var OWN = Object.freeze({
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
    });
    var OWN_ATTRS = Object.freeze({
      /** 界面密度（compact 档收紧设置页间距）。 */
      density: "data-cx-density",
      /** 动效减弱（reduced 档把过渡压到 0.001ms，保留 transitionend）。 */
      motion: "data-cx-motion",
      /** 上沿抓手（off 档只隐藏可见药丸，拖拽调高仍可用）。 */
      grabber: "data-cx-grabber",
      /** 最近会话浮层行尾色点（off 档隐藏）。 */
      flyoutDots: "data-cx-flyout-dots",
      /** 消息时间戳常显（on 档操作栏整体常显）。 */
      ts: "data-cx-ts",
      /** 推理/工具摘要行常显（on 档取消「仅流式中显示」）。 */
      digest: "data-cx-digest",
      /** 浮层是否打开（行为 JS 自己写自己读，用于 Tooltip 撤除互斥）。 */
      flyout: "data-cx-flyout",
      /** 宿主升级后的现场自检快照（JSON；自检探针写，排障时读）。 */
      selfcheck: "data-cx-selfcheck"
    });
    var PREF_ATTRS = Object.freeze({
      density: OWN_ATTRS.density,
      motion: OWN_ATTRS.motion,
      grabber: OWN_ATTRS.grabber,
      flyoutDots: OWN_ATTRS.flyoutDots,
      ts: OWN_ATTRS.ts,
      digest: OWN_ATTRS.digest
    });
    var STORAGE_KEYS = Object.freeze({
      composerHeight: "cx-composer-height",
      /** 多卡片槽位键前缀：`<prefix><slot>`（CR-5，2026-11-27）。 */
      composerHeightSlot: "cx-composer-height-slot-",
      /** 外观设置（logo / 字体 / 字号；损坏或缺失即回默认，不阻断插件）。 */
      appearance: "cx-appearance-settings"
    });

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
      const gate2 = railGate();
      const conn = ACCOUNT.triggerRow + " > " + INDICATOR.connectionRoot;
      const tipHostGated = [SIDEBAR.panelRow, SIDEBAR.moreAnchor];
      const tipAll = tipHostGated.concat([CORDIS.hoverBadge, conn, "." + OWN.settingsEntry]);
      const tipAnchorSel = tipAll.map((s) => "& " + s + ":hover").join(", ");
      const tipAfterSel = tipAll.map((s) => "& " + s + ":hover::after").join(", ");
      const tipSuppressSel = tipHostGated.map((s) => "&" + SIDEBAR.collapsed + ":not(" + SIDEBAR.fading + ") " + s + ":hover::after").join(", ");
      return [
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 Codex \u5F0F\u56FE\u6807\u8F68\uFF08\u5355\u95E8\u63A7\u7ED3\u6784\u7B7E\u540D\u81EA\u68C0\uFF0C\u5931\u914D\u81EA\u52A8\u6574\u4F53\u56DE\u9000\uFF09 ===== */",
        // 轨内容纵向接力关键帧（单行形式：嵌套展开器按整行跳过 @keyframes）
        "@keyframes cx-rail-settle { to { transform: translateY(var(--cx-rail-delta, 30px)); } }",
        "@keyframes cx-rail-rise { from { transform: translateY(var(--cx-rail-delta, 30px)); } }",
        "@keyframes cx-rail-chip-in { from { opacity: 0; } }",
        "@keyframes cx-rail-chip-out { from { opacity: 0; transform: translateY(var(--cx-rail-delta, 30px)); } }",
        "@supports selector(:has(*)) and selector(&) {",
        "@media (min-width: 768px) {",
        gate2 + " {",
        // ---- root 两列网格 ----
        // --cx-rail-delta：宽态↔收起态图标轨的纵向位移（30px，推导见下方收起块）
        // position: relative：折叠开关（absolute）的包含块。用 root 而不是 topStrip，
        // 因为 topStrip 的盒子在两态不同（宽态 margin-top -6px / margin-right -8px，
        // 收齐态 margin 0）——挂在 topStrip 上会让芯片几何随盒子跳 6~8px。
        "  display: grid; grid-template-columns: var(--cx-rail-w, 56px) minmax(0, 1fr); grid-template-rows: auto auto minmax(0, 1fr) auto; padding: 6px 8px 6px 0; position: relative; --cx-icon: 24px; --cx-icon-dense: 20px; --cx-rail-delta: 30px;",
        // 官方 npm 0.3.0-rc.3/rc.4 的 Web 侧栏没有 Darwin topStrip；实测
        // 宽态首行 y=82、收起态 y=94，纵向接力应为 12px。旧前缀桌面构建
        // 保留上面的 30px 实测值。仅按哈希世代覆盖布局常量，不按版本号选边。
        "  &:is(" + SIDEBAR_CURRENT_ROOT + ") { --cx-rail-delta: 12px; }",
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
        "  & " + SIDEBAR.scrollArea + " { grid-template-columns: var(--cx-rail-w, 56px) minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); overflow: visible; margin: 0; align-content: stretch; }",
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
        //   4) 展开方向对称（宽态 cx-rail-rise：+30px → 0，从收起位滑回）。
        // 30px 推导（两态布局常量，--cx-rail-delta，**两态均取探针实测**）：
        //   收起 firstRowY = 134（6 padding + 88 顶带 + 36 新会话行 + 4 面板 padding）
        //   宽态 firstRowY = 104（探针 states.wide 实测；顶带 52 + 行 2 起排 52）
        //   ⇒ δ = 134 − 104 = 30px，与探针 states.deltaShouldBe 逐 px 一致。
        // 2026-12-14 节奏归正后由 42 改为 30：旧 142 起排含 newSessionRow 的 4+8
        // margin 与 panelList 的 8px padding-top（36+4+8+8），现在 margin 清零、
        // padding-top 收 4 ⇒ 起点提前 8px；宽态实测 104 而非按 0.2.x 推算的 100
        // （顶带 52 而非 46），两者相抵后为 30 而非 34——这正是「照旧公式推算」
        // 会偏 4px 的地方，改用探针实测值锚定。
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
        "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") { width: var(--cx-rail-w, 56px) !important; background: var(--dsw-alias-bg-base); transition: width var(--ds-transition-duration-slow) var(--ds-ease-in-out), background-color var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
        // 过渡期：轨永久元素不淡出（覆盖宿主 .fading > * 的整体淡出——它把"本该
        // 留在原地"的图标和鲸鱼一起抹掉）；工作区（regionArea）自行溶解 150ms
        "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") > " + SIDEBAR.logoRow + ", &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") > " + SIDEBAR.scrollRegion + ", &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") > " + SIDEBAR.footArea + " { opacity: 1; transition: none; }",
        "  &:is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") " + SIDEBAR.regionArea + " { opacity: 0; transition: opacity 150ms var(--ds-ease-in-out); }",
        // 终态：轨道布局（flex 纵排 + 56px 钉宽，宽度过渡 280→56 期间轨内容不横移）
        "  &" + SIDEBAR.collapsed + " { display: flex; flex-direction: column; padding: 6px 0; }",
        "  &" + SIDEBAR.collapsed + " > * { width: var(--cx-rail-w, 56px); }",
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
        // 水平居中（2026-12-14，0.3.0 实测纠偏）：此前写死 right: 8px，只在轨宽 56
        // 时与 margin:auto 的 40 宽芯片同列（8 = (56-40)/2）；轨宽收到 48 后芯片被
        // 顶到 x=0，其余芯片在 x=4 ⇒ 鲸鱼比整列左偏 4px。改按轨宽公式居中，
        // 56→8、48→4 自动跟随。
        "  &:has(> " + SIDEBAR.topStrip + "):is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") > " + SIDEBAR.topStrip + " > " + SIDEBAR.toggle + " { top: calc(6px + var(" + VARS.frameTopClearance + ", 48px)); right: calc((var(--cx-rail-w, 56px) - 40px) / 2); width: 40px; height: 36px; transform: none; border-radius: var(--dsw-radius-md, 12px); }",
        "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.topStrip + " " + SIDEBAR.panelIcon + " { display: none; }",
        "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.topStrip + " " + SIDEBAR.railMark + " { display: inline-flex; }",
        // 鲸鱼像素接力：宽态鲸在 logoRow（y60..84），终态顶带芯片同像素 → 换手不可见
        "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.logoRow + " { display: none; }",
        // 新会话芯片：行容器入轨（按钮不是 root 直接子项，定位挂行容器），
        // 按钮收 40×36 图标芯片（此前规则挂按钮上是死选择器，芯片溢出到会话区）
        //
        // 纵向节奏（2026-12-14，0.3.0 实测纠偏）：轨内芯片统一「36 高 + 4 间距」
        // ⇒ 相邻芯片中心恒差 40px。此前行容器带 4/8 margin、panelList 又有 8px
        // padding-top，实测节奏成了 8/16/4/4（中心 72/116/168/208…），第 2 个间
        // 隙翻倍、其余 44/52 参差——这就是「图标纵向没对齐」的量化来源。
        // 现在 margin 全清、面板列表 padding-top 收 4，节奏回到 40 步进。
        "  &" + SIDEBAR.collapsed + " > " + SIDEBAR.newSessionRow + " { margin: 0 auto; justify-content: center; align-items: center; gap: 4px; }",
        "  &" + SIDEBAR.collapsed + " " + SIDEBAR.panelList + " { padding-top: 4px; padding-bottom: 4px; }",
        "  &" + SIDEBAR.collapsed + " " + SIDEBAR.newSession + " { width: 40px; height: 36px; margin: 0; padding: 0; gap: 0; border-radius: var(--dsw-radius-md, 12px); }",
        "  &" + SIDEBAR.collapsed + " " + SIDEBAR.newSession + " svg { width: var(--cx-icon); height: var(--cx-icon); flex: none; }",
        "  &" + SIDEBAR.collapsed + " " + SIDEBAR.newSessionLabel + ", &" + SIDEBAR.collapsed + " " + SIDEBAR.newSessionShortcut + " { display: none; }",
        "  &" + SIDEBAR.collapsed + " " + SIDEBAR.scrollArea + " { grid-template-columns: var(--cx-rail-w, 56px) 0; }",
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
        "  & " + SIDEBAR.panelEntry + " { width: 40px; height: 36px; flex: none; margin: 0 auto; padding: 0; border: none; border-radius: var(--dsw-radius-md, 12px); display: flex; align-items: center; justify-content: center; position: relative; background-clip: initial; }",
        "  & " + SIDEBAR.panelEntryWide + " > :first-child { flex: none; }",
        "  & " + SIDEBAR.panelRow + " { width: 100%; height: 100%; min-height: 0; margin: 0; padding: 0; border: none; border-radius: var(--dsw-radius-md, 12px); justify-content: center; background: transparent; }",
        // ---- 选中态：与「工作区 · 被选中会话行」同一套视觉语言（2026-12-05 用户反馈）----
        // 宿主两处的选中态本来就是同一个 token、同一种画法：
        //   rail 入口   .panelEntryActive      → background-color: --dsw-alias-interactive-bg-hover
        //   工作区会话行 .sessionRow.selected   → background-color: --dsw-alias-interactive-bg-hover
        //                                        + border-radius: --dsw-radius-md（12px）
        // 分裂是插件自己造的：此前把芯片圆角硬写成 10px，于是同一种"选中"在轨里是
        // 40×36/10px 的小方片、在列表里是 12px 的胶囊；插件又全局 border: none 抹掉了
        // 宿主的 padding-box 画法，选中填充因此糊满整块芯片。现在两半对齐：
        //   ① 圆角走 --dsw-radius-md（本轮 rail 内 8 处芯片一并 token 化，见上方各条）；
        //   ② 选中填充显式钉回同一 token，不依赖宿主 .panelEntryActive 的类名哈希；
        //   ③ 结构信号兜底：宿主 panelRow 按钮选中即带 aria-current="page"，类名若在
        //      升级中改名，选中态仍然成立（签名门控不变，仍是整块 fail-closed）。
        "  & " + SIDEBAR.panelEntry + ":is(" + SIDEBAR.panelEntryActive + ", :has(" + SIDEBAR.panelRow + '[aria-current="page"])) { background-color: var(--dsw-alias-interactive-bg-hover); }',
        "  & " + SIDEBAR.panelTitle + " { display: none; }",
        // 0.3.0 新增：panelRow 恒带 flow 内第三子项 panelTrailing（宿主 CSS
        // margin-left:auto + flex:none）。auto margin 在 justify-content:center
        // 生效前先吃掉全部自由空间 → 图标被推到行左缘；无 trailing 的入口
        // （more 启动器）不受影响，于是同一轨内中心线参差（2026-12-13 真机截图
        // 取证：4 入口 3 个贴 x=0，more 启动器与鲸鱼居中）。轨契约 = 纯图标芯片，
        // trailing 槽两态一律不渲染，居中链恢复 justify-content:center。
        "  & " + SIDEBAR.panelTrailing + " { display: none; }",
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
        //
        // 【层叠契约 · tip 恒在最近会话浮层之上】浮层挂在 body 上 z-index 120；
        // 插件自绘 tip 取 z-index 130（低于宿主模态 1000+）⇒ 展开态（本列无层叠
        // 上下文）tip 直接压过浮层；收起态由 sidebar-levels 把本列抬到 130，tip 与
        // 宿主 Tooltip 随列一起抬起来。历史上 tip 取 80 ⇒ 悬停轨道图标时 tip 被
        // 会话列表浮层整块盖住（2026-08 用户反馈），故两侧统一到 130。
        "  @supports (anchor-name: --cx-panel-hover) {",
        "    " + tipAnchorSel + " { anchor-name: --cx-panel-hover; }",
        "    " + tipAfterSel + " { content: attr(aria-label); position: fixed; position-anchor: --cx-panel-hover; position-area: right; margin-left: 8px; white-space: nowrap; pointer-events: none; z-index: 130; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-tooltip-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
        "  }",
        "  @supports not (anchor-name: --cx-panel-hover) {",
        "    " + tipAfterSel + " { content: attr(aria-label); position: absolute; left: calc(100% + 8px); top: 50%; transform: translateY(-50%); white-space: nowrap; pointer-events: none; z-index: 130; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-tooltip-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
        "  }",
        // 收起稳态：宿主 Tooltip 启用 → 撤掉插件自绘（transition 期 .fading 不撤，
        // 那一段宿主 wide 仍为 true，插件浮层仍是唯一来源，避免闪断）
        "  " + tipSuppressSel + " { content: none; }",
        // ---- 轨底：全部按钮收进左轨 56px 列并竖排（操作按钮在上、账户头像在最底）----
        "  & > " + SIDEBAR.footArea + " { grid-column: 1; grid-row: 4; width: var(--cx-rail-w, 56px); flex-direction: column; align-items: center; gap: 4px; }",
        "  & > " + SIDEBAR.footArea + " > " + SIDEBAR.footerActions + " { flex-direction: column; align-items: center; gap: 4px; width: 100%; min-width: 0; padding: 0; display: flex; }",
        "  & > " + SIDEBAR.footArea + " > " + SIDEBAR.settingsArea + " { width: var(--cx-rail-w, 56px); flex: none; display: flex; align-items: center; justify-content: center; overflow: visible; }",
        // 底盘芯片（2026-12-14，0.3.0 结构变更 + 探针实测签名）：宿主把设置按钮
        // 挪进独立 settingsArea（slot sidebar.settings），不再复用 SidebarRoot 的
        // .iconButton ⇒「.footArea .iconButton」整条规则失配。底座实测只有两枚
        // button，类名即签名，不再用泛匹配（泛匹配会误伤将来新增的别类按钮）：
        //   footerActions > button.cx-appearance-entry（插件注入的外观入口）
        //   settingsArea  > button.hjANda_trigger     （宿主账户/设置触发器）
        // 图标尺寸仍由上方 `footArea svg` 统一 24px。
        "  & > " + SIDEBAR.footArea + " button:is(." + OWN.settingsEntry + ", " + ACCOUNT.trigger + // 不写 margin：账户触发器由下方 `& .hjANda_trigger { margin: 0 auto }`
        // 负责轨内水平居中（本规则若写 margin: 0 会以更高特异性压掉居中）。
        ") { width: 40px; height: 36px; padding: 0; gap: 0; border: none; border-radius: var(--dsw-radius-md, 12px); display: flex; align-items: center; justify-content: center; flex: none; }",
        // Cordis 插件面板按钮（sidebar.footer.action 占位）：仿其折叠导轨形态，收为图标芯片
        "  & " + CORDIS.layer + " { width: 100%; display: flex; justify-content: center; }",
        "  & " + CORDIS.footerButtons + " { flex-direction: column; align-items: center; gap: 4px; }",
        "  & " + CORDIS.badge + " { width: 40px; height: 36px; margin: 0; padding: 0; gap: 0; border-radius: var(--dsw-radius-md, 12px); display: flex; align-items: center; justify-content: center; position: relative; }",
        "  & " + CORDIS.badgeLabel + " { display: none; }",
        "  & " + CORDIS.badgeCount + " { position: absolute; top: 2px; right: 4px; margin: 0; font-size: 11px; line-height: 15px; }",
        // 触发器定宽 40px 后在 56px 轨内需自动边距居中（否则块级默认左贴 = 头像偏左）
        "  & " + ACCOUNT.trigger + " { width: 40px; height: 36px; margin: 0 auto; padding: 0; display: flex; align-items: center; justify-content: center; border-radius: var(--dsw-radius-md, 12px); position: relative; }",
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
        "  & " + INDICATOR.updateRoot + " { width: 40px; height: 36px; padding: 0; margin: 0; border-radius: var(--dsw-radius-md, 12px); display: flex; align-items: center; justify-content: center; grid-template-columns: none; }",
        "  & " + INDICATOR.updateIcon + " { width: var(--cx-icon); height: var(--cx-icon); display: flex; align-items: center; justify-content: center; }",
        "  & " + INDICATOR.updateLabel + " { display: none; }",
        // 连接指示器同规处理。锚点是通用状态属性，作用域必须收窄到账户行直接
        // 子级（conn）——否则会误伤页面别处的 [data-phase]/[role=status] 元素。
        // 修正前（v1.10.5）这里挂的是上游构建哈希类名，在已安装 asar 中 0 命中，
        // 三条规则静默失效 ⇒ 宿主 ~110px 文案 pill 塞进 56px 轨列被裁。
        // 实机 A/B（真 Chromium + 真宿主 CSS，2026-11-27）：
        //   修前：pill 156×28、x=-50（左溢出轨外）、文案可见、账户行 scrollWidth 106>56；
        //   修后：40×36、x=8（轨内居中）、文案 display:none、scrollWidth 56==56。
        "  & " + conn + " { width: 40px; height: 36px; padding: 0; margin: 0; border-radius: var(--dsw-radius-md, 12px); display: flex; align-items: center; justify-content: center; }",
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
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u5B57\u4F53\u6808\uFF08\u897F\u6587/\u4E2D\u6587\u914D\u5BF9 \xB7 \u8BBE\u7F6E\u4F18\u5148\uFF09 ===== */",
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
      const gate2 = COMPOSER.card + ":has(" + COMPOSER.scroll + " " + COMPOSER.input + ")";
      const minH = "calc(3 * (24px + var(--dsh-content-font-delta, 0px)) + 12px)";
      return [
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u8F93\u5165\u6846 3 \u884C\u9ED8\u8BA4 + \u4E0A\u6CBF\u62D6\u62FD + 40vh \u5C01\u9876\uFF08\u5355\u95E8\u63A7\u5D4C\u5957\uFF09 ===== */",
        // 探测组合（arch-6）：:has() 与 CSS 嵌套（selector(&)）都可用才生效——
        // 只探 :has() 会让 Safari 15.4-17.1 等「有 :has 无嵌套」引擎半生效错乱。
        "@supports selector(:has(*)) and selector(&) {",
        gate2 + " {",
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
        // 偏好开关：关闭抓手只隐藏可见药丸（从上沿拖拽调高仍可用）。
        "  body[" + OWN_ATTRS.grabber + '="off"] &::before { display: none; }',
        // 偏好开关：动效减弱时抓手淡入直接瞬时（偏好层已全局压时，这里保证
        // 即使偏好层因宿主升级失效，抓手本身也不再有 120ms 淡入）。
        "@media (prefers-reduced-motion: reduce) {",
        "  &::before { transition: none; }",
        "}",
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
      const gate2 = APPFRAME.frame + ":has(> " + APPFRAME.centerCol + " > " + APPFRAME.mainPanel + ")";
      return [
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u4F1A\u8BDD\u533A\u5185\u5BB9\u5361\uFF08\u96F6\u5916\u8FB9\u8DDD\u8D34\u8FB9\uFF0C\u5355\u95E8\u63A7\uFF0C\u5931\u914D\u56DE\u9000\uFF09 ===== */",
        "@supports selector(:has(*)) and selector(&) {",
        gate2 + " {",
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
      const gate2 = APPFRAME.frame + ":not(" + FRAME_ATTRS.sidebarDrawer + "):has(> " + APPFRAME.sidebarCol + " " + SIDEBAR.root + ")";
      const plat = "html:not(" + SIDEBAR.windowsTitlebar + ") &";
      return [
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u4E24\u7EA7\u4FA7\u680F\uFF08\u56FE\u6807\u8F68\u5E38\u9A7B\uFF0C\u53EA\u6536\u5DE5\u4F5C\u533A\uFF0C\u5355\u95E8\u63A7\uFF09 ===== */",
        "@supports selector(:has(*)) and selector(&) {",
        gate2 + " {",
        // 轨道最小 56px（2026-11-29 图标闪烁根因修复，全态声明）：
        // 收起态宿主的轨道 inline 尺寸是 0，本插件让轨常驻 56px。旧写法把 56px
        // 只在 [data-sidebar-collapsed] 上声明 ⇒ 展开瞬间该规则失效、而轨道过渡
        // 从 0 起算 ⇒ 列宽先被压回 0（图标被 overflow:hidden 裁掉 = "先消失"），
        // 再随轨道动画涨回 56px（"再出现"）。改为 min-width：展开时列宽
        // = max(轨道宽, 56) 恒 ≥ 56，图标自始至终不被裁剪；收起时列宽随轨道
        // 收窄到 56 后停住（不再瞬间从 280 跳到 56，顺带消掉收起瞬间的左侧空洞）。
        "  " + plat + " > " + APPFRAME.sidebarCol + " { min-width: var(--cx-rail-w, 56px); }",
        // 收起态：图标轨常驻（覆盖宿主「整列滑出隐藏」），56px 浮层压在会话卡上。
        // z-index 130（2026-08 修复「tip 被会话列表浮层遮挡」）：宿主的悬停 tip 是
        // 轨内按钮的子节点，一旦本列形成层叠上下文（旧值 2）就整体被压在层 2；
        // 而最近会话浮层挂在 body 上 z-index 120 ⇒ tip 恒被浮层盖住。抬到 130 后
        // 轨内所有浮层（tip / 宿主 Tooltip z-index 100）高于浮层、低于宿主模态
        // （z-index 1000+）；本列盒宽仍为 56px 轨道，纵向不影响浮层本身的可读性。
        "  " + plat + FRAME_ATTRS.sidebarCollapsed + " > " + APPFRAME.sidebarCol + " { visibility: visible; transform: none; overflow: visible; z-index: 130; }",
        // 收起态会话区左缘让位 56px 给常驻轨（darwin 轨道归零；贴边无沟槽）
        // 让位 padding 过渡（300ms ease-in-out，与轨道宽度同曲线）：会话卡左缘 =
        // 轨道宽 + padding 恒等于 root 右缘 —— 收起/展开全程侧栏与卡片贴边无沟槽。
        // 过渡声明必须同时存在于「展开态」（基准规则）与「收起态」（差值规则），
        // 否则展开方向 after 状态没有过渡声明 → padding 56→0 会硬跳（卡左缘闪跳）。
        "  html[data-platform=darwin] & > " + APPFRAME.centerCol + " { transition: padding-left var(--ds-transition-duration-slow) var(--ds-ease-in-out), background-color var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
        "  html[data-platform=darwin] &" + FRAME_ATTRS.sidebarCollapsed + " > " + APPFRAME.centerCol + " { padding-left: var(--cx-rail-w, 56px); }",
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
      const gate2 = APPFRAME.frame + ":has(> " + APPFRAME.centerCol + " > " + APPFRAME.mainPanel + ")";
      return [
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u9762\u677F\u5207\u6362\u77AC\u79FB\uFF08\u5355\u95E8\u63A7\uFF0C\u5931\u914D\u56DE\u9000\u5BBF\u4E3B\u7F13\u52A8\uFF09 ===== */",
        "@supports selector(:has(*)) and selector(&) {",
        gate2 + " {",
        // 只在 features/panel-switch.js 打标期间生效；!important 因为要盖过
        // 宿主 .frame[data-animating] 的轨道过渡（同类选择器、宿主晚注入）。
        "  &." + OWN.panelSwitch + " { transition: none !important; }",
        "}",
        "}"
      ].join("\n");
    }
    __name(panelSwitchCss, "panelSwitchCss");

    // src/styles/session-flyout.js
    var DENSITY_COMPACT = "body[" + OWN_ATTRS.density + '="compact"] ';
    var DOTS_OFF = "body[" + OWN_ATTRS.flyoutDots + '="off"] ';
    var FLYOUT = Object.freeze({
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
    });
    function sessionFlyoutCss() {
      const F = FLYOUT;
      return [
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u6700\u8FD1\u4F1A\u8BDD\u6D6E\u5C42\uFF08rail \u56FE\u6807\u60AC\u505C\u5FEB\u901F\u5207\u6362\uFF09 ===== */",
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
        "}",
        // ---- 偏好：状态指示点开关（默认开；关闭时整槽隐藏，标题槽宽不变） ----
        DOTS_OFF + F.status + " { display: none; }",
        // ---- 偏好：紧凑密度（行高 32→28、上下内边距 3→2、组间距收紧） ----
        DENSITY_COMPACT + F.row + " { min-height: 28px; padding: 2px 10px; }",
        DENSITY_COMPACT + F.head + " { padding: 4px 10px 3px; }",
        DENSITY_COMPACT + F.groupHead + " { padding: 3px 10px 1px; }",
        DENSITY_COMPACT + F.group + " + " + F.group + " { margin-top: 1px; }"
      ].join("\n");
    }
    __name(sessionFlyoutCss, "sessionFlyoutCss");

    // src/styles/preferences.js
    var MANUAL = "body[" + OWN_ATTRS.motion + '="reduced"]';
    var KEEP_MOTION = [
      '[data-state="ongoing"]',
      '[class*="spinner" i]',
      '[role="progressbar"]',
      '[aria-busy="true"]'
    ];
    function keepMotion() {
      return KEEP_MOTION.map((selector) => ":not(" + selector + "):not(" + selector + " *)").join("");
    }
    __name(keepMotion, "keepMotion");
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
        "}"
      ].join("\n");
    }
    __name(flatten, "flatten");
    function preferencesCss() {
      return [
        "/* codex-style preferences: reduced motion */",
        flatten(MANUAL),
        "@media (prefers-reduced-motion: reduce) {",
        flatten("body"),
        "}"
      ].join("\n");
    }
    __name(preferencesCss, "preferencesCss");

    // src/styles/message-extras.js
    var ACTIONS = MESSAGE.actionsBar;
    var ACTION = MESSAGE.action;
    var REASONING_ROOT = MESSAGE.reasoningRoot;
    var REASONING_SUMMARY = MESSAGE.reasoningSummary;
    var REASONING_SEPARATOR = MESSAGE.reasoningSeparator;
    var gate = /* @__PURE__ */ __name((attr) => "body[" + attr + "=on] ", "gate");
    var TS_GATE = gate(OWN_ATTRS.ts);
    var DIGEST_GATE = gate(OWN_ATTRS.digest);
    function messageExtrasCss() {
      return "/* ts: \u6D88\u606F\u64CD\u4F5C\u680F\u5E38\u663E\uFF0C\u65F6\u95F4\u6233\u968F\u4E4B\u53EF\u89C1 */\n" + TS_GATE + ACTIONS + " { opacity: 1 !important; }\n" + /* 图标按钮仍保持「悬停才浮现」，只留下时间戳常显 */
      TS_GATE + ACTIONS + " " + ACTION + " {\n  opacity: 0; transition: opacity 80ms;\n}\n" + TS_GATE + ACTIONS + ":hover " + ACTION + ",\n" + TS_GATE + ACTIONS + ":focus-within " + ACTION + " {\n  opacity: 1;\n}\n@media (hover: none) {\n  " + TS_GATE + ACTIONS + " " + ACTION + " { opacity: 1; }\n}\n\n/* digest: \u53D6\u6D88\u300C\u4EC5\u6D41\u5F0F\u4E2D\u663E\u793A\u6458\u8981\u300D\u7684\u9650\u5236 */\n" + DIGEST_GATE + REASONING_ROOT + ":not([data-preview]) " + REASONING_SUMMARY + ",\n" + DIGEST_GATE + REASONING_ROOT + ":not([data-preview]) " + REASONING_SEPARATOR + " {\n  display: block;\n}\n" + /* 分隔点原本是 2\u00d72 的 inline 方块，display:block 会拉成竖条，用 inline-block 还原 */
      DIGEST_GATE + REASONING_ROOT + ":not([data-preview]) " + REASONING_SEPARATOR + " {\n  display: inline-block;\n}\n";
    }
    __name(messageExtrasCss, "messageExtrasCss");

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
    function grabberOff() {
      try {
        return typeof document !== "undefined" && document.body !== null ? document.body.getAttribute(OWN_ATTRS.grabber) === "off" : false;
      } catch (_error) {
        return false;
      }
    }
    __name(grabberOff, "grabberOff");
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
        if (grabberOff()) return;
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

    // src/i18n.js
    function detectLocale(locale) {
      try {
        const snapshot = typeof locale?.getSnapshot === "function" ? locale.getSnapshot() : locale?.getLocale?.();
        if (typeof snapshot?.active === "string" && snapshot.active) return snapshot.active;
      } catch (_error) {
      }
      if (typeof document !== "undefined" && typeof document.documentElement?.lang === "string") {
        return document.documentElement.lang;
      }
      return "zh-CN";
    }
    __name(detectLocale, "detectLocale");
    function localeKey(active) {
      if (typeof active !== "string") return "en";
      const id = active.toLowerCase().replace(/_/g, "-");
      if (/^en\b/.test(id)) return "en";
      if (!/^zh\b/.test(id)) return "en";
      if (id.includes("hk")) return "zh-HK";
      if (id.includes("tw") || id.includes("hant") || id.includes("mo")) return "zh-TW";
      return "zh";
    }
    __name(localeKey, "localeKey");
    var localeOverride = "";
    var OVERRIDE_KEYS = ["zh", "en", "zh-HK", "zh-TW"];
    function setLocaleOverride(value) {
      localeOverride = typeof value === "string" ? value : "";
    }
    __name(setLocaleOverride, "setLocaleOverride");
    function resolveKey(active, override) {
      const use = override === void 0 ? localeOverride : override;
      if (typeof use === "string" && OVERRIDE_KEYS.includes(use)) {
        return (
          /** @type {"zh"|"en"|"zh-HK"|"zh-TW"} */
          use
        );
      }
      return localeKey(active);
    }
    __name(resolveKey, "resolveKey");
    function makeTranslate(locale, dictionaries, fallbackKey = "zh") {
      const fallback = dictionaries[fallbackKey] || {};
      return (key, params) => {
        const dict = dictionaries[resolveKey(detectLocale(locale))] || fallback;
        const template = dict[key] ?? fallback[key] ?? key;
        if (!params) return template;
        return template.replace(
          /\{(\w+)\}/g,
          (match, name) => name in params ? String(params[name]) : match
        );
      };
    }
    __name(makeTranslate, "makeTranslate");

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
    var FLYOUT_COPY = Object.freeze({
      zh: Object.freeze({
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
      }),
      en: Object.freeze({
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
      }),
      /* 繁中（港澳用字）。键集与 zh/en 一致，由测试锁定。 */
      "zh-HK": Object.freeze({
        title: "\u6700\u8FD1\u6703\u8A71",
        all: "\u5168\u90E8\u6703\u8A71",
        empty: "\u66AB\u7121\u6700\u8FD1\u6703\u8A71",
        ungrouped: "\u672A\u5206\u7D44",
        running: "\u904B\u884C\u4E2D",
        completed: "\u904B\u884C\u7D50\u675F\uFF0C\u672A\u6253\u958B",
        justNow: "\u525B\u525B",
        minutes: /* @__PURE__ */ __name((n) => n + " \u5206\u9418\u524D", "minutes"),
        hours: /* @__PURE__ */ __name((n) => n + " \u5C0F\u6642\u524D", "hours"),
        days: /* @__PURE__ */ __name((n) => n + " \u5929\u524D", "days"),
        date: /* @__PURE__ */ __name((d) => d.getFullYear() + " \u5E74 " + (d.getMonth() + 1) + " \u6708 " + d.getDate() + " \u65E5", "date")
      }),
      /* 繁中（台灣用字）。与 zh-HK 仅「打開/開啟」一处地区词差异。 */
      "zh-TW": Object.freeze({
        title: "\u6700\u8FD1\u6703\u8A71",
        all: "\u5168\u90E8\u6703\u8A71",
        empty: "\u66AB\u7121\u6700\u8FD1\u6703\u8A71",
        ungrouped: "\u672A\u5206\u7D44",
        running: "\u904B\u884C\u4E2D",
        completed: "\u904B\u884C\u7D50\u675F\uFF0C\u672A\u958B\u555F",
        justNow: "\u525B\u525B",
        minutes: /* @__PURE__ */ __name((n) => n + " \u5206\u9418\u524D", "minutes"),
        hours: /* @__PURE__ */ __name((n) => n + " \u5C0F\u6642\u524D", "hours"),
        days: /* @__PURE__ */ __name((n) => n + " \u5929\u524D", "days"),
        date: /* @__PURE__ */ __name((d) => d.getFullYear() + " \u5E74 " + (d.getMonth() + 1) + " \u6708 " + d.getDate() + " \u65E5", "date")
      })
    });
    function copyFor(lang) {
      return FLYOUT_COPY[resolveKey(lang)] || FLYOUT_COPY.zh;
    }
    __name(copyFor, "copyFor");
    function invokeOn(owner, key, ...args) {
      if (owner === void 0 || owner === null) return false;
      let fn;
      try {
        fn = owner[key];
      } catch (error) {
        return false;
      }
      if (typeof fn !== "function") return false;
      fn.call(owner, ...args);
      return true;
    }
    __name(invokeOn, "invokeOn");
    var FLYOUT_DIAG = {
      /** 收到 pointerover 的次数。 */
      pointerEvents: 0,
      /** pointerover 命中触发按钮（newSession 芯片）的次数。 */
      pointerHits: 0,
      /** 命中但 isRailMode 判否的次数。 */
      railModeRejects: 0,
      /** scheduleOpen 排期的打开意图数。 */
      scheduled: 0,
      /** 真正执行 open() 的次数。 */
      opens: 0,
      /** open() 里提前 return 的原因（最近一次）：null 表示未受阻。 */
      blocked: (
        /** @type {string | null} */
        null
      ),
      /** 成功挂载到 body 的次数。 */
      mounted: 0,
      /** 打开链路抛出的最近一次异常文案（含 paint/appendChild 阶段）。 */
      lastError: (
        /** @type {string | null} */
        null
      ),
      /** 点击行/「全部会话」时导航调用抛出的最近一次异常文案（空 = 未发生）。 */
      activateError: (
        /** @type {string | null} */
        null
      ),
      /** 清空诊断计数（探针在自驱动悬停前调用，保证读数对应当次动作）。 */
      reset() {
        FLYOUT_DIAG.pointerEvents = 0;
        FLYOUT_DIAG.pointerHits = 0;
        FLYOUT_DIAG.railModeRejects = 0;
        FLYOUT_DIAG.scheduled = 0;
        FLYOUT_DIAG.opens = 0;
        FLYOUT_DIAG.blocked = null;
        FLYOUT_DIAG.mounted = 0;
        FLYOUT_DIAG.lastError = null;
        FLYOUT_DIAG.activateError = null;
      }
    };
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
      const prop = /* @__PURE__ */ __name((owner, key) => {
        if (owner === void 0 || owner === null) return void 0;
        try {
          return owner[key];
        } catch (error) {
          return void 0;
        }
      }, "prop");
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
        if (!root.matches(SIDEBAR.collapsed)) return false;
        if (root.hasAttribute(SIDEBAR.shortcutModal.slice(1, -1))) return false;
        if (doc.documentElement.hasAttribute(SIDEBAR.windowsTitlebar.slice(1, -1))) return false;
        if (typeof window.matchMedia === "function" && !window.matchMedia(RAIL_MEDIA).matches)
          return false;
        return true;
      }, "isRailMode");
      const statusesSnapshot = /* @__PURE__ */ __name(() => {
        const uiSession = service("uiSession");
        if (uiSession === void 0 || uiSession === null) return void 0;
        const source = prop(uiSession, "sessionStatus");
        if (source === void 0 || source === null || typeof source.getSnapshot !== "function")
          return void 0;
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
        try {
          return invokeOn(service("uiWorkspace"), "openSession", id);
        } catch (error) {
          FLYOUT_DIAG.activateError = String(error && error.message ? error.message : error);
          return false;
        }
      }, "activate");
      const buildShell = /* @__PURE__ */ __name((includeAll) => {
        const root = doc.createElement("div");
        root.className = FLYOUT.rootClass;
        root.setAttribute("role", "dialog");
        root.setAttribute("aria-label", copy.title);
        root.setAttribute(OWN_ATTRS.flyout, "");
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
        const source = prop(uiSession, "sessionStatus");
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
        const list = prop(sessions, "list");
        const snapshot = list !== void 0 && list !== null && typeof list.getSnapshot === "function" ? list.getSnapshot() : void 0;
        const workspaces = service("workspaces");
        const workspaceList = prop(workspaces, "list");
        const workspaceSnapshot = workspaceList !== void 0 && workspaceList !== null && typeof workspaceList.getSnapshot === "function" ? workspaceList.getSnapshot() : void 0;
        const archived = workspaceSnapshot !== void 0 && Array.isArray(workspaceSnapshot.archivedSessionIds) ? workspaceSnapshot.archivedSessionIds : [];
        const statuses = statusesSnapshot();
        const rows = pickRecentSessions(snapshot, {
          archived,
          currentId: currentSessionId(),
          limit: MAX_ROWS,
          statuses
        });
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
        if (top + estimate > viewportHeight - EDGE)
          top = Math.max(EDGE, viewportHeight - EDGE - estimate);
        let left = rect.right + GAP_X;
        if (left + FLYOUT_WIDTH > viewportWidth - EDGE)
          left = Math.max(EDGE, viewportWidth - EDGE - FLYOUT_WIDTH);
        root.style.left = Math.round(left) + "px";
        root.style.top = Math.round(top) + "px";
      }, "place");
      const open = /* @__PURE__ */ __name((button) => {
        FLYOUT_DIAG.opens += 1;
        if (disposed) {
          FLYOUT_DIAG.blocked = "disposed";
          return;
        }
        if (state !== null && state.button === button) {
          paint();
          return;
        }
        close();
        const sessions = service("sessions");
        const uiWorkspace = service("uiWorkspace");
        const canNavigate = typeof prop(uiWorkspace, "openSession") === "function";
        if (sessions === void 0 || sessions === null || !canNavigate) {
          FLYOUT_DIAG.blocked = "missing:" + (sessions === void 0 || sessions === null ? "sessions" : "") + (!canNavigate ? (sessions === void 0 || sessions === null ? "+" : "") + "openSession" : "");
          return;
        }
        FLYOUT_DIAG.blocked = null;
        const layout = service("layout");
        const canExpand = typeof prop(layout, "toggleSidebar") === "function";
        copy = copyFor(doc.documentElement ? doc.documentElement.lang : "");
        const shell = buildShell(canExpand);
        state = {
          button,
          root: shell.root,
          list: shell.list,
          stops: [],
          observer: null,
          statusesBound: false
        };
        if (shell.all !== null) {
          shell.all.addEventListener("click", () => {
            close();
            try {
              invokeOn(layout, "toggleSidebar");
            } catch (error) {
            }
          });
        }
        doc.body.appendChild(shell.root);
        FLYOUT_DIAG.mounted += 1;
        place(button, shell.root);
        try {
          paint();
        } catch (error) {
          FLYOUT_DIAG.lastError = String(error && error.message ? error.message : error);
        }
        doc.body.classList.add(OWN.flyoutOpen);
        const list = prop(sessions, "list");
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
            if (state === null || root.matches(SIDEBAR.collapsed)) return;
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
        FLYOUT_DIAG.scheduled += 1;
        openTimer = window.setTimeout(
          () => {
            openTimer = null;
            if (disposed) return;
            try {
              open(button);
            } catch (error) {
              FLYOUT_DIAG.lastError = String(error && error.message || error);
              close();
            }
          },
          delay === void 0 ? OPEN_DELAY_MS : delay
        );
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
        FLYOUT_DIAG.pointerEvents += 1;
        const target = event.target;
        if (target === null || target === void 0 || typeof target.closest !== "function") return;
        if (state !== null && state.root.contains(target)) {
          cancelClose();
          return;
        }
        const button = target.closest(SIDEBAR.newSession);
        if (button === null) return;
        FLYOUT_DIAG.pointerHits += 1;
        if (!isRailMode(button)) {
          FLYOUT_DIAG.railModeRejects += 1;
          return;
        }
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
        if (target !== null && target !== void 0 && typeof state.root.contains === "function" && state.root.contains(target))
          return;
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
        if (target !== null && target !== void 0 && typeof state.root.contains === "function" && state.root.contains(target))
          return;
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

    // src/features/selfcheck.js
    var RAIL_MEDIA2 = "(min-width: 768px)";
    var ATTR = OWN_ATTRS.selfcheck;
    var RETRY_MS = 120;
    var MAX_RETRIES = 25;
    var DEBOUNCE_MS = 180;
    var TAG = "[codex-style:selfcheck]";
    function round(value) {
      return Math.round(value * 10) / 10;
    }
    __name(round, "round");
    function rectOf(el) {
      if (el === null || el === void 0) return null;
      const r = el.getBoundingClientRect();
      return { x: round(r.x), y: round(r.y), w: round(r.width), h: round(r.height) };
    }
    __name(rectOf, "rectOf");
    function brief(el) {
      const cls = [...el.classList].slice(0, 2).join(".");
      return el.tagName.toLowerCase() + (cls === "" ? "" : "." + cls);
    }
    __name(brief, "brief");
    function classListOf(el) {
      return [...el.classList].join(" ");
    }
    __name(classListOf, "classListOf");
    function installSelfcheck(ctx) {
      const doc = typeof document === "undefined" ? void 0 : document;
      const win = typeof window === "undefined" ? void 0 : window;
      if (doc === void 0 || win === void 0 || typeof doc.querySelector !== "function" || doc.documentElement === void 0 || doc.documentElement === null || typeof win.getComputedStyle !== "function") {
        return function() {
        };
      }
      const FLAG_KEY = "dsh-codex-style:selfcheck";
      const enabled = /* @__PURE__ */ __name(() => {
        try {
          if (win.localStorage !== void 0 && win.localStorage !== null && win.localStorage.getItem(FLAG_KEY) === "1")
            return true;
        } catch (error) {
        }
        try {
          return typeof win.location === "object" && win.location !== null && /cx-selfcheck/.test(String(win.location.hash || win.location.search || ""));
        } catch (error) {
          return false;
        }
      }, "enabled");
      if (!enabled()) return function() {
      };
      let disposed = false;
      let retries = 0;
      let retryTimer = null;
      let debounceTimer = null;
      let lastJson = "";
      let observer = null;
      let hoverProbe = null;
      let hoverTimer = null;
      let hoverDone = false;
      const stateHistory = {};
      const service = /* @__PURE__ */ __name((name) => {
        if (ctx === void 0 || ctx === null || typeof ctx.get !== "function") return void 0;
        try {
          return ctx.get(name, false);
        } catch (error) {
          return void 0;
        }
      }, "service");
      const snapshot = /* @__PURE__ */ __name(() => {
        const root = doc.querySelector(SIDEBAR.root);
        const report = {
          at: (/* @__PURE__ */ new Date()).toISOString(),
          viewport: {
            w: round(win.innerWidth),
            h: round(win.innerHeight),
            dpr: round(win.devicePixelRatio || 1)
          },
          rootFound: root !== null
        };
        if (root === null) return report;
        const rootStyle = win.getComputedStyle(root);
        report.root = {
          rect: rectOf(root),
          display: rootStyle.display,
          flexDirection: rootStyle.flexDirection,
          padding: rootStyle.padding,
          width: rootStyle.width,
          railWidthVar: rootStyle.getPropertyValue("--cx-rail-w").trim(),
          railDeltaVar: rootStyle.getPropertyValue("--cx-rail-delta").trim()
        };
        report.children = [...root.children].map((node) => {
          const style = win.getComputedStyle(node);
          const r = rectOf(node);
          return {
            node: brief(node),
            y: r === null ? null : r.y,
            h: r === null ? null : r.h,
            display: style.display,
            position: style.position,
            marginTop: style.marginTop,
            marginBottom: style.marginBottom
          };
        });
        const rows = root.querySelectorAll(SIDEBAR.panelList + " " + SIDEBAR.panelRow);
        const firstRow = rows.length > 0 ? rows[0] : null;
        const lastRow = rows.length > 0 ? rows[rows.length - 1] : null;
        const chip = /* @__PURE__ */ __name((label, el) => {
          if (el === null || el === void 0) return { label, missing: true };
          const style = win.getComputedStyle(el);
          return {
            label,
            node: brief(el),
            rect: rectOf(el),
            opacity: style.opacity,
            visibility: style.visibility,
            display: style.display
          };
        }, "chip");
        report.chips = [
          chip("logo", root.querySelector(SIDEBAR.topStrip + " " + SIDEBAR.iconButton)),
          chip("toggle", root.querySelector(SIDEBAR.topStrip + " " + SIDEBAR.toggle)),
          chip("newSession", root.querySelector(SIDEBAR.newSession)),
          chip("firstRow", firstRow),
          chip("lastRow", lastRow),
          chip("more", root.querySelector(SIDEBAR.moreAnchor)),
          chip("foot", root.querySelector(SIDEBAR.footArea + " " + SIDEBAR.iconButton))
        ];
        report.rowCount = rows.length;
        if (firstRow !== null && lastRow !== null && rows.length > 1) {
          const pitch = (rectOf(lastRow).y - rectOf(firstRow).y) / (rows.length - 1);
          report.rowPitch = round(pitch);
        }
        const stateKey = root.matches(SIDEBAR.collapsed) ? "collapsed" : "wide";
        stateHistory[stateKey] = {
          firstRowY: firstRow === null ? null : rectOf(firstRow).y,
          newSessionRowY: (() => {
            const row = root.querySelector(SIDEBAR.newSessionRow);
            return row === null ? null : rectOf(row).y;
          })(),
          topStripH: (() => {
            const strip = root.querySelector(SIDEBAR.topStrip);
            return strip === null ? null : rectOf(strip).h;
          })(),
          railWidthVar: win.getComputedStyle(root).getPropertyValue("--cx-rail-w").trim(),
          railDeltaVar: win.getComputedStyle(root).getPropertyValue("--cx-rail-delta").trim()
        };
        if (stateHistory.wide !== void 0 && stateHistory.collapsed !== void 0 && stateHistory.wide.firstRowY !== null && stateHistory.collapsed.firstRowY !== null) {
          stateHistory.deltaShouldBe = round(
            stateHistory.collapsed.firstRowY - stateHistory.wide.firstRowY
          );
        }
        report.states = stateHistory;
        const foot = root.querySelector(SIDEBAR.footArea);
        report.foot = foot === null ? { missing: true } : {
          children: [...foot.children].map((node) => ({
            node: brief(node),
            classes: classListOf(node),
            rect: rectOf(node)
          })),
          buttons: [...foot.querySelectorAll("button")].map((node) => ({
            classes: classListOf(node),
            rect: rectOf(node)
          }))
        };
        report.hover = hoverProbe;
        report.railGate = {
          collapsedClass: root.matches(SIDEBAR.collapsed),
          shortcutModal: root.hasAttribute(SIDEBAR.shortcutModal.slice(1, -1)),
          windowsTitlebar: doc.documentElement.hasAttribute(SIDEBAR.windowsTitlebar.slice(1, -1)),
          mediaMatch: typeof win.matchMedia === "function" ? win.matchMedia(RAIL_MEDIA2).matches : null
        };
        report.services = {};
        for (const name of ["uiWorkspace", "sessions", "uiSession", "theme", "locale"]) {
          report.services[name] = typeof service(name);
        }
        const shape = /* @__PURE__ */ __name((owner, key) => {
          if (owner === void 0 || owner === null) return "owner-missing";
          return typeof owner[key] === "function" ? "fn" : "not-fn";
        }, "shape");
        const uiWorkspaceService = service("uiWorkspace");
        const sessionsService = service("sessions");
        const layoutService = service("layout");
        report.capabilities = {
          uiWorkspace: uiWorkspaceService === void 0 || uiWorkspaceService === null ? "missing" : "present",
          openSession: shape(uiWorkspaceService, "openSession"),
          sessions: sessionsService === void 0 || sessionsService === null ? "missing" : "present",
          sessionsList: shape(sessionsService, "list"),
          sessionsGetSnapshot: shape(
            sessionsService !== null && sessionsService !== void 0 ? sessionsService.list : null,
            "getSnapshot"
          ),
          layout: layoutService === void 0 || layoutService === null ? "missing" : "present",
          toggleSidebar: shape(layoutService, "toggleSidebar")
        };
        report.diag = {
          pointerEvents: FLYOUT_DIAG.pointerEvents,
          pointerHits: FLYOUT_DIAG.pointerHits,
          railModeRejects: FLYOUT_DIAG.railModeRejects,
          scheduled: FLYOUT_DIAG.scheduled,
          opens: FLYOUT_DIAG.opens,
          blocked: FLYOUT_DIAG.blocked,
          mounted: FLYOUT_DIAG.mounted,
          lastError: FLYOUT_DIAG.lastError,
          activateError: FLYOUT_DIAG.activateError
        };
        const fly = doc.body.querySelector(FLYOUT.root);
        if (fly === null) {
          report.flyout = { present: false };
        } else {
          const style = win.getComputedStyle(fly);
          report.flyout = {
            present: true,
            rect: rectOf(fly),
            position: style.position,
            opacity: style.opacity,
            visibility: style.visibility,
            zIndex: style.zIndex
          };
        }
        return report;
      }, "snapshot");
      const probeHover = /* @__PURE__ */ __name(() => {
        if (hoverDone || disposed) return;
        const root = doc.querySelector(SIDEBAR.root);
        const trigger = root === null ? null : root.querySelector(SIDEBAR.newSession);
        if (trigger === null) return;
        hoverDone = true;
        FLYOUT_DIAG.reset();
        const fire = /* @__PURE__ */ __name((type) => {
          try {
            trigger.dispatchEvent(new win.PointerEvent(type, { bubbles: true, pointerType: "mouse" }));
          } catch (error) {
            return false;
          }
          return true;
        }, "fire");
        hoverProbe = { fired: fire("pointerover"), present: null };
        hoverTimer = win.setTimeout(() => {
          hoverTimer = null;
          if (disposed) return;
          const node = doc.body.querySelector(FLYOUT.root);
          if (node === null) {
            hoverProbe.present = false;
          } else {
            const style = win.getComputedStyle(node);
            hoverProbe.present = true;
            hoverProbe.rect = rectOf(node);
            hoverProbe.rowCount = node.querySelectorAll(FLYOUT.row).length;
            hoverProbe.display = style.display;
            hoverProbe.opacity = style.opacity;
            hoverProbe.visibility = style.visibility;
          }
          fire("pointerout");
          publish("hover probe");
        }, 420);
      }, "probeHover");
      const publish = /* @__PURE__ */ __name((reason) => {
        if (disposed) return;
        let json = "";
        try {
          const report = snapshot();
          report.reason = reason;
          json = JSON.stringify(report);
          doc.documentElement.setAttribute(ATTR, json);
          if (json === lastJson) return;
          lastJson = json;
          console.info(TAG + " " + reason, report);
          if (Array.isArray(report.children)) console.table(report.children);
        } catch (error) {
          console.warn(TAG + " snapshot failed", error);
          return;
        }
      }, "publish");
      const scan = /* @__PURE__ */ __name((reason) => {
        if (disposed) return;
        if (doc.querySelector(SIDEBAR.root) !== null) {
          publish(reason);
          probeHover();
          observe();
          return;
        }
        if (retries >= MAX_RETRIES) {
          publish(reason + " (root not found after " + MAX_RETRIES + " retries)");
          return;
        }
        retries += 1;
        retryTimer = win.setTimeout(() => scan(reason), RETRY_MS);
      }, "scan");
      const schedule = /* @__PURE__ */ __name((reason) => {
        if (disposed) return;
        if (debounceTimer !== null) win.clearTimeout(debounceTimer);
        debounceTimer = win.setTimeout(() => {
          debounceTimer = null;
          publish(reason);
        }, DEBOUNCE_MS);
      }, "schedule");
      const observe = /* @__PURE__ */ __name(() => {
        if (disposed || observer !== null || typeof win.MutationObserver !== "function") return;
        const root = doc.querySelector(SIDEBAR.root);
        if (root === null) return;
        observer = new win.MutationObserver(() => schedule("root class changed"));
        observer.observe(root, { attributes: true, attributeFilter: ["class"] });
      }, "observe");
      const onResize = /* @__PURE__ */ __name(() => schedule("viewport resized"), "onResize");
      if (typeof win.addEventListener === "function") win.addEventListener("resize", onResize);
      scan("mounted");
      return function() {
        if (disposed) return;
        disposed = true;
        if (retryTimer !== null) win.clearTimeout(retryTimer);
        if (debounceTimer !== null) win.clearTimeout(debounceTimer);
        if (hoverTimer !== null) win.clearTimeout(hoverTimer);
        retryTimer = null;
        debounceTimer = null;
        hoverTimer = null;
        if (observer !== null) {
          observer.disconnect();
          observer = null;
        }
        if (typeof win.removeEventListener === "function") win.removeEventListener("resize", onResize);
        doc.documentElement.removeAttribute(ATTR);
      };
    }
    __name(installSelfcheck, "installSelfcheck");

    // src/settings/register.js
    var import_react = __toESM(require("react"), 1);

    // src/styles/appearance-panel.js
    var MOTION_REDUCED = "body[" + OWN_ATTRS.motion + '="reduced"] ';
    var DENSITY_COMPACT2 = "body[" + OWN_ATTRS.density + '="compact"] ';
    function appearancePanelCss() {
      const root = "." + OWN.settings;
      const entry = "." + OWN.settingsEntry;
      const brand = "." + OWN.brandImage;
      return [
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u5916\u89C2\u8BBE\u7F6E\u9762\u677F ===== */",
        root + " {",
        "  display: block;",
        /* 版心对齐统一原型 settings-v4：max-width 960 居中（真机设置面板 ~720px 时
           此值不生效，只是给宽窗口兜底，避免设置项被拉成超长行）。 */
        "  max-width: 960px;",
        /* 宽度必须写死 100%：插件页里本节点是 .detailSection（column flex）的
           flex item，而 `margin: 0 auto` 的横向 auto 边距会让它**放弃 flex 拉伸**，
           退化成 shrink-to-fit；此时若本节点自己带 `container-type: inline-size`，
           行内轴的尺寸包含会把 max-content 算成 0，整块面板就塌成 0 宽的一条
           （2026-12-09 插件页「只显示很窄一条」的真凶）。所以：
             1) 这里显式 width: 100%，不再依赖拉伸；
             2) 尺寸包含下沉到内层 .cx-settings-container（见下一条规则）。 */
        "  width: 100%;",
        "  margin: 0 auto;",
        "  " + OWN_VARS.cardRadius + ": 16px;",
        "  color: var(--dsw-alias-label-primary);",
        "  font-family: var(--dsh-font-family-text, var(--dsw-font-family));",
        "}",
        /* 容器查询的真正宿主：只承载尺寸包含，不参与任何布局（display: block 默认、
           无 padding/overflow），因此 @container 断点宽度仍等于面板宽度。 */
        root + " .cx-settings-container {",
        "  display: block;",
        "  min-width: 0;",
        "  container-type: inline-size;",
        "}",
        root + " * { box-sizing: border-box; }",
        root + " :is(button, input, select):focus-visible {",
        "  outline: 2px solid var(--dsw-alias-state-business-primary);",
        "  outline-offset: 2px;",
        "}",
        /* ---- 紧凑页头（统一原型 settings-v4：一行标题 + 右侧状态，无副标题大段说明） ----
         * 原「标题行 + intro 说明段 + 跟随说明段」三行压成一行：设置页一进来就
         * 看见卡片，而不是先读两段解释再滚第一屏。intro 文案保留在 copy.js，
         * 改由 title 属性承载（悬停可见），不再占版面。 */
        root + " .cx-settings-head {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 10px;",
        "  margin: 2px 0 16px;",
        "}",
        root + " .cx-settings-head h2 {",
        "  margin: 0;",
        "  font-size: 15px;",
        "  line-height: 22px;",
        "  font-weight: 600;",
        "  letter-spacing: 0.01em;",
        "}",
        root + " .cx-settings-head-meta {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 8px;",
        "  margin-left: auto;",
        "}",
        /* ---- 标签页（tab）骨架 ----
         * 分区改成 tab 切换：一次只显示一个面板，不再靠纵向滚动定位。
         * 2026-12-09 改版（对齐统一原型 settings-v4）：从「药丸容器 + 选中底色」
         * 改成宿主原生语言的下划线 tab —— 容器自身透明、只留 1px 发丝底线，
         * 选中态靠 2px 强调条 + 文字提亮，不再用色块兜底（色块会和卡片抢视觉权重）。 */
        root + " .cx-settings-tabs {",
        "  position: sticky;",
        "  top: 0;",
        "  z-index: 20;",
        "  display: flex;",
        "  align-items: stretch;",
        "  gap: 2px;",
        "  padding: 2px 0 0;",
        "  margin: 0 0 18px;",
        "  background: var(--dsw-alias-bg-base);",
        "  border-bottom: 1px solid var(--dsw-alias-settings-card-stroke);",
        /* 吸顶时压住下方滚过的内容（负扩散让小阴影只出现在栏底） */
        "  box-shadow: 0 10px 12px -14px rgba(0, 0, 0, 0.28);",
        "  overflow-x: auto;",
        "  overscroll-behavior-x: contain;",
        "  scrollbar-width: none;",
        "}",
        root + " .cx-settings-tabs::-webkit-scrollbar { display: none; }",
        root + " .cx-settings-tab {",
        "  position: relative;",
        "  display: inline-flex;",
        "  flex: none;",
        "  align-items: center;",
        "  gap: 7px;",
        "  padding: 11px 12px 12px;",
        "  border: 0;",
        "  border-radius: 8px 8px 0 0;",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font: inherit;",
        "  font-size: 13px;",
        "  font-weight: 500;",
        "  letter-spacing: 0.2px;",
        /* 20px = 原型 settings-v4 的有效行盒（body 13px/1.5）→ 标签高 11+20+12=43px。
         * 之前写 line-height:1 把标签压到 38px，整条 tab 栏矮 5px，和原型对不上。 */
        "  line-height: 20px;",
        "  white-space: nowrap;",
        "  cursor: pointer;",
        "  transition: color 0.15s, background 0.15s;",
        "}",
        root + " .cx-settings-tab svg { flex: none; width: 15px; height: 15px; opacity: 1; }",
        root + " .cx-settings-tab:hover {",
        "  color: var(--dsw-alias-label-secondary);",
        "}",
        root + ' .cx-settings-tab[aria-selected="true"] {',
        "  color: var(--dsw-alias-label-primary);",
        "  font-weight: 600;",
        "}",
        /* 2px 强调条：选中时由 0.6 缩放到 1，切换有「划过去」的手感；左右各留 10px，
         * 与文字视觉宽度对齐（不做整格通栏，避免相邻两格的下划线连成一条）。 */
        root + " .cx-settings-tab::after {",
        '  content: "";',
        "  position: absolute;",
        "  left: 10px;",
        "  right: 10px;",
        "  bottom: -1px;",
        "  height: 2px;",
        "  border-radius: 2px;",
        "  background: var(--dsw-alias-state-business-primary);",
        "  opacity: 0;",
        "  transform: scaleX(0.6);",
        "  transition: opacity 0.16s, transform 0.16s;",
        "}",
        root + ' .cx-settings-tab[aria-selected="true"]::after {',
        "  opacity: 1;",
        "  transform: scaleX(1);",
        "}",
        /* 有未保存改动：小圆点回到文字流内（原型同款），不再绝对定位压右内边距 */
        root + " .cx-settings-tab-dot {",
        "  width: 5px;",
        "  height: 5px;",
        "  flex: none;",
        "  margin-left: 1px;",
        "  border-radius: 50%;",
        "  background: var(--dsw-alias-state-business-primary);",
        "}",
        root + " .cx-settings-panel {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 14px;",
        "  min-width: 0;",
        /* 切页时把面板顶到视口顶部：留出 sticky 标签栏（42px）的高度，别让标签栏盖住卡片。 */
        "  scroll-margin-top: 54px;",
        "}",
        /* ---- 卡片 ----
         * 盒模型对齐 settings-v4：卡片自身零内边距，页头 / 正文 / 页脚各自负责内边距
         * （页头 16px 18px 12px、正文 2px 4px 6px、页脚 12px 16px）。行分隔线因此能
         * 从卡片一侧通到另一侧——内边距若压在卡片上，分隔线会永远内缩 18px。 */
        root + " .cx-settings-card {",
        "  border: 1px solid var(--dsw-alias-settings-card-stroke);",
        /* 圆角用自有 token（16px），不跟宿主 --dsw-radius-md（实测 12px）——
           设置页是「大卡片」语境，12px 配 960 版心显扁（原型定稿 16px）。 */
        "  border-radius: var(" + OWN_VARS.cardRadius + ");",
        "  background: var(--dsw-alias-settings-card-fill);",
        "  padding: 0;",
        "  overflow: hidden;",
        "}",
        root + " .cx-settings-card-head {",
        "  display: flex;",
        "  align-items: flex-start;",
        "  justify-content: space-between;",
        "  gap: 12px;",
        "  padding: 16px 18px 12px;",
        "}",
        root + " .cx-settings-card-body {",
        "  padding: 2px 4px 6px;",
        "}",
        root + " .cx-settings-card-main {",
        "  min-width: 0;",
        "}",
        root + " .cx-settings-card-title {",
        "  margin: 0;",
        "  font-size: 13.5px;",
        "  line-height: 1.5;",
        "  font-weight: 600;",
        "}",
        root + " .cx-settings-card-desc {",
        "  margin: 3px 0 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11.5px;",
        "  line-height: 17px;",
        "}",
        root + " .cx-settings-card-tools {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 8px;",
        "  flex: none;",
        "  padding-top: 1px;",
        "}",
        root + " .cx-settings-badge {",
        "  padding: 0 8px;",
        "  border-radius: 999px;",
        "  background: var(--dsw-alias-state-business-tertiary);",
        "  color: var(--dsw-alias-label-deep-diving);",
        "  font-size: 11px;",
        "  line-height: 1.5;",
        "  white-space: nowrap;",
        "}",
        /* 预览卡复用 .cx-settings-card 的外框；内缩全部下放给页头（11×13）与预览
           窗口（margin 10），外层不留内边距，页头分隔线才能像原型那样通到卡片两侧。 */
        root + " .cx-settings-preview-card {",
        "  padding: 0;",
        "}",
        /* 右侧栏（原型 .rail）里的预览窗口与顶部样式一致，只跟卡片同宽 */
        root + " .cx-settings-preview-card > .cx-settings-card-head {",
        "  padding: 11px 13px;",
        "  gap: 7px;",
        "  border-bottom: 1px solid var(--dsw-alias-settings-card-stroke);",
        "}",
        root + " .cx-settings-preview-card .cx-settings-card-title {",
        "  font-size: 12px;",
        "}",
        /* 页头右侧那行小字兼作折叠开关：原型是个 span，这里保持同样排版，
           只补上可点按的语义（无按钮外观、无额外高度）。 */
        root + " .cx-settings-preview-card .cx-settings-card-desc {",
        "  margin: 0 0 0 auto;",
        "  padding: 0;",
        "  border: 0;",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 10.5px;",
        "  line-height: 1.5;",
        "  white-space: nowrap;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-preview-card .cx-settings-card-desc:hover {",
        "  color: var(--dsw-alias-label-primary);",
        "  text-decoration: underline;",
        "}",
        root + " .cx-settings-preview-card .cx-settings-card-desc:focus-visible {",
        "  outline: 2px solid var(--dsw-alias-state-business-primary);",
        "  outline-offset: 2px;",
        "}",
        /* ---- 字段行（原型 .row）----
         * 左栏「标题 + 说明」上下堆叠、吃满剩余宽度；右侧控件同一行、靠右对齐。
         * 旧排法是「标题左、说明右对齐、控件另起一行」，控件被推到标题下方，整页读
         * 起来像一串分离的表单块，跟原型的两栏行不是一回事。 */
        root + " .cx-settings-field {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 16px;",
        "  padding: 12px 14px;",
        "  border-top: 1px solid var(--dsw-alias-settings-card-stroke);",
        "}",
        /* 行间分隔线，但首行不留线；正文里若有前置说明段落，其后的首行也不留。 */
        root + " .cx-settings-card-body > .cx-settings-field:first-child,",
        root + " .cx-settings-card-body > .cx-settings-note:first-child + .cx-settings-field {",
        "  border-top: 0;",
        "}",
        /* 色板这类「控件自成一块」的行：copy 在上、整块控件在下，占满整行。 */
        root + " .cx-settings-field.is-block {",
        "  display: block;",
        "  padding: 14px;",
        "}",
        root + " .cx-settings-field.is-block .cx-settings-field-ctl {",
        "  margin-top: 10px;",
        "}",
        root + " .cx-settings-field-copy {",
        "  flex: 1 1 auto;",
        "  min-width: 0;",
        "}",
        root + " .cx-settings-label {",
        "  display: block;",
        "  font-size: 12.5px;",
        "  line-height: 18px;",
        "  font-weight: 500;",
        "}",
        root + " .cx-settings-hint {",
        "  display: block;",
        "  margin-top: 2px;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11px;",
        "  line-height: 16px;",
        "  font-weight: 400;",
        "}",
        root + " .cx-settings-field-ctl {",
        "  flex: none;",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 8px;",
        "}",
        /* ---- 输入 / 按钮 ---- */
        root + " .cx-settings-input {",
        "  width: 100%;",
        "  height: 34px;",
        "  padding: 0 10px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: var(--dsw-alias-bg-layer-2);",
        "  color: var(--dsw-alias-label-primary);",
        "  font: inherit;",
        "  font-size: 12.5px;",
        "  font-family: var(--ds-font-family-code, var(--dsw-font-family));",
        "}",
        root + " .cx-settings-input:hover { border-color: var(--dsw-alias-border-l4); }",
        root + " .cx-settings-input:focus { border-color: var(--dsw-alias-state-business-primary); }",
        root + " .cx-settings-btn {",
        "  height: 30px;",
        "  padding: 0 12px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  color: var(--dsw-alias-label-primary);",
        "  font: inherit;",
        "  font-size: 12px;",
        "  white-space: nowrap;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-btn:hover {",
        "  background: var(--dsw-alias-interactive-bg-hover);",
        "  border-color: var(--dsw-alias-border-l4);",
        "}",
        root + " .cx-settings-btn:disabled {",
        "  opacity: 0.45;",
        "  cursor: default;",
        "}",
        root + " .cx-settings-btn-ghost {",
        "  height: 26px;",
        "  border-color: transparent;",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  padding: 0 8px;",
        "}",
        root + " .cx-settings-btn-ghost:hover:not(:disabled) {",
        "  background: var(--dsw-alias-interactive-bg-hover);",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-actions {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 8px;",
        "  flex-wrap: wrap;",
        "}",
        root + " .cx-settings-status {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12px;",
        "}",
        root + " .cx-settings-note {",
        "  margin: 10px 0 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12px;",
        "  line-height: 18px;",
        "}",
        root + " .cx-settings-note.is-error { color: var(--dsw-alias-state-warn-primary); }",
        /* ---- 页头：标题 + 右侧「跟随说明 / 全局脏标」 ---- */
        root + " .cx-settings-badge.cx-settings-badge-head {",
        "  display: inline-flex;",
        "  align-items: center;",
        "  gap: 6px;",
        "  flex: none;",
        /* 原型同款描边胶囊：不用实心色块，避免和右侧 tab 强调条抢注意力 */
        "  height: 26px;",
        "  padding: 0 10px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: 999px;",
        "  background: var(--dsw-alias-settings-card-fill);",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-size: 11.5px;",
        "}",
        root + " .cx-settings-badge.cx-settings-badge-head::before {",
        '  content: "";',
        "  width: 6px;",
        "  height: 6px;",
        "  flex: none;",
        "  border-radius: 50%;",
        "  background: var(--dsw-alias-state-business-primary);",
        "}",
        root + " .cx-settings-badge.is-idle {",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-quaternary);",
        "}",
        /* 未改动时状态点是灰的（与原型一致：绿点/灰点表示「有没有待保存」） */
        root + " .cx-settings-badge.cx-settings-badge-head.is-idle::before {",
        "  background: var(--dsw-alias-label-quaternary);",
        "}",
        root + " .cx-settings-follow-note {",
        "  display: inline-flex;",
        "  align-items: center;",
        "  gap: 5px;",
        "  margin: 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11.5px;",
        "  line-height: 16px;",
        "  white-space: nowrap;",
        "}",
        /* ---- 危险区：恢复全部默认 ---- */
        root + " .cx-settings-block-head-sep {",
        "  margin-top: 18px;",
        "  padding-top: 14px;",
        "  border-top: 1px solid var(--dsw-alias-border-l2);",
        "}",
        root + " .cx-settings-danger {",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: space-between;",
        "  gap: 16px;",
        "  margin-top: 16px;",
        "  padding-top: 14px;",
        "  border-top: 1px solid var(--dsw-alias-border-l2);",
        "}",
        root + " .cx-settings-danger-copy { min-width: 0; }",
        root + " .cx-settings-danger-title {",
        "  margin: 0;",
        "  font-size: 12.5px;",
        "  line-height: 18px;",
        "  font-weight: 600;",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-danger .cx-settings-hint {",
        "  margin: 2px 0 0;",
        "  max-width: 34em;",
        "}",
        root + " .cx-settings-btn-danger {",
        "  flex: none;",
        "  color: var(--dsw-alias-state-warn-primary);",
        "  border-color: var(--dsw-alias-state-warn-primary);",
        "}",
        root + " .cx-settings-btn-danger:hover:not(:disabled) {",
        "  background: var(--dsw-alias-state-warn-tertiary, var(--dsw-alias-interactive-bg-hover));",
        "}",
        root + " .cx-settings-btn-danger.is-armed {",
        "  background: var(--dsw-alias-state-warn-primary);",
        "  color: var(--dsw-alias-label-on-color);",
        "}",
        /* ---- 字号滑杆 ---- */
        root + " .cx-settings-range {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 12px;",
        "}",
        root + " .cx-settings-range input[type=range] {",
        "  flex: 1 1 auto;",
        "  min-width: 0;",
        "  accent-color: var(--dsw-alias-state-business-primary);",
        "}",
        root + " .cx-settings-value {",
        "  flex: none;",
        "  min-width: 86px;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11.5px;",
        "  text-align: right;",
        "  font-variant-numeric: tabular-nums;",
        "}",
        /* ---- 分段控件（原型 .seg）---- */
        root + " .cx-settings-seg {",
        "  display: inline-flex;",
        "  gap: 2px;",
        "  padding: 2px;",
        "  border-radius: 9px;",
        "  background: var(--dsw-alias-bg-layer-2);",
        "}",
        root + " .cx-settings-seg.is-wide { align-self: stretch; }",
        root + " .cx-settings-seg.is-wide .cx-settings-seg-item { flex: 1 1 0; }",
        root + " .cx-settings-seg-item {",
        "  height: 26px;",
        "  padding: 0 11px;",
        "  border: 0;",
        "  border-radius: 7px;",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-secondary);",
        "  font: inherit;",
        "  font-size: 12px;",
        "  white-space: nowrap;",
        "  cursor: pointer;",
        "  transition: color 120ms ease, background 120ms ease, box-shadow 120ms ease;",
        "}",
        root + " .cx-settings-seg-item:hover { color: var(--dsw-alias-label-primary); }",
        root + " .cx-settings-seg-item:disabled { opacity: 0.45; cursor: default; }",
        root + " .cx-settings-seg-item.is-on {",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  color: var(--dsw-alias-label-primary);",
        "  font-weight: 600;",
        "  box-shadow: 0 1px 2px rgba(0,0,0,.10), 0 0 0 0.5px var(--dsw-alias-border-l3);",
        "}",
        /* ---- 排版预设（方向 B：预设优先） ---- */
        root + " .cx-settings-type-presets {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 14px;",
        "  margin-top: 14px;",
        "}",
        root + " .cx-settings-tiles {",
        "  display: grid;",
        "  grid-template-columns: repeat(2, minmax(0, 1fr));",
        "  gap: 8px;",
        "}",
        root + " .cx-settings-tile {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 10px;",
        "  padding: 10px 12px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  color: var(--dsw-alias-label-primary);",
        "  font: inherit;",
        "  text-align: left;",
        "  cursor: pointer;",
        "  transition: border-color .12s ease, background .12s ease;",
        "}",
        root + " .cx-settings-tile:hover {",
        "  border-color: var(--dsw-alias-border-l4);",
        "  background: var(--dsw-alias-interactive-bg-hover);",
        "}",
        root + " .cx-settings-tile.is-on {",
        "  border-color: var(--dsw-alias-state-business-primary);",
        "  background: var(--dsw-alias-state-business-tertiary);",
        "  box-shadow: inset 0 0 0 1px var(--dsw-alias-state-business-primary);",
        "}",
        root + " .cx-settings-tile-text {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 2px;",
        "  min-width: 0;",
        "  flex: 1 1 auto;",
        "}",
        root + " .cx-settings-tile-name {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 6px;",
        "  font-size: 13px;",
        "  line-height: 18px;",
        "  font-weight: 600;",
        "}",
        root + " .cx-settings-tile-tag {",
        "  padding: 0 5px;",
        "  border-radius: 999px;",
        "  background: var(--dsw-alias-bg-layer-2);",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 10px;",
        "  line-height: 14px;",
        "  font-weight: 500;",
        "}",
        root + " .cx-settings-tile-spec {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11px;",
        "  line-height: 15px;",
        "  font-variant-numeric: tabular-nums;",
        "  white-space: nowrap;",
        "  overflow: hidden;",
        "  text-overflow: ellipsis;",
        "}",
        root + " .cx-settings-tile-sub {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 10.5px;",
        "  line-height: 15px;",
        "  white-space: nowrap;",
        "  overflow: hidden;",
        "  text-overflow: ellipsis;",
        "}",
        root + " .cx-settings-tile.is-on .cx-settings-tile-spec,",
        root + " .cx-settings-tile.is-on .cx-settings-tile-sub {",
        "  color: var(--dsw-alias-label-deep-diving);",
        "}",
        /* 预设缩略图：4 根横条模拟该档的字号与行距。 */
        root + " .cx-settings-tile-bars {",
        "  flex: none;",
        "  display: flex;",
        "  flex-direction: column;",
        "  justify-content: center;",
        "  width: 62px;",
        "  height: 52px;",
        "  padding: 0 8px;",
        "  border: 1px solid var(--dsw-alias-border-l1);",
        "  border-radius: var(--dsw-radius-xs);",
        "  background: var(--dsw-alias-bg-base);",
        "}",
        root + " .cx-settings-tile-bars i {",
        "  display: block;",
        "  border-radius: 1px;",
        "  background: var(--dsw-alias-border-l3);",
        "}",
        root + " .cx-settings-tile.is-on .cx-settings-tile-bars {",
        "  border-color: var(--dsw-alias-state-business-primary);",
        "}",
        root + " .cx-settings-tile.is-on .cx-settings-tile-bars i {",
        "  background: var(--dsw-alias-label-tertiary);",
        "}",
        root + " .cx-settings-state {",
        "  display: flex;",
        "  flex-wrap: wrap;",
        "  align-items: center;",
        "  gap: 6px;",
        "}",
        root + " .cx-settings-state-title {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11.5px;",
        "  margin-right: 2px;",
        "}",
        root + " .cx-settings-chip {",
        "  display: inline-flex;",
        "  align-items: baseline;",
        "  gap: 6px;",
        "  height: 24px;",
        "  padding: 0 9px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: 999px;",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  color: var(--dsw-alias-label-secondary);",
        "  font: inherit;",
        "  font-size: 11.5px;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-chip:hover {",
        "  border-color: var(--dsw-alias-border-l4);",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-chip-label { color: var(--dsw-alias-label-tertiary); }",
        root + " .cx-settings-chip-value { font-variant-numeric: tabular-nums; }",
        root + " .cx-settings-badge {",
        "  padding: 0 8px;",
        "  border-radius: 999px;",
        "  background: var(--dsw-alias-state-business-tertiary);",
        "  color: var(--dsw-alias-label-deep-diving);",
        "  font-size: 11px;",
        "  line-height: 1.5;",
        "  white-space: nowrap;",
        "}",
        /* ---- 高级微调卡（独立卡片，默认折叠） ---- */
        root + " .cx-settings-adv {",
        "  margin-top: 14px;",
        "  border: 1px solid var(--dsw-alias-settings-card-stroke);",
        "  border-radius: var(--dsw-radius-md);",
        "  background: var(--dsw-alias-settings-card-fill);",
        "  padding: 12px 14px;",
        "}",
        root + " .cx-settings-adv-head {",
        "  display: flex;",
        "  width: 100%;",
        "  align-items: center;",
        "  gap: 10px;",
        "  padding: 0;",
        "  border: 0;",
        "  background: transparent;",
        "  color: inherit;",
        "  font: inherit;",
        "  text-align: left;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-adv-copy {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 1px;",
        "  min-width: 0;",
        "  flex: 1 1 auto;",
        "}",
        root + " .cx-settings-adv-title {",
        "  font-size: 13px;",
        "  line-height: 20px;",
        "  font-weight: 600;",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-adv-sub {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11.5px;",
        "  line-height: 17px;",
        "}",
        root + " .cx-settings-adv-chevron {",
        "  flex: none;",
        "  display: grid;",
        "  place-items: center;",
        "  width: 20px;",
        "  height: 20px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: var(--dsw-radius-xs);",
        "  color: var(--dsw-alias-label-tertiary);",
        "  transition: transform .15s ease, color .15s ease, border-color .15s ease;",
        "}",
        root + " .cx-settings-adv.is-open .cx-settings-adv-chevron {",
        "  transform: rotate(180deg);",
        "  border-color: var(--dsw-alias-border-l4);",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-adv-body { margin-top: 14px; }",
        /* 两列微调网格。 */
        root + " .cx-settings-grid {",
        "  display: grid;",
        "  grid-template-columns: repeat(2, minmax(0, 1fr));",
        "  gap: 13px 20px;",
        "}",
        root + " .cx-settings-cell {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 7px;",
        "  min-width: 0;",
        "}",
        root + " .cx-settings-cell.is-wide { grid-column: 1 / -1; }",
        root + " .cx-settings-cell-head {",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: space-between;",
        "  gap: 8px;",
        "  min-height: 16px;",
        "}",
        root + " .cx-settings-cell-label {",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-size: 12px;",
        "  line-height: 16px;",
        "}",
        root + " .cx-settings-cell .cx-settings-seg { align-self: stretch; }",
        root + " .cx-settings-cell .cx-settings-seg-item { padding: 0 6px; }",
        root + " .cx-settings-cell .cx-settings-follow { font-size: 11px; }",
        root + " .cx-settings-cell .cx-settings-stepper { align-self: stretch; justify-content: space-between; }",
        root + " .cx-settings-cell .cx-settings-stepper-value { flex: 1 1 auto; min-width: 0; }",
        root + " .cx-settings-font { display: flex; flex-direction: column; gap: 6px; min-width: 0; }",
        /* ---- 常驻效果预览 ---- */
        root + " .cx-settings-live {",
        "  margin-top: 14px;",
        "  padding: 13px 15px;",
        "  border: 1px solid var(--dsw-alias-border-l1);",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: var(--dsw-alias-bg-layer-2);",
        "  overflow: hidden;",
        "}",
        root + " .cx-settings-live-label {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 10.5px;",
        "  line-height: 14px;",
        "  letter-spacing: .04em;",
        "  margin-bottom: 6px;",
        "}",
        root + " .cx-settings-live-text {",
        "  color: var(--dsw-alias-label-secondary);",
        "  word-break: break-word;",
        "}",
        root + " .cx-settings-live-text code {",
        "  display: block;",
        "  margin-top: 6px;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  white-space: pre-wrap;",
        "}",
        /* ---- 跟随开关 / 字号步进器 / 字体下拉 ---- */
        root + " .cx-settings-follow {",
        "  display: inline-flex;",
        "  align-items: center;",
        "  gap: 6px;",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-size: 11.5px;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-follow input {",
        "  margin: 0;",
        "  accent-color: var(--dsw-alias-state-business-primary);",
        "}",
        root + " .cx-settings-stepper {",
        "  display: inline-flex;",
        "  align-self: flex-start;",
        "  align-items: center;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: var(--dsw-alias-bg-layer-2);",
        "  overflow: hidden;",
        "}",
        root + " .cx-settings-stepper-btn {",
        "  width: 32px;",
        "  height: 30px;",
        "  border: 0;",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-secondary);",
        "  font: inherit;",
        "  font-size: 15px;",
        "  line-height: 1;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-stepper-btn:hover:not(:disabled) {",
        "  background: var(--dsw-alias-interactive-bg-hover);",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-stepper-btn:disabled {",
        "  opacity: 0.4;",
        "  cursor: default;",
        "}",
        root + " .cx-settings-stepper-value {",
        "  min-width: 118px;",
        "  padding: 0 10px;",
        "  text-align: center;",
        "  color: var(--dsw-alias-label-primary);",
        "  font-size: 12.5px;",
        "  font-variant-numeric: tabular-nums;",
        "}",
        root + " .cx-settings-stepper.is-follow .cx-settings-stepper-value {",
        "  color: var(--dsw-alias-label-tertiary);",
        "}",
        root + " .cx-settings-select {",
        "  width: 100%;",
        "  height: 34px;",
        "  padding: 0 8px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: var(--dsw-alias-bg-layer-2);",
        "  color: var(--dsw-alias-label-primary);",
        "  font: inherit;",
        "  font-size: 12.5px;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-select:hover { border-color: var(--dsw-alias-border-l4); }",
        root + " .cx-settings-select:focus { border-color: var(--dsw-alias-state-business-primary); }",
        /* 宿主设置页变窄时：控件换行、色板降列（auto-fit 自己处理）。 */
        "@container (max-width: 520px) {",
        "  " + root + " .cx-settings-tiles { grid-template-columns: 1fr; }",
        "  " + root + " .cx-settings-state-title { width: 100%; margin: 0 0 2px; }",
        /* 原型 ≤720px 让 .row 换行：copy 占满一行、控件落到下一行左对齐。
           宿主编栏收到 ~220px 时若不换行，标题区会被控件挤成一字一行。 */
        "  " + root + " .cx-settings-field { flex-wrap: wrap; gap: 10px; }",
        "  " + root + " .cx-settings-grid { grid-template-columns: 1fr; }",
        /* 卡片页头换行：标题/说明占满一行，状态徽标 + 本区恢复默认 落到下一行。 */
        "  " + root + " .cx-settings-card-head { flex-wrap: wrap; row-gap: 8px; }",
        "  " + root + " .cx-settings-card-main { flex: 1 1 100%; }",
        "  " + root + " .cx-settings-card-tools { width: 100%; justify-content: flex-start; }",
        "}",
        /* 极窄（单栏手机宽）：页头/正文内边距收紧一档，把横向空间让给正文。 */
        "@container (max-width: 360px) {",
        "  " + root + " .cx-settings-card-head { padding: 14px 14px 10px; }",
        "  " + root + " .cx-settings-field { padding: 10px 12px; }",
        "}",
        /* ---- 开关 ---- */
        root + " .cx-settings-switch {",
        "  position: relative;",
        "  flex: none;",
        /* 原型 .switch 是 38×22、滑块 18×18、内缩 2px（行程 16px）；尺寸差 2px 会
           连带把右侧控件列挤宽、左侧说明列挤窄。 */
        "  width: 38px;",
        "  height: 22px;",
        "  padding: 0;",
        "  border: 0;",
        "  border-radius: 999px;",
        "  background: var(--dsw-alias-border-l3);",
        "  cursor: pointer;",
        "  transition: background 140ms ease;",
        "}",
        root + " .cx-settings-switch.is-on { background: var(--dsw-alias-state-business-primary); }",
        root + " .cx-settings-switch-knob {",
        "  position: absolute;",
        "  top: 2px;",
        "  left: 2px;",
        "  width: 18px;",
        "  height: 18px;",
        "  border-radius: 50%;",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  box-shadow: 0 1px 2px rgba(0,0,0,.2);",
        "  transition: transform 140ms ease;",
        "}",
        root + " .cx-settings-switch.is-on .cx-settings-switch-knob { transform: translateX(16px); }",
        /* ---- 色板（原型 .palcard：浅/深双色块大按钮）----
         * 列数交给 auto-fit minmax(118px) 决定，与原型同一公式：原型左栏 642px 时
         * 每列 143.5px、正好 4 列；窗口变窄自动降列，不需要手工断点分档。 */
        root + " .cx-settings-palettes {",
        "  display: grid;",
        /* 固定 4 列（原型 settings-v4 是 4×2，8 档两行整齐收口）；auto-fit 在
           真机 694px 栏内会切出 5 列、第二行只剩 3 张，右边缘参差。窄面板在
           @container ≤520px 里降成 2 列，同样整除 8。 */
        "  grid-template-columns: repeat(4, minmax(0, 1fr));",
        "  gap: 10px;",
        "  width: 100%;",
        "}",
        /* 窄面板降 2 列（在基础规则之后声明，否则被上面的 repeat(4) 覆盖）。 */
        "@container (max-width: 520px) {",
        "  " + root + " .cx-settings-palettes { grid-template-columns: repeat(2, minmax(0, 1fr)); }",
        "}",
        root + " .cx-settings-palette {",
        "  position: relative;",
        "  display: flex;",
        "  flex-direction: column;",
        "  padding: 0;",
        "  border: 1px solid var(--dsw-alias-border-l1);",
        "  border-radius: 12px;",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  color: var(--dsw-alias-label-primary);",
        "  font: inherit;",
        "  text-align: left;",
        "  cursor: pointer;",
        "  overflow: hidden;",
        "  transition: border-color 150ms ease, box-shadow 150ms ease;",
        "}",
        root + " .cx-settings-palette:hover { border-color: var(--dsw-alias-border-l4); }",
        root + " .cx-settings-palette.is-on {",
        "  border-color: var(--dsw-alias-state-business-primary);",
        "  box-shadow: 0 0 0 1px var(--dsw-alias-state-business-primary);",
        "}",
        /* 半幅色块：浅色在左、深色在右，各占一半宽度并排常显。 */
        root + " .cx-settings-palette-face {",
        "  display: flex;",
        "  height: 52px;",
        "  flex: none;",
        "}",
        root + " .cx-settings-palette-half {",
        "  position: relative;",
        "  flex: 1 1 0;",
        "}",
        /* 深色半幅里的小胶囊示意「正文行」，颜色取该档深色的墨色。 */
        root + " .cx-settings-palette-half.is-dark::after {",
        '  content: "";',
        "  position: absolute;",
        "  left: 30%;",
        "  top: 26%;",
        "  width: 34%;",
        "  height: 8px;",
        "  border-radius: 4px;",
        "  background: var(--cx-pal-pill, rgba(255,255,255,.72));",
        "}",
        root + " .cx-settings-palette-meta {",
        "  display: flex;",
        /* 英文标签与提示在一行放不下时（如 Graphite + Low contrast），让提示换到
           第二行，而不是把标签缩成省略号。两行卡同高，整组 4×2 仍然齐平。 */
        "  flex-wrap: wrap;",
        "  align-items: center;",
        "  justify-content: space-between;",
        "  gap: 2px 4px;",
        "  padding: 7px 9px 8px;",
        "  min-width: 0;",
        "}",
        root + " .cx-settings-palette-label {",
        "  font-size: 11.5px;",
        /* 原型 .nm 里 B 是 11.5×1.5 = 17.25px 行高，EM 是 10×1.5 = 15px；
           写死 18/16 会让整张色卡高 0.75px、8 张叠起来右栏差 6px。 */
        "  line-height: 1.5;",
        "  font-weight: 600;",
        "  white-space: nowrap;",
        "  overflow: hidden;",
        "  text-overflow: ellipsis;",
        "}",
        root + " .cx-settings-palette-hint {",
        "  flex: none;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 10px;",
        "  line-height: 1.5;",
        "  white-space: nowrap;",
        "}",
        /* 勾选标记：未选中隐藏（不占位），选中时浮在卡片右上角。 */
        root + " .cx-settings-palette-check {",
        "  position: absolute;",
        "  top: 6px;",
        "  right: 6px;",
        "  display: none;",
        "  align-items: center;",
        "  justify-content: center;",
        "  width: 16px;",
        "  height: 16px;",
        "  border-radius: 50%;",
        "  background: var(--dsw-alias-state-business-primary);",
        "  color: var(--dsw-alias-label-primary-foreground);",
        "  box-shadow: 0 1px 2px rgba(0,0,0,.18);",
        "}",
        root + " .cx-settings-palette.is-on .cx-settings-palette-check { display: flex; }",
        /* ---- 强调色（原型 .swatch：纯色点，不写字）---- */
        root + " .cx-settings-accents {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 8px;",
        "}",
        root + " .cx-settings-accent {",
        "  flex: none;",
        "  width: 26px;",
        "  height: 26px;",
        "  padding: 0;",
        "  border: 2px solid transparent;",
        "  border-radius: 50%;",
        "  background: var(--cx-accent-dot, var(--dsw-alias-state-business-primary));",
        "  cursor: pointer;",
        "  box-shadow: inset 0 0 0 1px rgba(0,0,0,.08);",
        "  transition: border-color 120ms ease, box-shadow 120ms ease;",
        "}",
        root + " .cx-settings-accent:hover:not(:disabled) { box-shadow: inset 0 0 0 1px rgba(0,0,0,.18); }",
        root + " .cx-settings-accent:disabled { opacity: 0.45; cursor: default; }",
        /* 选中态：卡色内圈 + 强调色外环（原型 .swatch.on），浅色卡上也看得清边界。 */
        root + " .cx-settings-accent.is-on {",
        "  border-color: var(--dsw-alias-bg-layer-1);",
        "  box-shadow: 0 0 0 2px var(--dsw-alias-state-business-primary), inset 0 0 0 1px rgba(0,0,0,.08);",
        "}",
        /* 自定义档：色轮示意，具体颜色由右侧 hex / 取色器决定。 */
        root + " .cx-settings-accent.is-custom {",
        "  background: conic-gradient(from 0deg, #f66, #fc6, #6f9, #6cf, #96f, #f66);",
        "}",
        /* ---- 内嵌十六进制（取色块 + 文本框，空值显「自动」）---- */
        root + " .cx-settings-hexwrap {",
        "  display: inline-flex;",
        "  align-items: center;",
        "  gap: 6px;",
        "}",
        root + " .cx-settings-hex-pick {",
        "  flex: none;",
        "  width: 30px;",
        "  height: 28px;",
        "  padding: 0;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: 7px;",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  cursor: pointer;",
        "  overflow: hidden;",
        "  -webkit-appearance: none;",
        "  appearance: none;",
        "}",
        root + " .cx-settings-hex-pick::-webkit-color-swatch-wrapper { padding: 0; }",
        root + " .cx-settings-hex-pick::-webkit-color-swatch { border: 0; border-radius: 6px; }",
        root + " .cx-settings-hex-pick.is-empty {",
        "  background-image: linear-gradient(135deg, transparent 45%, var(--dsw-alias-border-l3) 45%, var(--dsw-alias-border-l3) 55%, transparent 55%);",
        "}",
        root + " .cx-settings-hex-pick:disabled { opacity: 0.45; cursor: default; }",
        root + " .cx-settings-hex-text {",
        "  width: 84px;",
        "  height: 28px;",
        "  padding: 0 9px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: 7px;",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  color: var(--dsw-alias-label-primary);",
        "  font: inherit;",
        "  font-size: 11.5px;",
        "  font-variant-numeric: tabular-nums;",
        "  letter-spacing: 0.02em;",
        "}",
        root + " .cx-settings-hex-text::placeholder { color: var(--dsw-alias-label-secondary); }",
        root + " .cx-settings-hex-text.is-invalid { border-color: var(--dsw-alias-state-error-primary); }",
        root + " .cx-settings-hex-text:disabled { opacity: 0.45; cursor: default; }",
        root + " .cx-settings-error {",
        "  margin: 0;",
        "  font-size: 11px;",
        "  line-height: 16px;",
        "  color: var(--dsw-alias-state-error-primary);",
        "}",
        /* ---- 色温滑杆（暖 ← 中性 → 冷，5 档带刻度） ---- */
        root + " .cx-settings-track {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 10px;",
        "}",
        root + " .cx-settings-track-body {",
        "  position: relative;",
        "  flex: 1 1 auto;",
        "  min-width: 0;",
        "  padding-bottom: 8px;",
        "}",
        root + " .cx-settings-track-extreme {",
        "  flex: none;",
        "  font-size: 11px;",
        "  line-height: 16px;",
        "  color: var(--dsw-alias-label-tertiary);",
        "}",
        root + " .cx-settings-range {",
        "  -webkit-appearance: none;",
        "  appearance: none;",
        "  display: block;",
        "  width: 100%;",
        "  height: 18px;",
        "  margin: 0;",
        "  background: transparent;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-range::-webkit-slider-runnable-track {",
        "  height: 4px;",
        "  border-radius: 999px;",
        "  background: linear-gradient(90deg, #9AA5C4 0%, var(--dsw-alias-bg-layer-2) 50%, #E3B27A 100%);",
        "}",
        root + " .cx-settings-range::-webkit-slider-thumb {",
        "  -webkit-appearance: none;",
        "  appearance: none;",
        "  width: 14px;",
        "  height: 14px;",
        "  margin-top: -5px;",
        "  border-radius: 50%;",
        "  border: 1px solid var(--dsw-alias-border-l4);",
        "  background: var(--dsw-alias-bg-base);",
        "  box-shadow: 0 1px 3px rgba(0,0,0,.22);",
        "}",
        root + " .cx-settings-range:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; border-radius: 999px; }",
        root + " .cx-settings-range-ticks {",
        "  position: absolute;",
        "  left: 7px;",
        "  right: 7px;",
        "  bottom: 0;",
        "  display: flex;",
        "  justify-content: space-between;",
        "  pointer-events: none;",
        "}",
        root + " .cx-settings-range-tick {",
        "  width: 3px;",
        "  height: 3px;",
        "  border-radius: 50%;",
        "  background: var(--dsw-alias-border-l3);",
        "}",
        root + " .cx-settings-range-tick.is-on { background: var(--dsw-alias-state-business-primary); }",
        root + " .cx-settings-field.is-disabled .cx-settings-hexwrap { opacity: 0.5; }",
        /* ---- 双栏布局（方向 A）：左栏设置、右栏预览常驻 ----
         * 2026-12-08 改版：配色/界面两页的预览从「顶部一条」改为右侧 sticky 栏，
         * 设置项在左栏流式排列。设置面板真机宽度 ~720px 实测无横向溢出、无滚动。
         */
        root + " .cx-settings-split {",
        "  display: grid;",
        /* 244px / 22px 取自统一原型 settings-v4 定稿（原 232px / 14px 右栏偏窄、
           两栏贴得太近，预览卡里的消息气泡被压到换行）。 */
        "  grid-template-columns: minmax(0, 1fr) 244px;",
        "  gap: 22px;",
        "  align-items: start;",
        "}",
        root + " .cx-settings-split-main {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 14px;",
        "  min-width: 0;",
        /* 原型 .main 统一占高 520px：内容少的页签不塌陷，切页时右栏预览卡
           与页脚位置不跳动。 */
        "  min-height: 520px;",
        /* 左栏自带容器上下文：色板列数必须按**左栏实际宽度**判断。
           曾经按面板宽度窥探，面板跨过 720px 转双栏后左栏被 244px 预览挤窄，
           但面板宽度仍 ≥572px，于是错判成 4 列，卡片被压到 78px、说明截断。 */
        "  container-type: inline-size;",
        "  container-name: cx-split-main;",
        "}",
        root + " .cx-settings-split-preview {",
        "  position: sticky;",
        /* 原型 .rail 是 12px 列间距的纵向堆叠（预览卡 + 说明条目） */
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 12px;",
        /* 58px = 吸顶 tab 栏（43px）+ 上方留白，保证预览卡顶边不钻进 tab 栏下面 */
        "  top: 58px;",
        "  min-width: 0;",
        "}",
        /* 折叠后：预览回到顶部单行（仍可展开），左栏占满整宽 —— 对存量用户是
         * 熟悉的纵向长页，对窄窗口则避免右栏挤压。 */
        root + " .cx-settings-split.is-preview-closed {",
        "  grid-template-columns: minmax(0, 1fr);",
        "}",
        root + " .cx-settings-split.is-preview-closed .cx-settings-split-preview {",
        "  position: static;",
        "  order: -1;",
        "}",
        /* 右栏与原型 .rail 同宽，预览窗口沿用同一套尺寸，不再单独收紧 */
        /* 窄容器自动回退：面板可用宽不足 720px 时双栏会挤压左栏控件（下拉、色板
         * 需要最小宽度），此时强制单列。
         * 720px 门槛对齐统一原型 settings-v4（原 620px 会让 640~719px 的面板硬撑
         * 双栏，左栏只剩 ~340px，分段控件开始换行）；单列后的顺序也与原型一致：
         * 设置卡在前、预览卡在后（原型 .page 单列时未改 order）。 */
        "@container (max-width: 720px) {",
        "  " + root + " .cx-settings-split {",
        "    grid-template-columns: minmax(0, 1fr);",
        "  }",
        "  " + root + " .cx-settings-split-main {",
        "    min-height: 0;",
        "  }",
        /* 窄窗里预览卡只剩噪音：双栏已收成单列，预览既挤不下也看不出字号/列宽
           这类像素差异，整卡隐藏（含折叠开关），把宽度全让给设置卡。 */
        "  " + root + " .cx-settings-split-preview {",
        "    display: none;",
        "  }",
        "}",
        /* ---- 预览折叠按钮 ---- */
        root + " .cx-settings-preview-toggle {",
        "  display: inline-flex;",
        "  align-items: center;",
        "  gap: 5px;",
        "  flex: none;",
        "  padding: 4px 8px;",
        "  border: 1px solid var(--dsw-alias-border-l1);",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-size: 12px;",
        "  line-height: 16px;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-preview-toggle:hover {",
        "  background: var(--dsw-alias-interactive-bg-hover);",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-preview-toggle:focus-visible {",
        "  outline: 2px solid var(--dsw-alias-state-business-primary);",
        "  outline-offset: 1px;",
        "}",
        root + " .cx-settings-preview-toggle-caret {",
        "  width: 0;",
        "  height: 0;",
        "  border-left: 4px solid transparent;",
        "  border-right: 4px solid transparent;",
        "  border-top: 5px solid currentColor;",
        "  transition: transform 120ms ease;",
        "}",
        root + " .cx-settings-preview-toggle-caret.is-open { transform: rotate(180deg); }",
        MOTION_REDUCED + root + " .cx-settings-preview-toggle-caret,",
        MOTION_REDUCED + root + " .cx-settings-preview-toggle { transition: none; }",
        /* 折叠态卡片收成一行摘要：只剩页头（标题 + 可点小字） */
        root + " .cx-settings-preview-card.is-collapsed {",
        "  padding: 0;",
        "}",
        /* ---- 预览卡 ---- */
        root + " .cx-settings-preview-window {",
        "  display: flex;",
        "  margin: 10px;",
        "  min-height: 238px;",
        "  border: 1px solid var(--dsw-alias-border-l1);",
        "  border-radius: var(--cx-pv-radius-lg, 11px);",
        "  overflow: hidden;",
        "  background: var(--dsw-alias-bg-base);",
        "}",
        root + " .cx-settings-preview-rail {",
        "  display: flex;",
        "  flex-direction: column;",
        "  align-items: center;",
        "  gap: 7px;",
        "  width: var(--cx-pv-rail-w, 46px);",
        "  flex: none;",
        "  padding: 8px 0;",
        "  background: var(--dsw-specific-sidebar-fill);",
        "}",
        root + " .cx-settings-preview-logo {",
        "  width: 22px;",
        "  height: 22px;",
        "  border-radius: var(--cx-pv-radius-md, 7px);",
        "  background: var(--dsw-alias-state-business-primary);",
        "  object-fit: contain;",
        "}",
        root + " .cx-settings-preview-chip {",
        "  width: 22px;",
        "  height: 22px;",
        "  border-radius: var(--cx-pv-radius-md, 7px);",
        "  background: var(--dsw-alias-bg-layer-3);",
        "  opacity: 0.18;",
        "}",
        root + " .cx-settings-preview-chip.is-accent {",
        "  background: var(--dsw-alias-state-business-primary);",
        "  opacity: 1;",
        "}",
        root + " .cx-settings-preview-main {",
        "  " + OWN_VARS.previewPad + ": 10px 11px;",
        "  " + OWN_VARS.previewGap + ": 8px;",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: var(" + OWN_VARS.previewGap + ");",
        "  padding: var(" + OWN_VARS.previewPad + ");",
        "  min-width: 0;",
        "}",
        root + " .cx-settings-preview-title {",
        "  font-size: calc(9.5px * var(--cx-pv-text-scale, 1));",
        "  line-height: 1.5;",
        "  letter-spacing: 0.3px;",
        "  font-weight: 600;",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-preview-msg {",
        "  max-width: var(--cx-pv-measure, 88%);",
        "  padding: 7px 9px;",
        "  border-radius: var(--cx-pv-radius-msg, 9px);",
        "  font-size: calc(10.5px * var(--cx-pv-text-scale, 1));",
        "  line-height: var(--cx-pv-line-height, 1.5);",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-preview-msg.is-user {",
        "  align-self: flex-end;",
        "  background: var(--dsw-alias-state-business-tertiary);",
        "}",
        root + " .cx-settings-preview-msg.is-assistant {",
        "  align-self: flex-start;",
        "  background: var(--dsw-alias-bg-layer-2);",
        "}",
        root + " .cx-settings-preview-code {",
        "  margin-top: auto;",
        "  padding: 7px 8px;",
        "  border-radius: var(--cx-pv-radius-md, 7px);",
        "  background: var(--dsw-alias-bg-layer-3);",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-family: var(--dsh-font-family-code, var(--ds-font-family-code, var(--dsw-font-family)));",
        "  font-size: calc(9.5px * var(--cx-pv-code-scale, 1));",
        "  line-height: var(--cx-pv-line-height, 1.5);",
        "  white-space: nowrap;",
        "  overflow: hidden;",
        "  text-overflow: ellipsis;",
        "}",
        root + " .cx-settings-preview-composer {",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: space-between;",
        "  gap: 6px;",
        "  margin-top: 2px;",
        "  padding: 6px 7px;",
        /* 原型 .pv-input 用 1px 外环（box-shadow）而不是 border：border 会把高度
           撑到 30px，输入条就和原型差 2px。 */
        "  border: 0;",
        "  box-shadow: 0 0 0 1px var(--dsw-alias-border-l2);",
        "  border-radius: var(--cx-pv-radius-sm, 8px);",
        "  background: var(--dsw-alias-bg-layer-1);",
        "}",
        /* 时间戳（原型 .pv-ts）：靠右、上移 4px，紧贴最后一条消息 */
        root + " .cx-settings-preview-ts {",
        "  align-self: flex-end;",
        "  margin-top: -4px;",
        "  color: var(--cx-pv-ts-color, var(--dsw-alias-label-tertiary));",
        "  font-size: calc(var(--cx-pv-ts-size, 8.5px) * var(--cx-pv-text-scale, 1));",
        "  line-height: 1.5;",
        "}",
        /* 过程摘要行（原型无此节点，只在「摘要常显」打开时出现）：一眼看出开关
           真的作用到消息上，样式贴着代码块走，不新增视觉噪音。 */
        root + " .cx-settings-preview-digest {",
        "  align-self: flex-start;",
        "  max-width: var(--cx-pv-measure, 88%);",
        "  padding: 5px 8px;",
        "  border-radius: var(--cx-pv-radius-md, 7px);",
        "  background: var(--dsw-alias-bg-layer-2);",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-size: calc(9px * var(--cx-pv-text-scale, 1));",
        "  line-height: 1.5;",
        "  white-space: nowrap;",
        "  overflow: hidden;",
        "  text-overflow: ellipsis;",
        "}",
        root + " .cx-settings-preview-placeholder {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: calc(9.5px * var(--cx-pv-text-scale, 1));",
        "  line-height: 1.5;",
        "}",
        root + " .cx-settings-preview-send {",
        "  flex: none;",
        "  width: 16px;",
        "  height: 16px;",
        "  border-radius: 50%;",
        "  background: var(--dsw-alias-state-business-primary);",
        "}",
        /* ---- 标志块 ---- */
        root + " .cx-settings-block { margin-top: 16px; }",
        root + " .cx-settings-card > .cx-settings-block:first-of-type { margin-top: 14px; }",
        root + " .cx-settings-block-head { margin: 0 0 10px; }",
        root + " .cx-settings-block-title {",
        "  margin: 0;",
        "  font-size: 13px;",
        "  line-height: 20px;",
        "  font-weight: 600;",
        "}",
        root + " .cx-settings-block-desc {",
        "  margin: 3px 0 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12px;",
        "  line-height: 18px;",
        "}",
        root + " .cx-settings-logo-row {",
        "  display: flex;",
        "  align-items: stretch;",
        "  gap: 12px;",
        "}",
        root + " .cx-settings-logo-preview {",
        "  flex: none;",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: center;",
        "  width: 56px;",
        "  height: 56px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: 12px;",
        "  background: var(--dsw-alias-bg-layer-2);",
        "  overflow: hidden;",
        "}",
        root + " .cx-settings-logo-preview img {",
        "  width: 100%;",
        "  height: 100%;",
        "  object-fit: contain;",
        "}",
        root + " .cx-settings-logo-empty {",
        "  color: var(--dsw-alias-label-caption);",
        "  font-size: 16px;",
        "}",
        root + " .cx-settings-drop {",
        "  flex: 1 1 auto;",
        "  display: flex;",
        "  flex-direction: column;",
        "  align-items: flex-start;",
        "  justify-content: center;",
        "  gap: 2px;",
        "  min-width: 0;",
        "  padding: 8px 12px;",
        "  border: 1px dashed var(--dsw-alias-border-l3);",
        "  border-radius: var(--dsw-radius-md);",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-primary);",
        "  font: inherit;",
        "  text-align: left;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-drop:hover {",
        "  background: var(--dsw-alias-interactive-bg-hover);",
        "  border-color: var(--dsw-alias-border-l4);",
        "}",
        root + " .cx-settings-drop[data-dragging='true'] {",
        "  background: var(--dsw-alias-interactive-bg-hover-accent);",
        "  border-color: var(--dsw-alias-state-business-primary);",
        "}",
        root + " .cx-settings-drop[data-busy='true'] { cursor: progress; opacity: 0.7; }",
        root + " .cx-settings-drop-title { font-size: 13px; line-height: 20px; }",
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
        "  flex-wrap: wrap;",
        "  margin-top: 12px;",
        "}",
        /* ---- 页脚 / 摘要 ---- */
        /* 卡片页脚（原型 .card-foot）：贴卡片底边，分隔线与下沉底色贯通整宽，
         * 下方两角由卡片自身 overflow:hidden 负责切齐。 */
        root + " .cx-settings-card-foot {",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: space-between;",
        "  gap: 12px;",
        "  flex-wrap: wrap;",
        "  padding: 12px 16px;",
        "  border-top: 1px solid var(--dsw-alias-settings-card-stroke);",
        "  background: var(--dsw-alias-bg-layer-1);",
        "}",
        root + " .cx-settings-card-foot-note {",
        "  margin: 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11px;",
        "  line-height: 16px;",
        "}",
        root + "-summary {",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-size: 13px;",
        "}",
        /* ---- 紧凑密度（偏好开关） ---- */
        DENSITY_COMPACT2 + root + " .cx-settings-card-head { padding: 12px 14px 10px; }",
        DENSITY_COMPACT2 + root + " .cx-settings-field { padding: 9px 12px; }",
        DENSITY_COMPACT2 + root + " .cx-settings-panel { gap: 10px; }",
        DENSITY_COMPACT2 + root + " .cx-settings-preview-main { " + OWN_VARS.previewPad + ": 9px; " + OWN_VARS.previewGap + ": 5px; }",
        /* ---- 窄容器：标签保持横排（超出横向滚动），尺寸不压缩 ----
         * 原型 settings-v4 在 ≤720px 只改内容单列、不改 tab 度量（72×43 / 内边距
         * 11 12 12 / 间距 7）；此前这里把 tab 压到 62×36，真机宽度 ~720px 时
         * 正好踩中，看起来比原型「矮一截」。4 个 tab 在 320px 内仍可容纳，确实
         * 放不下时由 .cx-settings-tabs 的 overflow-x 横向滚动兜底。 */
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
        "}",
        /* ===== 原型 settings-v4 像素对齐（2026-12-10）=====
         * 这一节集中收口「结构变了但样式没跟上」的局部：徽标高度、排版页预设卡与
         * 高级微调、数据页 block-head/actions/status、标志行缩略图、页脚底色、
         * 右栏常驻说明。写在文件末尾，靠同特异性后置覆盖前面的旧规则；
         * 后续再动这几处优先改这一节，别再散回上面。 */
        /* 徽标：原型 .badge 高 22px（内联 flex 垂直居中），未改动态是「透明底 + 描边」。 */
        root + " .cx-settings-badge {",
        "  display: inline-flex;",
        "  align-items: center;",
        "  height: 22px;",
        "  padding: 0 8px;",
        "  font-size: 11px;",
        "  line-height: 1.5;",
        "}",
        /* 原型 .badge.zero 是「透明底 + 1px 真边框」：用 border 而非 inset 阴影，
           否则宽度会比原型少 2px，页头右端的按钮群跟着左移。 */
        root + " .cx-settings-badge.is-idle {",
        "  border: 1px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2));",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-tertiary);",
        "}",
        /* 卡片正文 flush（排版页 / 数据页）：外层卡片零内边距，内缩交给子区块自己，
           这样预设卡、区块标题的底纹和分隔线才能从卡片一侧通到另一侧。 */
        root + " .cx-settings-card-body.is-flush { padding: 0; }",
        /* ---- 排版页：预设卡（原型 .presets / .preset）---- */
        root + " .cx-settings-presets {",
        "  display: grid;",
        "  grid-template-columns: repeat(2, minmax(0, 1fr));",
        "  gap: 9px;",
        "  padding: 12px 14px;",
        "  border-top: 1px solid var(--dsw-alias-settings-card-stroke);",
        "}",
        root + " .cx-settings-preset {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 3px;",
        "  padding: 11px 12px;",
        "  text-align: left;",
        "  color: var(--dsw-alias-label-primary);",
        "  border: 1px solid var(--dsw-alias-settings-card-stroke);",
        "  border-radius: 10px;",
        "  background: var(--dsw-alias-settings-card-fill);",
        "  font: inherit;",
        "  cursor: pointer;",
        "  transition: border-color 0.12s, background 0.12s;",
        "}",
        root + " .cx-settings-preset:hover {",
        "  border-color: var(--dsw-alias-border-l4);",
        "  background: var(--dsw-alias-bg-layer-2);",
        "}",
        root + " .cx-settings-preset.is-on {",
        "  border-color: var(--dsw-alias-state-business-primary);",
        "  background: var(--dsw-alias-state-business-tertiary);",
        "}",
        root + " .cx-settings-preset-name {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 6px;",
        "  font-size: 12.5px;",
        "  font-weight: 600;",
        "  line-height: 1.5;",
        "}",
        root + " .cx-settings-preset-tag {",
        "  padding: 0 5px;",
        "  border-radius: 4px;",
        "  background: var(--dsw-alias-state-business-tertiary);",
        "  color: var(--dsw-alias-state-business-primary);",
        "  font-size: 10px;",
        "  font-weight: 500;",
        "  line-height: 15px;",
        "}",
        root + " .cx-settings-preset.is-on .cx-settings-preset-tag {",
        "  background: var(--dsw-alias-settings-card-fill);",
        "}",
        root + " .cx-settings-preset-spec,",
        root + " .cx-settings-preset-desc {",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-size: 10.5px;",
        "  line-height: 15px;",
        "  font-weight: 400;",
        "}",
        root + " .cx-settings-preset-desc { margin-top: 1px; }",
        /* ---- 排版页：高级微调折叠（原型 .adv / .adv-head）----
           原型 .adv 只是「一条上分隔线」的容器，内边距/边框/圆角/底纹全在零位：
           展开头自己吃 13px 16px，这样头部的点按热区与预设区同宽。 */
        root + " .cx-settings-adv {",
        "  margin-top: 0;",
        "  padding: 0;",
        /* 原型里预设区与折叠头之间没有分隔线（.adv-head 自身 44.75px 即是全部
           高度）；多画 1px 边框会让整张卡片比原型高 1px。 */
        "  border: 0;",
        "  border-radius: 0;",
        "  background: transparent;",
        "}",
        root + " .cx-settings-adv-head {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 8px;",
        "  width: 100%;",
        "  padding: 13px 16px;",
        "  border: 0;",
        "  border-radius: 0;",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-primary);",
        "  font: inherit;",
        "  text-align: left;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-adv-head:hover { background: var(--dsw-alias-bg-layer-2); }",
        root + " .cx-settings-adv-caret {",
        "  flex: none;",
        "  width: 13px;",
        "  height: 13px;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  transition: transform 0.18s;",
        "}",
        root + " .cx-settings-adv-head.is-open .cx-settings-adv-caret { transform: rotate(90deg); }",
        root + " .cx-settings-adv-title {",
        "  font-size: 12.5px;",
        "  line-height: 1.5;",
        "  font-weight: 600;",
        "}",
        root + " .cx-settings-adv-sub {",
        "  margin-left: auto;",
        "  padding-left: 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11px;",
        "  line-height: 1.5;",
        "  min-width: 0;",
        "  overflow: hidden;",
        "  text-overflow: ellipsis;",
        "  white-space: nowrap;",
        "}",
        /* 展开后的行组自己补内缩（原型里是 adv-body > card-body） */
        root + " .cx-settings-adv-body { padding: 2px 4px 6px; }",
        root + " .cx-settings-adv-body > .cx-settings-field:first-child { border-top: 0; }",
        /* ---- 数据页：区块头 / 操作行 / 状态条（原型 .block-head / .actions / .status）---- */
        root + " .cx-settings-block-head {",
        "  margin: 0;",
        "  padding: 13px 16px 4px;",
        "}",
        root + " .cx-settings-block-title {",
        "  margin: 0;",
        "  font-size: 12px;",
        "  line-height: 18px;",
        "  font-weight: 600;",
        "}",
        root + " .cx-settings-block-desc {",
        "  margin: 3px 0 0;",
        "  font-size: 11px;",
        "  line-height: 16px;",
        "}",
        root + " .cx-settings-actions {",
        "  display: flex;",
        "  gap: 8px;",
        "  padding: 10px 16px 14px;",
        "  flex-wrap: wrap;",
        "}",
        root + " .cx-settings-status {",
        "  margin: 0 16px 12px;",
        "  padding: 8px 10px;",
        "  border-radius: 8px;",
        "  background: var(--dsw-alias-state-business-tertiary);",
        "  color: var(--dsw-alias-state-business-primary);",
        "  font-size: 11.5px;",
        "  line-height: 17px;",
        "}",
        root + " .cx-settings-status.is-error {",
        "  background: transparent;",
        "  box-shadow: inset 0 0 0 1px var(--dsw-alias-state-warn-primary);",
        "  color: var(--dsw-alias-state-warn-primary);",
        "}",
        /* ---- 界面页：标志缩略图（原型 .logo-thumb 是个纯字形，不给边框）---- */
        root + " .cx-settings-logo-row {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 8px;",
        "}",
        /* 纯字形：原型 .logo-thumb 是 13×19.5 的文本节点，无边框无底色。做成
           28×28 的方块会把右侧控件列挤宽 15px，左侧说明列随之变窄。 */
        root + " .cx-settings-logo-thumb {",
        "  flex: none;",
        "  display: inline-flex;",
        "  align-items: center;",
        "  justify-content: center;",
        "  padding: 0;",
        "  border: 0;",
        "  border-radius: 0;",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-primary);",
        "  font-size: 13px;",
        "  line-height: 1.5;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-logo-thumb:hover { background: transparent; opacity: 0.72; }",
        root + ' .cx-settings-logo-thumb[data-dragging="true"] { opacity: 0.5; }',
        root + ' .cx-settings-logo-thumb[data-busy="true"] { opacity: 0.5; cursor: progress; }',
        root + " .cx-settings-logo-thumb img {",
        "  display: block;",
        /* 有自定义标志时按行高给高度、宽度自适应，避免把控件列撑宽 */
        "  height: 20px;",
        "  width: auto;",
        "  object-fit: cover;",
        "  border-radius: 4px;",
        "}",
        root + " .cx-settings-logo-empty {",
        "  display: inline-block;",
        "  font-size: 13px;",
        "  line-height: 1.5;",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        /* ---- 页脚：原型 card-foot 是下沉底色（--sunken），不是卡片同色 ---- */
        root + " .cx-settings-card-foot { background: var(--dsw-alias-bg-layer-2); }",
        root + " .cx-settings-card-foot-note {",
        "  margin: 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11px;",
        "  line-height: 16px;",
        "}",
        /* ---- 右栏常驻说明（原型 .note）---- */
        root + " .cx-settings-rail-note {",
        "  display: flex;",
        "  align-items: flex-start;",
        "  gap: 7px;",
        /* 原型 .note 自带上下 10.5px 外边距：右栏高度 376 = 卡 313 + 12 间距 +
           10.5 + 30 + 10.5，少了这对边距右栏会矮 21px。 */
        "  margin: 10.5px 0;",
        "  padding: 0 2px;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 10.5px;",
        "  line-height: 15px;",
        "}",
        root + " .cx-settings-rail-note svg {",
        "  flex: none;",
        "  width: 13px;",
        "  height: 13px;",
        "  margin-top: 1px;",
        "}",
        /* 窄容器：预设卡降为单列（原型 .presets{grid-template-columns:1fr}） */
        "@container (max-width: 560px) {",
        "  " + root + " .cx-settings-presets { grid-template-columns: 1fr; }",
        "}"
      ].join("\n");
    }
    __name(appearancePanelCss, "appearancePanelCss");

    // src/settings/model.js
    var APPEARANCE_VERSION = 4;
    var APPEARANCE_DEFAULTS = Object.freeze({
      logo: null,
      textFont: "",
      codeFont: "",
      textSize: null,
      codeSize: null,
      palette: "paper",
      accent: "coral",
      /**
       * 自定义强调色（hex，如 "#3B6EA5"）。
       * 空字符串 = 未启用；accent 为 "custom" 时才消费此值。
       * 非法/越界一律回落空字符串（不阻断其余设置）。
       */
      accentCustom: "",
      density: "comfortable",
      width: "auto",
      lineHeight: "standard",
      radius: "standard",
      motion: "full",
      contrast: "standard",
      /** 背景温度：向冷/暖方向微调中性表面（旋转中性族色相）。 */
      temp: "neutral",
      /** 侧栏分层：侧栏相对主区的层次深浅（1 = 单层，3 = 层次最分明）。 */
      layered: "1",
      /** 侧栏宽度档：图标轨展开宽（紧凑 / 标准 / 宽松）。 */
      rail: "standard",
      flyoutDots: true,
      grabber: true,
      /**
       * 每条消息旁常显发送时间。
       * 宿主默认只在「回复结束」的那条上常显时间戳（其余消息要悬停操作栏才显），
       * 打开后由 CSS 把消息操作栏整体常显，时间戳自然跟随——不改宿主渲染。
       */
      ts: false,
      /**
       * 折叠的「思考 / 工具」摘要标题行常显。
       * 宿主默认只在流式进行中（data-preview）显示这段摘要，结束后收起；
       * 打开后由 CSS 取消这条限制，让摘要行在每条推理块上都可见。
       */
      digest: false,
      /**
       * 外观页右栏实时预览的折叠状态（true = 展开）。
       * 不是「跟随宿主」类偏好，默认值即展开；旧用户首次读到 v2 数据时由
       * store 的迁移逻辑显式置 false（保持他们习惯的纵向长页），见 createAppearanceStore。
       */
      previewOpen: true,
      /**
       * 界面语言覆盖（"" = 跟随宿主语言；en / zh / zh-HK / zh-TW 强制覆盖
       * 插件全部界面文案）。宿主 locale 服务只有 8 种语言（无繁中），
       * 繁中界面由本设置项补齐；空串时行为与旧版完全一致。
       */
      uiLang: ""
    });
    var PALETTE_IDS = Object.freeze([
      "paper",
      "sepia",
      "sage",
      "mint",
      "slate",
      "graphite",
      "indigo",
      "native"
    ]);
    var ACCENT_IDS = Object.freeze(["coral", "indigo", "teal", "amber", "custom"]);
    var DENSITY_IDS = Object.freeze(["comfortable", "compact"]);
    var WIDTH_IDS = Object.freeze(["auto", "narrow", "wide"]);
    var LINE_HEIGHT_IDS = Object.freeze(["compact", "standard", "relaxed"]);
    var RADIUS_IDS = Object.freeze(["standard", "sharp", "soft"]);
    var MOTION_IDS = Object.freeze(["full", "reduced"]);
    var CONTRAST_IDS = Object.freeze(["standard", "enhanced"]);
    var TEMP_IDS = Object.freeze(["cool", "neutral", "warm"]);
    var LAYERED_IDS = Object.freeze(["1", "2", "3"]);
    var RAIL_IDS = Object.freeze(["compact", "standard", "wide"]);
    var LANG_IDS = Object.freeze(["", "en", "zh", "zh-HK", "zh-TW"]);
    var LANG_OPTIONS = Object.freeze([
      Object.freeze({ id: "", labelKey: "langFollowHost" }),
      Object.freeze({ id: "en", label: "English" }),
      Object.freeze({ id: "zh", label: "\u7B80\u4F53\u4E2D\u6587" }),
      Object.freeze({ id: "zh-HK", label: "\u7E41\u9AD4\u4E2D\u6587\uFF08\u6E2F\u6FB3\uFF09" }),
      Object.freeze({ id: "zh-TW", label: "\u7E41\u9AD4\u4E2D\u6587\uFF08\u53F0\u7063\uFF09" })
    ]);
    var WIDTH_SPECS = Object.freeze({ auto: null, narrow: 760, wide: 920 });
    var RAIL_SPECS = Object.freeze({ compact: 48, standard: 56, wide: 64 });
    var LINE_HEIGHT_SPECS = Object.freeze({ compact: 1.45, standard: null, relaxed: 1.7 });
    var RADIUS_SCALES = Object.freeze({
      standard: null,
      sharp: Object.freeze({ xs: 2, sm: 4, md: 6, lg: 8, xl: 10, panel: 12 }),
      soft: Object.freeze({ xs: 6, sm: 10, md: 14, lg: 20, xl: 24, panel: 32 })
    });
    var SIZE_SPECS = Object.freeze({
      text: Object.freeze({ min: 10, max: 22, fallback: 14 }),
      code: Object.freeze({ min: 10, max: 16, fallback: 11 })
    });
    var FONT_PRESETS = Object.freeze({
      text: Object.freeze([
        {
          label: {
            zh: "\u7CFB\u7EDF\u65E0\u886C\u7EBF",
            en: "System sans",
            "zh-HK": "\u7CFB\u7D71\u7121\u896F\u7DDA",
            "zh-TW": "\u7CFB\u7D71\u7121\u896F\u7DDA"
          },
          value: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif"
        },
        {
          label: {
            zh: "\u82F9\u65B9",
            en: "PingFang",
            "zh-HK": "\u860B\u65B9",
            "zh-TW": "\u860B\u65B9"
          },
          value: "'PingFang SC', -apple-system, sans-serif"
        },
        {
          label: {
            zh: "\u7CFB\u7EDF\u886C\u7EBF",
            en: "System serif",
            "zh-HK": "\u7CFB\u7D71\u896F\u7DDA",
            "zh-TW": "\u7CFB\u7D71\u896F\u7DDA"
          },
          value: "'Songti SC', 'Noto Serif SC', Georgia, serif"
        },
        {
          label: {
            zh: "\u601D\u6E90\u9ED1\u4F53",
            en: "Source Han Sans",
            "zh-HK": "\u601D\u6E90\u9ED1\u9AD4",
            "zh-TW": "\u601D\u6E90\u9ED1\u9AD4"
          },
          value: "'Source Han Sans SC', 'Noto Sans SC', -apple-system, sans-serif"
        },
        {
          label: { zh: "Inter", en: "Inter", "zh-HK": "Inter", "zh-TW": "Inter" },
          value: "Inter, -apple-system, 'PingFang SC', sans-serif"
        }
      ]),
      code: Object.freeze([
        {
          label: { zh: "SF Mono", en: "SF Mono", "zh-HK": "SF Mono", "zh-TW": "SF Mono" },
          value: "'SF Mono', Menlo, monospace"
        },
        {
          label: { zh: "Menlo", en: "Menlo", "zh-HK": "Menlo", "zh-TW": "Menlo" },
          value: "Menlo, monospace"
        },
        {
          label: {
            zh: "JetBrains Mono",
            en: "JetBrains Mono",
            "zh-HK": "JetBrains Mono",
            "zh-TW": "JetBrains Mono"
          },
          value: "'JetBrains Mono', 'SF Mono', monospace"
        },
        {
          label: {
            zh: "Fira Code",
            en: "Fira Code",
            "zh-HK": "Fira Code",
            "zh-TW": "Fira Code"
          },
          value: "'Fira Code', 'SF Mono', monospace"
        }
      ])
    });
    var TYPOGRAPHY_PRESETS = Object.freeze([
      Object.freeze({ id: "standard", textSize: null, width: "auto", lineHeight: "standard" }),
      Object.freeze({ id: "comfort", textSize: 15, width: "narrow", lineHeight: "relaxed" }),
      Object.freeze({ id: "compact", textSize: 13, width: "wide", lineHeight: "compact" }),
      Object.freeze({ id: "large", textSize: 17, width: "wide", lineHeight: "relaxed" })
    ]);
    function matchTypographyPreset(values) {
      const hit = TYPOGRAPHY_PRESETS.find(
        (preset) => preset.textSize === values.textSize && preset.width === values.width && preset.lineHeight === values.lineHeight
      );
      return hit === void 0 ? null : hit.id;
    }
    __name(matchTypographyPreset, "matchTypographyPreset");
    function typographyPresetPatch(id) {
      const preset = TYPOGRAPHY_PRESETS.find((item) => item.id === id) ?? TYPOGRAPHY_PRESETS[0];
      return { textSize: preset.textSize, width: preset.width, lineHeight: preset.lineHeight };
    }
    __name(typographyPresetPatch, "typographyPresetPatch");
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
        codeSize: normalizeSize(source.codeSize, "code"),
        palette: normalizeEnum(source.palette, PALETTE_IDS, "palette"),
        accent: normalizeEnum(source.accent, ACCENT_IDS, "accent"),
        accentCustom: normalizeHexColor(source.accentCustom),
        density: normalizeEnum(source.density, DENSITY_IDS, "density"),
        width: normalizeEnum(source.width, WIDTH_IDS, "width"),
        lineHeight: normalizeEnum(source.lineHeight, LINE_HEIGHT_IDS, "lineHeight"),
        radius: normalizeEnum(source.radius, RADIUS_IDS, "radius"),
        motion: normalizeEnum(source.motion, MOTION_IDS, "motion"),
        contrast: normalizeEnum(source.contrast, CONTRAST_IDS, "contrast"),
        temp: normalizeEnum(source.temp, TEMP_IDS, "temp"),
        layered: normalizeEnum(source.layered, LAYERED_IDS, "layered"),
        rail: normalizeEnum(source.rail, RAIL_IDS, "rail"),
        flyoutDots: normalizeBoolean(source.flyoutDots, true),
        grabber: normalizeBoolean(source.grabber, true),
        ts: normalizeBoolean(source.ts, APPEARANCE_DEFAULTS.ts),
        digest: normalizeBoolean(source.digest, APPEARANCE_DEFAULTS.digest),
        previewOpen: normalizeBoolean(source.previewOpen, APPEARANCE_DEFAULTS.previewOpen),
        uiLang: normalizeEnum(source.uiLang, LANG_IDS, "uiLang")
      });
    }
    __name(normalizeAppearance, "normalizeAppearance");
    function sameAppearance(left, right) {
      if (left === right) return true;
      if (left === null || right === null || typeof left !== "object" || typeof right !== "object")
        return false;
      return Object.keys(APPEARANCE_DEFAULTS).every((field) => {
        const a = left[field];
        const b = right[field];
        if (a !== null && b !== null && typeof a === "object" && typeof b === "object") {
          return JSON.stringify(a) === JSON.stringify(b);
        }
        return a === b;
      });
    }
    __name(sameAppearance, "sameAppearance");
    var PREVIEW_MEASURE = Object.freeze({ auto: null, narrow: "76%", wide: "96%" });
    function previewStyle(values) {
      const vars = {};
      const textScale = values.textSize === null ? 1 : values.textSize / SIZE_SPECS.text.fallback;
      const codeScale = values.codeSize === null ? 1 : values.codeSize / SIZE_SPECS.code.fallback;
      if (textScale !== 1) vars["--cx-pv-text-scale"] = String(Math.round(textScale * 1e3) / 1e3);
      if (codeScale !== 1) vars["--cx-pv-code-scale"] = String(Math.round(codeScale * 1e3) / 1e3);
      const lineHeight = LINE_HEIGHT_SPECS[values.lineHeight];
      if (typeof lineHeight === "number") vars["--cx-pv-line-height"] = String(lineHeight);
      const measure = PREVIEW_MEASURE[values.width];
      if (measure) vars["--cx-pv-measure"] = measure;
      const radius = RADIUS_SCALES[values.radius];
      if (radius) {
        vars["--cx-pv-radius-lg"] = 11 * radius.md / 12 + "px";
        vars["--cx-pv-radius-msg"] = 9 * radius.md / 12 + "px";
        vars["--cx-pv-radius-md"] = 7 * radius.md / 12 + "px";
        vars["--cx-pv-radius-sm"] = 8 * radius.md / 12 + "px";
      }
      const railPx = RAIL_SPECS[values.rail];
      if (values.rail !== "standard" && typeof railPx === "number") {
        vars["--cx-pv-rail-w"] = Math.round(46 * railPx / RAIL_SPECS.standard * 10) / 10 + "px";
      }
      if (values.ts) {
        vars["--cx-pv-ts-color"] = "var(--dsw-alias-label-secondary)";
        vars["--cx-pv-ts-size"] = "9.5px";
      }
      return vars;
    }
    __name(previewStyle, "previewStyle");
    function appearanceLayerCss(values) {
      const body = [];
      if (values.textFont) body.push(`  --dsh-font-family-text: ${values.textFont} !important;`);
      if (values.codeFont) body.push(`  --dsh-font-family-code: ${values.codeFont} !important;`);
      if (values.textSize !== null)
        body.push(`  --dsh-content-font-size: ${values.textSize}px !important;`);
      if (values.codeSize !== null)
        body.push(`  --dsh-code-font-size: ${values.codeSize}px !important;`);
      const widthPx = WIDTH_SPECS[values.width];
      if (typeof widthPx === "number") body.push(`  --dsh-chat-user-width: ${widthPx}px !important;`);
      const railPx = RAIL_SPECS[values.rail];
      if (typeof railPx === "number" && values.rail !== "standard") {
        body.push(`  --cx-rail-w: ${railPx}px;`);
      }
      const radius = RADIUS_SCALES[values.radius];
      if (radius) {
        for (const [key, px] of Object.entries(radius))
          body.push(`  --dsw-radius-${key}: ${px}px !important;`);
      }
      const rules = [];
      if (body.length > 0) rules.push(["body {", ...body, "}"].join("\n"));
      const lineHeight = LINE_HEIGHT_SPECS[values.lineHeight];
      if (typeof lineHeight === "number") {
        rules.push(
          [
            "@supports selector(:has(*)) {",
            `  ${APPFRAME.frame}:has(> ${APPFRAME.centerCol} > ${APPFRAME.mainPanel}) ${APPFRAME.mainPanel} :where(p, li, blockquote, dd):not([data-codex-settings] *) {`,
            `    line-height: ${lineHeight} !important;`,
            "  }",
            "}"
          ].join("\n")
        );
      }
      if (rules.length === 0) return "/* @ziyingzhishang/dsh-codex-style appearance layer (empty) */";
      return ["/* @ziyingzhishang/dsh-codex-style appearance layer */", ...rules].join("\n");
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
          const body = parsed?.value ?? parsed;
          values = normalizeAppearance(body);
          if (body !== null && typeof body === "object" && !("previewOpen" in body)) {
            values = Object.freeze({ ...values, previewOpen: false });
          }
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
          storage.setItem(
            STORAGE_KEYS.appearance,
            JSON.stringify({ v: APPEARANCE_VERSION, value: values })
          );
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
        /** 整份替换（导入用）：先归一，再一次性落盘。 */
        replace(next) {
          values = normalizeAppearance(next);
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
    function normalizeEnum(value, ids, field) {
      return typeof value === "string" && ids.includes(value) ? value : APPEARANCE_DEFAULTS[field];
    }
    __name(normalizeEnum, "normalizeEnum");
    function normalizeBoolean(value, fallback) {
      return typeof value === "boolean" ? value : fallback;
    }
    __name(normalizeBoolean, "normalizeBoolean");
    function normalizeHexColor(value) {
      if (typeof value !== "string") return "";
      const raw = value.trim();
      if (!/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(raw)) return "";
      const hex = raw.slice(1).toLowerCase();
      if (hex.length === 3) {
        return "#" + hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      }
      return "#" + hex;
    }
    __name(normalizeHexColor, "normalizeHexColor");
    function serializeAppearance(values) {
      return JSON.stringify(
        { v: APPEARANCE_VERSION, kind: "codex-style/appearance", value: normalizeAppearance(values) },
        null,
        2
      );
    }
    __name(serializeAppearance, "serializeAppearance");
    function parseAppearanceImport(text) {
      if (typeof text !== "string" || text.length > 4e6) return { ok: false, error: "shape" };
      let raw;
      try {
        raw = JSON.parse(text);
      } catch (_error) {
        return { ok: false, error: "parse" };
      }
      if (raw === null || typeof raw !== "object" || Array.isArray(raw))
        return { ok: false, error: "shape" };
      const body = "value" in raw && raw.value !== null && typeof raw.value === "object" ? raw.value : raw;
      if (body === null || typeof body !== "object" || Array.isArray(body))
        return { ok: false, error: "shape" };
      return { ok: true, values: normalizeAppearance(body) };
    }
    __name(parseAppearanceImport, "parseAppearanceImport");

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
    function toAttrs(values) {
      return {
        density: values.density === "compact" ? "compact" : null,
        motion: values.motion === "reduced" ? "reduced" : null,
        grabber: values.grabber === false ? "off" : null,
        flyoutDots: values.flyoutDots === false ? "off" : null,
        ts: values.ts === true ? "on" : null,
        digest: values.digest === true ? "on" : null
      };
    }
    __name(toAttrs, "toAttrs");
    function installUiAttributes(values) {
      const touched = /* @__PURE__ */ new Set();
      const apply = /* @__PURE__ */ __name((next) => {
        if (typeof document === "undefined" || document.body === null) return;
        const attrs = toAttrs(next);
        for (const [field, name] of Object.entries(PREF_ATTRS)) {
          const value = attrs[field];
          try {
            if (value === null) {
              if (touched.has(name)) {
                document.body.removeAttribute(name);
                touched.delete(name);
              }
            } else {
              document.body.setAttribute(name, value);
              touched.add(name);
            }
          } catch (_error) {
          }
        }
      }, "apply");
      apply(values);
      return {
        set: apply,
        dispose() {
          if (typeof document === "undefined" || document.body === null) return;
          for (const name of touched) {
            try {
              document.body.removeAttribute(name);
            } catch (_error) {
            }
          }
          touched.clear();
        }
      };
    }
    __name(installUiAttributes, "installUiAttributes");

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

    // src/theme/color.js
    function clamp01(x) {
      return x < 0 ? 0 : x > 1 ? 1 : x;
    }
    __name(clamp01, "clamp01");
    function parseHex(hex) {
      if (typeof hex !== "string") return null;
      const s = hex.trim();
      if (s[0] !== "#") return null;
      const body = s.slice(1);
      if (body.length === 3) {
        const r = parseInt(body[0] + body[0], 16);
        const g = parseInt(body[1] + body[1], 16);
        const b = parseInt(body[2] + body[2], 16);
        if ([r, g, b].some((n) => Number.isNaN(n))) return null;
        return { r: r / 255, g: g / 255, b: b / 255, a: 1 };
      }
      if (body.length === 6 || body.length === 8) {
        const r = parseInt(body.slice(0, 2), 16);
        const g = parseInt(body.slice(2, 4), 16);
        const b = parseInt(body.slice(4, 6), 16);
        if ([r, g, b].some((n) => Number.isNaN(n))) return null;
        const a = body.length === 8 ? parseInt(body.slice(6, 8), 16) / 255 : 1;
        return { r: r / 255, g: g / 255, b: b / 255, a };
      }
      return null;
    }
    __name(parseHex, "parseHex");
    function hex2(x) {
      const n = Math.round(clamp01(x) * 255);
      return n.toString(16).padStart(2, "0").toUpperCase();
    }
    __name(hex2, "hex2");
    function formatHex(rgb) {
      const a = rgb.a === void 0 ? 1 : rgb.a;
      const base = "#" + hex2(rgb.r) + hex2(rgb.g) + hex2(rgb.b);
      if (a >= 0.999) return base;
      return base + hex2(a);
    }
    __name(formatHex, "formatHex");
    function srgbToLinear(c) {
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }
    __name(srgbToLinear, "srgbToLinear");
    function linearToSrgb(c) {
      return c <= 31308e-7 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
    }
    __name(linearToSrgb, "linearToSrgb");
    function rgbToOklab(rgb) {
      const r = srgbToLinear(clamp01(rgb.r));
      const g = srgbToLinear(clamp01(rgb.g));
      const b = srgbToLinear(clamp01(rgb.b));
      const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
      const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
      const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
      const l_ = Math.cbrt(l);
      const m_ = Math.cbrt(m);
      const s_ = Math.cbrt(s);
      return {
        L: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
        a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
        b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_
      };
    }
    __name(rgbToOklab, "rgbToOklab");
    function oklabToRgb(lab) {
      const l_ = lab.L + 0.3963377774 * lab.a + 0.2158037573 * lab.b;
      const m_ = lab.L - 0.1055613458 * lab.a - 0.0638541728 * lab.b;
      const s_ = lab.L - 0.0894841775 * lab.a - 1.291485548 * lab.b;
      const l = l_ * l_ * l_;
      const m = m_ * m_ * m_;
      const s = s_ * s_ * s_;
      return {
        r: linearToSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
        g: linearToSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
        b: linearToSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)
      };
    }
    __name(oklabToRgb, "oklabToRgb");
    function oklabToOklch(lab) {
      const C = Math.sqrt(lab.a * lab.a + lab.b * lab.b);
      let h = Math.atan2(lab.b, lab.a) * 180 / Math.PI;
      if (h < 0) h += 360;
      return { L: lab.L, C, h };
    }
    __name(oklabToOklch, "oklabToOklch");
    function oklchToOklab(lch) {
      const rad = lch.h * Math.PI / 180;
      return { L: lch.L, a: lch.C * Math.cos(rad), b: lch.C * Math.sin(rad) };
    }
    __name(oklchToOklab, "oklchToOklab");
    function inGamut(lab) {
      const rgb = oklabToRgb(lab);
      const eps = 0.5 / 255;
      return [rgb.r, rgb.g, rgb.b].every((c) => c >= -eps && c <= 1 + eps);
    }
    __name(inGamut, "inGamut");
    function clampOklch(lch) {
      const L = clamp01(lch.L);
      let C = Math.max(0, lch.C);
      if (inGamut(oklchToOklab({ L, C, h: lch.h }))) return { L, C, h: lch.h };
      let lo = 0;
      let hi = C;
      for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) / 2;
        if (inGamut(oklchToOklab({ L, C: mid, h: lch.h }))) lo = mid;
        else hi = mid;
      }
      C = lo;
      return { L, C, h: lch.h };
    }
    __name(clampOklch, "clampOklch");
    function toOklch(hex) {
      const rgb = parseHex(hex);
      if (rgb === null) return null;
      const lch = oklabToOklch(rgbToOklab(rgb));
      return { L: lch.L, C: lch.C, h: lch.h, a: rgb.a };
    }
    __name(toOklch, "toOklch");
    function fromOklch(lch, alpha) {
      const safe = clampOklch(lch);
      const rgb = oklabToRgb(oklchToOklab(safe));
      return formatHex({
        r: clamp01(rgb.r),
        g: clamp01(rgb.g),
        b: clamp01(rgb.b),
        a: alpha === void 0 ? 1 : clamp01(alpha)
      });
    }
    __name(fromOklch, "fromOklch");

    // src/theme/palette.js
    var BASE_HUE = 90;
    var PALETTES = {
      paper: {
        hue: BASE_HUE,
        chroma: 1,
        label: { zh: "\u7EB8\u5F20", en: "Paper", "zh-HK": "\u7D19\u5F35", "zh-TW": "\u7D19\u5F35" },
        hint: { zh: "\u4F4E\u84DD\u5149", en: "Low blue light", "zh-HK": "\u4F4E\u85CD\u5149", "zh-TW": "\u4F4E\u85CD\u5149" }
      },
      /**
       * 护眼向补充档（与设置页原型 8 档对齐）。
       * sepia 取 40°（介于珊瑚 33.5 与基准纸 90 之间）——纯琥珀，比纸张更暖偏橙；
       * mint 取 170°（苔绿 150 与青绿 196 之间）——比苔绿更清透、彩度略低，
       * 避免与 sage 在深色模式下糊成同一块绿。
       */
      sepia: {
        hue: 40,
        chroma: 1.35,
        label: { zh: "\u7425\u73C0\u7EB8", en: "Sepia", "zh-HK": "\u7425\u73C0\u7D19", "zh-TW": "\u7425\u73C0\u7D19" },
        hint: { zh: "\u6700\u6696", en: "Warmest", "zh-HK": "\u6700\u6696", "zh-TW": "\u6700\u6696" }
      },
      /* 键序即设置页卡片排布（PALETTE_IDS 与之一致）：绿系两档紧跟暖系两档，
         再接冷蓝/中性，最后是「跟随 DSH」的原生档。 */
      sage: {
        hue: 150,
        chroma: 1.2,
        label: { zh: "\u82D4\u7EFF", en: "Sage", "zh-HK": "\u82D4\u7DA0", "zh-TW": "\u82D4\u7DA0" },
        hint: { zh: "\u62A4\u773C\u7EFF", en: "Eye-ease", "zh-HK": "\u8B77\u773C\u7DA0", "zh-TW": "\u8B77\u773C\u7DA0" }
      },
      mint: {
        hue: 170,
        chroma: 1.15,
        label: { zh: "\u8584\u8377", en: "Mint", "zh-HK": "\u8584\u8377", "zh-TW": "\u8584\u8377" },
        hint: { zh: "\u6E05\u65B0", en: "Fresh", "zh-HK": "\u6E05\u65B0", "zh-TW": "\u6E05\u65B0" }
      },
      slate: {
        hue: 250,
        chroma: 1.6,
        label: { zh: "\u9752\u7070", en: "Slate", "zh-HK": "\u9752\u7070", "zh-TW": "\u9752\u7070" },
        hint: { zh: "\u8212\u538B", en: "Calming", "zh-HK": "\u8212\u58D3", "zh-TW": "\u8212\u58D3" }
      },
      graphite: {
        hue: BASE_HUE,
        chroma: 0.08,
        label: { zh: "\u77F3\u58A8", en: "Graphite", "zh-HK": "\u77F3\u58A8", "zh-TW": "\u77F3\u58A8" },
        hint: { zh: "\u4F4E\u5BF9\u6BD4", en: "Low contrast", "zh-HK": "\u4F4E\u5C0D\u6BD4", "zh-TW": "\u4F4E\u5C0D\u6BD4" }
      },
      indigo: {
        hue: 274,
        chroma: 1.3,
        label: { zh: "\u975B\u84DD", en: "Indigo", "zh-HK": "\u975B\u85CD", "zh-TW": "\u975B\u85CD" },
        hint: { zh: "\u6DF1\u8272\u53CB\u597D", en: "Dark-friendly", "zh-HK": "\u6DF1\u8272\u53CB\u597D", "zh-TW": "\u6DF1\u8272\u53CB\u597D" }
      },
      native: {
        hue: null,
        chroma: null,
        label: { zh: "\u539F\u751F", en: "Native", "zh-HK": "\u539F\u751F", "zh-TW": "\u539F\u751F" },
        hint: { zh: "\u8DDF\u968F DSH", en: "Follows DSH", "zh-HK": "\u8DDF\u96A8 DSH", "zh-TW": "\u8DDF\u96A8 DSH" }
      }
    };
    var ACCENTS = {
      coral: {
        h: 33.5,
        chroma: 1,
        dL: 0,
        label: { zh: "\u73CA\u745A", en: "Coral", "zh-HK": "\u73CA\u745A", "zh-TW": "\u73CA\u745A" }
      },
      indigo: {
        h: 268,
        chroma: 1,
        dL: -0.02,
        label: { zh: "\u975B\u84DD", en: "Indigo", "zh-HK": "\u975B\u85CD", "zh-TW": "\u975B\u85CD" }
      },
      teal: {
        h: 196,
        chroma: 0.92,
        dL: -0.03,
        label: { zh: "\u9752\u7EFF", en: "Teal", "zh-HK": "\u9752\u7DA0", "zh-TW": "\u9752\u7DA0" }
      },
      amber: {
        h: 62,
        chroma: 1,
        dL: -0.02,
        label: { zh: "\u7425\u73C0", en: "Amber", "zh-HK": "\u7425\u73C0", "zh-TW": "\u7425\u73C0" }
      },
      /**
       * 「自定义」档不是固定色相：h/chroma/dL 三项在 resolveAccent() 里由用户 hex
       * 的 OKLCH 反推，这里的数值只是缺值时的兜底（等于珊瑚）。label 必须存在——
       * AccentPicker 会逐档读 label 渲染芯片，缺了就在渲染期抛错、整页白屏。
       */
      custom: {
        h: 33.5,
        chroma: 1,
        dL: 0,
        label: { zh: "\u81EA\u5B9A\u4E49", en: "Custom", "zh-HK": "\u81EA\u5B9A\u7FA9", "zh-TW": "\u81EA\u5B9A\u7FA9" }
      }
    };
    var ACCENT_TOKENS = /* @__PURE__ */ new Set([
      "--dsw-alias-state-business-primary",
      "--dsw-alias-state-business-tertiary",
      "--dsw-alias-interactive-bg-hover-accent",
      "--dsw-alias-button-info-fill",
      "--dsw-alias-button-info-hover",
      "--dsw-alias-label-deep-diving",
      "--dsw-alias-link",
      "--dsw-specific-sidebar-nav-item-active-accent",
      "--cx-flyout-accent",
      "--cx-flyout-dot"
    ]);
    var NATIVE_ACCENT = { h: 258, chroma: 0.9, dL: -0.02 };
    var CORAL_REF = "#E8583A";
    var SEMANTIC_TOKENS = /* @__PURE__ */ new Set([
      "--dsw-alias-state-error-primary",
      "--dsw-alias-state-error-secondary",
      "--dsw-alias-state-success-primary",
      "--dsw-alias-state-success-secondary",
      "--dsw-alias-state-success-tertiary",
      "--dsw-alias-state-warn-primary",
      "--dsw-alias-state-warn-secondary",
      "--dsw-alias-state-warn-tertiary",
      "--dsw-alias-state-warn-label",
      "--dsw-alias-interactive-bg-hover-danger"
    ]);
    var CONTRAST_TEXT_TOKENS = /* @__PURE__ */ new Set([
      "--dsw-alias-label-primary",
      "--dsw-alias-label-secondary",
      "--dsw-alias-label-tertiary",
      "--dsw-alias-label-caption",
      "--dsw-alias-brand-primary",
      "--dsw-alias-brand-text",
      "--dsw-alias-link",
      "--dsw-alias-label-deep-diving"
    ]);
    var CONTRAST_BORDER_TOKENS = /* @__PURE__ */ new Set([
      "--dsw-alias-border-l1",
      "--dsw-alias-border-l2",
      "--dsw-alias-border-l3",
      "--dsw-alias-border-l4",
      "--dsw-alias-settings-card-stroke"
    ]);
    var DEFAULT_APPEARANCE_THEME = Object.freeze({
      palette: "paper",
      accent: "coral",
      contrast: "standard",
      temp: "neutral",
      layered: "1"
    });
    var TEMP_SHIFT = { cool: -6, neutral: 0, warm: 6 };
    var LAYER_DELTA = { 1: 0, 2: 0.018, 3: 0.036 };
    var SIDEBAR_SURFACE_TOKENS = /* @__PURE__ */ new Set([
      "--dsw-specific-sidebar-fill",
      "--dsw-specific-sidebar-tint",
      "--dsw-specific-sidebar-nav-item-hover",
      "--dsw-specific-sidebar-nav-item-active",
      "--dsw-specific-sidebar-nav-item-active-accent",
      "--dsw-specific-sidebar-glass-fill",
      "--dsw-specific-sidebar-glass-hover"
    ]);
    function isDefaultTheme(theme) {
      return theme !== null && typeof theme === "object" && theme.palette === "paper" && theme.accent === "coral" && theme.contrast === "standard" && /* 缺省（旧调用方只传三项）按默认值算，保持 identity 快路径可达 */
      (theme.temp === void 0 || theme.temp === "neutral") && (theme.layered === void 0 || theme.layered === "1");
    }
    __name(isDefaultTheme, "isDefaultTheme");
    function buildNativeLayer() {
      const out = {};
      const theme = { palette: "graphite", accent: "native", contrast: "standard" };
      for (const [name, pair] of Object.entries(TOKENS)) {
        if (!name.startsWith("--cx-")) continue;
        out[name] = {
          light: transformToken(name, pair.light, "light", theme, 0.96),
          dark: transformToken(name, pair.dark, "dark", theme, 0.21)
        };
      }
      return out;
    }
    __name(buildNativeLayer, "buildNativeLayer");
    function awayFrom(L, bgL) {
      const sign = L > bgL ? 1 : -1;
      return (delta) => L + sign * delta;
    }
    __name(awayFrom, "awayFrom");
    function transformToken(name, hex, mode, theme, bgL) {
      const lch = toOklch(hex);
      if (lch === null) return hex;
      if (SEMANTIC_TOKENS.has(name)) return hex;
      const palette = PALETTES[theme.palette] || PALETTES.paper;
      const accent = resolveAccent(theme);
      let L = lch.L;
      let C = lch.C;
      let h = lch.h;
      if (ACCENT_TOKENS.has(name)) {
        if (theme.accent !== "coral" && lch.C > 4e-3) {
          h = accent.h;
          C = lch.C * accent.chroma;
          L = L + (accent.dL || 0);
        }
      } else if (palette.hue !== null) {
        if (theme.palette !== "paper") {
          h = lch.h - BASE_HUE + palette.hue;
          C = lch.C * palette.chroma;
        }
        const shift = TEMP_SHIFT[theme.temp];
        if (typeof shift === "number" && shift !== 0) h = h + shift;
      }
      const layerDelta = LAYER_DELTA[theme.layered];
      if (typeof layerDelta === "number" && layerDelta > 0 && SIDEBAR_SURFACE_TOKENS.has(name)) {
        L = awayFrom(L, bgL)(layerDelta);
      }
      if (theme.contrast === "enhanced") {
        if (CONTRAST_TEXT_TOKENS.has(name)) L = awayFrom(L, bgL)(0.05);
        else if (CONTRAST_BORDER_TOKENS.has(name)) L = awayFrom(L, bgL)(0.035);
      }
      return fromOklch({ L, C, h }, lch.a);
    }
    __name(transformToken, "transformToken");
    function resolveAccent(theme) {
      if (theme.accent === "native") return NATIVE_ACCENT;
      if (theme.accent === "custom") {
        const lch = toOklch(theme.accentCustom || "");
        if (lch === null) return ACCENTS.coral;
        const base = toOklch(CORAL_REF);
        const ratio = base !== null && base.C > 1e-4 ? lch.C / base.C : 1;
        return {
          h: lch.h,
          chroma: Math.min(1.35, Math.max(0.75, ratio)),
          dL: Math.max(-0.06, Math.min(0.06, lch.L - (base === null ? lch.L : base.L)))
        };
      }
      return ACCENTS[theme.accent] || ACCENTS.coral;
    }
    __name(resolveAccent, "resolveAccent");
    function buildTokenLayer(theme) {
      const settings = {
        palette: theme && typeof theme.palette === "string" ? theme.palette : DEFAULT_APPEARANCE_THEME.palette,
        accent: theme && typeof theme.accent === "string" ? theme.accent : DEFAULT_APPEARANCE_THEME.accent,
        accentCustom: theme && typeof theme.accentCustom === "string" ? theme.accentCustom : "",
        contrast: theme && typeof theme.contrast === "string" ? theme.contrast : DEFAULT_APPEARANCE_THEME.contrast,
        temp: theme && typeof theme.temp === "string" ? theme.temp : DEFAULT_APPEARANCE_THEME.temp,
        layered: theme && typeof theme.layered === "string" ? theme.layered : DEFAULT_APPEARANCE_THEME.layered
      };
      if (settings.palette === "native") return buildNativeLayer();
      if (settings.accent === "custom" && settings.accentCustom === "") settings.accent = "coral";
      if (isDefaultTheme(settings)) return TOKENS;
      const bgLight = toOklch(TOKENS["--dsw-alias-bg-base"].light);
      const bgDark = toOklch(TOKENS["--dsw-alias-bg-base"].dark);
      const out = {};
      for (const [name, pair] of Object.entries(TOKENS)) {
        out[name] = {
          light: transformToken(
            name,
            pair.light,
            "light",
            settings,
            bgLight === null ? 0.96 : bgLight.L
          ),
          dark: transformToken(name, pair.dark, "dark", settings, bgDark === null ? 0.21 : bgDark.L)
        };
      }
      return out;
    }
    __name(buildTokenLayer, "buildTokenLayer");

    // src/settings/theme.js
    function installThemeTokens(ctx, store) {
      const theme = ctx !== null && typeof ctx === "object" ? ctx.theme : void 0;
      if (!theme || typeof theme.overrideTokens !== "function") return () => {
      };
      let disposeLayer = null;
      let lastKey = null;
      let strict = true;
      const apply = /* @__PURE__ */ __name(() => {
        const values = store.getSnapshot().values;
        const key = [
          values.palette,
          values.accent,
          values.accentCustom,
          values.contrast,
          values.temp,
          values.layered
        ].join("|");
        if (key === lastKey) return;
        lastKey = key;
        const layer = buildTokenLayer({
          palette: values.palette,
          accent: values.accent,
          accentCustom: values.accentCustom,
          contrast: values.contrast,
          temp: values.temp,
          layered: values.layered
        });
        const count = Object.keys(layer).length;
        let next = null;
        if (count > 0) {
          if (strict) {
            const released = theme.overrideTokens(SOURCE, layer);
            next = typeof released === "function" ? released : null;
          } else {
            try {
              const released = theme.overrideTokens(SOURCE, layer);
              next = typeof released === "function" ? released : null;
            } catch (_error) {
              lastKey = null;
              return;
            }
          }
        }
        if (disposeLayer) {
          try {
            disposeLayer();
          } catch (_error) {
          }
        }
        disposeLayer = next;
      }, "apply");
      apply();
      strict = false;
      const unsubscribe = typeof store.subscribe === "function" ? store.subscribe(apply) : () => {
      };
      return () => {
        try {
          unsubscribe();
        } catch (_error) {
        }
        if (disposeLayer) {
          const layer = disposeLayer;
          disposeLayer = null;
          layer();
        }
      };
    }
    __name(installThemeTokens, "installThemeTokens");

    // src/settings/copy.js
    var COPY = {
      zh: {
        nav: "Codex \u98CE\u683C",
        entry: "\u5916\u89C2\u8BBE\u7F6E",
        title: "Codex \u98CE\u683C\u5916\u89C2",
        intro: "\u914D\u8272\u3001\u6392\u7248\u4E0E\u754C\u9762\u504F\u597D\u96C6\u4E2D\u5728\u8FD9\u91CC\uFF1B\u6539\u52A8\u5373\u65F6\u751F\u6548\uFF0C\u53EA\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\u3002",
        logoTitle: "\u4FA7\u680F Logo",
        logoDesc: "\u66FF\u6362\u5DE6\u4E0A\u89D2\u56FE\u6807\uFF1B\u652F\u6301 PNG / JPG / SVG / WebP\u3002",
        logoChoose: "\u4E0A\u4F20\u2026",
        logoDrop: "\u62D6\u5165\u56FE\u7247\uFF0C\u6216\u70B9\u51FB\u9009\u62E9",
        logoDropHint: "PNG / JPG / SVG / WebP\uFF0C\u4E0D\u8D85\u8FC7 2MB",
        logoReset: "\u91CD\u7F6E",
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
        textFontHint: "\u7559\u7A7A\u8868\u793A\u8DDF\u968F\u5BBF\u4E3B\u9ED8\u8BA4\uFF1B\u53EF\u5199\u591A\u4E2A\u5B57\u4F53\u540D\uFF0C\u7528\u9017\u53F7\u5206\u9694\u3002",
        codeFontLabel: "\u4EE3\u7801\u5B57\u4F53",
        codeFontHint: "\u7B49\u5BBD\u5B57\u4F53\uFF0C\u53EF\u81EA\u7531\u586B\u5199\u5B57\u4F53\u540D\u3002",
        fontPlaceholder: "\u8DDF\u968F\u5BBF\u4E3B",
        sizeTextLabel: "\u6B63\u6587\u5B57\u53F7",
        sizeTextHint: "\u76F4\u63A5\u8F93\u5165\u50CF\u7D20\u503C\uFF0C\u56DE\u8F66\u751F\u6548\u3002",
        sizeCodeLabel: "\u4EE3\u7801\u5B57\u53F7",
        sizeCodeHint: "\u76F4\u63A5\u8F93\u5165\u50CF\u7D20\u503C\u3002",
        sizeDefault: "\u8DDF\u968F\u5BBF\u4E3B\uFF08{px}px\uFF09",
        sizeValue: "{px}px",
        typePresetTitle: "\u9605\u8BFB\u9884\u8BBE",
        typePresetDesc: "\u4E00\u6B21\u8C03\u597D\u6B63\u6587\u5B57\u53F7\u3001\u884C\u8DDD\u4E0E\u5217\u5BBD\u3002\u5B57\u4F53\u4E0E\u4FE1\u606F\u5BC6\u5EA6\u4E0D\u53D7\u5F71\u54CD\uFF0C\u53EF\u968F\u65F6\u5728\u4E0B\u9762\u5FAE\u8C03\u3002",
        typePresetStandard: "\u6807\u51C6",
        typePresetStandardSpec: "\u8DDF\u968F\u5BBF\u4E3B \xB7 14px",
        typePresetStandardSub: "\u5B8C\u5168\u8DDF\u968F\u5BBF\u4E3B\uFF0C\u4E0D\u505A\u4EFB\u4F55\u8986\u76D6",
        typePresetComfort: "\u8212\u9002\u9605\u8BFB",
        typePresetComfortSpec: "15px \xB7 \u884C\u9AD8 1.7 \xB7 \u7A84 760",
        typePresetComfortSub: "\u66F4\u677E\u7684\u884C\u8DDD\uFF0C\u957F\u6587\u7A84\u5217\u66F4\u597D\u8BFB",
        typePresetCompact: "\u7D27\u51D1",
        typePresetCompactSpec: "13px \xB7 \u884C\u9AD8 1.45 \xB7 \u5BBD 920",
        typePresetCompactSub: "\u5C0F\u5B57\u53F7\u5BBD\u5217\uFF0C\u4FE1\u606F\u5BC6\u5EA6\u4F18\u5148",
        typePresetLarge: "\u5927\u5B57\u53F7",
        typePresetLargeSpec: "17px \xB7 \u884C\u9AD8 1.7 \xB7 \u5BBD 920",
        typePresetLargeSub: "\u5927\u5B57\u53F7\u5BBD\u5217\uFF0C\u6295\u5C4F\u4E5F\u6E05\u695A",
        typePresetDefaultTag: "\u9ED8\u8BA4",
        typeStateTitle: "\u5F53\u524D",
        typeStateSize: "\u5B57\u53F7",
        typeStateLineHeight: "\u884C\u9AD8",
        typeStateWidth: "\u5217\u5BBD",
        typeStateFont: "\u5B57\u4F53",
        typeStateFontHost: "\u8DDF\u968F\u5BBF\u4E3B",
        typeStateFontCustom: "\u81EA\u5B9A\u4E49",
        typeCustom: "\u81EA\u5B9A\u4E49",
        typeCustomHint: "\u5F53\u524D\u7EC4\u5408\u4E0D\u5728\u9884\u8BBE\u5185",
        typeTuned: "\u5DF2\u5FAE\u8C03",
        typeAdvanced: "\u9AD8\u7EA7\u5FAE\u8C03",
        typeAdvancedDesc: "\u5B57\u4F53 \xB7 \u5B57\u53F7 \xB7 \u5217\u5BBD \xB7 \u884C\u8DDD \xB7 \u4FE1\u606F\u5BC6\u5EA6",
        typeLiveLabel: "\u5F53\u524D\u6548\u679C",
        typeLiveText: "\u6211\u4EEC\u56DE\u5230\u521A\u624D\u90A3\u4E2A\u95EE\u9898\uFF1A\u4E3A\u4EC0\u4E48\u4E0A\u4E0B\u6587\u7A97\u53E3\u4F1A\u8D8A\u7528\u8D8A\u8D35\uFF1F\u6BCF\u4E00\u8F6E\u90FD\u8981\u91CD\u8BFB\u6574\u6BB5\u5386\u53F2\u3002\n\u4E0A\u4E0B\u6587\u8D8A\u8D35\uFF0C\u8D8A\u8BE5\u628A\u300C\u8BE5\u8BB0\u4F4F\u7684\u300D\u538B\u6210\u7ED3\u6784\u5316\u7684\u4E1C\u897F\u2014\u2014\u6BD4\u5982\u4E00\u4EFD\u53EF\u590D\u7528\u7684\u6700\u5C0F\u5DE5\u4F5C\u96C6\u3002",
        typeLiveCode: "const ledger = new ContextLedger({ budget: 128_000 })",
        lineHeightLabel: "\u884C\u8DDD",
        lineHeightHint: "\u6B63\u6587\u5B57\u7B26\u884C\u9AD8\u3002",
        lineHeightCompact: "\u7D27\u51D1",
        lineHeightStandard: "\u6807\u51C6",
        lineHeightRelaxed: "\u8212\u5C55",
        widthSegAuto: "\u9002\u5E94",
        widthSegNarrow: "760",
        widthSegWide: "920",
        fontFollow: "\u8DDF\u968F\u5BBF\u4E3B\uFF08\u9ED8\u8BA4\uFF09",
        fontCustom: "\u81EA\u5B9A\u4E49\u2026",
        fontCustomPlaceholder: '\u5B57\u4F53\u540D\uFF0C\u5982 "Inter, -apple-system, sans-serif"',
        fontCustomHint: "\u56DE\u8F66\u4FDD\u5B58\uFF1B\u7559\u7A7A\u56DE\u5230\u8DDF\u968F\u5BBF\u4E3B\u3002",
        sizeFollow: "\u8DDF\u968F\u5BBF\u4E3B",
        sizeStepDown: "\u8C03\u5C0F",
        sizeStepUp: "\u8C03\u5927",
        reset: "\u6062\u590D\u9ED8\u8BA4",
        previewTitle: "\u9884\u89C8",
        previewText: "\u6B63\u6587\u793A\u4F8B \xB7 The quick brown fox jumps over 0123456789",
        previewCode: "const answer = 42 // \u4EE3\u7801\u793A\u4F8B",
        footerReset: "\u6062\u590D\u5168\u90E8\u9ED8\u8BA4",
        footerNote: "\u53EA\u5F71\u54CD\u672C\u673A\u754C\u9762\uFF1B\u63D2\u4EF6\u88AB\u7981\u7528\u6216\u6E05\u9664\u540E\u7ACB\u5373\u6062\u590D\u5BBF\u4E3B\u5916\u89C2\u3002",
        storageError: "\u8BBE\u7F6E\u65E0\u6CD5\u5199\u5165\u672C\u673A\u5B58\u50A8\uFF08\u53EF\u80FD\u662F\u9690\u79C1\u6A21\u5F0F\u6216\u7A7A\u95F4\u4E0D\u8DB3\uFF09\uFF0C\u672C\u6B21\u6539\u52A8\u4EC5\u5728\u5F53\u524D\u9875\u9762\u751F\u6548\u3002",
        navColor: "\u914D\u8272",
        navType: "\u6392\u7248",
        navInterface: "\u754C\u9762",
        navData: "\u6570\u636E",
        sectionColorTitle: "\u914D\u8272",
        sectionColorDesc: "\u53EA\u6539\u8868\u9762\u4E0E\u4E2D\u6027\u6587\u5B57\uFF0C\u8BED\u4E49\u8272\uFF08\u9519\u8BEF / \u6210\u529F / \u8B66\u544A\uFF09\u4FDD\u6301\u4E0D\u52A8\uFF1B\u660E\u6697\u7531 DSH \u7EDF\u4E00\u51B3\u5B9A\u3002",
        sectionTypeTitle: "\u6392\u7248",
        sectionTypeDesc: "\u5148\u9009\u4E00\u5957\u9605\u8BFB\u9884\u8BBE\uFF0C\u7EC6\u8282\u6536\u8FDB\u4E0B\u65B9\u300C\u9AD8\u7EA7\u5FAE\u8C03\u300D\u3002",
        sectionInterfaceTitle: "\u754C\u9762",
        sectionInterfaceDesc: "\u4FA7\u680F\u6807\u8BC6\u3001\u5706\u89D2\u3001\u52A8\u6548\u4E0E\u7EC6\u8282\u5F00\u5173\u3002",
        sectionDataTitle: "\u6570\u636E",
        sectionDataDesc: "\u5907\u4EFD\u3001\u8FC1\u79FB\u5916\u89C2\u914D\u7F6E\uFF1B\u5371\u9669\u64CD\u4F5C\u5355\u72EC\u5F52\u533A\u3002",
        previewTitleLive: "\u5B9E\u65F6\u9884\u89C8",
        previewSubtitle: "\u4E0B\u9762\u7684\u6837\u5F20\u4F1A\u968F\u8BBE\u7F6E\u7ACB\u5373\u53D8\u5316",
        previewCollapse: "\u6536\u8D77\u9884\u89C8",
        previewExpand: "\u5C55\u5F00\u9884\u89C8",
        previewSidebar: "\u65B0\u4F1A\u8BDD",
        previewUser: "\u628A\u8FD9\u4E2A\u9875\u9762\u6362\u6210\u9752\u7070\u914D\u8272\uFF0C\u5BC6\u5EA6\u7D27\u51D1\u4E00\u70B9",
        previewAssistant: "\u597D\u7684\uFF0C\u5DF2\u5E94\u7528\uFF1A\u9752\u7070\u8868\u9762\u3001\u975B\u84DD\u5F3A\u8C03\u3001\u7D27\u51D1\u5BC6\u5EA6\u3002",
        previewNow: "\u521A\u521A",
        previewDigest: "\u601D\u8003 / \u5DE5\u5177\u6458\u8981 \xB7 4 \u6B65",
        modifiedCount: "\u5DF2\u6539 {count} \u9879",
        unchanged: "\u672A\u6539\u52A8",
        followThemeNote: "\u660E\u6697\u8DDF\u968F DSH \u5916\u89C2",
        dataBlockTitle: "\u5BFC\u5165 / \u5BFC\u51FA",
        resetAllLabel: "\u6062\u590D\u5168\u90E8\u9ED8\u8BA4",
        resetAllHint: "\u628A\u672C\u9875\u6240\u6709\u5916\u89C2\u8BBE\u7F6E\uFF08\u542B\u81EA\u5B9A\u4E49\u6807\u5FD7\uFF09\u4E00\u6B21\u6027\u6E05\u7A7A\uFF0C\u56DE\u5230\u63D2\u4EF6\u521A\u5B89\u88C5\u65F6\u7684\u6837\u5B50\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",
        resetAllConfirm: "\u518D\u70B9\u4E00\u6B21\u786E\u8BA4",
        resetAllDone: "\u5DF2\u6062\u590D\u5168\u90E8\u9ED8\u8BA4",
        tsLabel: "\u663E\u793A\u65F6\u95F4\u6233",
        tsHint: "\u6BCF\u6761\u6D88\u606F\u65C1\u5E38\u663E\u53D1\u9001\u65F6\u95F4\uFF08\u9ED8\u8BA4\u60AC\u505C\u624D\u663E\uFF09\u3002",
        digestLabel: "\u8FC7\u7A0B\u6458\u8981\u5E38\u663E",
        digestHint: "\u6298\u53E0\u7684\u300C\u601D\u8003 / \u5DE5\u5177\u300D\u6458\u8981\u6807\u9898\u884C\u9ED8\u8BA4\u5C55\u5F00\u53EF\u89C1\u3002",
        sectionReset: "\u672C\u533A\u6062\u590D\u9ED8\u8BA4",
        paletteLabel: "\u9875\u9762\u8272\u5F69",
        paletteDesc: "8 \u6863\u914D\u8272\uFF0C\u6BCF\u6863\u6D45\u6DF1\u5404\u4E00\u7EC4\uFF0C\u6DF1\u8272\u4E0B\u81EA\u52A8\u964D\u5230\u4F4E\u4EAE\u5EA6\u3002",
        paletteNative: "\u539F\u751F",
        accentLabel: "\u5F3A\u8C03\u8272",
        accentDesc: "\u4F5C\u7528\u4E8E\u6309\u94AE\u3001\u94FE\u63A5\u4E0E\u9009\u4E2D\u6001\u3002",
        accentCustomLabel: "\u81EA\u5B9A\u4E49\u5F3A\u8C03\u8272",
        accentCustomHint: "\u5728\u53F3\u4FA7\u586B\u5165\u5341\u516D\u8FDB\u5236\u8272\u503C\u5373\u81EA\u52A8\u5207\u5230\u300C\u81EA\u5B9A\u4E49\u300D\u3002",
        accentCustomDisabledHint: "\u539F\u751F\u6A21\u5F0F\u4E0B\u4E0D\u8986\u76D6\u5BBF\u4E3B\u5F3A\u8C03\u8272\uFF0C\u6B64\u63A7\u4EF6\u6682\u4E0D\u53EF\u7528\u3002",
        accentCustomPick: "\u53D6\u8272",
        accentCustomPlaceholder: "\u81EA\u52A8",
        accentCustomInvalid: "\u53EA\u63A5\u53D7 #RGB \u6216 #RRGGBB \u5F62\u5F0F\uFF0C\u672A\u5199\u5165\u8BBE\u7F6E\u3002",
        tempLabel: "\u80CC\u666F\u8272\u6E29",
        tempHint: "\u5411\u51B7 / \u6696\u65B9\u5411\u5FAE\u8C03\u4E2D\u6027\u8868\u9762\u3002",
        tempCool: "\u51B7",
        tempWarm: "\u6696",
        tempCoolLevel: "\u504F\u51B7",
        tempNeutralLevel: "\u4E2D\u6027",
        tempWarmLevel: "\u504F\u6696",
        contrastLabel: "\u5BF9\u6BD4\u5EA6",
        contrastStandard: "\u6807\u51C6\uFF08AA\uFF09",
        contrastEnhanced: "\u589E\u5F3A",
        contrastHint: "\u589E\u5F3A\u6863\u62C9\u5F00\u6587\u5B57\u4E0E\u8FB9\u7EBF\u4EAE\u5EA6\u5DEE\u3002",
        layeredLabel: "\u4FA7\u680F\u5C42\u6B21",
        layeredHint: "\u4FA7\u680F\u80CC\u666F\u76F8\u5BF9\u4E3B\u533A\u7684\u5C42\u6B21\u6DF1\u6D45\u3002",
        layeredLevel1: "\u5355\u5C42",
        layeredLevel2: "\u5FAE\u5C42",
        layeredLevel3: "\u5206\u660E",
        railLabel: "\u4FA7\u680F\u5BBD\u5EA6",
        railHint: "\u56FE\u6807\u8F68\u7684\u5C55\u5F00\u5BBD\u5EA6\u3002",
        railCompact: "\u7D27\u51D1",
        railStandard: "\u6807\u51C6",
        railWide: "\u5BBD\u677E",
        nativeLimitedHint: "\u539F\u751F\u6A21\u5F0F\u5173\u95ED\u672C\u63D2\u4EF6\u914D\u8272\u5C42\uFF1A\u5F3A\u8C03\u8272\u4E0E\u5BF9\u6BD4\u5EA6\u589E\u5F3A\u4E0D\u518D\u751F\u6548\uFF0C\u5916\u89C2\u5B8C\u5168\u8DDF\u968F\u5BBF\u4E3B\u3002",
        densityLabel: "\u4FE1\u606F\u5BC6\u5EA6",
        densityComfortable: "\u8212\u5C55",
        densityCompact: "\u7D27\u51D1",
        densityHint: "\u5217\u8868\u884C\u9AD8\u4E0E\u7559\u767D\u677E\u7D27\u3002",
        widthLabel: "\u5185\u5BB9\u5217\u5BBD",
        widthAuto: "\u9002\u5E94\u7A97\u53E3",
        widthNarrow: "\u7A84\uFF08760px\uFF09",
        widthWide: "\u5BBD\uFF08920px\uFF09",
        widthHint: "\u56FA\u5B9A\u6863\u4F1A\u9501\u4F4F\u6B63\u6587\u5217\u5BBD\u3002",
        radiusLabel: "\u5706\u89D2\u6863\u4F4D",
        radiusStandard: "\u6807\u51C6",
        radiusSharp: "\u786C\u6717",
        radiusSoft: "\u67D4\u548C",
        radiusHint: "\u5361\u7247\u4E0E\u63A7\u4EF6\u7684\u5706\u89D2\u98CE\u683C\u3002",
        motionLabel: "\u52A8\u6548",
        motionFull: "\u6807\u51C6",
        motionReduced: "\u51CF\u5F31",
        motionHint: "\u51CF\u5F31\u6863\u5BF9\u9F50\u7CFB\u7EDF\u300C\u51CF\u5C11\u52A8\u6001\u6548\u679C\u300D\u3002",
        flyoutDotsLabel: "\u4F1A\u8BDD\u6D6E\u5C42\u72B6\u6001\u70B9",
        flyoutDotsHint: "\u8FD0\u884C\u4E2D\u8109\u51B2\u3001\u7ED3\u675F\u672A\u8BFB\u53D8\u7EFF\u70B9\u3002",
        grabberLabel: "\u8F93\u5165\u6846\u6293\u624B",
        grabberHint: "\u663E\u793A\u53EF\u62D6\u52A8\u7684\u8F93\u5165\u6846\u4E0A\u6CBF\u6293\u624B\u3002",
        langTitle: "\u754C\u9762\u8BED\u8A00",
        langDesc: "\u8986\u76D6\u63D2\u4EF6\u754C\u9762\u8BED\u8A00\uFF1B\u300C\u8DDF\u968F\u5BBF\u4E3B\u300D\u65F6\u8DDF\u968F DSH \u7684\u8BED\u8A00\u8BBE\u7F6E\u3002",
        langFollowHost: "\u8DDF\u968F\u5BBF\u4E3B",
        dataExport: "\u5BFC\u51FA\u4E3A JSON",
        dataImport: "\u4ECE JSON \u5BFC\u5165",
        dataImportHint: "\u628A\u5F53\u524D\u5916\u89C2\u5BFC\u51FA\u4E3A JSON\uFF0C\u6216\u4ECE JSON \u6062\u590D\uFF08\u8986\u76D6\u5F53\u524D\u8BBE\u7F6E\uFF09\u3002",
        dataFootNote: "\u6062\u590D\u5C06\u6E05\u9664\u672C\u673A\u4FDD\u5B58\u7684\u5168\u90E8\u5916\u89C2\u6539\u52A8\u3002",
        importOk: "\u914D\u7F6E\u5DF2\u5BFC\u5165",
        importErrorParse: "\u6587\u4EF6\u4E0D\u662F\u5408\u6CD5\u7684 JSON",
        importErrorShape: "\u6587\u4EF6\u7ED3\u6784\u4E0D\u7B26\u5408\u5916\u89C2\u914D\u7F6E",
        exportDone: "\u5DF2\u5BFC\u51FA",
        optionOn: "\u5F00",
        optionOff: "\u5173",
        widthLockedNote: "\u56FA\u5B9A\u5BBD\u5EA6\u6863\u4E0B\uFF0C\u5BBF\u4E3B\u7684\u5BBD\u5EA6\u62D6\u52A8\u624B\u67C4\u4E0D\u518D\u751F\u6548\u3002",
        summary: "\u5916\u89C2\uFF1A\u914D\u8272\u3001\u6392\u7248\u4E0E\u754C\u9762\u504F\u597D"
      },
      en: {
        nav: "Codex style",
        entry: "Appearance",
        title: "Codex style appearance",
        intro: "Color, typography and interface preferences in one place. Changes apply immediately and stay on this device.",
        logoTitle: "Sidebar logo",
        logoDesc: "Replaces the top-left mark; supports PNG / JPG / SVG / WebP.",
        logoChoose: "Upload\u2026",
        logoDrop: "Drop an image, or click to choose",
        logoDropHint: "PNG / JPG / SVG / WebP, up to 2MB",
        logoReset: "Reset",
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
        textFontHint: "Leave empty to follow the host default; separate family names with commas.",
        codeFontLabel: "Code font",
        codeFontHint: "Monospace family; any font name works.",
        fontPlaceholder: "Host default",
        sizeTextLabel: "Text size",
        sizeTextHint: "Enter a pixel value and press Enter.",
        sizeCodeLabel: "Code size",
        sizeCodeHint: "Enter a pixel value.",
        sizeDefault: "Host default ({px}px)",
        sizeValue: "{px}px",
        typePresetTitle: "Reading presets",
        typePresetDesc: "Set the text size, line spacing and transcript width in one go. Fonts and density stay adjustable below.",
        typePresetStandard: "Standard",
        typePresetStandardSpec: "Host default \xB7 14px",
        typePresetStandardSub: "Follows the host exactly, no overrides",
        typePresetComfort: "Comfortable",
        typePresetComfortSpec: "15px \xB7 1.7 line \xB7 narrow 760",
        typePresetComfortSub: "Looser lines, easier on long narrow reads",
        typePresetCompact: "Compact",
        typePresetCompactSpec: "13px \xB7 1.45 line \xB7 wide 920",
        typePresetCompactSub: "Smaller type, wider column, more per screen",
        typePresetLarge: "Large type",
        typePresetLargeSpec: "17px \xB7 1.7 line \xB7 wide 920",
        typePresetLargeSub: "Bigger type and column, clear when projected",
        typePresetDefaultTag: "Default",
        typeStateTitle: "Current",
        typeStateSize: "Size",
        typeStateLineHeight: "Line",
        typeStateWidth: "Width",
        typeStateFont: "Font",
        typeStateFontHost: "Host",
        typeStateFontCustom: "Custom",
        typeCustom: "Custom",
        typeCustomHint: "This combination is not a preset",
        typeTuned: "Tuned",
        typeAdvanced: "Fine-tune",
        typeAdvancedDesc: "Fonts \xB7 sizes \xB7 width \xB7 line spacing \xB7 density",
        typeLiveLabel: "Live preview",
        typeLiveText: "Back to the question: why does the context window get more expensive every turn? Because every turn re-reads the whole history.\nThe pricier it gets, the more you should compress what must be remembered into something structured \u2014 like a reusable minimal working set.",
        typeLiveCode: "const ledger = new ContextLedger({ budget: 128_000 })",
        lineHeightLabel: "Line spacing",
        lineHeightHint: "Line height of body text.",
        lineHeightCompact: "Tight",
        lineHeightStandard: "Standard",
        lineHeightRelaxed: "Airy",
        widthSegAuto: "Fit",
        widthSegNarrow: "760",
        widthSegWide: "920",
        fontFollow: "Follow host (default)",
        fontCustom: "Custom\u2026",
        fontCustomPlaceholder: 'Family stack, e.g. "Inter, -apple-system, sans-serif"',
        fontCustomHint: "Press enter to save; leave empty to follow the host.",
        sizeFollow: "Follow host",
        sizeStepDown: "Smaller",
        sizeStepUp: "Larger",
        reset: "Reset",
        previewTitle: "Preview",
        previewText: "Body sample \xB7 The quick brown fox jumps over 0123456789",
        previewCode: "const answer = 42 // code sample",
        footerReset: "Reset everything",
        footerNote: "This only affects the local interface; disabling or removing the plugin restores the host look.",
        storageError: "Settings could not be written to local storage (private mode or quota). Changes last for this page only.",
        navColor: "Color",
        navType: "Type",
        navInterface: "Interface",
        navData: "Data",
        sectionColorTitle: "Color",
        sectionColorDesc: "Surfaces and neutral text only; semantic colors (error / success / warning) stay put. Light and dark are decided by DSH.",
        sectionTypeTitle: "Typography",
        sectionTypeDesc: "Pick a reading preset first; details live in Fine-tune below.",
        sectionInterfaceTitle: "Interface",
        sectionInterfaceDesc: "Sidebar mark, corner radius, motion and detail switches.",
        sectionDataTitle: "Data",
        sectionDataDesc: "Back up and migrate appearance config; destructive actions live apart.",
        previewTitleLive: "Live preview",
        previewSubtitle: "The sample below follows every change immediately",
        previewCollapse: "Hide preview",
        previewExpand: "Show preview",
        previewSidebar: "New session",
        previewAssistant: "Applied: slate surfaces, indigo accent, compact density.",
        previewNow: "just now",
        previewDigest: "Thought / tool summary \xB7 4 steps",
        previewUser: "Switch this page to slate and tighten the density",
        modifiedCount: "{count} changed",
        unchanged: "Unchanged",
        followThemeNote: "Light and dark follow DSH",
        dataBlockTitle: "Backup & migrate",
        resetAllLabel: "Reset everything",
        resetAllHint: "Clears every appearance setting on this page (including a custom mark) back to a fresh install. This cannot be undone.",
        resetAllConfirm: "Click again to confirm",
        resetAllDone: "All settings reset",
        tsLabel: "Show timestamps",
        tsHint: "Always show the send time beside each message (hover-only by default).",
        digestLabel: "Keep process summary visible",
        digestHint: "The collapsed \u201Cthinking / tool\u201D summary line stays visible by default.",
        sectionReset: "Reset section",
        paletteLabel: "Page color",
        paletteDesc: "Eight palettes, each with light and dark; dark auto-dims.",
        paletteNative: "Native",
        accentLabel: "Accent",
        accentDesc: "Drives buttons, links and selected states.",
        accentCustomLabel: "Custom accent",
        accentCustomHint: "Type a hex color on the right to switch to Custom automatically.",
        accentCustomDisabledHint: "Native mode does not override the host accent, so this control is unavailable.",
        accentCustomPick: "Pick",
        accentCustomPlaceholder: "Auto",
        accentCustomInvalid: "Only #RGB or #RRGGBB is accepted; nothing was saved.",
        tempLabel: "Surface temperature",
        tempHint: "Shift neutral surfaces cooler or warmer.",
        tempCool: "Cool",
        tempWarm: "Warm",
        tempCoolLevel: "Cool",
        tempNeutralLevel: "Neutral",
        tempWarmLevel: "Warm",
        contrastLabel: "Contrast",
        contrastStandard: "Standard (AA)",
        contrastEnhanced: "Enhanced",
        contrastHint: "Enhanced widens the brightness gap for text and borders.",
        layeredLabel: "Sidebar depth",
        layeredHint: "Depth of the sidebar surface against the main pane.",
        layeredLevel1: "Flat",
        layeredLevel2: "Subtle",
        layeredLevel3: "Distinct",
        railLabel: "Sidebar width",
        railHint: "Expanded width of the icon rail.",
        railCompact: "Compact",
        railStandard: "Standard",
        railWide: "Wide",
        nativeLimitedHint: "Native mode turns the plugin palette layer off: accent and contrast boost are ignored and the look follows the host exactly.",
        densityLabel: "Density",
        densityComfortable: "Comfortable",
        densityCompact: "Compact",
        densityHint: "List row spacing and padding.",
        widthLabel: "Content width",
        widthAuto: "Fit window",
        widthNarrow: "Narrow (760px)",
        widthWide: "Wide (920px)",
        widthHint: "Fixed steps pin the transcript column.",
        radiusLabel: "Corner radius",
        radiusStandard: "Standard",
        radiusSharp: "Sharp",
        radiusSoft: "Soft",
        radiusHint: "Corner style of cards and controls.",
        motionLabel: "Motion",
        motionFull: "Standard",
        motionReduced: "Reduced",
        motionHint: "Reduced matches the system \u201Creduce motion\u201D setting.",
        flyoutDotsLabel: "Flyout status dots",
        flyoutDotsHint: "Pulse while running, green dot for finished-unread.",
        grabberLabel: "Composer grabber",
        grabberHint: "Shows the draggable handle on the composer's top edge.",
        langTitle: "Interface language",
        langDesc: `Override the plugin UI language; "Follow host" follows DSH's language setting.`,
        langFollowHost: "Follow host",
        dataExport: "Export as JSON",
        dataImport: "Import from JSON",
        dataImportHint: "Export the current appearance as JSON, or restore from JSON (overwrites current settings).",
        dataFootNote: "Resetting clears every appearance change saved on this device.",
        importOk: "Settings imported",
        importErrorParse: "The file is not valid JSON",
        importErrorShape: "The file is not an appearance settings file",
        exportDone: "Exported",
        optionOn: "On",
        optionOff: "Off",
        widthLockedNote: "Fixed width modes ignore the host width drag handles.",
        summary: "Appearance: color, typography and interface preferences"
      },
      /* 繁中（港澳用字）。键序与 zh 词典一致，便于对照审查；键集由测试锁定。
         与 zh-TW 的差异仅限既有地区词（設置/設定、重置/重設），其余用字一致。 */
      "zh-HK": {
        nav: "Codex \u98A8\u683C",
        entry: "\u5916\u89C0\u8A2D\u7F6E",
        title: "Codex \u98A8\u683C\u5916\u89C0",
        intro: "\u914D\u8272\u3001\u6392\u7248\u8207\u4ECB\u9762\u504F\u597D\u96C6\u4E2D\u5728\u9019\u88E1\uFF1B\u6539\u52D5\u5373\u6642\u751F\u6548\uFF0C\u53EA\u4FDD\u5B58\u5728\u9019\u53F0\u88DD\u7F6E\u4E0A\u3002",
        logoTitle: "\u5074\u6B04 Logo",
        logoDesc: "\u66FF\u63DB\u5DE6\u4E0A\u89D2\u5716\u6A19\uFF1B\u652F\u63F4 PNG / JPG / SVG / WebP\u3002",
        logoChoose: "\u4E0A\u50B3\u2026",
        logoDrop: "\u62D6\u5165\u5716\u7247\uFF0C\u6216\u9EDE\u64CA\u9078\u64C7",
        logoDropHint: "PNG / JPG / SVG / WebP\uFF0C\u4E0D\u8D85\u904E 2MB",
        logoReset: "\u91CD\u7F6E",
        logoAria: "\u4E0A\u50B3\u5074\u6B04\u6A19\u8A8C",
        logoCurrent: "\u7576\u524D\uFF1A{name}",
        logoDefault: "\u4F7F\u7528\u9ED8\u8A8D\u6A19\u8A8C",
        logoUploading: "\u6B63\u5728\u8655\u7406\u5716\u7247\u2026",
        logoErrorType: "\u4E0D\u652F\u63F4\u7684\u5716\u7247\u683C\u5F0F\uFF0C\u8ACB\u9078\u64C7 PNG / JPG / SVG / WebP\u3002",
        logoErrorSize: "\u5716\u7247\u592A\u5927\uFF08\u4E0A\u9650 2MB\uFF09\uFF0C\u8ACB\u58D3\u7E2E\u5F8C\u518D\u8A66\u3002",
        logoErrorRead: "\u5716\u7247\u8B80\u53D6\u5931\u6557\uFF0C\u8ACB\u63DB\u4E00\u5F35\u518D\u8A66\u3002",
        logoErrorLarge: "\u5716\u7247\u8655\u7406\u7D50\u679C\u904E\u5927\uFF0C\u8ACB\u4F7F\u7528\u66F4\u7C21\u55AE\u7684\u5716\u5F62\u3002",
        fontTitle: "\u5B57\u9AD4",
        fontDesc: "\u7559\u7A7A\u8868\u793A\u8DDF\u96A8\u5BBF\u4E3B\u9ED8\u8A8D\uFF1B\u53EF\u5BEB\u591A\u500B\u5B57\u9AD4\u540D\uFF0C\u7528\u9017\u865F\u5206\u9694\uFF08\u897F\u6587\u5728\u524D\u3001\u4E2D\u6587\u5728\u5F8C\uFF09\u3002",
        textFontLabel: "\u6B63\u6587\u5B57\u9AD4",
        textFontHint: "\u7559\u7A7A\u8868\u793A\u8DDF\u96A8\u5BBF\u4E3B\u9ED8\u8A8D\uFF1B\u53EF\u5BEB\u591A\u500B\u5B57\u9AD4\u540D\uFF0C\u7528\u9017\u865F\u5206\u9694\u3002",
        codeFontLabel: "\u4EE3\u78BC\u5B57\u9AD4",
        codeFontHint: "\u7B49\u5BEC\u5B57\u9AD4\uFF0C\u53EF\u81EA\u7531\u586B\u5BEB\u5B57\u9AD4\u540D\u3002",
        fontPlaceholder: "\u8DDF\u96A8\u5BBF\u4E3B",
        sizeTextLabel: "\u6B63\u6587\u5B57\u865F",
        sizeTextHint: "\u76F4\u63A5\u8F38\u5165\u50CF\u7D20\u503C\uFF0C\u56DE\u8ECA\u751F\u6548\u3002",
        sizeCodeLabel: "\u4EE3\u78BC\u5B57\u865F",
        sizeCodeHint: "\u76F4\u63A5\u8F38\u5165\u50CF\u7D20\u503C\u3002",
        sizeDefault: "\u8DDF\u96A8\u5BBF\u4E3B\uFF08{px}px\uFF09",
        sizeValue: "{px}px",
        typePresetTitle: "\u95B1\u8B80\u9810\u8A2D",
        typePresetDesc: "\u4E00\u6B21\u8ABF\u597D\u6B63\u6587\u5B57\u865F\u3001\u884C\u8DDD\u8207\u5217\u5BEC\u3002\u5B57\u9AD4\u8207\u8CC7\u8A0A\u5BC6\u5EA6\u4E0D\u53D7\u5F71\u97FF\uFF0C\u53EF\u96A8\u6642\u5728\u4E0B\u9762\u5FAE\u8ABF\u3002",
        typePresetStandard: "\u6A19\u6E96",
        typePresetStandardSpec: "\u8DDF\u96A8\u5BBF\u4E3B \xB7 14px",
        typePresetStandardSub: "\u5B8C\u5168\u8DDF\u96A8\u5BBF\u4E3B\uFF0C\u4E0D\u505A\u4EFB\u4F55\u8986\u84CB",
        typePresetComfort: "\u8212\u9069\u95B1\u8B80",
        typePresetComfortSpec: "15px \xB7 \u884C\u9AD8 1.7 \xB7 \u7A84 760",
        typePresetComfortSub: "\u66F4\u9B06\u7684\u884C\u8DDD\uFF0C\u9577\u6587\u7A84\u5217\u66F4\u597D\u8B80",
        typePresetCompact: "\u7DCA\u6E4A",
        typePresetCompactSpec: "13px \xB7 \u884C\u9AD8 1.45 \xB7 \u5BEC 920",
        typePresetCompactSub: "\u5C0F\u5B57\u865F\u5BEC\u5217\uFF0C\u8CC7\u8A0A\u5BC6\u5EA6\u512A\u5148",
        typePresetLarge: "\u5927\u5B57\u865F",
        typePresetLargeSpec: "17px \xB7 \u884C\u9AD8 1.7 \xB7 \u5BEC 920",
        typePresetLargeSub: "\u5927\u5B57\u865F\u5BEC\u5217\uFF0C\u6295\u5F71\u4E5F\u6E05\u695A",
        typePresetDefaultTag: "\u9ED8\u8A8D",
        typeStateTitle: "\u7576\u524D",
        typeStateSize: "\u5B57\u865F",
        typeStateLineHeight: "\u884C\u9AD8",
        typeStateWidth: "\u5217\u5BEC",
        typeStateFont: "\u5B57\u9AD4",
        typeStateFontHost: "\u8DDF\u96A8\u5BBF\u4E3B",
        typeStateFontCustom: "\u81EA\u5B9A\u7FA9",
        typeCustom: "\u81EA\u5B9A\u7FA9",
        typeCustomHint: "\u7576\u524D\u7D44\u5408\u4E0D\u5728\u9810\u8A2D\u5167",
        typeTuned: "\u5DF2\u5FAE\u8ABF",
        typeAdvanced: "\u9AD8\u7D1A\u5FAE\u8ABF",
        typeAdvancedDesc: "\u5B57\u9AD4 \xB7 \u5B57\u865F \xB7 \u5217\u5BEC \xB7 \u884C\u8DDD \xB7 \u8CC7\u8A0A\u5BC6\u5EA6",
        typeLiveLabel: "\u7576\u524D\u6548\u679C",
        typeLiveText: "\u6211\u5011\u56DE\u5230\u525B\u624D\u90A3\u500B\u554F\u984C\uFF1A\u70BA\u4EC0\u9EBC\u4E0A\u4E0B\u6587\u8996\u7A97\u6703\u8D8A\u7528\u8D8A\u8CB4\uFF1F\u6BCF\u4E00\u8F2A\u90FD\u8981\u91CD\u8B80\u6574\u6BB5\u6B77\u53F2\u3002\n\u4E0A\u4E0B\u6587\u8D8A\u8CB4\uFF0C\u8D8A\u8A72\u628A\u300C\u8A72\u8A18\u4F4F\u7684\u300D\u58D3\u6210\u7D50\u69CB\u5316\u7684\u6771\u897F\u2014\u2014\u6BD4\u5982\u4E00\u4EFD\u53EF\u5FA9\u7528\u7684\u6700\u5C0F\u5DE5\u4F5C\u96C6\u3002",
        typeLiveCode: "const ledger = new ContextLedger({ budget: 128_000 })",
        lineHeightLabel: "\u884C\u8DDD",
        lineHeightHint: "\u6B63\u6587\u5B57\u7B26\u884C\u9AD8\u3002",
        lineHeightCompact: "\u7DCA\u6E4A",
        lineHeightStandard: "\u6A19\u6E96",
        lineHeightRelaxed: "\u8212\u5C55",
        widthSegAuto: "\u9069\u61C9",
        widthSegNarrow: "760",
        widthSegWide: "920",
        fontFollow: "\u8DDF\u96A8\u5BBF\u4E3B\uFF08\u9ED8\u8A8D\uFF09",
        fontCustom: "\u81EA\u5B9A\u7FA9\u2026",
        fontCustomPlaceholder: '\u5B57\u9AD4\u540D\uFF0C\u5982 "Inter, -apple-system, sans-serif"',
        fontCustomHint: "\u56DE\u8ECA\u4FDD\u5B58\uFF1B\u7559\u7A7A\u56DE\u5230\u8DDF\u96A8\u5BBF\u4E3B\u3002",
        sizeFollow: "\u8DDF\u96A8\u5BBF\u4E3B",
        sizeStepDown: "\u8ABF\u5C0F",
        sizeStepUp: "\u8ABF\u5927",
        reset: "\u6062\u5FA9\u9ED8\u8A8D",
        previewTitle: "\u9810\u89BD",
        previewText: "\u6B63\u6587\u793A\u4F8B \xB7 The quick brown fox jumps over 0123456789",
        previewCode: "const answer = 42 // \u4EE3\u78BC\u793A\u4F8B",
        footerReset: "\u6062\u5FA9\u5168\u90E8\u9ED8\u8A8D",
        footerNote: "\u53EA\u5F71\u97FF\u672C\u6A5F\u4ECB\u9762\uFF1B\u63D2\u4EF6\u88AB\u505C\u7528\u6216\u6E05\u9664\u5F8C\u7ACB\u5373\u6062\u5FA9\u5BBF\u4E3B\u5916\u89C0\u3002",
        storageError: "\u8A2D\u7F6E\u7121\u6CD5\u5BEB\u5165\u672C\u6A5F\u5132\u5B58\uFF08\u53EF\u80FD\u662F\u96B1\u79C1\u6A21\u5F0F\u6216\u7A7A\u9593\u4E0D\u8DB3\uFF09\uFF0C\u672C\u6B21\u6539\u52D5\u50C5\u5728\u7576\u524D\u9801\u9762\u751F\u6548\u3002",
        navColor: "\u914D\u8272",
        navType: "\u6392\u7248",
        navInterface: "\u4ECB\u9762",
        navData: "\u8CC7\u6599",
        sectionColorTitle: "\u914D\u8272",
        sectionColorDesc: "\u53EA\u6539\u8868\u9762\u8207\u4E2D\u6027\u6587\u5B57\uFF0C\u8A9E\u7FA9\u8272\uFF08\u932F\u8AA4 / \u6210\u529F / \u8B66\u544A\uFF09\u4FDD\u6301\u4E0D\u52D5\uFF1B\u660E\u6697\u7531 DSH \u7D71\u4E00\u6C7A\u5B9A\u3002",
        sectionTypeTitle: "\u6392\u7248",
        sectionTypeDesc: "\u5148\u9078\u4E00\u5957\u95B1\u8B80\u9810\u8A2D\uFF0C\u7D30\u7BC0\u6536\u9032\u4E0B\u65B9\u300C\u9AD8\u7D1A\u5FAE\u8ABF\u300D\u3002",
        sectionInterfaceTitle: "\u4ECB\u9762",
        sectionInterfaceDesc: "\u5074\u6B04\u6A19\u8B58\u3001\u5713\u89D2\u3001\u52D5\u6548\u8207\u7D30\u7BC0\u958B\u95DC\u3002",
        sectionDataTitle: "\u8CC7\u6599",
        sectionDataDesc: "\u5099\u4EFD\u3001\u9077\u79FB\u5916\u89C0\u914D\u7F6E\uFF1B\u5371\u96AA\u64CD\u4F5C\u55AE\u7368\u6B78\u5340\u3002",
        previewTitleLive: "\u5373\u6642\u9810\u89BD",
        previewSubtitle: "\u4E0B\u9762\u7684\u6A23\u5F35\u6703\u96A8\u8A2D\u7F6E\u7ACB\u5373\u8B8A\u5316",
        previewCollapse: "\u6536\u8D77\u9810\u89BD",
        previewExpand: "\u5C55\u958B\u9810\u89BD",
        previewSidebar: "\u65B0\u6703\u8A71",
        previewUser: "\u628A\u9019\u500B\u9801\u9762\u63DB\u6210\u9752\u7070\u914D\u8272\uFF0C\u5BC6\u5EA6\u7DCA\u6E4A\u4E00\u9EDE",
        previewAssistant: "\u597D\u7684\uFF0C\u5DF2\u61C9\u7528\uFF1A\u9752\u7070\u8868\u9762\u3001\u975B\u85CD\u5F37\u8ABF\u3001\u7DCA\u6E4A\u5BC6\u5EA6\u3002",
        previewNow: "\u525B\u525B",
        previewDigest: "\u601D\u8003 / \u5DE5\u5177\u6458\u8981 \xB7 4 \u6B65",
        modifiedCount: "\u5DF2\u6539 {count} \u9805",
        unchanged: "\u672A\u6539\u52D5",
        followThemeNote: "\u660E\u6697\u8DDF\u96A8 DSH \u5916\u89C0",
        dataBlockTitle: "\u532F\u5165 / \u532F\u51FA",
        resetAllLabel: "\u6062\u5FA9\u5168\u90E8\u9ED8\u8A8D",
        resetAllHint: "\u628A\u672C\u9801\u6240\u6709\u5916\u89C0\u8A2D\u7F6E\uFF08\u542B\u81EA\u5B9A\u7FA9\u6A19\u8A8C\uFF09\u4E00\u6B21\u6027\u6E05\u7A7A\uFF0C\u56DE\u5230\u63D2\u4EF6\u525B\u5B89\u88DD\u6642\u7684\u6A23\u5B50\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u92B7\u3002",
        resetAllConfirm: "\u518D\u9EDE\u4E00\u6B21\u78BA\u8A8D",
        resetAllDone: "\u5DF2\u6062\u5FA9\u5168\u90E8\u9ED8\u8A8D",
        tsLabel: "\u986F\u793A\u6642\u9593\u6233",
        tsHint: "\u6BCF\u689D\u8A0A\u606F\u65C1\u5E38\u986F\u793A\u767C\u9001\u6642\u9593\uFF08\u9ED8\u8A8D\u61F8\u505C\u624D\u986F\uFF09\u3002",
        digestLabel: "\u904E\u7A0B\u6458\u8981\u5E38\u986F",
        digestHint: "\u6298\u758A\u7684\u300C\u601D\u8003 / \u5DE5\u5177\u300D\u6458\u8981\u6A19\u984C\u884C\u9ED8\u8A8D\u5C55\u958B\u53EF\u898B\u3002",
        sectionReset: "\u672C\u5340\u6062\u5FA9\u9ED8\u8A8D",
        paletteLabel: "\u9801\u9762\u8272\u5F69",
        paletteDesc: "8 \u6A94\u914D\u8272\uFF0C\u6BCF\u6A94\u6DFA\u6DF1\u5404\u4E00\u7D44\uFF0C\u6DF1\u8272\u4E0B\u81EA\u52D5\u964D\u5230\u4F4E\u4EAE\u5EA6\u3002",
        paletteNative: "\u539F\u751F",
        accentLabel: "\u5F37\u8ABF\u8272",
        accentDesc: "\u4F5C\u7528\u65BC\u6309\u9215\u3001\u9023\u7D50\u8207\u9078\u53D6\u72C0\u614B\u3002",
        accentCustomLabel: "\u81EA\u5B9A\u7FA9\u5F37\u8ABF\u8272",
        accentCustomHint: "\u5728\u53F3\u5074\u586B\u5165\u5341\u516D\u9032\u4F4D\u8272\u503C\u5373\u81EA\u52D5\u5207\u5230\u300C\u81EA\u5B9A\u7FA9\u300D\u3002",
        accentCustomDisabledHint: "\u539F\u751F\u6A21\u5F0F\u4E0B\u4E0D\u8986\u84CB\u5BBF\u4E3B\u5F37\u8ABF\u8272\uFF0C\u6B64\u63A7\u5236\u9805\u66AB\u4E0D\u53EF\u7528\u3002",
        accentCustomPick: "\u53D6\u8272",
        accentCustomPlaceholder: "\u81EA\u52D5",
        accentCustomInvalid: "\u53EA\u63A5\u53D7 #RGB \u6216 #RRGGBB \u5F62\u5F0F\uFF0C\u672A\u5BEB\u5165\u8A2D\u7F6E\u3002",
        tempLabel: "\u80CC\u666F\u8272\u6EAB",
        tempHint: "\u5411\u51B7 / \u6696\u65B9\u5411\u5FAE\u8ABF\u4E2D\u6027\u8868\u9762\u3002",
        tempCool: "\u51B7",
        tempWarm: "\u6696",
        tempCoolLevel: "\u504F\u51B7",
        tempNeutralLevel: "\u4E2D\u6027",
        tempWarmLevel: "\u504F\u6696",
        contrastLabel: "\u5C0D\u6BD4\u5EA6",
        contrastStandard: "\u6A19\u6E96\uFF08AA\uFF09",
        contrastEnhanced: "\u589E\u5F37",
        contrastHint: "\u589E\u5F37\u6A94\u62C9\u958B\u6587\u5B57\u8207\u908A\u7DDA\u4EAE\u5EA6\u5DEE\u3002",
        layeredLabel: "\u5074\u6B04\u5C64\u6B21",
        layeredHint: "\u5074\u6B04\u80CC\u666F\u76F8\u5C0D\u4E3B\u5340\u7684\u5C64\u6B21\u6DF1\u6DFA\u3002",
        layeredLevel1: "\u55AE\u5C64",
        layeredLevel2: "\u5FAE\u5C64",
        layeredLevel3: "\u5206\u660E",
        railLabel: "\u5074\u6B04\u5BEC\u5EA6",
        railHint: "\u5716\u6A19\u8ECC\u7684\u5C55\u958B\u5BEC\u5EA6\u3002",
        railCompact: "\u7DCA\u6E4A",
        railStandard: "\u6A19\u6E96",
        railWide: "\u5BEC\u9B06",
        nativeLimitedHint: "\u539F\u751F\u6A21\u5F0F\u95DC\u9589\u672C\u63D2\u4EF6\u914D\u8272\u5C64\uFF1A\u5F37\u8ABF\u8272\u8207\u5C0D\u6BD4\u5EA6\u589E\u5F37\u4E0D\u518D\u751F\u6548\uFF0C\u5916\u89C0\u5B8C\u5168\u8DDF\u96A8\u5BBF\u4E3B\u3002",
        densityLabel: "\u8CC7\u8A0A\u5BC6\u5EA6",
        densityComfortable: "\u8212\u5C55",
        densityCompact: "\u7DCA\u6E4A",
        densityHint: "\u5217\u8868\u884C\u9AD8\u8207\u7559\u767D\u9B06\u7DCA\u3002",
        widthLabel: "\u5167\u5BB9\u5217\u5BEC",
        widthAuto: "\u9069\u61C9\u8996\u7A97",
        widthNarrow: "\u7A84\uFF08760px\uFF09",
        widthWide: "\u5BEC\uFF08920px\uFF09",
        widthHint: "\u56FA\u5B9A\u6A94\u6703\u9396\u4F4F\u6B63\u6587\u5217\u5BEC\u3002",
        radiusLabel: "\u5713\u89D2\u6A94\u4F4D",
        radiusStandard: "\u6A19\u6E96",
        radiusSharp: "\u786C\u6717",
        radiusSoft: "\u67D4\u548C",
        radiusHint: "\u5361\u7247\u8207\u63A7\u5236\u9805\u7684\u5713\u89D2\u98A8\u683C\u3002",
        motionLabel: "\u52D5\u6548",
        motionFull: "\u6A19\u6E96",
        motionReduced: "\u6E1B\u5F31",
        motionHint: "\u6E1B\u5F31\u6A94\u5C0D\u9F4A\u7CFB\u7D71\u300C\u6E1B\u5C11\u52D5\u614B\u6548\u679C\u300D\u3002",
        flyoutDotsLabel: "\u6703\u8A71\u6D6E\u5C64\u72C0\u614B\u9EDE",
        flyoutDotsHint: "\u904B\u884C\u4E2D\u8108\u885D\u3001\u7D50\u675F\u672A\u8B80\u8B8A\u7DA0\u9EDE\u3002",
        grabberLabel: "\u8F38\u5165\u6846\u6293\u624B",
        grabberHint: "\u986F\u793A\u53EF\u62D6\u52D5\u7684\u8F38\u5165\u6846\u4E0A\u6CBF\u6293\u624B\u3002",
        langTitle: "\u4ECB\u9762\u8A9E\u8A00",
        langDesc: "\u8986\u84CB\u63D2\u4EF6\u4ECB\u9762\u8A9E\u8A00\uFF1B\u300C\u8DDF\u96A8\u5BBF\u4E3B\u300D\u6642\u8DDF\u96A8 DSH \u7684\u8A9E\u8A00\u8A2D\u7F6E\u3002",
        langFollowHost: "\u8DDF\u96A8\u5BBF\u4E3B",
        dataExport: "\u532F\u51FA\u70BA JSON",
        dataImport: "\u5F9E JSON \u532F\u5165",
        dataImportHint: "\u628A\u7576\u524D\u5916\u89C0\u532F\u51FA\u70BA JSON\uFF0C\u6216\u5F9E JSON \u6062\u5FA9\uFF08\u8986\u84CB\u7576\u524D\u8A2D\u7F6E\uFF09\u3002",
        dataFootNote: "\u6062\u5FA9\u5C07\u6E05\u9664\u672C\u6A5F\u5132\u5B58\u7684\u5168\u90E8\u5916\u89C0\u6539\u52D5\u3002",
        importOk: "\u914D\u7F6E\u5DF2\u532F\u5165",
        importErrorParse: "\u6587\u4EF6\u4E0D\u662F\u5408\u6CD5\u7684 JSON",
        importErrorShape: "\u6587\u4EF6\u7D50\u69CB\u4E0D\u7B26\u5408\u5916\u89C0\u914D\u7F6E",
        exportDone: "\u5DF2\u532F\u51FA",
        optionOn: "\u958B",
        optionOff: "\u95DC",
        widthLockedNote: "\u56FA\u5B9A\u5BEC\u5EA6\u6A94\u4E0B\uFF0C\u5BBF\u4E3B\u7684\u5BEC\u5EA6\u62D6\u52D5\u624B\u67C4\u4E0D\u518D\u751F\u6548\u3002",
        summary: "\u5916\u89C0\uFF1A\u914D\u8272\u3001\u6392\u7248\u8207\u4ECB\u9762\u504F\u597D"
      },
      /* 繁中（台灣用字）。由 zh-HK 词典做地区词替换生成（設定→設定、重設→重設），
         键集/键序与 zh-HK 一致，便于对照审查；其余繁中用字与 zh-HK 一致。 */
      "zh-TW": {
        nav: "Codex \u98A8\u683C",
        entry: "\u5916\u89C0\u8A2D\u5B9A",
        title: "Codex \u98A8\u683C\u5916\u89C0",
        intro: "\u914D\u8272\u3001\u6392\u7248\u8207\u4ECB\u9762\u504F\u597D\u96C6\u4E2D\u5728\u9019\u88E1\uFF1B\u6539\u52D5\u5373\u6642\u751F\u6548\uFF0C\u53EA\u4FDD\u5B58\u5728\u9019\u53F0\u88DD\u7F6E\u4E0A\u3002",
        logoTitle: "\u5074\u6B04 Logo",
        logoDesc: "\u66FF\u63DB\u5DE6\u4E0A\u89D2\u5716\u6A19\uFF1B\u652F\u63F4 PNG / JPG / SVG / WebP\u3002",
        logoChoose: "\u4E0A\u50B3\u2026",
        logoDrop: "\u62D6\u5165\u5716\u7247\uFF0C\u6216\u9EDE\u64CA\u9078\u64C7",
        logoDropHint: "PNG / JPG / SVG / WebP\uFF0C\u4E0D\u8D85\u904E 2MB",
        logoReset: "\u91CD\u8A2D",
        logoAria: "\u4E0A\u50B3\u5074\u6B04\u6A19\u8A8C",
        logoCurrent: "\u7576\u524D\uFF1A{name}",
        logoDefault: "\u4F7F\u7528\u9ED8\u8A8D\u6A19\u8A8C",
        logoUploading: "\u6B63\u5728\u8655\u7406\u5716\u7247\u2026",
        logoErrorType: "\u4E0D\u652F\u63F4\u7684\u5716\u7247\u683C\u5F0F\uFF0C\u8ACB\u9078\u64C7 PNG / JPG / SVG / WebP\u3002",
        logoErrorSize: "\u5716\u7247\u592A\u5927\uFF08\u4E0A\u9650 2MB\uFF09\uFF0C\u8ACB\u58D3\u7E2E\u5F8C\u518D\u8A66\u3002",
        logoErrorRead: "\u5716\u7247\u8B80\u53D6\u5931\u6557\uFF0C\u8ACB\u63DB\u4E00\u5F35\u518D\u8A66\u3002",
        logoErrorLarge: "\u5716\u7247\u8655\u7406\u7D50\u679C\u904E\u5927\uFF0C\u8ACB\u4F7F\u7528\u66F4\u7C21\u55AE\u7684\u5716\u5F62\u3002",
        fontTitle: "\u5B57\u9AD4",
        fontDesc: "\u7559\u7A7A\u8868\u793A\u8DDF\u96A8\u5BBF\u4E3B\u9ED8\u8A8D\uFF1B\u53EF\u5BEB\u591A\u500B\u5B57\u9AD4\u540D\uFF0C\u7528\u9017\u865F\u5206\u9694\uFF08\u897F\u6587\u5728\u524D\u3001\u4E2D\u6587\u5728\u5F8C\uFF09\u3002",
        textFontLabel: "\u6B63\u6587\u5B57\u9AD4",
        textFontHint: "\u7559\u7A7A\u8868\u793A\u8DDF\u96A8\u5BBF\u4E3B\u9ED8\u8A8D\uFF1B\u53EF\u5BEB\u591A\u500B\u5B57\u9AD4\u540D\uFF0C\u7528\u9017\u865F\u5206\u9694\u3002",
        codeFontLabel: "\u4EE3\u78BC\u5B57\u9AD4",
        codeFontHint: "\u7B49\u5BEC\u5B57\u9AD4\uFF0C\u53EF\u81EA\u7531\u586B\u5BEB\u5B57\u9AD4\u540D\u3002",
        fontPlaceholder: "\u8DDF\u96A8\u5BBF\u4E3B",
        sizeTextLabel: "\u6B63\u6587\u5B57\u865F",
        sizeTextHint: "\u76F4\u63A5\u8F38\u5165\u50CF\u7D20\u503C\uFF0C\u56DE\u8ECA\u751F\u6548\u3002",
        sizeCodeLabel: "\u4EE3\u78BC\u5B57\u865F",
        sizeCodeHint: "\u76F4\u63A5\u8F38\u5165\u50CF\u7D20\u503C\u3002",
        sizeDefault: "\u8DDF\u96A8\u5BBF\u4E3B\uFF08{px}px\uFF09",
        sizeValue: "{px}px",
        typePresetTitle: "\u95B1\u8B80\u9810\u8A2D",
        typePresetDesc: "\u4E00\u6B21\u8ABF\u597D\u6B63\u6587\u5B57\u865F\u3001\u884C\u8DDD\u8207\u5217\u5BEC\u3002\u5B57\u9AD4\u8207\u8CC7\u8A0A\u5BC6\u5EA6\u4E0D\u53D7\u5F71\u97FF\uFF0C\u53EF\u96A8\u6642\u5728\u4E0B\u9762\u5FAE\u8ABF\u3002",
        typePresetStandard: "\u6A19\u6E96",
        typePresetStandardSpec: "\u8DDF\u96A8\u5BBF\u4E3B \xB7 14px",
        typePresetStandardSub: "\u5B8C\u5168\u8DDF\u96A8\u5BBF\u4E3B\uFF0C\u4E0D\u505A\u4EFB\u4F55\u8986\u84CB",
        typePresetComfort: "\u8212\u9069\u95B1\u8B80",
        typePresetComfortSpec: "15px \xB7 \u884C\u9AD8 1.7 \xB7 \u7A84 760",
        typePresetComfortSub: "\u66F4\u9B06\u7684\u884C\u8DDD\uFF0C\u9577\u6587\u7A84\u5217\u66F4\u597D\u8B80",
        typePresetCompact: "\u7DCA\u6E4A",
        typePresetCompactSpec: "13px \xB7 \u884C\u9AD8 1.45 \xB7 \u5BEC 920",
        typePresetCompactSub: "\u5C0F\u5B57\u865F\u5BEC\u5217\uFF0C\u8CC7\u8A0A\u5BC6\u5EA6\u512A\u5148",
        typePresetLarge: "\u5927\u5B57\u865F",
        typePresetLargeSpec: "17px \xB7 \u884C\u9AD8 1.7 \xB7 \u5BEC 920",
        typePresetLargeSub: "\u5927\u5B57\u865F\u5BEC\u5217\uFF0C\u6295\u5F71\u4E5F\u6E05\u695A",
        typePresetDefaultTag: "\u9ED8\u8A8D",
        typeStateTitle: "\u7576\u524D",
        typeStateSize: "\u5B57\u865F",
        typeStateLineHeight: "\u884C\u9AD8",
        typeStateWidth: "\u5217\u5BEC",
        typeStateFont: "\u5B57\u9AD4",
        typeStateFontHost: "\u8DDF\u96A8\u5BBF\u4E3B",
        typeStateFontCustom: "\u81EA\u5B9A\u7FA9",
        typeCustom: "\u81EA\u5B9A\u7FA9",
        typeCustomHint: "\u7576\u524D\u7D44\u5408\u4E0D\u5728\u9810\u8A2D\u5167",
        typeTuned: "\u5DF2\u5FAE\u8ABF",
        typeAdvanced: "\u9AD8\u7D1A\u5FAE\u8ABF",
        typeAdvancedDesc: "\u5B57\u9AD4 \xB7 \u5B57\u865F \xB7 \u5217\u5BEC \xB7 \u884C\u8DDD \xB7 \u8CC7\u8A0A\u5BC6\u5EA6",
        typeLiveLabel: "\u7576\u524D\u6548\u679C",
        typeLiveText: "\u6211\u5011\u56DE\u5230\u525B\u624D\u90A3\u500B\u554F\u984C\uFF1A\u70BA\u4EC0\u9EBC\u4E0A\u4E0B\u6587\u8996\u7A97\u6703\u8D8A\u7528\u8D8A\u8CB4\uFF1F\u6BCF\u4E00\u8F2A\u90FD\u8981\u91CD\u8B80\u6574\u6BB5\u6B77\u53F2\u3002\n\u4E0A\u4E0B\u6587\u8D8A\u8CB4\uFF0C\u8D8A\u8A72\u628A\u300C\u8A72\u8A18\u4F4F\u7684\u300D\u58D3\u6210\u7D50\u69CB\u5316\u7684\u6771\u897F\u2014\u2014\u6BD4\u5982\u4E00\u4EFD\u53EF\u5FA9\u7528\u7684\u6700\u5C0F\u5DE5\u4F5C\u96C6\u3002",
        typeLiveCode: "const ledger = new ContextLedger({ budget: 128_000 })",
        lineHeightLabel: "\u884C\u8DDD",
        lineHeightHint: "\u6B63\u6587\u5B57\u7B26\u884C\u9AD8\u3002",
        lineHeightCompact: "\u7DCA\u6E4A",
        lineHeightStandard: "\u6A19\u6E96",
        lineHeightRelaxed: "\u8212\u5C55",
        widthSegAuto: "\u9069\u61C9",
        widthSegNarrow: "760",
        widthSegWide: "920",
        fontFollow: "\u8DDF\u96A8\u5BBF\u4E3B\uFF08\u9ED8\u8A8D\uFF09",
        fontCustom: "\u81EA\u5B9A\u7FA9\u2026",
        fontCustomPlaceholder: '\u5B57\u9AD4\u540D\uFF0C\u5982 "Inter, -apple-system, sans-serif"',
        fontCustomHint: "\u56DE\u8ECA\u4FDD\u5B58\uFF1B\u7559\u7A7A\u56DE\u5230\u8DDF\u96A8\u5BBF\u4E3B\u3002",
        sizeFollow: "\u8DDF\u96A8\u5BBF\u4E3B",
        sizeStepDown: "\u8ABF\u5C0F",
        sizeStepUp: "\u8ABF\u5927",
        reset: "\u6062\u5FA9\u9ED8\u8A8D",
        previewTitle: "\u9810\u89BD",
        previewText: "\u6B63\u6587\u793A\u4F8B \xB7 The quick brown fox jumps over 0123456789",
        previewCode: "const answer = 42 // \u4EE3\u78BC\u793A\u4F8B",
        footerReset: "\u6062\u5FA9\u5168\u90E8\u9ED8\u8A8D",
        footerNote: "\u53EA\u5F71\u97FF\u672C\u6A5F\u4ECB\u9762\uFF1B\u63D2\u4EF6\u88AB\u505C\u7528\u6216\u6E05\u9664\u5F8C\u7ACB\u5373\u6062\u5FA9\u5BBF\u4E3B\u5916\u89C0\u3002",
        storageError: "\u8A2D\u5B9A\u7121\u6CD5\u5BEB\u5165\u672C\u6A5F\u5132\u5B58\uFF08\u53EF\u80FD\u662F\u96B1\u79C1\u6A21\u5F0F\u6216\u7A7A\u9593\u4E0D\u8DB3\uFF09\uFF0C\u672C\u6B21\u6539\u52D5\u50C5\u5728\u7576\u524D\u9801\u9762\u751F\u6548\u3002",
        navColor: "\u914D\u8272",
        navType: "\u6392\u7248",
        navInterface: "\u4ECB\u9762",
        navData: "\u8CC7\u6599",
        sectionColorTitle: "\u914D\u8272",
        sectionColorDesc: "\u53EA\u6539\u8868\u9762\u8207\u4E2D\u6027\u6587\u5B57\uFF0C\u8A9E\u7FA9\u8272\uFF08\u932F\u8AA4 / \u6210\u529F / \u8B66\u544A\uFF09\u4FDD\u6301\u4E0D\u52D5\uFF1B\u660E\u6697\u7531 DSH \u7D71\u4E00\u6C7A\u5B9A\u3002",
        sectionTypeTitle: "\u6392\u7248",
        sectionTypeDesc: "\u5148\u9078\u4E00\u5957\u95B1\u8B80\u9810\u8A2D\uFF0C\u7D30\u7BC0\u6536\u9032\u4E0B\u65B9\u300C\u9AD8\u7D1A\u5FAE\u8ABF\u300D\u3002",
        sectionInterfaceTitle: "\u4ECB\u9762",
        sectionInterfaceDesc: "\u5074\u6B04\u6A19\u8B58\u3001\u5713\u89D2\u3001\u52D5\u6548\u8207\u7D30\u7BC0\u958B\u95DC\u3002",
        sectionDataTitle: "\u8CC7\u6599",
        sectionDataDesc: "\u5099\u4EFD\u3001\u9077\u79FB\u5916\u89C0\u914D\u7F6E\uFF1B\u5371\u96AA\u64CD\u4F5C\u55AE\u7368\u6B78\u5340\u3002",
        previewTitleLive: "\u5373\u6642\u9810\u89BD",
        previewSubtitle: "\u4E0B\u9762\u7684\u6A23\u5F35\u6703\u96A8\u8A2D\u5B9A\u7ACB\u5373\u8B8A\u5316",
        previewCollapse: "\u6536\u8D77\u9810\u89BD",
        previewExpand: "\u5C55\u958B\u9810\u89BD",
        previewSidebar: "\u65B0\u6703\u8A71",
        previewUser: "\u628A\u9019\u500B\u9801\u9762\u63DB\u6210\u9752\u7070\u914D\u8272\uFF0C\u5BC6\u5EA6\u7DCA\u6E4A\u4E00\u9EDE",
        previewAssistant: "\u597D\u7684\uFF0C\u5DF2\u61C9\u7528\uFF1A\u9752\u7070\u8868\u9762\u3001\u975B\u85CD\u5F37\u8ABF\u3001\u7DCA\u6E4A\u5BC6\u5EA6\u3002",
        previewNow: "\u525B\u525B",
        previewDigest: "\u601D\u8003 / \u5DE5\u5177\u6458\u8981 \xB7 4 \u6B65",
        modifiedCount: "\u5DF2\u6539 {count} \u9805",
        unchanged: "\u672A\u6539\u52D5",
        followThemeNote: "\u660E\u6697\u8DDF\u96A8 DSH \u5916\u89C0",
        dataBlockTitle: "\u532F\u5165 / \u532F\u51FA",
        resetAllLabel: "\u6062\u5FA9\u5168\u90E8\u9ED8\u8A8D",
        resetAllHint: "\u628A\u672C\u9801\u6240\u6709\u5916\u89C0\u8A2D\u5B9A\uFF08\u542B\u81EA\u5B9A\u7FA9\u6A19\u8A8C\uFF09\u4E00\u6B21\u6027\u6E05\u7A7A\uFF0C\u56DE\u5230\u63D2\u4EF6\u525B\u5B89\u88DD\u6642\u7684\u6A23\u5B50\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u92B7\u3002",
        resetAllConfirm: "\u518D\u9EDE\u4E00\u6B21\u78BA\u8A8D",
        resetAllDone: "\u5DF2\u6062\u5FA9\u5168\u90E8\u9ED8\u8A8D",
        tsLabel: "\u986F\u793A\u6642\u9593\u6233",
        tsHint: "\u6BCF\u689D\u8A0A\u606F\u65C1\u5E38\u986F\u793A\u767C\u9001\u6642\u9593\uFF08\u9ED8\u8A8D\u61F8\u505C\u624D\u986F\uFF09\u3002",
        digestLabel: "\u904E\u7A0B\u6458\u8981\u5E38\u986F",
        digestHint: "\u6298\u758A\u7684\u300C\u601D\u8003 / \u5DE5\u5177\u300D\u6458\u8981\u6A19\u984C\u884C\u9ED8\u8A8D\u5C55\u958B\u53EF\u898B\u3002",
        sectionReset: "\u672C\u5340\u6062\u5FA9\u9ED8\u8A8D",
        paletteLabel: "\u9801\u9762\u8272\u5F69",
        paletteDesc: "8 \u6A94\u914D\u8272\uFF0C\u6BCF\u6A94\u6DFA\u6DF1\u5404\u4E00\u7D44\uFF0C\u6DF1\u8272\u4E0B\u81EA\u52D5\u964D\u5230\u4F4E\u4EAE\u5EA6\u3002",
        paletteNative: "\u539F\u751F",
        accentLabel: "\u5F37\u8ABF\u8272",
        accentDesc: "\u4F5C\u7528\u65BC\u6309\u9215\u3001\u9023\u7D50\u8207\u9078\u53D6\u72C0\u614B\u3002",
        accentCustomLabel: "\u81EA\u5B9A\u7FA9\u5F37\u8ABF\u8272",
        accentCustomHint: "\u5728\u53F3\u5074\u586B\u5165\u5341\u516D\u9032\u4F4D\u8272\u503C\u5373\u81EA\u52D5\u5207\u5230\u300C\u81EA\u5B9A\u7FA9\u300D\u3002",
        accentCustomDisabledHint: "\u539F\u751F\u6A21\u5F0F\u4E0B\u4E0D\u8986\u84CB\u5BBF\u4E3B\u5F37\u8ABF\u8272\uFF0C\u6B64\u63A7\u5236\u9805\u66AB\u4E0D\u53EF\u7528\u3002",
        accentCustomPick: "\u53D6\u8272",
        accentCustomPlaceholder: "\u81EA\u52D5",
        accentCustomInvalid: "\u53EA\u63A5\u53D7 #RGB \u6216 #RRGGBB \u5F62\u5F0F\uFF0C\u672A\u5BEB\u5165\u8A2D\u5B9A\u3002",
        tempLabel: "\u80CC\u666F\u8272\u6EAB",
        tempHint: "\u5411\u51B7 / \u6696\u65B9\u5411\u5FAE\u8ABF\u4E2D\u6027\u8868\u9762\u3002",
        tempCool: "\u51B7",
        tempWarm: "\u6696",
        tempCoolLevel: "\u504F\u51B7",
        tempNeutralLevel: "\u4E2D\u6027",
        tempWarmLevel: "\u504F\u6696",
        contrastLabel: "\u5C0D\u6BD4\u5EA6",
        contrastStandard: "\u6A19\u6E96\uFF08AA\uFF09",
        contrastEnhanced: "\u589E\u5F37",
        contrastHint: "\u589E\u5F37\u6A94\u62C9\u958B\u6587\u5B57\u8207\u908A\u7DDA\u4EAE\u5EA6\u5DEE\u3002",
        layeredLabel: "\u5074\u6B04\u5C64\u6B21",
        layeredHint: "\u5074\u6B04\u80CC\u666F\u76F8\u5C0D\u4E3B\u5340\u7684\u5C64\u6B21\u6DF1\u6DFA\u3002",
        layeredLevel1: "\u55AE\u5C64",
        layeredLevel2: "\u5FAE\u5C64",
        layeredLevel3: "\u5206\u660E",
        railLabel: "\u5074\u6B04\u5BEC\u5EA6",
        railHint: "\u5716\u6A19\u8ECC\u7684\u5C55\u958B\u5BEC\u5EA6\u3002",
        railCompact: "\u7DCA\u6E4A",
        railStandard: "\u6A19\u6E96",
        railWide: "\u5BEC\u9B06",
        nativeLimitedHint: "\u539F\u751F\u6A21\u5F0F\u95DC\u9589\u672C\u63D2\u4EF6\u914D\u8272\u5C64\uFF1A\u5F37\u8ABF\u8272\u8207\u5C0D\u6BD4\u5EA6\u589E\u5F37\u4E0D\u518D\u751F\u6548\uFF0C\u5916\u89C0\u5B8C\u5168\u8DDF\u96A8\u5BBF\u4E3B\u3002",
        densityLabel: "\u8CC7\u8A0A\u5BC6\u5EA6",
        densityComfortable: "\u8212\u5C55",
        densityCompact: "\u7DCA\u6E4A",
        densityHint: "\u5217\u8868\u884C\u9AD8\u8207\u7559\u767D\u9B06\u7DCA\u3002",
        widthLabel: "\u5167\u5BB9\u5217\u5BEC",
        widthAuto: "\u9069\u61C9\u8996\u7A97",
        widthNarrow: "\u7A84\uFF08760px\uFF09",
        widthWide: "\u5BEC\uFF08920px\uFF09",
        widthHint: "\u56FA\u5B9A\u6A94\u6703\u9396\u4F4F\u6B63\u6587\u5217\u5BEC\u3002",
        radiusLabel: "\u5713\u89D2\u6A94\u4F4D",
        radiusStandard: "\u6A19\u6E96",
        radiusSharp: "\u786C\u6717",
        radiusSoft: "\u67D4\u548C",
        radiusHint: "\u5361\u7247\u8207\u63A7\u5236\u9805\u7684\u5713\u89D2\u98A8\u683C\u3002",
        motionLabel: "\u52D5\u6548",
        motionFull: "\u6A19\u6E96",
        motionReduced: "\u6E1B\u5F31",
        motionHint: "\u6E1B\u5F31\u6A94\u5C0D\u9F4A\u7CFB\u7D71\u300C\u6E1B\u5C11\u52D5\u614B\u6548\u679C\u300D\u3002",
        flyoutDotsLabel: "\u6703\u8A71\u6D6E\u5C64\u72C0\u614B\u9EDE",
        flyoutDotsHint: "\u904B\u884C\u4E2D\u8108\u885D\u3001\u7D50\u675F\u672A\u8B80\u8B8A\u7DA0\u9EDE\u3002",
        grabberLabel: "\u8F38\u5165\u6846\u6293\u624B",
        grabberHint: "\u986F\u793A\u53EF\u62D6\u52D5\u7684\u8F38\u5165\u6846\u4E0A\u6CBF\u6293\u624B\u3002",
        langTitle: "\u4ECB\u9762\u8A9E\u8A00",
        langDesc: "\u8986\u84CB\u63D2\u4EF6\u4ECB\u9762\u8A9E\u8A00\uFF1B\u300C\u8DDF\u96A8\u5BBF\u4E3B\u300D\u6642\u8DDF\u96A8 DSH \u7684\u8A9E\u8A00\u8A2D\u5B9A\u3002",
        langFollowHost: "\u8DDF\u96A8\u5BBF\u4E3B",
        dataExport: "\u532F\u51FA\u70BA JSON",
        dataImport: "\u5F9E JSON \u532F\u5165",
        dataImportHint: "\u628A\u7576\u524D\u5916\u89C0\u532F\u51FA\u70BA JSON\uFF0C\u6216\u5F9E JSON \u6062\u5FA9\uFF08\u8986\u84CB\u7576\u524D\u8A2D\u5B9A\uFF09\u3002",
        dataFootNote: "\u6062\u5FA9\u5C07\u6E05\u9664\u672C\u6A5F\u5132\u5B58\u7684\u5168\u90E8\u5916\u89C0\u6539\u52D5\u3002",
        importOk: "\u914D\u7F6E\u5DF2\u532F\u5165",
        importErrorParse: "\u6587\u4EF6\u4E0D\u662F\u5408\u6CD5\u7684 JSON",
        importErrorShape: "\u6587\u4EF6\u7D50\u69CB\u4E0D\u7B26\u5408\u5916\u89C0\u914D\u7F6E",
        exportDone: "\u5DF2\u532F\u51FA",
        optionOn: "\u958B",
        optionOff: "\u95DC",
        widthLockedNote: "\u56FA\u5B9A\u5BEC\u5EA6\u6A94\u4E0B\uFF0C\u5BBF\u4E3B\u7684\u5BEC\u5EA6\u62D6\u52D5\u624B\u67C4\u4E0D\u518D\u751F\u6548\u3002",
        summary: "\u5916\u89C0\uFF1A\u914D\u8272\u3001\u6392\u7248\u8207\u4ECB\u9762\u504F\u597D"
      }
    };
    function makeTranslate2(locale) {
      return makeTranslate(locale, COPY);
    }
    __name(makeTranslate2, "makeTranslate");

    // src/settings/tabs.js
    var STEP_KEYS = Object.freeze({
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1
    });
    function nextTabIndex(count, index, key) {
      if (!Number.isInteger(count) || count <= 0) return -1;
      if (key === "Home") return 0;
      if (key === "End") return count - 1;
      const step = STEP_KEYS[key];
      if (!step) return -1;
      const base = Number.isInteger(index) && index >= 0 && index < count ? index : 0;
      return (base + step + count) % count;
    }
    __name(nextTabIndex, "nextTabIndex");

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
      if (typeof file.size === "number" && file.size > LOGO_LIMITS.maxBytes)
        throw new Error(LOGO_ERRORS.size);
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
      if (createObjectURL === void 0 || typeof Image === "undefined")
        throw new Error(LOGO_ERRORS.read);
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
        for (const maxEdge of [
          LOGO_LIMITS.maxEdge,
          Math.floor(LOGO_LIMITS.maxEdge * 0.75),
          Math.floor(LOGO_LIMITS.maxEdge / 2)
        ]) {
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
    var SECTIONS = [
      {
        id: "color",
        navKey: "navColor",
        titleKey: "sectionColorTitle",
        descKey: "sectionColorDesc",
        preview: true,
        fields: ["palette", "accent", "accentCustom", "temp", "layered", "contrast"]
      },
      {
        id: "type",
        navKey: "navType",
        titleKey: "sectionTypeTitle",
        descKey: "sectionTypeDesc",
        preview: true,
        fields: ["textFont", "codeFont", "textSize", "codeSize", "width", "lineHeight", "density"]
      },
      {
        id: "ui",
        navKey: "navInterface",
        titleKey: "sectionInterfaceTitle",
        descKey: "sectionInterfaceDesc",
        preview: true,
        fields: ["uiLang", "logo", "rail", "radius", "motion", "flyoutDots", "grabber"]
      },
      {
        id: "data",
        navKey: "navData",
        titleKey: "sectionDataTitle",
        descKey: "sectionDataDesc",
        preview: true,
        fields: ["ts", "digest"]
      }
    ];
    var TEMP_COPY_KEYS = {
      cool: "tempCoolLevel",
      neutral: "tempNeutralLevel",
      warm: "tempWarmLevel"
    };
    function tempKey(id) {
      return TEMP_COPY_KEYS[id] || TEMP_COPY_KEYS.neutral;
    }
    __name(tempKey, "tempKey");
    var NATIVE_SWATCH = {
      light: { bg: "#F4F4F3", card: "#FFFFFF", ink: "#1B1B1B", dim: "#6B6B6B", accent: "#4D6BFE" },
      dark: { bg: "#17181A", card: "#232426", ink: "#F2F2F2", dim: "#A0A0A0", accent: "#6E8BFF" }
    };
    var NAV_ICONS = {
      color: ["M8 2.2c-2.6 3.2-4 5.2-4 7a4 4 0 0 0 8 0c0-1.8-1.4-3.8-4-7z"],
      type: ["M3 4h10", "M8 4v9", "M6 13h4"],
      ui: ["M2.5 4.5h11v7h-11z", "M2.5 7.5h11", "M5.5 4.5v7"],
      data: ["M8 3v7", "M5 7.5L8 10.5l3-3", "M3 12.5h10"]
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
          if (locale === void 0 || locale === null || typeof locale.subscribe !== "function")
            return () => {
            };
          return locale.subscribe(listener);
        }, []);
        const getRevision = React2.useCallback(() => {
          if (locale === void 0 || locale === null || typeof locale.getSnapshot !== "function")
            return 0;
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
      function NavIcon({ id, size = 16 }) {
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
            strokeLinejoin: "round",
            "aria-hidden": true
          },
          ...(NAV_ICONS[id] || []).map((d, index) => h("path", { key: index, d }))
        );
      }
      __name(NavIcon, "NavIcon");
      const PRESET_COPY = {
        standard: {
          label: "typePresetStandard",
          spec: "typePresetStandardSpec",
          sub: "typePresetStandardSub"
        },
        comfort: {
          label: "typePresetComfort",
          spec: "typePresetComfortSpec",
          sub: "typePresetComfortSub"
        },
        compact: {
          label: "typePresetCompact",
          spec: "typePresetCompactSpec",
          sub: "typePresetCompactSub"
        },
        large: { label: "typePresetLarge", spec: "typePresetLargeSpec", sub: "typePresetLargeSub" }
      };
      function FontSelect({ field, presets }) {
        const snapshot = useAppearanceSnapshot();
        const value = snapshot.values[field];
        const known = presets.some((preset) => preset.value === value);
        const custom = value !== "" && !known;
        const [draft, setDraft] = React2.useState(null);
        const shown = draft === null ? custom ? value : "" : draft;
        return h(
          "div",
          { className: "cx-settings-font" + (custom ? " is-custom" : "") },
          h(
            "select",
            {
              className: "cx-settings-select",
              value: custom ? "__custom" : "",
              "aria-label": t(field === "textFont" ? "textFontLabel" : "codeFontLabel"),
              onChange: /* @__PURE__ */ __name((event) => {
                const next = event.currentTarget.value;
                if (next === "__custom") {
                  setDraft(value);
                  return;
                }
                setDraft(null);
                store.update({ [field]: next });
              }, "onChange")
            },
            h("option", { value: "" }, t("fontFollow")),
            ...presets.map(
              (preset) => h(
                "option",
                { key: preset.value, value: preset.value },
                preset.label[localeKey2()] || preset.label.zh
              )
            ),
            h("option", { value: "__custom" }, t("fontCustom"))
          ),
          custom ? h("input", {
            className: "cx-settings-input",
            type: "text",
            spellCheck: false,
            autoComplete: "off",
            placeholder: t("fontCustomPlaceholder"),
            value: shown,
            onChange: /* @__PURE__ */ __name((event) => {
              const raw = event.currentTarget.value;
              setDraft(raw);
              store.update({ [field]: raw });
            }, "onChange"),
            onBlur: /* @__PURE__ */ __name(() => setDraft(null), "onBlur"),
            "aria-label": t(field === "textFont" ? "textFontLabel" : "codeFontLabel") + " " + t("fontCustom")
          }) : null
        );
      }
      __name(FontSelect, "FontSelect");
      function SizeControl({ role, field }) {
        const snapshot = useAppearanceSnapshot();
        const spec = SIZE_SPECS[role];
        const value = snapshot.values[field];
        const follow = value === null;
        const current = follow ? spec.fallback : value;
        const set = /* @__PURE__ */ __name((next) => store.update({ [field]: normalizeSize(next, role) }), "set");
        const step = /* @__PURE__ */ __name((delta) => set(follow ? spec.fallback + delta : current + delta), "step");
        return h(
          "div",
          { className: "cx-settings-stepper" + (follow ? " is-follow" : "") },
          h(
            "button",
            {
              type: "button",
              className: "cx-settings-stepper-btn",
              "aria-label": t("sizeStepDown"),
              disabled: current <= spec.min,
              onClick: /* @__PURE__ */ __name(() => step(-1), "onClick")
            },
            "\u2212"
          ),
          h(
            "span",
            { className: "cx-settings-stepper-value", "aria-live": "polite" },
            follow ? t("sizeDefault", { px: spec.fallback }) : t("sizeValue", { px: current })
          ),
          h(
            "button",
            {
              type: "button",
              className: "cx-settings-stepper-btn",
              "aria-label": t("sizeStepUp"),
              disabled: current >= spec.max,
              onClick: /* @__PURE__ */ __name(() => step(1), "onClick")
            },
            "+"
          )
        );
      }
      __name(SizeControl, "SizeControl");
      function lineHeightText(id) {
        return id === "compact" ? t("lineHeightCompact") : id === "relaxed" ? t("lineHeightRelaxed") : t("lineHeightStandard");
      }
      __name(lineHeightText, "lineHeightText");
      function widthText(id) {
        return id === "narrow" ? t("widthSegNarrow") : id === "wide" ? t("widthSegWide") : t("widthSegAuto");
      }
      __name(widthText, "widthText");
      function TypographyPanel() {
        const snapshot = useAppearanceSnapshot();
        const values = snapshot.values;
        const presetId = matchTypographyPreset(values);
        const [advOpen, setAdvOpen] = React2.useState(false);
        const presetTiles = TYPOGRAPHY_PRESETS.map((preset) => {
          const on = preset.id === presetId;
          const copy = PRESET_COPY[preset.id] ?? PRESET_COPY.standard;
          return h(
            "button",
            {
              key: preset.id,
              type: "button",
              role: "radio",
              "aria-checked": on ? "true" : "false",
              "data-preset": preset.id,
              className: "cx-settings-preset" + (on ? " is-on" : ""),
              onClick: /* @__PURE__ */ __name(() => store.update(typographyPresetPatch(preset.id)), "onClick")
            },
            h(
              "span",
              { className: "cx-settings-preset-name" },
              t(copy.label),
              preset.id === "standard" ? h("span", { className: "cx-settings-preset-tag" }, t("typePresetDefaultTag")) : null
            ),
            h("span", { className: "cx-settings-preset-spec" }, t(copy.spec)),
            h("span", { className: "cx-settings-preset-desc" }, t(copy.sub))
          );
        });
        const sizeText = values.textSize === null ? String(SIZE_SPECS.text.fallback) + "px" : String(values.textSize) + "px";
        const fontPreset = FONT_PRESETS.text.find((preset) => preset.value === values.textFont);
        const fontText = values.textFont === "" || values.textFont === null ? t("sizeFollow") : fontPreset ? fontPreset.label[localeKey2()] || fontPreset.label.zh : values.textFont;
        const summary = presetId === null ? t("typeCustomHint") : [fontText, sizeText, widthText(values.width), lineHeightText(values.lineHeight)].join(
          " \xB7 "
        );
        const followBox = /* @__PURE__ */ __name((field, role) => h(
          "label",
          { className: "cx-settings-follow" },
          h("input", {
            type: "checkbox",
            checked: values[field] === null,
            onChange: /* @__PURE__ */ __name((event) => store.update({
              [field]: event.currentTarget.checked ? null : SIZE_SPECS[role].fallback
            }), "onChange")
          }),
          h("span", null, t("sizeFollow"))
        ), "followBox");
        const advBody = advOpen ? h(
          "div",
          { className: "cx-settings-adv-body", id: "cx-settings-type-advanced" },
          h(
            SettingsRow,
            { label: t("textFontLabel"), hint: t("textFontHint") },
            h(FontSelect, { field: "textFont", presets: FONT_PRESETS.text })
          ),
          h(
            SettingsRow,
            { label: t("codeFontLabel"), hint: t("codeFontHint") },
            h(FontSelect, { field: "codeFont", presets: FONT_PRESETS.code })
          ),
          h(
            SettingsRow,
            { label: t("sizeTextLabel"), hint: t("sizeTextHint") },
            h(SizeControl, { role: "text", field: "textSize" }),
            followBox("textSize", "text")
          ),
          h(
            SettingsRow,
            { label: t("sizeCodeLabel"), hint: t("sizeCodeHint") },
            h(SizeControl, { role: "code", field: "codeSize" }),
            followBox("codeSize", "code")
          ),
          h(Segmented, {
            label: t("widthLabel"),
            hint: t("widthHint"),
            wide: true,
            value: values.width,
            onChange: /* @__PURE__ */ __name((next) => store.update({ width: next }), "onChange"),
            options: [
              { value: "auto", label: t("widthSegAuto") },
              { value: "narrow", label: t("widthSegNarrow") },
              { value: "wide", label: t("widthSegWide") }
            ]
          }),
          h(Segmented, {
            label: t("lineHeightLabel"),
            hint: t("lineHeightHint"),
            wide: true,
            value: values.lineHeight,
            onChange: /* @__PURE__ */ __name((next) => store.update({ lineHeight: next }), "onChange"),
            options: [
              { value: "compact", label: t("lineHeightCompact") },
              { value: "standard", label: t("lineHeightStandard") },
              { value: "relaxed", label: t("lineHeightRelaxed") }
            ]
          }),
          h(Segmented, {
            label: t("densityLabel"),
            hint: t("densityHint"),
            wide: true,
            value: values.density,
            onChange: /* @__PURE__ */ __name((next) => store.update({ density: next }), "onChange"),
            options: [
              { value: "comfortable", label: t("densityComfortable") },
              { value: "compact", label: t("densityCompact") }
            ]
          })
        ) : null;
        return h(
          React2.Fragment,
          null,
          h(
            "div",
            {
              className: "cx-settings-presets",
              role: "radiogroup",
              "aria-label": t("typePresetTitle")
            },
            ...presetTiles
          ),
          h(
            "div",
            { className: "cx-settings-adv" },
            h(
              "button",
              {
                type: "button",
                className: "cx-settings-adv-head" + (advOpen ? " is-open" : ""),
                "aria-expanded": advOpen ? "true" : "false",
                "aria-controls": "cx-settings-type-advanced",
                onClick: /* @__PURE__ */ __name(() => setAdvOpen((open) => !open), "onClick")
              },
              h(
                "svg",
                {
                  className: "cx-settings-adv-caret",
                  viewBox: "0 0 12 12",
                  width: 12,
                  height: 12,
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: 1.6,
                  "aria-hidden": true
                },
                h("path", { d: "M4 2.5 8 6l-4 3.5", strokeLinecap: "round", strokeLinejoin: "round" })
              ),
              h("span", { className: "cx-settings-adv-title" }, t("typeAdvanced")),
              h("span", { className: "cx-settings-adv-sub" }, summary)
            ),
            advBody
          )
        );
      }
      __name(TypographyPanel, "TypographyPanel");
      function SettingsRow({ label, hint, block, disabled, children }) {
        return h(
          "div",
          {
            className: "cx-settings-field" + (block ? " is-block" : "") + (disabled ? " is-disabled" : "")
          },
          h(
            "div",
            { className: "cx-settings-field-copy" },
            h("span", { className: "cx-settings-label" }, label),
            hint ? h("span", { className: "cx-settings-hint" }, hint) : null
          ),
          h("div", { className: "cx-settings-field-ctl" }, children)
        );
      }
      __name(SettingsRow, "SettingsRow");
      function Segmented({ label, hint, value, options: options2, onChange, wide, disabled }) {
        return h(
          SettingsRow,
          { label, hint, disabled },
          h(
            "div",
            {
              className: "cx-settings-seg" + (wide ? " is-wide" : ""),
              role: "radiogroup",
              "aria-label": label
            },
            options2.map(
              (option) => h(
                "button",
                {
                  key: option.value,
                  type: "button",
                  role: "radio",
                  "aria-checked": value === option.value ? "true" : "false",
                  "aria-disabled": disabled ? "true" : void 0,
                  disabled: disabled === true,
                  className: "cx-settings-seg-item" + (value === option.value ? " is-on" : ""),
                  onClick: /* @__PURE__ */ __name(() => onChange(option.value), "onClick")
                },
                option.label
              )
            )
          )
        );
      }
      __name(Segmented, "Segmented");
      function Switch({ label, hint, checked, onChange }) {
        return h(
          SettingsRow,
          { label, hint },
          h(
            "button",
            {
              type: "button",
              role: "switch",
              "aria-checked": checked ? "true" : "false",
              "aria-label": label,
              className: "cx-settings-switch" + (checked ? " is-on" : ""),
              onClick: /* @__PURE__ */ __name(() => onChange(!checked), "onClick")
            },
            h("span", { className: "cx-settings-switch-knob", "aria-hidden": true })
          )
        );
      }
      __name(Switch, "Switch");
      function TempControl() {
        const snapshot = useAppearanceSnapshot();
        const values = snapshot.values;
        const disabled = values.palette === "native";
        return h(Segmented, {
          label: t("tempLabel"),
          hint: t("tempHint"),
          value: values.temp,
          disabled,
          onChange: /* @__PURE__ */ __name((next) => store.update({ temp: next }), "onChange"),
          options: TEMP_IDS.map((id) => ({ value: id, label: t(tempKey(id)) }))
        });
      }
      __name(TempControl, "TempControl");
      function PalettePicker() {
        const snapshot = useAppearanceSnapshot();
        const values = snapshot.values;
        const cards = PALETTE_IDS.map((id) => {
          const palette = PALETTES[id];
          let swatch;
          if (id === "native") {
            swatch = NATIVE_SWATCH;
          } else {
            const layer = buildTokenLayer({
              palette: id,
              accent: values.accent,
              contrast: values.contrast
            });
            const pick = /* @__PURE__ */ __name((name, mode) => {
              const pair = layer[name];
              return pair ? pair[mode] : "transparent";
            }, "pick");
            swatch = {
              light: {
                bg: pick("--dsw-alias-bg-base", "light"),
                card: pick("--dsw-alias-bg-layer-1", "light"),
                ink: pick("--dsw-alias-label-primary", "light"),
                dim: pick("--dsw-alias-label-tertiary", "light"),
                accent: pick("--dsw-alias-state-business-primary", "light")
              },
              dark: {
                bg: pick("--dsw-alias-bg-base", "dark"),
                card: pick("--dsw-alias-bg-layer-1", "dark"),
                ink: pick("--dsw-alias-label-primary", "dark"),
                dim: pick("--dsw-alias-label-tertiary", "dark"),
                accent: pick("--dsw-alias-state-business-primary", "dark")
              }
            };
          }
          return h(
            "button",
            {
              key: id,
              type: "button",
              role: "radio",
              "aria-checked": values.palette === id ? "true" : "false",
              "aria-label": palette.label[localeKey2()] || palette.label.zh,
              className: "cx-settings-palette" + (values.palette === id ? " is-on" : ""),
              onClick: /* @__PURE__ */ __name(() => store.update({ palette: id }), "onClick")
            },
            /* 浅/深双色块并排（原型 .pvw）：深色半幅里那枚小胶囊代表「一行正文」，
               颜色直接取该档深色下的正文墨色，比画线更接近真机观感。 */
            h(
              "span",
              { className: "cx-settings-palette-face" },
              ["light", "dark"].map(
                (mode) => h("span", {
                  key: mode,
                  className: "cx-settings-palette-half is-" + mode,
                  style: {
                    background: swatch[mode].bg,
                    ...mode === "dark" ? { "--cx-pal-pill": swatch[mode].ink } : null
                  }
                })
              )
            ),
            h(
              "span",
              { className: "cx-settings-palette-meta" },
              h(
                "span",
                { className: "cx-settings-palette-label" },
                palette.label[localeKey2()] || palette.label.zh
              ),
              h(
                "span",
                { className: "cx-settings-palette-hint" },
                palette.hint[localeKey2()] || palette.hint.zh
              )
            ),
            h(
              "span",
              { className: "cx-settings-palette-check", "aria-hidden": true },
              h(
                "svg",
                {
                  viewBox: "0 0 12 12",
                  width: 10,
                  height: 10,
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: 1.8
                },
                h("path", {
                  d: "M2.5 6.2 4.8 8.5 9.5 3.6",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                })
              )
            )
          );
        });
        return h(
          SettingsRow,
          { label: t("paletteLabel"), hint: t("paletteDesc"), block: true },
          h(
            "div",
            { className: "cx-settings-palettes", role: "radiogroup", "aria-label": t("paletteLabel") },
            ...cards
          )
        );
      }
      __name(PalettePicker, "PalettePicker");
      function localeKey2() {
        return resolveKey(detectLocale(locale));
      }
      __name(localeKey2, "localeKey");
      function AccentPicker() {
        const snapshot = useAppearanceSnapshot();
        const values = snapshot.values;
        const disabled = values.palette === "native";
        const [draft, setDraft] = React2.useState(values.accentCustom || "");
        const [bad, setBad] = React2.useState(false);
        React2.useEffect(() => {
          setDraft(values.accentCustom || "");
          setBad(false);
        }, [values.accentCustom]);
        const commitHex = /* @__PURE__ */ __name((raw) => {
          const text = typeof raw === "string" ? raw.trim() : "";
          if (text === "") {
            setBad(false);
            if (values.accentCustom !== "") store.update({ accentCustom: "" });
            return;
          }
          const normalized = normalizeHexColor(text);
          if (normalized === "") {
            setBad(true);
            return;
          }
          setBad(false);
          setDraft(normalized);
          if (normalized !== values.accentCustom)
            store.update({ accentCustom: normalized, accent: "custom" });
        }, "commitHex");
        const chips = ACCENT_IDS.map((id) => {
          const accent = ACCENTS[id];
          const layer = buildTokenLayer({
            palette: values.palette === "native" ? "paper" : values.palette,
            accent: id,
            accentCustom: values.accentCustom,
            contrast: values.contrast,
            temp: values.temp,
            layered: values.layered
          });
          const dot = layer["--dsw-alias-state-business-primary"]?.light || "#E8583A";
          return h("button", {
            key: id,
            type: "button",
            role: "radio",
            "aria-checked": values.accent === id ? "true" : "false",
            disabled,
            className: "cx-settings-accent" + (id === "custom" ? " is-custom" : "") + (values.accent === id && !disabled ? " is-on" : ""),
            /* 圆形色点不写字（原型 .swatch）：名字进 title/aria-label，选中态靠外环表达。 */
            style: id === "custom" ? void 0 : { "--cx-accent-dot": dot },
            title: accent.label[localeKey2()] || accent.label.zh,
            "aria-label": accent.label[localeKey2()] || accent.label.zh,
            onClick: /* @__PURE__ */ __name(() => store.update({ accent: id }), "onClick")
          });
        });
        return h(
          SettingsRow,
          { label: t("accentLabel"), hint: t("accentDesc"), disabled },
          h(
            "div",
            { className: "cx-settings-accents", role: "radiogroup", "aria-label": t("accentLabel") },
            ...chips,
            /* 取色块在前、hex 框在后（原型 nativeColor + hexin 的顺序）。 */
            h(
              "div",
              { className: "cx-settings-hexwrap" },
              h("input", {
                type: "color",
                className: "cx-settings-hex-pick" + (values.accentCustom === "" ? " is-empty" : ""),
                value: values.accentCustom === "" ? "#E8583A" : values.accentCustom,
                disabled,
                "aria-label": t("accentCustomPick"),
                onChange: /* @__PURE__ */ __name((event) => commitHex(event.target.value), "onChange")
              }),
              h("input", {
                type: "text",
                className: "cx-settings-hex-text" + (bad ? " is-invalid" : ""),
                value: draft,
                disabled,
                spellCheck: false,
                placeholder: t("accentCustomPlaceholder"),
                "aria-label": t("accentCustomLabel"),
                "aria-invalid": bad ? "true" : void 0,
                onChange: /* @__PURE__ */ __name((event) => {
                  setDraft(event.target.value);
                  if (bad) setBad(false);
                }, "onChange"),
                onBlur: /* @__PURE__ */ __name((event) => commitHex(event.target.value), "onBlur"),
                onKeyDown: /* @__PURE__ */ __name((event) => {
                  if (event.key === "Enter") commitHex(event.currentTarget.value);
                }, "onKeyDown")
              })
            )
          ),
          bad ? h("p", { className: "cx-settings-error" }, t("accentCustomInvalid")) : null
        );
      }
      __name(AccentPicker, "AccentPicker");
      function PreviewCard(props) {
        const given = props === void 0 || props === null ? {} : props;
        const snapshot = useAppearanceSnapshot();
        const values = snapshot.values;
        const logo = values.logo;
        const open = given.open !== false;
        const toggle = typeof given.onToggle === "function" ? given.onToggle : null;
        return h(
          "section",
          {
            className: "cx-settings-card cx-settings-preview-card" + (open ? "" : " is-collapsed"),
            "data-preview": open ? "open" : "closed"
          },
          h(
            "div",
            { className: "cx-settings-card-head" },
            h("h3", { className: "cx-settings-card-title" }, t("previewTitleLive")),
            /* 页头右侧那行小字就是折叠开关：原型此处只有一个 span，做成按钮会多出
               24px 高、把页头撑到 47px，右栏高度就再也对不上原型的 41px。保持
               文本外观，仅补上按钮语义与 hover/focus 反馈。 */
            toggle === null ? h("span", { className: "cx-settings-card-desc" }, t("previewSubtitle")) : h(
              "button",
              {
                type: "button",
                className: "cx-settings-card-desc cx-settings-preview-toggle",
                "aria-expanded": open ? "true" : "false",
                "aria-label": t(open ? "previewCollapse" : "previewExpand"),
                title: t(open ? "previewCollapse" : "previewExpand"),
                onClick: toggle
              },
              t("previewSubtitle")
            )
          ),
          open ? h(
            "div",
            {
              className: "cx-settings-preview-window",
              style: previewStyle(values),
              "aria-hidden": true
            },
            h(
              "div",
              { className: "cx-settings-preview-rail" },
              logo === null ? h("span", { className: "cx-settings-preview-logo" }) : h("img", { className: "cx-settings-preview-logo", src: logo.dataUrl, alt: "" }),
              h("span", { className: "cx-settings-preview-chip is-accent" }),
              h("span", { className: "cx-settings-preview-chip" }),
              h("span", { className: "cx-settings-preview-chip" })
            ),
            h(
              "div",
              { className: "cx-settings-preview-main" },
              h("div", { className: "cx-settings-preview-title" }, t("previewSidebar")),
              h("div", { className: "cx-settings-preview-msg is-user" }, t("previewUser")),
              h(
                "div",
                { className: "cx-settings-preview-msg is-assistant" },
                t("previewAssistant")
              ),
              h("div", { className: "cx-settings-preview-ts" }, t("previewNow")),
              values.digest ? h("div", { className: "cx-settings-preview-digest" }, t("previewDigest")) : null,
              h("div", { className: "cx-settings-preview-code" }, t("previewCode")),
              h(
                "div",
                { className: "cx-settings-preview-composer" },
                h("span", { className: "cx-settings-preview-placeholder" }, t("fontPlaceholder")),
                h("span", { className: "cx-settings-preview-send" })
              )
            )
          ) : null
        );
      }
      __name(PreviewCard, "PreviewCard");
      function LangRow() {
        const snapshot = useAppearanceSnapshot();
        const langOptions = LANG_OPTIONS.map(
          (option) => h(
            "option",
            { key: option.id, value: option.id },
            "labelKey" in option ? t(option.labelKey) : option.label
          )
        );
        return h(
          SettingsRow,
          { label: t("langTitle"), hint: t("langDesc") },
          h(
            "select",
            {
              className: "cx-settings-select",
              value: snapshot.values.uiLang,
              "aria-label": t("langTitle"),
              onChange: /* @__PURE__ */ __name((event) => {
                store.update({ uiLang: event.currentTarget.value });
              }, "onChange")
            },
            ...langOptions
          )
        );
      }
      __name(LangRow, "LangRow");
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
          React2.Fragment,
          null,
          h(
            SettingsRow,
            { label: t("logoTitle"), hint: t("logoDesc") },
            h(
              "div",
              { className: "cx-settings-logo-row" },
              h(
                "button",
                {
                  type: "button",
                  className: "cx-settings-logo-thumb",
                  "data-dragging": dragging ? "true" : "false",
                  "data-busy": busy ? "true" : "false",
                  "aria-label": t("logoAria"),
                  title: logo === null ? t("logoDefault") : t("logoCurrent", { name: logo.name || "image" }),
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
                logo === null ? h("span", { className: "cx-settings-logo-empty", "aria-hidden": true }, "\u25CE") : h("img", { src: logo.dataUrl, alt: "", decoding: "async" })
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "cx-settings-btn",
                  disabled: busy,
                  onClick: openPicker
                },
                busy ? t("logoUploading") : t("logoChoose")
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "cx-settings-btn cx-settings-btn-ghost",
                  disabled: logo === null || busy,
                  onClick: /* @__PURE__ */ __name(() => {
                    setErrorKey("");
                    store.clearLogo();
                  }, "onClick")
                },
                t("logoReset")
              )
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
      function DataTools() {
        const snapshot = useAppearanceSnapshot();
        const values = snapshot.values;
        const inputRef = React2.useRef(null);
        const [status, setStatus] = React2.useState("");
        const [statusKind, setStatusKind] = React2.useState("ok");
        const download = /* @__PURE__ */ __name(() => {
          try {
            const text = serializeAppearance(store.getSnapshot().values);
            const blob = new Blob([text], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const anchor = document.createElement("a");
            anchor.href = url;
            anchor.download = "codex-style-appearance.json";
            anchor.rel = "noopener";
            document.body.appendChild(anchor);
            anchor.click();
            anchor.remove();
            setTimeout(() => URL.revokeObjectURL(url), 0);
            setStatusKind("ok");
            setStatus(t("exportDone"));
          } catch (_error) {
            setStatusKind("error");
            setStatus(t("importErrorShape"));
          }
        }, "download");
        const importFile = /* @__PURE__ */ __name(async (file) => {
          if (!file) return;
          try {
            const text = await file.text();
            const parsed = parseAppearanceImport(text);
            if (parsed.ok === false) {
              setStatusKind("error");
              setStatus(t(parsed.error === "parse" ? "importErrorParse" : "importErrorShape"));
              return;
            }
            store.replace(parsed.values);
            setStatusKind("ok");
            setStatus(t("importOk"));
          } catch (_error) {
            setStatusKind("error");
            setStatus(t("importErrorShape"));
          }
        }, "importFile");
        return h(
          React2.Fragment,
          null,
          h(
            "div",
            { className: "cx-settings-block-head" },
            h("h4", { className: "cx-settings-block-title" }, t("dataBlockTitle")),
            h("p", { className: "cx-settings-block-desc" }, t("dataImportHint"))
          ),
          h(
            "div",
            { className: "cx-settings-actions" },
            h(
              "button",
              { type: "button", className: "cx-settings-btn", onClick: download },
              t("dataExport")
            ),
            h(
              "button",
              {
                type: "button",
                className: "cx-settings-btn",
                onClick: /* @__PURE__ */ __name(() => inputRef.current?.click(), "onClick")
              },
              t("dataImport")
            )
          ),
          status ? h(
            "p",
            {
              className: "cx-settings-status" + (statusKind === "error" ? " is-error" : ""),
              role: "status"
            },
            status
          ) : null,
          /* 行组单独占一段 card-body：原型里这几个行属于「数据」卡片内的第二个 card-body，
             与外层 flush 的 SectionCard body 嵌套，才能拿到 2px 4px 6px 的行内缩。 */
          /* 消息区常显开关（宿主无对应渲染逻辑，纯 CSS 覆写，见 styles/message-extras.js） */
          h(
            "div",
            { className: "cx-settings-card-body" },
            h(Switch, {
              label: t("tsLabel"),
              hint: t("tsHint"),
              checked: values.ts === true,
              onChange: /* @__PURE__ */ __name((next) => store.update({ ts: next }), "onChange")
            }),
            h(Switch, {
              label: t("digestLabel"),
              hint: t("digestHint"),
              checked: values.digest === true,
              onChange: /* @__PURE__ */ __name((next) => store.update({ digest: next }), "onChange")
            })
          ),
          h("input", {
            ref: inputRef,
            type: "file",
            accept: "application/json,.json",
            style: { display: "none" },
            tabIndex: -1,
            "aria-hidden": true,
            onChange: /* @__PURE__ */ __name((event) => {
              const input = event.currentTarget;
              const file = input.files?.[0];
              input.value = "";
              void importFile(file);
            }, "onChange")
          })
        );
      }
      __name(DataTools, "DataTools");
      function SectionCard({ section, dirty, foot, reset = true, flush = false, children }) {
        const title = t(section.titleKey);
        const body = children === void 0 ? [] : Array.isArray(children) ? children : [children];
        return h(
          "section",
          {
            className: "cx-settings-card",
            id: "cx-settings-" + section.id,
            "data-section": section.id
          },
          h(
            "div",
            { className: "cx-settings-card-head" },
            h(
              "div",
              { className: "cx-settings-card-main" },
              h("h3", { className: "cx-settings-card-title" }, title),
              h("p", { className: "cx-settings-card-desc" }, t(section.descKey))
            ),
            h(
              "div",
              { className: "cx-settings-card-tools" },
              h(
                "span",
                { className: "cx-settings-badge" + (dirty > 0 ? "" : " is-idle") },
                dirty > 0 ? t("modifiedCount", { count: dirty }) : t("unchanged")
              ),
              /* 原型 settings-v4 的「本区恢复默认」常显、无改动时置灰：按钮位置固定，
                 不会因为改动数变化而让卡片标题行左右跳动。 */
              reset ? h(
                "button",
                {
                  type: "button",
                  className: "cx-settings-btn cx-settings-btn-ghost",
                  disabled: dirty === 0,
                  onClick: /* @__PURE__ */ __name(() => {
                    const patch = {};
                    for (const field of section.fields) patch[field] = APPEARANCE_DEFAULTS[field];
                    store.update(patch);
                  }, "onClick")
                },
                t("sectionReset")
              ) : null
            )
          ),
          h("div", { className: "cx-settings-card-body" + (flush ? " is-flush" : "") }, ...body),
          foot ?? null
        );
      }
      __name(SectionCard, "SectionCard");
      function AppearancePage() {
        const snapshot = useAppearanceSnapshot();
        useLocaleRevision();
        const values = snapshot.values;
        const previewOpen = values.previewOpen !== false;
        const tabsRef = React2.useRef(null);
        const panelRef = React2.useRef(null);
        const switched = React2.useRef(false);
        const [active, setActive] = React2.useState(SECTIONS[0].id);
        React2.useEffect(() => {
          if (!switched.current) {
            switched.current = true;
            return;
          }
          const panel = panelRef.current;
          if (panel && typeof panel.scrollIntoView === "function")
            panel.scrollIntoView({ block: "start" });
        }, [active]);
        const tabId = /* @__PURE__ */ __name((id) => "cx-settings-tab-" + id, "tabId");
        const panelId = /* @__PURE__ */ __name((id) => "cx-settings-panel-" + id, "panelId");
        const activate = /* @__PURE__ */ __name((id) => setActive(id), "activate");
        const onTabKeyDown = /* @__PURE__ */ __name((event) => {
          const index = SECTIONS.findIndex((section) => section.id === active);
          const next = nextTabIndex(SECTIONS.length, index, event.key);
          if (next < 0 || next === index) return;
          event.preventDefault();
          activate(SECTIONS[next].id);
          const node = tabsRef.current?.querySelector?.("[data-tab='" + SECTIONS[next].id + "']");
          if (node && typeof node.focus === "function") node.focus();
        }, "onTabKeyDown");
        const dirtyOf = /* @__PURE__ */ __name((section) => section.fields.reduce((count, field) => {
          const current2 = values[field];
          const base = APPEARANCE_DEFAULTS[field];
          if (Array.isArray(current2) || Array.isArray(base) || current2 && typeof current2 === "object") {
            return count + (JSON.stringify(current2) === JSON.stringify(base) ? 0 : 1);
          }
          return count + (current2 === base ? 0 : 1);
        }, 0), "dirtyOf");
        const dirtyTotal = SECTIONS.reduce((count, section) => count + dirtyOf(section), 0);
        const nativeMode = values.palette === "native";
        const [resetArmed, setResetArmed] = React2.useState(false);
        const resetTimer = React2.useRef(null);
        React2.useEffect(
          () => () => {
            if (resetTimer.current !== null) clearTimeout(resetTimer.current);
          },
          []
        );
        const armResetAll = /* @__PURE__ */ __name(() => {
          if (resetTimer.current !== null) clearTimeout(resetTimer.current);
          if (resetArmed) {
            setResetArmed(false);
            store.reset();
            return;
          }
          setResetArmed(true);
          resetTimer.current = setTimeout(() => setResetArmed(false), 3e3);
        }, "armResetAll");
        const dataFoot = h(
          "div",
          { className: "cx-settings-card-foot" },
          h("p", { className: "cx-settings-card-foot-note" }, t("dataFootNote")),
          h(
            "button",
            {
              type: "button",
              className: "cx-settings-btn cx-settings-btn-danger" + (resetArmed ? " is-armed" : ""),
              disabled: dirtyTotal === 0,
              onClick: armResetAll
            },
            resetArmed ? t("resetAllConfirm") : t("footerReset")
          )
        );
        const colorSection = h(
          SectionCard,
          { key: "color", section: SECTIONS[0], dirty: dirtyOf(SECTIONS[0]) },
          h(PalettePicker),
          nativeMode ? h("p", { className: "cx-settings-note" }, t("nativeLimitedHint")) : null,
          h(AccentPicker),
          h(TempControl),
          h(Segmented, {
            label: t("layeredLabel"),
            hint: t("layeredHint"),
            value: values.layered,
            onChange: /* @__PURE__ */ __name((next) => store.update({ layered: next }), "onChange"),
            options: LAYERED_IDS.map((id) => ({ value: id, label: t("layeredLevel" + id) }))
          }),
          h(Segmented, {
            label: t("contrastLabel"),
            hint: t("contrastHint"),
            disabled: nativeMode,
            value: values.contrast,
            onChange: /* @__PURE__ */ __name((next) => store.update({ contrast: next }), "onChange"),
            options: CONTRAST_IDS.map((id) => ({
              value: id,
              label: t(id === "standard" ? "contrastStandard" : "contrastEnhanced")
            }))
          })
        );
        const typeSection = h(
          SectionCard,
          { key: "type", section: SECTIONS[1], dirty: dirtyOf(SECTIONS[1]), flush: true },
          h(TypographyPanel)
        );
        const uiSection = h(
          SectionCard,
          { key: "ui", section: SECTIONS[2], dirty: dirtyOf(SECTIONS[2]) },
          h(LangRow),
          h(LogoCard),
          h(Segmented, {
            label: t("railLabel"),
            hint: t("railHint"),
            value: values.rail,
            onChange: /* @__PURE__ */ __name((next) => store.update({ rail: next }), "onChange"),
            options: RAIL_IDS.map((id) => ({
              value: id,
              label: t(id === "compact" ? "railCompact" : id === "wide" ? "railWide" : "railStandard")
            }))
          }),
          h(Segmented, {
            label: t("radiusLabel"),
            hint: t("radiusHint"),
            value: values.radius,
            onChange: /* @__PURE__ */ __name((next) => store.update({ radius: next }), "onChange"),
            options: RADIUS_IDS.map((id) => ({
              value: id,
              label: t(
                id === "standard" ? "radiusStandard" : id === "sharp" ? "radiusSharp" : "radiusSoft"
              )
            }))
          }),
          h(Segmented, {
            label: t("motionLabel"),
            hint: t("motionHint"),
            value: values.motion,
            onChange: /* @__PURE__ */ __name((next) => store.update({ motion: next }), "onChange"),
            options: MOTION_IDS.map((id) => ({
              value: id,
              label: t(id === "full" ? "motionFull" : "motionReduced")
            }))
          }),
          h(Switch, {
            label: t("flyoutDotsLabel"),
            hint: t("flyoutDotsHint"),
            checked: values.flyoutDots,
            onChange: /* @__PURE__ */ __name((next) => store.update({ flyoutDots: next }), "onChange")
          }),
          h(Switch, {
            label: t("grabberLabel"),
            hint: t("grabberHint"),
            checked: values.grabber,
            onChange: /* @__PURE__ */ __name((next) => store.update({ grabber: next }), "onChange")
          })
        );
        const dataSection = h(
          SectionCard,
          {
            key: "data",
            section: SECTIONS[3],
            dirty: dirtyOf(SECTIONS[3]),
            foot: dataFoot,
            reset: false,
            flush: true
          },
          h(DataTools)
        );
        const panels = { color: colorSection, type: typeSection, ui: uiSection, data: dataSection };
        const current = SECTIONS.find((section) => section.id === active) ?? SECTIONS[0];
        return h(
          "div",
          { className: OWN.settings, "data-codex-settings": "" },
          h(
            "div",
            { className: "cx-settings-container" },
            /* 紧凑页头（对齐统一原型 settings-v4）：一行标题 + 右侧状态。
             原来的 intro 说明段不占版面了，改挂到 h2 的 title 上（悬停可读），
             文案本身仍在 copy.js 里，未删。 */
            h(
              "header",
              { className: "cx-settings-head" },
              h("h2", { className: "cx-settings-title", title: t("intro") }, t("title")),
              h(
                "div",
                { className: "cx-settings-head-meta" },
                h("span", { className: "cx-settings-follow-note" }, t("followThemeNote")),
                h(
                  "span",
                  {
                    className: "cx-settings-badge cx-settings-badge-head" + (dirtyTotal > 0 ? "" : " is-idle"),
                    "data-total-dirty": String(dirtyTotal)
                  },
                  dirtyTotal > 0 ? t("modifiedCount", { count: dirtyTotal }) : t("unchanged")
                )
              )
            ),
            h(
              "div",
              {
                className: "cx-settings-tabs",
                role: "tablist",
                "aria-label": t("title"),
                ref: tabsRef
              },
              SECTIONS.map((section) => {
                const on = section.id === active;
                const dirty = dirtyOf(section);
                return h(
                  "button",
                  {
                    key: section.id,
                    type: "button",
                    role: "tab",
                    id: tabId(section.id),
                    "data-tab": section.id,
                    className: "cx-settings-tab" + (on ? " is-on" : "") + (dirty > 0 ? " has-dirty" : ""),
                    "aria-selected": on ? "true" : "false",
                    "aria-controls": panelId(section.id),
                    tabIndex: on ? 0 : -1,
                    onClick: /* @__PURE__ */ __name(() => activate(section.id), "onClick"),
                    onKeyDown: onTabKeyDown
                  },
                  h(NavIcon, { id: section.id }),
                  h("span", null, t(section.navKey)),
                  dirty > 0 ? h("span", { className: "cx-settings-tab-dot", "aria-hidden": true }) : null
                );
              })
            ),
            h(
              "div",
              {
                key: current.id,
                className: "cx-settings-panel",
                ref: panelRef,
                role: "tabpanel",
                id: panelId(current.id),
                "aria-labelledby": tabId(current.id),
                tabIndex: -1
              },
              /* 双栏（方向 A）：左栏设置项流式排列，右栏预览常驻 sticky。
               对齐原型 settings-v4：四个 tab 都带右栏预览（原来只有配色/界面两页）。
               预览可折叠 —— 收起后 CSS 把网格切成单列，预览变成顶部一行摘要条，
               左栏占满整宽，回到熟悉的长页操作路径。 */
              h(
                "div",
                { className: "cx-settings-split" + (previewOpen ? "" : " is-preview-closed") },
                h("div", { className: "cx-settings-split-main" }, panels[current.id]),
                h(
                  "div",
                  { className: "cx-settings-split-preview" },
                  h(PreviewCard, {
                    open: previewOpen,
                    onToggle: /* @__PURE__ */ __name(() => store.update({ previewOpen: !previewOpen }), "onToggle")
                  }),
                  h(
                    "p",
                    { className: "cx-settings-rail-note" },
                    h(
                      "svg",
                      {
                        viewBox: "0 0 16 16",
                        width: 13,
                        height: 13,
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 1.3,
                        "aria-hidden": true
                      },
                      h("circle", { cx: 8, cy: 8, r: 6 }),
                      h("path", { d: "M8 7.2v4M8 5.2v.1" })
                    ),
                    h("span", null, t("footerNote"))
                  )
                )
              )
            ),
            snapshot.storageError ? h("p", { className: "cx-settings-note", role: "status" }, t("storageError")) : null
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
      if (typeof document === "undefined" || typeof document.querySelectorAll !== "function")
        return null;
      try {
        const dialogs = document.querySelectorAll(SIDEBAR.shortcutModal);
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
      const t = makeTranslate2(locale);
      const slots = serviceOf(ctx, "slots");
      const disposers = [];
      disposers.push(installThemeTokens(ctx, store));
      const layer = installAppearanceLayer(store.getSnapshot().values);
      disposers.push(() => layer.dispose());
      disposers.push(store.subscribe(() => layer.set(store.getSnapshot().values)));
      const chrome = installUiAttributes(store.getSnapshot().values);
      disposers.push(() => chrome.dispose());
      disposers.push(store.subscribe(() => chrome.set(store.getSnapshot().values)));
      const syncLocale = /* @__PURE__ */ __name(() => setLocaleOverride(store.getSnapshot().values.uiLang), "syncLocale");
      syncLocale();
      disposers.push(store.subscribe(syncLocale));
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
        inject(
          "settings.section",
          () => register(
            {
              name: "settings.section",
              id: "codex-style",
              order: SECTION_ORDER,
              label: /* @__PURE__ */ __name(() => t("nav"), "label"),
              inject: /* @__PURE__ */ __name(() => ({ store, t, locale }), "inject")
            },
            ui.AppearanceSection
          )
        );
        inject(
          "settings.section.icon",
          () => register(
            {
              name: "settings.section.icon",
              id: "codex-style",
              order: SECTION_ORDER
            },
            ui.SectionIcon
          )
        );
        inject(
          "plugins.bundle.config",
          () => register(
            {
              name: "plugins.bundle.config",
              key: BUNDLE_KEY,
              inject: /* @__PURE__ */ __name(() => ({ store, t, locale }), "inject")
            },
            ui.AppearanceSection
          )
        );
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
        inject(
          "sidebar.footer.action",
          () => register(
            {
              name: "sidebar.footer.action",
              id: "codex-appearance",
              order: ENTRY_ORDER,
              inject: /* @__PURE__ */ __name(() => ({ openSettings: /* @__PURE__ */ __name(() => openSettingsHome(ctx), "openSettings") }), "inject")
            },
            ui.SettingsEntry
          )
        );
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
          throw new Error(
            "codex-style: " + errors.length + " disposer(s) threw during the appearance dispose chain",
            { cause: errors }
          );
        }
      };
    }
    __name(installAppearance, "installAppearance");

    // src/host-languages.js
    var HOST_LANGUAGES = Object.freeze(
      LANG_OPTIONS.filter((option) => option.id.startsWith("zh-")).map(
        (option) => Object.freeze({
          id: option.id,
          // 与 ui.js 同款 `in` 收窄；labelKey 形态（跟随宿主）已被 id 过滤排除，
          // 此分支运行时不可达，空串仅作类型兜底。
          label: "label" in option ? option.label : "",
          fallback: "zh"
        })
      )
    );
    function localeServiceOf(ctx) {
      if (ctx === void 0 || ctx === null || typeof ctx.get !== "function") return void 0;
      try {
        return ctx.get("locale", false);
      } catch (_error) {
        return void 0;
      }
    }
    __name(localeServiceOf, "localeServiceOf");
    function registeredIds(locale) {
      try {
        const snapshot = typeof locale.getSnapshot === "function" ? locale.getSnapshot() : void 0;
        const locales = snapshot?.locales;
        if (!Array.isArray(locales)) return /* @__PURE__ */ new Set();
        return new Set(
          locales.filter((entry) => entry !== null && typeof entry === "object").map((entry) => entry.id).filter((id) => typeof id === "string")
        );
      } catch (_error) {
        return /* @__PURE__ */ new Set();
      }
    }
    __name(registeredIds, "registeredIds");
    function installHostLanguages(ctx) {
      const locale = localeServiceOf(ctx);
      if (locale === void 0 || typeof locale.addLanguage !== "function") return void 0;
      const existing = registeredIds(locale);
      const undos = [];
      for (const language of HOST_LANGUAGES) {
        if (existing.has(language.id)) continue;
        try {
          const undo = locale.addLanguage({
            id: language.id,
            label: language.label,
            fallback: language.fallback
          });
          if (typeof undo === "function") undos.push(undo);
        } catch (_error) {
        }
      }
      if (undos.length === 0) return void 0;
      return function() {
        const errors = [];
        for (const undo of undos) {
          try {
            undo();
          } catch (error) {
            errors.push(error);
          }
        }
        if (errors.length > 0) {
          throw new Error(
            `codex-style: ${errors.length} host-language undo(s) threw during dispose (the rest were released)`,
            { cause: errors }
          );
        }
      };
    }
    __name(installHostLanguages, "installHostLanguages");

    // src/entry.js
    var INSTALLABLES = [
      { label: "font stack fix", install: /* @__PURE__ */ __name(() => insertStylesheet(fontCss()), "install") },
      // 偏好层：动效减弱（手动 + prefers-reduced-motion），只压时长不改几何。
      { label: "preferences", install: /* @__PURE__ */ __name(() => insertStylesheet(preferencesCss()), "install") },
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
      // 消息区两个常显开关（时间戳 / 思考摘要）：属性门控，默认不设属性 = 零影响。
      { label: "message extras", install: /* @__PURE__ */ __name(() => insertStylesheet(messageExtrasCss()), "install") },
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
        // 宿主语言目录注册：繁中（zh-HK / zh-TW）经 locale.addLanguage 进入宿主
        // General 语言选择器；插件禁用时经销毁链自动注销（服务缺失 fail-open）。
        label: "host languages",
        install: /* @__PURE__ */ __name((ctx) => installHostLanguages(ctx), "install")
      },
      {
        // 自检探针（Phase 0 取证）：把门控命中、root 直接子级实测几何、芯片
        // rect/不透明度、服务解析结果与浮层现状写进 html[data-cx-selfcheck]
        // 并打一条 console.info —— 宿主升级导致的「静默错位/静默不弹」一次
        // 重启即可定位。纯读、零宿主写入、随插件卸载整体移除。
        label: "selfcheck probe",
        install: /* @__PURE__ */ __name((ctx) => installSelfcheck(ctx), "install")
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
          "codex-style: " + errors.length + " disposer(s) threw during the dispose chain (the rest were released)",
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
        // uiSession.sessionStatus 是宿主登记的「点号属性」：不在 inject 里声明，
        // 读它会被 Cordis 直接拒绝（cannot get property ... without inject），
        // 整条浮层打开链路随之失败。其余服务走 ctx.get 宽容读取，缺了只降级不拦装。
        inject: ["theme", "uiSession", "uiSession.sessionStatus"],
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
