/* ==========================================================================
 * @ziyingzhishang/dsh-codex-style@1.14.0 — Client 工件（由 scripts/build.mjs 从 src/ 生成）
 * 本文件是构建产物：请勿直接编辑。修改 src/ 后运行 `npm run build`。
 * src-manifest: {"src/dom-contract.js":"b4a71228d8484a4c54247c705c8a6f86ec48be76002b0a54cb36056d3e530c1c","src/entry.js":"2b2171536f20a32c0eabdda63b94ef858d0e4d7fc57649c561edadcd70e4c907","src/features/composer-resize.js":"e515b45d8a674d07a4743120b98f134090ac4e201a0f011e3c74e3991e76113a","src/features/panel-switch.js":"877dbfbf6db9faaab8af9619a176b72bbf9173b02be24b6207c5cd79e7b93286","src/features/session-flyout.js":"9aedf593cedd71642d00a9719ed896df6ee574498b269f788b96ff4104e91f87","src/settings/apply.js":"eb73a4dd6755c1cb887b9c995214d26b382e72d5a6dc8ba1837d80df4a6bb374","src/settings/copy.js":"f6498ac564f677bde41367a656b7b532186d948d564e7b7c5018085419ae80b2","src/settings/files.js":"91b791b7cc54bd9c6ec7ff1b099205930d95503dd05f638c958280e7e56713ad","src/settings/model.js":"c7d940a27aab4ad5327b3bbec1b857cc4242b51957b63838c91e32694ff9d22a","src/settings/register.js":"a7113fcd85c8a0162be12cf841a2c19fc429588fc45dc7a099974494348568ce","src/settings/tabs.js":"ae1fdfe28cf7fd4a5baacb3de5b15764ac4b2e8327debb0bf52ce5a59ec6ccde","src/settings/theme.js":"de098bdd16627242a5bb00725be6b4c6b577ed816922e25d0f6088026a7db291","src/settings/ui.js":"e2cd4a764bae3fefcb6dfac3eb790190229c6db32bc298cb39c58483aab5ee31","src/styles/appearance-panel.js":"c5c2606c4a4679377b8f0e5b3ec616d28dd17c59a3e10947c7d393e6ec2ff0e9","src/styles/composer.js":"29dd137e431b295fe5bf8863011dbb015d1ca1037c41ff18be5aaeaf72dcf104","src/styles/conversation-card.js":"986f3be5845f124edf03461c606745206c54c666c19fe6605eb9e5bf790ac131","src/styles/fonts.js":"9453e6b26a6bcfbff9fd5cafb78338ccd5cc3bbb0c5931ae15b03e953c05b594","src/styles/panel-switch.js":"6e3d55cf1f28ac8d4dc2249b0b4c9953da93cd40e119eb2f81a8b02d3087bc63","src/styles/preferences.js":"d0daf3d33496880930b6fb6392b3306de8d2b9bb5d247fe95ba188f09bcfa3db","src/styles/rail.js":"208625721013efeb39fe52266db17ed0487402edf70bdb28a6566f56801585b3","src/styles/session-flyout.js":"a5acf89a278dc0bf0e294c94d82efbf699cdee5192ce6f5a8df44343f98e7979","src/styles/sidebar-levels.js":"a7525e2c1ca19e73385cc3e49df69ab678aaae0cf6435c9ca41103aecc77ad04","src/stylesheet.js":"b3f2c14402bde133fe2660dab6f30f1eb14eeefb04069af0f07f30678006491a","src/theme/color.js":"9c6fb4eecb8788809987d517cf28a58b7893a5903cfdde7f198fa6177c51d014","src/theme/palette.js":"f61ac7e84134e633ea9c98fa8bd659c57deb16b574f14f7f78b17b62ed447e44","src/theme-tokens.js":"8ba386c1e47a34ba7d780284f155a7b4b1fb6a13148c8f6519fd3e047eda89f7"}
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
      panelEntryActive: ".kB3qhq_panelEntryActive",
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
      handlePos: "--cx-handle-pos",
      /** 设置页实时预览的内边距/行距（偏好层按密度改写）。 */
      previewPad: "--cx-preview-pad",
      previewGap: "--cx-preview-gap"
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
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 Codex \u5F0F\u56FE\u6807\u8F68\uFF08\u5355\u95E8\u63A7\u7ED3\u6784\u7B7E\u540D\u81EA\u68C0\uFF0C\u5931\u914D\u81EA\u52A8\u6574\u4F53\u56DE\u9000\uFF09 ===== */",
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
        "  &:has(> " + SIDEBAR.topStrip + "):is(" + SIDEBAR.collapsed + ", " + SIDEBAR.fading + ") > " + SIDEBAR.topStrip + " > " + SIDEBAR.toggle + " { top: calc(6px + var(" + VARS.frameTopClearance + ", 48px)); right: 8px; width: 40px; height: 36px; transform: none; border-radius: var(--dsw-radius-md, 12px); }",
        "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.topStrip + " " + SIDEBAR.panelIcon + " { display: none; }",
        "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.topStrip + " " + SIDEBAR.railMark + " { display: inline-flex; }",
        // 鲸鱼像素接力：宽态鲸在 logoRow（y60..84），终态顶带芯片同像素 → 换手不可见
        "  &:has(> " + SIDEBAR.topStrip + ")" + SIDEBAR.collapsed + " > " + SIDEBAR.logoRow + " { display: none; }",
        // 新会话芯片：行容器入轨（按钮不是 root 直接子项，定位挂行容器），
        // 按钮收 40×36 图标芯片（此前规则挂按钮上是死选择器，芯片溢出到会话区）
        "  &" + SIDEBAR.collapsed + " > " + SIDEBAR.newSessionRow + " { margin: 4px auto 8px; justify-content: center; align-items: center; gap: 4px; }",
        "  &" + SIDEBAR.collapsed + " " + SIDEBAR.newSession + " { width: 40px; height: 36px; margin: 0; padding: 0; gap: 0; border-radius: var(--dsw-radius-md, 12px); }",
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
      const gate = COMPOSER.card + ":has(" + COMPOSER.scroll + " " + COMPOSER.input + ")";
      const minH = "calc(3 * (24px + var(--dsh-content-font-delta, 0px)) + 12px)";
      return [
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u8F93\u5165\u6846 3 \u884C\u9ED8\u8BA4 + \u4E0A\u6CBF\u62D6\u62FD + 40vh \u5C01\u9876\uFF08\u5355\u95E8\u63A7\u5D4C\u5957\uFF09 ===== */",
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
        // 偏好开关：关闭抓手只隐藏可见药丸（从上沿拖拽调高仍可用）。
        '  body[data-cx-grabber="off"] &::before { display: none; }',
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
      const gate = APPFRAME.frame + ":has(> " + APPFRAME.centerCol + " > " + APPFRAME.mainPanel + ")";
      return [
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u4F1A\u8BDD\u533A\u5185\u5BB9\u5361\uFF08\u96F6\u5916\u8FB9\u8DDD\u8D34\u8FB9\uFF0C\u5355\u95E8\u63A7\uFF0C\u5931\u914D\u56DE\u9000\uFF09 ===== */",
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
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u4E24\u7EA7\u4FA7\u680F\uFF08\u56FE\u6807\u8F68\u5E38\u9A7B\uFF0C\u53EA\u6536\u5DE5\u4F5C\u533A\uFF0C\u5355\u95E8\u63A7\uFF09 ===== */",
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
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u9762\u677F\u5207\u6362\u77AC\u79FB\uFF08\u5355\u95E8\u63A7\uFF0C\u5931\u914D\u56DE\u9000\u5BBF\u4E3B\u7F13\u52A8\uFF09 ===== */",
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
        'body[data-cx-flyout-dots="off"] ' + F.status + " { display: none; }",
        // ---- 偏好：紧凑密度（行高 32→28、上下内边距 3→2、组间距收紧） ----
        'body[data-cx-density="compact"] ' + F.row + " { min-height: 28px; padding: 2px 10px; }",
        'body[data-cx-density="compact"] ' + F.head + " { padding: 4px 10px 3px; }",
        'body[data-cx-density="compact"] ' + F.groupHead + " { padding: 3px 10px 1px; }",
        'body[data-cx-density="compact"] ' + F.group + " + " + F.group + " { margin-top: 1px; }"
      ].join("\n");
    }
    __name(sessionFlyoutCss, "sessionFlyoutCss");

    // src/styles/preferences.js
    var MANUAL = 'body[data-cx-motion="reduced"]';
    function flatten(prefix) {
      return [
        prefix + " *,",
        prefix + " *::before,",
        prefix + " *::after {",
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
        return typeof document !== "undefined" && document.body !== null ? document.body.getAttribute("data-cx-grabber") === "off" : false;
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
        "/* ===== @ziyingzhishang/dsh-codex-style \xB7 \u5916\u89C2\u8BBE\u7F6E\u9762\u677F ===== */",
        root + " {",
        "  display: block;",
        "  color: var(--dsw-alias-label-primary);",
        "  font-family: var(--dsh-font-family-text, var(--dsw-font-family));",
        "  container-type: inline-size;",
        "}",
        root + " * { box-sizing: border-box; }",
        root + " :is(button, input, select):focus-visible {",
        "  outline: 2px solid var(--dsw-alias-state-business-primary);",
        "  outline-offset: 2px;",
        "}",
        root + " .cx-settings-head {",
        "  margin: 0 0 16px;",
        "}",
        root + " .cx-settings-head h2 {",
        "  margin: 0;",
        "  font-size: 17px;",
        "  line-height: 24px;",
        "  font-weight: 600;",
        "  letter-spacing: -0.01em;",
        "}",
        root + " .cx-settings-intro {",
        "  margin: 6px 0 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12.5px;",
        "  line-height: 19px;",
        "}",
        /* ---- 标签页（tab）骨架 ----
         * 分区改成 tab 切换：一次只显示一个面板，不再靠纵向滚动定位。
         * 标签栏 sticky 置顶，选完一页仍在原地，不必先向上滑才能切下一格。 */
        root + " .cx-settings-tabs {",
        "  position: sticky;",
        "  top: 0;",
        "  z-index: 3;",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 2px;",
        "  margin: 0 0 14px;",
        "  padding: 4px;",
        "  border: 1px solid var(--dsw-alias-settings-card-stroke);",
        "  border-radius: var(--dsw-radius-md);",
        "  background: var(--dsw-alias-settings-card-fill);",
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
        "  gap: 8px;",
        "  height: 32px;",
        "  padding: 0 12px;",
        "  border: 0;",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-secondary);",
        "  font: inherit;",
        "  font-size: 13px;",
        "  line-height: 1;",
        "  white-space: nowrap;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-tab.has-dirty { padding-right: 19px; }",
        root + " .cx-settings-tab svg { flex: none; opacity: 0.75; }",
        root + " .cx-settings-tab:hover {",
        "  background: var(--dsw-alias-interactive-bg-hover);",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + ' .cx-settings-tab[aria-selected="true"] {',
        "  background: var(--dsw-alias-state-business-tertiary);",
        "  color: var(--dsw-alias-label-primary);",
        "  font-weight: 600;",
        "}",
        root + ' .cx-settings-tab[aria-selected="true"] svg {',
        "  opacity: 1;",
        "  color: var(--dsw-alias-label-deep-diving);",
        "}",
        root + " .cx-settings-tab-dot {",
        "  position: absolute;",
        "  right: 7px;",
        "  width: 5px;",
        "  height: 5px;",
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
        /* ---- 卡片 ---- */
        root + " .cx-settings-card {",
        "  border: 1px solid var(--dsw-alias-settings-card-stroke);",
        "  border-radius: var(--dsw-radius-md);",
        "  background: var(--dsw-alias-settings-card-fill);",
        "  padding: 16px 18px 18px;",
        "}",
        root + " .cx-settings-card-head {",
        "  display: flex;",
        "  align-items: flex-start;",
        "  justify-content: space-between;",
        "  gap: 12px;",
        "}",
        root + " .cx-settings-card-title {",
        "  margin: 0;",
        "  font-size: 14.5px;",
        "  line-height: 21px;",
        "  font-weight: 600;",
        "}",
        root + " .cx-settings-card-desc {",
        "  margin: 4px 0 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12px;",
        "  line-height: 18px;",
        "}",
        root + " .cx-settings-card-tools {",
        "  display: flex;",
        "  align-items: center;",
        "  gap: 8px;",
        "  flex: none;",
        "}",
        root + " .cx-settings-badge {",
        "  padding: 2px 8px;",
        "  border-radius: 999px;",
        "  background: var(--dsw-alias-state-business-tertiary);",
        "  color: var(--dsw-alias-label-deep-diving);",
        "  font-size: 11px;",
        "  line-height: 16px;",
        "  white-space: nowrap;",
        "}",
        /* ---- 字段行 ---- */
        root + " .cx-settings-field {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 8px;",
        "  margin-top: 16px;",
        "}",
        root + " .cx-settings-field-inline {",
        "  flex-direction: row;",
        "  align-items: center;",
        "  justify-content: space-between;",
        "  gap: 16px;",
        "}",
        root + " .cx-settings-field-copy {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 2px;",
        "  min-width: 0;",
        "}",
        root + " .cx-settings-field-head {",
        "  display: flex;",
        "  align-items: baseline;",
        "  justify-content: space-between;",
        "  gap: 12px;",
        "}",
        root + " .cx-settings-label {",
        "  font-size: 13px;",
        "  line-height: 20px;",
        "  font-weight: 600;",
        "}",
        root + " .cx-settings-hint {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 11.5px;",
        "  line-height: 17px;",
        "  font-weight: 400;",
        "  text-align: right;",
        "}",
        root + " .cx-settings-field:not(.cx-settings-field-inline) .cx-settings-hint {",
        "  text-align: left;",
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
        "  font-size: 12.5px;",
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
        "  border-color: transparent;",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  padding: 0 6px;",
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
        /* ---- 分段控件 ---- */
        root + " .cx-settings-seg {",
        "  display: inline-flex;",
        "  align-self: flex-start;",
        "  gap: 2px;",
        "  padding: 2px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: var(--dsw-radius-sm);",
        "  background: var(--dsw-alias-bg-layer-2);",
        "}",
        root + " .cx-settings-seg.is-wide { align-self: stretch; }",
        root + " .cx-settings-seg-item {",
        "  flex: 1 1 auto;",
        "  height: 26px;",
        "  padding: 0 10px;",
        "  border: 0;",
        "  border-radius: var(--dsw-radius-xs);",
        "  background: transparent;",
        "  color: var(--dsw-alias-label-secondary);",
        "  font: inherit;",
        "  font-size: 12px;",
        "  white-space: nowrap;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-seg-item:hover { color: var(--dsw-alias-label-primary); }",
        root + " .cx-settings-seg-item:disabled { opacity: 0.45; cursor: default; }",
        root + " .cx-settings-seg-item.is-on {",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  color: var(--dsw-alias-label-primary);",
        "  font-weight: 600;",
        "  box-shadow: 0 1px 2px rgba(0,0,0,.08), 0 0 0 0.5px var(--dsw-alias-border-l1);",
        "}",
        /* ---- 开关 ---- */
        root + " .cx-settings-switch {",
        "  position: relative;",
        "  flex: none;",
        "  width: 40px;",
        "  height: 24px;",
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
        "  top: 3px;",
        "  left: 3px;",
        "  width: 18px;",
        "  height: 18px;",
        "  border-radius: 50%;",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  box-shadow: 0 1px 2px rgba(0,0,0,.2);",
        "  transition: transform 140ms ease;",
        "}",
        root + " .cx-settings-switch.is-on .cx-settings-switch-knob { transform: translateX(16px); }",
        /* ---- 色板 ---- */
        root + " .cx-settings-palettes {",
        "  display: grid;",
        "  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));",
        "  gap: 8px;",
        "}",
        root + " .cx-settings-palette {",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: 6px;",
        "  padding: 8px;",
        "  border: 1px solid var(--dsw-alias-border-l1);",
        "  border-radius: var(--dsw-radius-md);",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  font: inherit;",
        "  text-align: left;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-palette:hover { border-color: var(--dsw-alias-border-l4); }",
        root + " .cx-settings-palette.is-on {",
        "  border-color: var(--dsw-alias-state-business-primary);",
        "  box-shadow: 0 0 0 1px var(--dsw-alias-state-business-primary) inset;",
        "}",
        root + " .cx-settings-palette-face {",
        "  display: flex;",
        "  flex-direction: column;",
        "  height: 40px;",
        "  border-radius: var(--dsw-radius-sm);",
        "  overflow: hidden;",
        "  box-shadow: 0 0 0 1px var(--dsw-alias-border-l1) inset;",
        "}",
        root + " .cx-settings-palette-half {",
        "  position: relative;",
        "  flex: 1 1 0;",
        "}",
        /* 每张色板同时带浅/深两套面，只显示当前主题那一套（随宿主深浅自动切换）。 */
        root + " .cx-settings-palette-half.is-dark { display: none; }",
        "body[data-ds-dark-theme] " + root + " .cx-settings-palette-half.is-light { display: none; }",
        "body[data-ds-dark-theme] " + root + " .cx-settings-palette-half.is-dark { display: block; }",
        root + " .cx-settings-palette-sheet {",
        "  position: absolute;",
        "  left: 6px;",
        "  top: 3px;",
        "  bottom: 3px;",
        "  width: 60%;",
        "  border-radius: 2px;",
        "  box-shadow: 0 0 0 1px rgba(0,0,0,.07);",
        "}",
        root + " .cx-settings-palette-half:nth-child(2) .cx-settings-palette-sheet {",
        "  box-shadow: 0 0 0 1px rgba(255,255,255,.10);",
        "}",
        root + " .cx-settings-palette-line {",
        "  position: absolute;",
        "  left: 5px;",
        "  top: 4px;",
        "  width: 20px;",
        "  height: 1.5px;",
        "  border-radius: 1px;",
        "}",
        root + " .cx-settings-palette-line.is-dim {",
        "  top: 7.5px;",
        "  width: 12px;",
        "  opacity: 0.55;",
        "}",
        root + " .cx-settings-palette-dot {",
        "  position: absolute;",
        "  right: 8px;",
        "  top: 50%;",
        "  width: 7px;",
        "  height: 7px;",
        "  margin-top: -3.5px;",
        "  border-radius: 50%;",
        "}",
        root + " .cx-settings-palette-label {",
        "  font-size: 12.5px;",
        "  line-height: 17px;",
        "  font-weight: 600;",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-palette-hint {",
        "  font-size: 11px;",
        "  line-height: 15px;",
        "  color: var(--dsw-alias-label-tertiary);",
        "}",
        /* ---- 强调色 ---- */
        root + " .cx-settings-accents {",
        "  display: flex;",
        "  flex-wrap: wrap;",
        "  gap: 8px;",
        "}",
        root + " .cx-settings-accent {",
        "  display: inline-flex;",
        "  align-items: center;",
        "  gap: 7px;",
        "  height: 30px;",
        "  padding: 0 11px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: 999px;",
        "  background: var(--dsw-alias-bg-layer-1);",
        "  color: var(--dsw-alias-label-secondary);",
        "  font: inherit;",
        "  font-size: 12px;",
        "  cursor: pointer;",
        "}",
        root + " .cx-settings-accent:hover:not(:disabled) { border-color: var(--dsw-alias-border-l4); }",
        root + " .cx-settings-accent:disabled { opacity: 0.45; cursor: default; }",
        root + " .cx-settings-accent.is-on {",
        "  border-color: var(--dsw-alias-state-business-primary);",
        "  color: var(--dsw-alias-label-primary);",
        "  background: var(--dsw-alias-state-business-tertiary);",
        "}",
        root + " .cx-settings-accent-dot {",
        "  width: 11px;",
        "  height: 11px;",
        "  border-radius: 50%;",
        "}",
        /* ---- 预览卡 ---- */
        root + " .cx-settings-preview-window {",
        "  display: grid;",
        "  grid-template-columns: 42px minmax(0, 1fr);",
        "  margin-top: 12px;",
        "  border: 1px solid var(--dsw-alias-border-l1);",
        "  border-radius: var(--dsw-radius-md);",
        "  overflow: hidden;",
        "  background: var(--dsw-alias-bg-base);",
        "}",
        root + " .cx-settings-preview-rail {",
        "  display: flex;",
        "  flex-direction: column;",
        "  align-items: center;",
        "  gap: 9px;",
        "  padding: 10px 0;",
        "  background: var(--dsw-specific-sidebar-fill);",
        "  border-right: 1px solid var(--dsw-alias-border-l1);",
        "}",
        root + " .cx-settings-preview-logo {",
        "  width: 20px;",
        "  height: 20px;",
        "  border-radius: 6px;",
        "  background: var(--dsw-alias-state-business-primary);",
        "  object-fit: contain;",
        "}",
        root + " .cx-settings-preview-chip {",
        "  width: 20px;",
        "  height: 20px;",
        "  border-radius: 6px;",
        "  background: var(--dsw-alias-bg-layer-3);",
        "}",
        root + " .cx-settings-preview-chip.is-accent { background: var(--dsw-alias-state-business-tertiary); }",
        root + " .cx-settings-preview-main {",
        "  " + OWN_VARS.previewPad + ": 12px;",
        "  " + OWN_VARS.previewGap + ": 8px;",
        "  display: flex;",
        "  flex-direction: column;",
        "  gap: var(" + OWN_VARS.previewGap + ");",
        "  padding: var(" + OWN_VARS.previewPad + ");",
        "  min-width: 0;",
        "}",
        root + " .cx-settings-preview-title {",
        "  font-size: 12px;",
        "  line-height: 17px;",
        "  font-weight: 600;",
        "  color: var(--dsw-alias-label-primary);",
        "}",
        root + " .cx-settings-preview-msg {",
        "  max-width: 82%;",
        "  padding: 6px 9px;",
        "  border-radius: 9px;",
        "  font-size: 12px;",
        "  line-height: 18px;",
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
        "  padding: 7px 9px;",
        "  border-radius: 8px;",
        "  background: var(--dsw-alias-bg-layer-3);",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-family: var(--dsh-font-family-code, var(--ds-font-family-code, var(--dsw-font-family)));",
        "  font-size: 11px;",
        "  line-height: 17px;",
        "  white-space: nowrap;",
        "  overflow: hidden;",
        "  text-overflow: ellipsis;",
        "}",
        root + " .cx-settings-preview-composer {",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: space-between;",
        "  gap: 8px;",
        "  margin-top: 2px;",
        "  padding: 6px 8px;",
        "  border: 1px solid var(--dsw-alias-border-l2);",
        "  border-radius: 10px;",
        "  background: var(--dsw-alias-bg-layer-1);",
        "}",
        root + " .cx-settings-preview-placeholder {",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12px;",
        "}",
        root + " .cx-settings-preview-send {",
        "  flex: none;",
        "  width: 20px;",
        "  height: 20px;",
        "  border-radius: 6px;",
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
        root + " .cx-settings-footer {",
        "  display: flex;",
        "  align-items: center;",
        "  justify-content: space-between;",
        "  gap: 12px;",
        "  flex-wrap: wrap;",
        "  padding: 2px 2px 0;",
        "}",
        root + " .cx-settings-footer-note {",
        "  margin: 0;",
        "  color: var(--dsw-alias-label-tertiary);",
        "  font-size: 12px;",
        "  line-height: 18px;",
        "}",
        root + "-summary {",
        "  color: var(--dsw-alias-label-secondary);",
        "  font-size: 13px;",
        "}",
        /* ---- 紧凑密度（偏好开关） ---- */
        'body[data-cx-density="compact"] ' + root + " .cx-settings-card { padding: 12px 14px 14px; }",
        'body[data-cx-density="compact"] ' + root + " .cx-settings-field { gap: 6px; margin-top: 12px; }",
        'body[data-cx-density="compact"] ' + root + " .cx-settings-panel { gap: 10px; }",
        'body[data-cx-density="compact"] ' + root + " .cx-settings-preview-main { " + OWN_VARS.previewPad + ": 9px; " + OWN_VARS.previewGap + ": 5px; }",
        /* ---- 窄容器：标签保持横排（可横向滚动），单列内容 ---- */
        "@container (max-width: 720px) {",
        "  " + root + " .cx-settings-tab { padding: 0 10px; gap: 6px; }",
        "  " + root + " .cx-settings-tab.has-dirty { padding-right: 17px; }",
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
    var APPEARANCE_VERSION = 2;
    var APPEARANCE_DEFAULTS = Object.freeze({
      logo: null,
      textFont: "",
      codeFont: "",
      textSize: null,
      codeSize: null,
      palette: "paper",
      accent: "coral",
      density: "comfortable",
      width: "auto",
      radius: "standard",
      motion: "full",
      contrast: "standard",
      flyoutDots: true,
      grabber: true
    });
    var PALETTE_IDS = Object.freeze(["paper", "graphite", "slate", "sage", "indigo", "native"]);
    var ACCENT_IDS = Object.freeze(["coral", "indigo", "teal", "amber"]);
    var DENSITY_IDS = Object.freeze(["comfortable", "compact"]);
    var WIDTH_IDS = Object.freeze(["auto", "narrow", "wide"]);
    var RADIUS_IDS = Object.freeze(["standard", "sharp", "soft"]);
    var MOTION_IDS = Object.freeze(["full", "reduced"]);
    var CONTRAST_IDS = Object.freeze(["standard", "enhanced"]);
    var WIDTH_SPECS = Object.freeze({ auto: null, narrow: 760, wide: 920 });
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
        codeSize: normalizeSize(source.codeSize, "code"),
        palette: normalizeEnum(source.palette, PALETTE_IDS, "palette"),
        accent: normalizeEnum(source.accent, ACCENT_IDS, "accent"),
        density: normalizeEnum(source.density, DENSITY_IDS, "density"),
        width: normalizeEnum(source.width, WIDTH_IDS, "width"),
        radius: normalizeEnum(source.radius, RADIUS_IDS, "radius"),
        motion: normalizeEnum(source.motion, MOTION_IDS, "motion"),
        contrast: normalizeEnum(source.contrast, CONTRAST_IDS, "contrast"),
        flyoutDots: normalizeBoolean(source.flyoutDots, true),
        grabber: normalizeBoolean(source.grabber, true)
      });
    }
    __name(normalizeAppearance, "normalizeAppearance");
    function sameAppearance(left, right) {
      if (left === right) return true;
      if (left === null || right === null || typeof left !== "object" || typeof right !== "object") return false;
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
    function appearanceLayerCss(values) {
      const body = [];
      if (values.textFont) body.push(`  --dsh-font-family-text: ${values.textFont} !important;`);
      if (values.codeFont) body.push(`  --dsh-font-family-code: ${values.codeFont} !important;`);
      if (values.textSize !== null) body.push(`  --dsh-content-font-size: ${values.textSize}px !important;`);
      if (values.codeSize !== null) body.push(`  --dsh-code-font-size: ${values.codeSize}px !important;`);
      const widthPx = WIDTH_SPECS[values.width];
      if (typeof widthPx === "number") body.push(`  --dsh-chat-user-width: ${widthPx}px !important;`);
      const radius = RADIUS_SCALES[values.radius];
      if (radius) {
        for (const [key, px] of Object.entries(radius)) body.push(`  --dsw-radius-${key}: ${px}px !important;`);
      }
      if (body.length === 0) return "/* @ziyingzhishang/dsh-codex-style appearance layer (empty) */";
      return ["/* @ziyingzhishang/dsh-codex-style appearance layer */", "body {", ...body, "}"].join("\n");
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
      if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return { ok: false, error: "shape" };
      const body = "value" in raw && raw.value !== null && typeof raw.value === "object" ? raw.value : raw;
      if (body === null || typeof body !== "object" || Array.isArray(body)) return { ok: false, error: "shape" };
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
    var UI_ATTRS = Object.freeze({
      density: "data-cx-density",
      motion: "data-cx-motion",
      grabber: "data-cx-grabber",
      flyoutDots: "data-cx-flyout-dots"
    });
    function toAttrs(values) {
      return {
        density: values.density === "compact" ? "compact" : null,
        motion: values.motion === "reduced" ? "reduced" : null,
        grabber: values.grabber === false ? "off" : null,
        flyoutDots: values.flyoutDots === false ? "off" : null
      };
    }
    __name(toAttrs, "toAttrs");
    function installUiAttributes(values) {
      const touched = /* @__PURE__ */ new Set();
      const apply = /* @__PURE__ */ __name((next) => {
        if (typeof document === "undefined" || document.body === null) return;
        const attrs = toAttrs(next);
        for (const [field, name] of Object.entries(UI_ATTRS)) {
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
      paper: { hue: BASE_HUE, chroma: 1, label: { zh: "\u7EB8\u5F20", en: "Paper" }, hint: { zh: "\u6696\u7C73\u7EB8\u611F\uFF08\u9ED8\u8BA4\uFF09", en: "Warm paper (default)" } },
      graphite: { hue: BASE_HUE, chroma: 0.08, label: { zh: "\u77F3\u58A8", en: "Graphite" }, hint: { zh: "\u4E2D\u6027\u65E0\u5F69\uFF0C\u4E13\u6CE8", en: "Neutral, distraction-free" } },
      slate: { hue: 250, chroma: 1.6, label: { zh: "\u9752\u7070", en: "Slate" }, hint: { zh: "\u51B7\u8C03\u84DD\u7070", en: "Cool blue-grey" } },
      sage: { hue: 150, chroma: 1.2, label: { zh: "\u82D4\u7EFF", en: "Sage" }, hint: { zh: "\u4F4E\u9971\u548C\u7EFF", en: "Muted green" } },
      indigo: { hue: 274, chroma: 1.3, label: { zh: "\u975B\u84DD", en: "Indigo" }, hint: { zh: "\u51B7\u84DD\u7D2B", en: "Cool indigo" } },
      native: { hue: null, chroma: null, label: { zh: "\u539F\u751F", en: "Native" }, hint: { zh: "\u5173\u95ED\u914D\u8272\u5C42\uFF0C\u56DE\u5BBF\u4E3B\u5916\u89C2", en: "Disable palette, use host look" } }
    };
    var ACCENTS = {
      coral: { h: 33.5, chroma: 1, dL: 0, label: { zh: "\u73CA\u745A", en: "Coral" } },
      indigo: { h: 268, chroma: 1, dL: -0.02, label: { zh: "\u975B\u84DD", en: "Indigo" } },
      teal: { h: 196, chroma: 0.92, dL: -0.03, label: { zh: "\u9752\u7EFF", en: "Teal" } },
      amber: { h: 62, chroma: 1, dL: -0.02, label: { zh: "\u7425\u73C0", en: "Amber" } }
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
    var DEFAULT_APPEARANCE_THEME = Object.freeze({ palette: "paper", accent: "coral", contrast: "standard" });
    function isDefaultTheme(theme) {
      return theme !== null && typeof theme === "object" && theme.palette === "paper" && theme.accent === "coral" && theme.contrast === "standard";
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
      const accent = theme.accent === "native" ? NATIVE_ACCENT : ACCENTS[theme.accent] || ACCENTS.coral;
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
      }
      if (theme.contrast === "enhanced") {
        if (CONTRAST_TEXT_TOKENS.has(name)) L = awayFrom(L, bgL)(0.05);
        else if (CONTRAST_BORDER_TOKENS.has(name)) L = awayFrom(L, bgL)(0.035);
      }
      return fromOklch({ L, C, h }, lch.a);
    }
    __name(transformToken, "transformToken");
    function buildTokenLayer(theme) {
      const settings = {
        palette: theme && typeof theme.palette === "string" ? theme.palette : DEFAULT_APPEARANCE_THEME.palette,
        accent: theme && typeof theme.accent === "string" ? theme.accent : DEFAULT_APPEARANCE_THEME.accent,
        contrast: theme && typeof theme.contrast === "string" ? theme.contrast : DEFAULT_APPEARANCE_THEME.contrast
      };
      if (settings.palette === "native") return buildNativeLayer();
      if (isDefaultTheme(settings)) return TOKENS;
      const bgLight = toOklch(TOKENS["--dsw-alias-bg-base"].light);
      const bgDark = toOklch(TOKENS["--dsw-alias-bg-base"].dark);
      const out = {};
      for (const [name, pair] of Object.entries(TOKENS)) {
        out[name] = {
          light: transformToken(name, pair.light, "light", settings, bgLight === null ? 0.96 : bgLight.L),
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
        const key = values.palette + "|" + values.accent + "|" + values.contrast;
        if (key === lastKey) return;
        lastKey = key;
        const layer = buildTokenLayer({
          palette: values.palette,
          accent: values.accent,
          contrast: values.contrast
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
        navColor: "\u914D\u8272",
        navType: "\u6392\u7248",
        navInterface: "\u754C\u9762",
        navData: "\u6570\u636E",
        sectionColorTitle: "\u914D\u8272",
        sectionColorDesc: "\u6362\u6389\u9ED8\u8BA4\u7684\u6696\u7C73\u7EB8\u611F\uFF1A\u8C03\u8272\u677F\u53EA\u6539\u8868\u9762\u4E0E\u4E2D\u6027\u6587\u5B57\uFF0C\u8BED\u4E49\u8272\uFF08\u9519\u8BEF/\u6210\u529F/\u8B66\u544A\uFF09\u4E0D\u52A8\u3002",
        sectionTypeTitle: "\u6392\u7248",
        sectionTypeDesc: "\u5B57\u4F53\u3001\u5B57\u53F7\u3001\u6B63\u6587\u5217\u5BBD\u4E0E\u4FE1\u606F\u5BC6\u5EA6\u3002",
        sectionInterfaceTitle: "\u754C\u9762",
        sectionInterfaceDesc: "\u4FA7\u680F\u6807\u5FD7\u4E0E\u51E0\u4E2A\u7ED3\u6784\u5F00\u5173\uFF1B\u6539\u52A8\u5373\u65F6\u751F\u6548\u3002",
        sectionDataTitle: "\u6570\u636E",
        sectionDataDesc: "\u5907\u4EFD\u6216\u8FC1\u79FB\u672C\u673A\u7684\u5168\u90E8\u5916\u89C2\u8BBE\u7F6E\u3002",
        previewTitleLive: "\u5B9E\u65F6\u9884\u89C8",
        previewSubtitle: "\u4E0B\u9762\u7684\u6837\u5F20\u4F1A\u968F\u8BBE\u7F6E\u7ACB\u5373\u53D8\u5316",
        previewSidebar: "\u65B0\u4F1A\u8BDD",
        previewUser: "\u628A\u8FD9\u4E2A\u9875\u9762\u6362\u6210\u9752\u7070\u914D\u8272\uFF0C\u5BC6\u5EA6\u7D27\u51D1\u4E00\u70B9",
        previewAssistant: "\u597D\u7684\uFF0C\u5DF2\u5E94\u7528\uFF1A\u9752\u7070\u8868\u9762\u3001\u975B\u84DD\u5F3A\u8C03\u3001\u7D27\u51D1\u5BC6\u5EA6\u3002",
        modifiedCount: "\u5DF2\u6539 {count} \u9879",
        sectionReset: "\u672C\u533A\u6062\u590D\u9ED8\u8BA4",
        paletteLabel: "\u9875\u9762\u8272\u5F69",
        paletteDesc: "\u4EE5\u540C\u4E00\u5957 token \u4E3A\u57FA\u51C6\u5728 OKLCH \u7A7A\u95F4\u6D3E\u751F\uFF0C\u6D45\u6DF1\u53CC\u6A21\u5F0F\u81EA\u52A8\u540C\u6B65\uFF1B\u5BF9\u6BD4\u5EA6\u5728\u6D4B\u8BD5\u91CC\u9010\u5957\u65AD\u8A00\u3002",
        paletteNative: "\u539F\u751F",
        accentLabel: "\u5F3A\u8C03\u8272",
        accentDesc: "\u53EA\u9A71\u52A8\u9009\u4E2D\u6001\u3001\u94FE\u63A5\u3001\u53D1\u9001\u6309\u94AE\u4E0E\u72B6\u6001\u70B9\uFF0C\u4E0D\u52A8\u8868\u9762\u8272\u3002",
        contrastLabel: "\u5BF9\u6BD4\u5EA6",
        contrastStandard: "\u6807\u51C6\uFF08AA\uFF09",
        contrastEnhanced: "\u589E\u5F3A",
        contrastHint: "\u589E\u5F3A\u6863\u628A\u6B63\u6587\u4E0E\u63CF\u8FB9\u7684\u660E\u5EA6\u518D\u63A8\u5F00\u7EA6 5%\uFF0C\u9002\u5408\u5F3A\u5149\u6216\u4F4E\u89C6\u529B\u573A\u666F\u3002",
        nativeLimitedHint: "\u539F\u751F\u6A21\u5F0F\u5173\u95ED\u672C\u63D2\u4EF6\u914D\u8272\u5C42\uFF1A\u5F3A\u8C03\u8272\u4E0E\u5BF9\u6BD4\u5EA6\u589E\u5F3A\u4E0D\u518D\u751F\u6548\uFF0C\u5916\u89C2\u5B8C\u5168\u8DDF\u968F\u5BBF\u4E3B\u3002",
        densityLabel: "\u4FE1\u606F\u5BC6\u5EA6",
        densityComfortable: "\u8212\u5C55",
        densityCompact: "\u7D27\u51D1",
        densityHint: "\u5F71\u54CD\u63D2\u4EF6\u81EA\u7ED8\u8868\u9762\uFF08\u6700\u8FD1\u4F1A\u8BDD\u6D6E\u5C42\u3001\u8BBE\u7F6E\u9875\u3001\u8F93\u5165\u6846\u6808\u95F4\u8DDD\uFF09\uFF1B\u5BBF\u4E3B\u6B63\u6587\u6392\u7248\u4FDD\u6301\u4E0D\u53D8\u3002",
        widthLabel: "\u6B63\u6587\u5BBD\u5EA6",
        widthAuto: "\u9002\u5E94\u7A97\u53E3",
        widthNarrow: "\u7A84\uFF08760px\uFF09",
        widthWide: "\u5BBD\uFF08920px\uFF09",
        widthHint: "\u56FA\u5B9A\u6863\u4F1A\u9501\u4F4F\u6B63\u6587\u5217\u5BBD\uFF0C\u5BBF\u4E3B\u7684\u5BBD\u5EA6\u62D6\u52A8\u624B\u67C4\u5728\u8BE5\u6863\u4E0B\u4E0D\u518D\u751F\u6548\u3002",
        radiusLabel: "\u5706\u89D2",
        radiusStandard: "\u6807\u51C6",
        radiusSharp: "\u786C\u6717",
        radiusSoft: "\u67D4\u548C",
        radiusHint: "\u6309\u5BBF\u4E3B --dsw-radius-* \u516D\u6863\u523B\u5EA6\u6574\u4F53\u7F29\u653E\uFF084/8/12/16/20/28\uFF09\u3002",
        motionLabel: "\u52A8\u6548",
        motionFull: "\u6807\u51C6",
        motionReduced: "\u51CF\u5F31",
        motionHint: "\u51CF\u5F31\u6863\u628A\u8FC7\u6E21\u538B\u5230\u63A5\u8FD1\u77AC\u65F6\uFF1B\u7CFB\u7EDF\u5F00\u542F\u300C\u51CF\u5C11\u52A8\u6001\u6548\u679C\u300D\u65F6\u540C\u6837\u81EA\u52A8\u751F\u6548\u3002",
        flyoutDotsLabel: "\u4F1A\u8BDD\u6D6E\u5C42\u72B6\u6001\u70B9",
        flyoutDotsHint: "\u8FD0\u884C\u4E2D\u663E\u793A\u8109\u51B2\u70B9\uFF0C\u7ED3\u675F\u4F46\u672A\u6253\u5F00\u663E\u793A\u7EFF\u70B9\u3002",
        grabberLabel: "\u8F93\u5165\u6846\u6293\u624B",
        grabberHint: "\u60AC\u505C\u8F93\u5165\u6846\u4E0A\u6CBF\u65F6\u7684 64px \u6E10\u7EC6\u6293\u624B\uFF1B\u5173\u95ED\u540E\u4ECD\u53EF\u62D6\u62FD\u8C03\u9AD8\u3002",
        dataExport: "\u5BFC\u51FA\u914D\u7F6E",
        dataImport: "\u5BFC\u5165\u914D\u7F6E",
        dataImportHint: "\u5BFC\u51FA\u4E3A JSON \u6587\u4EF6\uFF08\u542B\u81EA\u5B9A\u4E49\u6807\u5FD7\uFF09\uFF0C\u53EF\u5728\u53E6\u4E00\u53F0\u8BBE\u5907\u5BFC\u5165\u3002",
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
        navColor: "Color",
        navType: "Type",
        navInterface: "Interface",
        navData: "Data",
        sectionColorTitle: "Color",
        sectionColorDesc: "Replace the default warm paper: palettes only shift surfaces and neutral text \u2014 semantic colors (error/success/warning) stay intact.",
        sectionTypeTitle: "Typography",
        sectionTypeDesc: "Fonts, sizes, transcript width, and information density.",
        sectionInterfaceTitle: "Interface",
        sectionInterfaceDesc: "Sidebar mark and a few structural switches; changes apply immediately.",
        sectionDataTitle: "Data",
        sectionDataDesc: "Back up or migrate all appearance settings on this device.",
        previewTitleLive: "Live preview",
        previewSubtitle: "The sample below follows every change immediately",
        previewSidebar: "New session",
        previewAssistant: "Applied: slate surfaces, indigo accent, compact density.",
        previewUser: "Switch this page to slate and tighten the density",
        modifiedCount: "{count} changed",
        sectionReset: "Reset section",
        paletteLabel: "Page color",
        paletteDesc: "Derived in OKLCH from one verified token set, light and dark stay in sync; contrast is asserted per palette in tests.",
        paletteNative: "Native",
        accentLabel: "Accent",
        accentDesc: "Drives selected states, links, send button and status dots only.",
        contrastLabel: "Contrast",
        contrastStandard: "Standard (AA)",
        contrastEnhanced: "Enhanced",
        contrastHint: "Enhanced pushes text and hairline lightness about 5% further apart \u2014 useful in bright light or low vision.",
        nativeLimitedHint: "Native mode turns the plugin palette layer off: accent and contrast boost are ignored and the look follows the host exactly.",
        densityLabel: "Density",
        densityComfortable: "Comfortable",
        densityCompact: "Compact",
        densityHint: "Affects plugin-drawn surfaces (recent-session flyout, settings page, composer stack gap); host transcript typography is untouched.",
        widthLabel: "Transcript width",
        widthAuto: "Fit window",
        widthNarrow: "Narrow (760px)",
        widthWide: "Wide (920px)",
        widthHint: "Fixed widths pin the transcript column; the host width handles do not apply in those modes.",
        radiusLabel: "Corners",
        radiusStandard: "Standard",
        radiusSharp: "Sharp",
        radiusSoft: "Soft",
        radiusHint: "Scales the six host --dsw-radius-* steps (4/8/12/16/20/28).",
        motionLabel: "Motion",
        motionFull: "Standard",
        motionReduced: "Reduced",
        motionHint: "Reduced collapses transitions to near-instant; the OS \u201Creduce motion\u201D preference applies automatically too.",
        flyoutDotsLabel: "Flyout status dots",
        flyoutDotsHint: "Pulsing dot while running, green dot for finished-but-unopened sessions.",
        grabberLabel: "Composer grabber",
        grabberHint: "The 64px tapered handle shown when hovering the composer's top edge; dragging still works when hidden.",
        dataExport: "Export settings",
        dataImport: "Import settings",
        dataImportHint: "Exports a JSON file (including a custom mark) that can be imported on another device.",
        importOk: "Settings imported",
        importErrorParse: "The file is not valid JSON",
        importErrorShape: "The file is not an appearance settings file",
        exportDone: "Exported",
        optionOn: "On",
        optionOff: "Off",
        widthLockedNote: "Fixed width modes ignore the host width drag handles.",
        summary: "Appearance: color, typography and interface preferences"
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
    var SECTIONS = [
      { id: "color", navKey: "navColor", titleKey: "sectionColorTitle", descKey: "sectionColorDesc", preview: true, fields: ["palette", "accent", "contrast"] },
      { id: "type", navKey: "navType", titleKey: "sectionTypeTitle", descKey: "sectionTypeDesc", preview: true, fields: ["textFont", "codeFont", "textSize", "codeSize", "width", "density"] },
      { id: "ui", navKey: "navInterface", titleKey: "sectionInterfaceTitle", descKey: "sectionInterfaceDesc", preview: true, fields: ["logo", "radius", "motion", "flyoutDots", "grabber"] },
      { id: "data", navKey: "navData", titleKey: "sectionDataTitle", descKey: "sectionDataDesc", preview: false, fields: [] }
    ];
    var NATIVE_SWATCH = {
      light: { bg: "#F4F4F3", card: "#FFFFFF", ink: "#1B1B1B", dim: "#6B6B6B", accent: "#4D6BFE" },
      dark: { bg: "#17181A", card: "#232426", ink: "#F2F2F2", dim: "#A0A0A0", accent: "#6E8BFF" }
    };
    var NAV_ICONS = {
      color: [
        "M8 2.2c-2.6 3.2-4 5.2-4 7a4 4 0 0 0 8 0c0-1.8-1.4-3.8-4-7z"
      ],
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
      function NavIcon({ id, size = 16 }) {
        return h("svg", {
          viewBox: "0 0 16 16",
          width: size,
          height: size,
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.4,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": true
        }, ...(NAV_ICONS[id] || []).map((d, index) => h("path", { key: index, d })));
      }
      __name(NavIcon, "NavIcon");
      function FontRow({ field, labelKey, listId }) {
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
      function Segmented({ label, hint, value, options: options2, onChange, wide, disabled }) {
        return h(
          "div",
          { className: "cx-settings-field" },
          h(
            "div",
            { className: "cx-settings-field-head" },
            h("span", { className: "cx-settings-label" }, label),
            hint ? h("span", { className: "cx-settings-hint" }, hint) : null
          ),
          h(
            "div",
            { className: "cx-settings-seg" + (wide ? " is-wide" : ""), role: "radiogroup", "aria-label": label },
            options2.map((option) => h("button", {
              key: option.value,
              type: "button",
              role: "radio",
              "aria-checked": value === option.value ? "true" : "false",
              "aria-disabled": disabled ? "true" : void 0,
              disabled: disabled === true,
              className: "cx-settings-seg-item" + (value === option.value ? " is-on" : ""),
              onClick: /* @__PURE__ */ __name(() => onChange(option.value), "onClick")
            }, option.label))
          )
        );
      }
      __name(Segmented, "Segmented");
      function Switch({ label, hint, checked, onChange }) {
        return h(
          "div",
          { className: "cx-settings-field cx-settings-field-inline" },
          h(
            "div",
            { className: "cx-settings-field-copy" },
            h("span", { className: "cx-settings-label" }, label),
            hint ? h("span", { className: "cx-settings-hint" }, hint) : null
          ),
          h("button", {
            type: "button",
            role: "switch",
            "aria-checked": checked ? "true" : "false",
            "aria-label": label,
            className: "cx-settings-switch" + (checked ? " is-on" : ""),
            onClick: /* @__PURE__ */ __name(() => onChange(!checked), "onClick")
          }, h("span", { className: "cx-settings-switch-knob", "aria-hidden": true }))
        );
      }
      __name(Switch, "Switch");
      function PalettePicker() {
        const snapshot = useAppearanceSnapshot();
        const values = snapshot.values;
        const accent = ACCENTS[values.accent] || ACCENTS.coral;
        const cards = PALETTE_IDS.map((id) => {
          const palette = PALETTES[id];
          let swatch;
          if (id === "native") {
            swatch = NATIVE_SWATCH;
          } else {
            const layer = buildTokenLayer({ palette: id, accent: values.accent, contrast: values.contrast });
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
              "aria-label": palette.label[localeKey()] || palette.label.zh,
              className: "cx-settings-palette" + (values.palette === id ? " is-on" : ""),
              onClick: /* @__PURE__ */ __name(() => store.update({ palette: id }), "onClick")
            },
            h(
              "span",
              { className: "cx-settings-palette-face" },
              ["light", "dark"].map((mode) => h(
                "span",
                {
                  key: mode,
                  className: "cx-settings-palette-half is-" + mode,
                  style: { background: swatch[mode].bg }
                },
                h(
                  "span",
                  { className: "cx-settings-palette-sheet", style: { background: swatch[mode].card } },
                  h("i", { className: "cx-settings-palette-line", style: { background: swatch[mode].ink } }),
                  h("i", { className: "cx-settings-palette-line is-dim", style: { background: swatch[mode].dim } })
                ),
                h("span", { className: "cx-settings-palette-dot", style: { background: swatch[mode].accent } })
              ))
            ),
            h("span", { className: "cx-settings-palette-label" }, palette.label[localeKey()] || palette.label.zh),
            h("span", { className: "cx-settings-palette-hint" }, palette.hint[localeKey()] || palette.hint.zh)
          );
        });
        return h(
          "div",
          { className: "cx-settings-field" },
          h(
            "div",
            { className: "cx-settings-field-head" },
            h("span", { className: "cx-settings-label" }, t("paletteLabel")),
            h("span", { className: "cx-settings-hint" }, t("paletteDesc"))
          ),
          h("div", { className: "cx-settings-palettes", role: "radiogroup", "aria-label": t("paletteLabel") }, ...cards)
        );
      }
      __name(PalettePicker, "PalettePicker");
      function localeKey() {
        try {
          const snapshot = typeof locale?.getSnapshot === "function" ? locale.getSnapshot() : null;
          const active = typeof snapshot?.active === "string" ? snapshot.active : "";
          return /^en\b/i.test(active) ? "en" : "zh";
        } catch (_error) {
          return "zh";
        }
      }
      __name(localeKey, "localeKey");
      function AccentPicker() {
        const snapshot = useAppearanceSnapshot();
        const values = snapshot.values;
        const disabled = values.palette === "native";
        const chips = ACCENT_IDS.map((id) => {
          const accent = ACCENTS[id];
          const layer = buildTokenLayer({ palette: values.palette === "native" ? "paper" : values.palette, accent: id, contrast: values.contrast });
          const dot = layer["--dsw-alias-state-business-primary"]?.light || "#E8583A";
          return h(
            "button",
            {
              key: id,
              type: "button",
              role: "radio",
              "aria-checked": values.accent === id ? "true" : "false",
              disabled,
              className: "cx-settings-accent" + (values.accent === id && !disabled ? " is-on" : ""),
              onClick: /* @__PURE__ */ __name(() => store.update({ accent: id }), "onClick")
            },
            h("span", { className: "cx-settings-accent-dot", style: { background: dot }, "aria-hidden": true }),
            h("span", null, accent.label[localeKey()] || accent.label.zh)
          );
        });
        return h(
          "div",
          { className: "cx-settings-field" },
          h(
            "div",
            { className: "cx-settings-field-head" },
            h("span", { className: "cx-settings-label" }, t("accentLabel")),
            h("span", { className: "cx-settings-hint" }, t("accentDesc"))
          ),
          h("div", { className: "cx-settings-accents", role: "radiogroup", "aria-label": t("accentLabel") }, ...chips)
        );
      }
      __name(AccentPicker, "AccentPicker");
      function PreviewCard() {
        const snapshot = useAppearanceSnapshot();
        const logo = snapshot.values.logo;
        return h(
          "section",
          { className: "cx-settings-card cx-settings-preview-card" },
          h(
            "div",
            { className: "cx-settings-card-head" },
            h(
              "div",
              null,
              h("h3", { className: "cx-settings-card-title" }, t("previewTitleLive")),
              h("p", { className: "cx-settings-card-desc" }, t("previewSubtitle"))
            )
          ),
          h(
            "div",
            { className: "cx-settings-preview-window", "aria-hidden": true },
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
              h("div", { className: "cx-settings-preview-msg is-assistant" }, t("previewAssistant")),
              h("div", { className: "cx-settings-preview-code" }, t("previewCode")),
              h(
                "div",
                { className: "cx-settings-preview-composer" },
                h("span", { className: "cx-settings-preview-placeholder" }, t("fontPlaceholder")),
                h("span", { className: "cx-settings-preview-send" })
              )
            )
          )
        );
      }
      __name(PreviewCard, "PreviewCard");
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
          "div",
          { className: "cx-settings-block" },
          h(
            "div",
            { className: "cx-settings-block-head" },
            h("h4", { className: "cx-settings-block-title" }, t("logoTitle")),
            h("p", { className: "cx-settings-block-desc" }, t("logoDesc"))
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
      function DataTools() {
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
          "div",
          { className: "cx-settings-block" },
          h(
            "div",
            { className: "cx-settings-block-head" },
            h("h4", { className: "cx-settings-block-title" }, t("navData")),
            h("p", { className: "cx-settings-block-desc" }, t("dataImportHint"))
          ),
          h(
            "div",
            { className: "cx-settings-actions" },
            h("button", { type: "button", className: "cx-settings-btn", onClick: download }, t("dataExport")),
            h("button", { type: "button", className: "cx-settings-btn", onClick: /* @__PURE__ */ __name(() => inputRef.current?.click(), "onClick") }, t("dataImport"))
          ),
          status ? h("p", { className: "cx-settings-note" + (statusKind === "error" ? " is-error" : ""), role: "status" }, status) : null,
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
      function SectionCard({ section, dirty, children }) {
        const title = t(section.titleKey);
        const body = children === void 0 ? [] : Array.isArray(children) ? children : [children];
        return h(
          "section",
          { className: "cx-settings-card", id: "cx-settings-" + section.id, "data-section": section.id },
          h(
            "div",
            { className: "cx-settings-card-head" },
            h(
              "div",
              null,
              h("h3", { className: "cx-settings-card-title" }, title),
              h("p", { className: "cx-settings-card-desc" }, t(section.descKey))
            ),
            h(
              "div",
              { className: "cx-settings-card-tools" },
              dirty > 0 ? h("span", { className: "cx-settings-badge" }, t("modifiedCount", { count: dirty })) : null,
              dirty > 0 ? h("button", {
                type: "button",
                className: "cx-settings-btn cx-settings-btn-ghost",
                onClick: /* @__PURE__ */ __name(() => {
                  const patch = {};
                  for (const field of section.fields) patch[field] = APPEARANCE_DEFAULTS[field];
                  store.update(patch);
                }, "onClick")
              }, t("sectionReset")) : null
            )
          ),
          ...body
        );
      }
      __name(SectionCard, "SectionCard");
      function AppearancePage() {
        const snapshot = useAppearanceSnapshot();
        useLocaleRevision();
        const values = snapshot.values;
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
          if (panel && typeof panel.scrollIntoView === "function") panel.scrollIntoView({ block: "start" });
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
        const colorSection = h(
          SectionCard,
          { key: "color", section: SECTIONS[0], dirty: dirtyOf(SECTIONS[0]) },
          h(PalettePicker),
          nativeMode ? h("p", { className: "cx-settings-note" }, t("nativeLimitedHint")) : null,
          h(AccentPicker),
          h(Segmented, {
            label: t("contrastLabel"),
            hint: t("contrastHint"),
            disabled: nativeMode,
            value: values.contrast,
            onChange: /* @__PURE__ */ __name((next) => store.update({ contrast: next }), "onChange"),
            options: CONTRAST_IDS.map((id) => ({ value: id, label: t(id === "standard" ? "contrastStandard" : "contrastEnhanced") }))
          })
        );
        const typeSection = h(
          SectionCard,
          { key: "type", section: SECTIONS[1], dirty: dirtyOf(SECTIONS[1]) },
          h(
            "datalist",
            { id: "cx-font-text-list" },
            FONT_PRESETS.text.map((preset) => h("option", { key: preset.value, value: preset.value }, preset.label))
          ),
          h(
            "datalist",
            { id: "cx-font-code-list" },
            FONT_PRESETS.code.map((preset) => h("option", { key: preset.value, value: preset.value }, preset.label))
          ),
          h(FontRow, { field: "textFont", labelKey: "textFontLabel", listId: "cx-font-text-list" }),
          h(FontRow, { field: "codeFont", labelKey: "codeFontLabel", listId: "cx-font-code-list" }),
          h(SizeRow, { role: "text", field: "textSize", labelKey: "sizeTextLabel" }),
          h(SizeRow, { role: "code", field: "codeSize", labelKey: "sizeCodeLabel" }),
          h(Segmented, {
            label: t("widthLabel"),
            hint: t("widthHint"),
            value: values.width,
            onChange: /* @__PURE__ */ __name((next) => store.update({ width: next }), "onChange"),
            options: WIDTH_IDS.map((id) => ({ value: id, label: t(id === "auto" ? "widthAuto" : id === "narrow" ? "widthNarrow" : "widthWide") }))
          }),
          h(Segmented, {
            label: t("densityLabel"),
            hint: t("densityHint"),
            value: values.density,
            onChange: /* @__PURE__ */ __name((next) => store.update({ density: next }), "onChange"),
            options: DENSITY_IDS.map((id) => ({ value: id, label: t(id === "comfortable" ? "densityComfortable" : "densityCompact") }))
          })
        );
        const uiSection = h(
          SectionCard,
          { key: "ui", section: SECTIONS[2], dirty: dirtyOf(SECTIONS[2]) },
          h(LogoCard),
          h(Segmented, {
            label: t("radiusLabel"),
            hint: t("radiusHint"),
            value: values.radius,
            onChange: /* @__PURE__ */ __name((next) => store.update({ radius: next }), "onChange"),
            options: RADIUS_IDS.map((id) => ({ value: id, label: t(id === "standard" ? "radiusStandard" : id === "sharp" ? "radiusSharp" : "radiusSoft") }))
          }),
          h(Segmented, {
            label: t("motionLabel"),
            hint: t("motionHint"),
            value: values.motion,
            onChange: /* @__PURE__ */ __name((next) => store.update({ motion: next }), "onChange"),
            options: MOTION_IDS.map((id) => ({ value: id, label: t(id === "full" ? "motionFull" : "motionReduced") }))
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
          { key: "data", section: SECTIONS[3], dirty: dirtyOf(SECTIONS[3]) },
          h(DataTools)
        );
        const panels = { color: colorSection, type: typeSection, ui: uiSection, data: dataSection };
        const current = SECTIONS.find((section) => section.id === active) ?? SECTIONS[0];
        return h(
          "div",
          { className: OWN.settings, "data-codex-settings": "" },
          h(
            "header",
            { className: "cx-settings-head" },
            h("h2", null, t("title")),
            h("p", { className: "cx-settings-intro" }, t("intro"))
          ),
          h(
            "div",
            { className: "cx-settings-tabs", role: "tablist", "aria-label": t("title"), ref: tabsRef },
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
            current.preview ? h(PreviewCard) : null,
            panels[current.id]
          ),
          snapshot.storageError ? h("p", { className: "cx-settings-note", role: "status" }, t("storageError")) : null,
          h(
            "footer",
            { className: "cx-settings-footer" },
            h("p", { className: "cx-settings-footer-note" }, t("footerNote")),
            h("button", {
              type: "button",
              className: "cx-settings-btn",
              disabled: dirtyTotal === 0,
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
      disposers.push(installThemeTokens(ctx, store));
      const layer = installAppearanceLayer(store.getSnapshot().values);
      disposers.push(() => layer.dispose());
      disposers.push(store.subscribe(() => layer.set(store.getSnapshot().values)));
      const chrome = installUiAttributes(store.getSnapshot().values);
      disposers.push(() => chrome.dispose());
      disposers.push(store.subscribe(() => chrome.set(store.getSnapshot().values)));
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
