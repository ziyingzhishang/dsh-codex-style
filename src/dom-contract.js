/* ==========================================================================
 * 上游 DOM 契约（DSH 0.2.2 / 0.3.0-rc.3 / 0.3.0-rc.4 实测）—— 本插件引用的全部上游类名/选择器/键名
 * 的唯一出处（单一变更面）。
 *
 * 契约面共三张表，DSH 升级时同批维护：
 *  1. 本文件的类名/选择器/变量名（DOM 契约）；
 *  2. theme-tokens.js 的 --dsw-* 主题 token 键名（主题契约）；
 *  3. OWN / OWN_VARS / STORAGE_KEYS 自有命名空间（自有契约）。
 * 升级重构 DOM（类名哈希按源文件路径稳定、嵌套可变）时，只需要改对应表；
 * 布局 CSS（src/styles/*）与行为 JS（src/features/*）均从这里取值，
 * 任何选择器/变量名都不得在其它模块里手写字符串（smoke 契约断言把关）。
 * ========================================================================== */

/** 插件身份（主题覆盖层 origin 与 data-plugin 标记）。 */
export const SOURCE = "@ziyingzhishang/dsh-codex-style";

/**
 * CSS Module 哈希前缀兼容表：旧桌面前缀 → 官方 npm 客户端前缀。
 *
 * 实测（v1.15.10 发布前）：官方 npm 0.2.2-rc.5 起的客户端包已使用新前缀，
 * 0.3.0-rc.4 仍沿用；本机 0.3.0-rc.3 桌面 asar 内嵌的客户端构建却是旧前缀。
 * 两代前缀必须同时可用，不能按宿主版本号选边。声明式写法的类名经 hostTable()
 * 自动展开为 `:is(.旧前缀_suffix, .新前缀_suffix)`；`classList` 用法必须改为
 * `Element.matches(双前缀选择器)`，否则旧版正常、新版静默失效。
 * 升级宿主时先跑 `npm run audit:host -- <asar 或已解包 npm 包目录>` 确认这批
 * 映射（输入须含 dsh-client-ui-sidebar-right，否则右侧栏属性会被误报缺失）。
 * 若某个模块的 suffix 也改名，必须同时更新对应契约字段。
 */
export const HOST_CLASS_ALIASES = Object.freeze({
  kB3qhq: "hHd-Xa",
  xoYuoq: "IW6AQa",
  hjANda: "yHnPSG",
  _77Pn0W: "VOzbGW",
  "G-tjAW": "DOUpOa",
  sB3NaG: "Nqubda",
  ZITbJG: "xzv4MW",
  ijfCxa: "lcKema",
  JZLxKW: "uV2eYG",
  PIRFFq: "pI_x6G",
});

const HOST_CLASS_TOKEN = /\.(-?[_a-zA-Z][\w-]*)_([A-Za-z][\w-]*)/g;

/** 把字符串里出现的旧哈希类名就地扩成新旧两代的选择器并集。 */
function withHostAliases(selector) {
  return selector.replace(HOST_CLASS_TOKEN, (whole, prefix, suffix) => {
    const alias = HOST_CLASS_ALIASES[prefix];
    return alias ? `:is(.${prefix}_${suffix}, .${alias}_${suffix})` : whole;
  });
}

/**
 * 上游类名表统一经此冻结：消费方拿到的都是可直接用于 CSS / Element.matches 的选择器。
 * 返回值显式标注为 string：避免把选择器字面量交给 TS 的 DOM 类型收窄后误判成 never。
 * @param {Record<string, string>} entries
 * @returns {Readonly<Record<string, string>>}
 */
function hostTable(entries) {
  return Object.freeze(
    Object.fromEntries(Object.entries(entries).map(([key, value]) => [key, withHostAliases(value)]))
  );
}

/**
 * 侧栏（dsh-client-ui-sidebar）类名哈希前缀。
 * 注意：哈希按源文件路径稳定，DSH 升级只可能改嵌套结构，不可能在不改
 * 路径的前提下改类名；结构门控签名见 styles/rail.js。
 */
export const SIDEBAR = hostTable({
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
  settingsArea: ".kB3qhq_settingsArea",
});

/**
 * 仅官方 npm 新前缀世代的 SidebarRoot 选择器。
 *
 * 只用于声明「新宿主专属的布局常量」（例如 --cx-rail-delta）：这些数值随
 * 宿主真实 DOM 几何变化，不能对旧前缀桌面构建一并覆盖。门控与常规选择器
 * 仍使用上面的双前缀 SIDEBAR.root；此常量从同一 HOST_CLASS_ALIASES 派生，
 * 避免两处维护同一代哈希。
 */
export const SIDEBAR_CURRENT_ROOT = "." + HOST_CLASS_ALIASES["kB3qhq"] + "_root";

/**
 * 窗口 chrome 档（dsh-client-ui-sidebar · HeaderLeadingControls，挂在
 * AppFrame 的 shell.leading 座内，frame 的直接后代、不在 sidebar root 下）。
 * darwin 收起态宿主原生挂载：重开钮（[data-sidebar-opener]）+ New Session，
 * 座几何 = 放大图标右侧（AppFrame 自述 "traffic lights to x 68,
 * controls at x 88"）。
 */
export const LEADING = hostTable({
  controls: ".xoYuoq_controls",
  iconButton: ".xoYuoq_iconButton",
  opener: "[data-sidebar-opener]",
});

/** 账户区（hjANda）与设置壳（_77Pn0W）类名。 */
export const ACCOUNT = hostTable({
  trigger: ".hjANda_trigger",
  label: ".hjANda_label",
  avatar: ".hjANda_avatar",
  triggerRow: "._77Pn0W_triggerRow",
});

/**
 * 状态指示器：连接（ConnectionIndicator，web-frontend 壳导出）与桌面升级
 * （G-tjAW，settings-general）。两者都挂在账户行 _77Pn0W_triggerRow 之下
 * （settings-general 实测：triggerRow children = [设置触发器, 连接, 升级]）。
 *
 * 连接指示器**刻意不用构建哈希类名**（v1.10.6 修正的死选择器根因）：
 *  1. 它的两种状态 DOM 不同——断线/重连是 <button data-phase>，恢复态是
 *     <div role="status" aria-label>；单靠类名无法同时覆盖；
 *  2. 编译类名形如 _indicator_16cyo_1（文件哈希 + 序号），任何构建重排都会
 *     让整组规则静默失效。v1.10.5 的 `._16cyo_indicator` 在已安装 asar 中
 *     字节级 0 命中，导致宿主 ~110px 的连接文案 pill 塞进 56px 轨列被裁。
 * 故锚定**状态属性**（跨构建稳定），子节点按 aria-hidden 区分图标/文案。
 * 使用方务必以 triggerRow 直接子级收窄作用域（见 styles/rail.js）。
 */
export const INDICATOR = hostTable({
  connectionRoot: ":is([data-phase], [role='status'][aria-label])",
  connectionIcon: "span[aria-hidden='true']",
  connectionLabel: "span:not([aria-hidden])",
  updateRoot: ".G-tjAW_indicator",
  updateIcon: ".G-tjAW_icon",
  updateLabel: ".G-tjAW_indicator > span + span",
});

/** Cordis 插件面板按钮（sidebar.footer.action 占位）。 */
export const CORDIS = hostTable({
  layer: ".sB3NaG_layer",
  footerButtons: ".sB3NaG_footerButtons",
  badge: ".sB3NaG_badge",
  badgeLabel: ".sB3NaG_badgeLabel",
  badgeCount: ".sB3NaG_badgeCount",
  hoverBadge: "[data-cordis-badge]",
});

/**
 * 消息区（MessageIconActions / ReasoningRow）——「常显」开关的作用对象
 * （styles/message-extras.js 消费）。
 *
 * 与其它上游类名同属第一契约面：命中的是**宿主已编译样式表里的真实类名**，
 * 哈希前缀随上游版本变，属签名门控策略的一部分（失配 ⇒ 规则自然失效 ⇒
 * 回退宿主默认外观，不报错、不阻断）。
 *
 * 层级关系（0.2.2 实测）：
 *  - MessageIconActions 操作栏 `.ZITbJG_actions` 内含 `.ZITbJG_action` 图标钮，
 *    clock === "end" 时尾部另有 `.ZITbJG_endInfo`；
 *  - ReasoningRow 摘要行 `.ijfCxa_summary` 被 `.ijfCxa_root:not([data-preview])`
 *    下的 display:none 关掉（仅流式中显示），分隔点 `.ijfCxa_separator` 同理。
 */
export const MESSAGE = hostTable({
  actionsBar: ".ZITbJG_actions",
  action: ".ZITbJG_action",
  reasoningRoot: ".ijfCxa_root",
  reasoningSummary: ".ijfCxa_summary",
  reasoningSeparator: ".ijfCxa_separator",
});

/** 输入框（InputBar）：卡片标记与内部滚动盒/输入区。 */
export const COMPOSER = hostTable({
  card: "[data-composer-card]",
  scroll: ".JZLxKW_scroll",
  input: ".JZLxKW_input",
});

/**
 * 会话区（dsh-client-ui-conversation · ConversationContent，0.2.2 实测）。
 * 对话根内联发布当前会话 id：`data-conversation-session={sessionId}`
 * （ConversationContent.tsx:195）。最近会话浮层用它标记"当前会话"行。
 */
export const CONVERSATION = Object.freeze({
  root: "[data-conversation-session]",
  sessionAttr: "data-conversation-session",
});

/**
 * 应用外框（dsh-client-ui-layout · AppFrame，0.2.2 编译哈希实测）。
 * 会话卡（styles/conversation-card.js）与两级侧栏（styles/sidebar-levels.js）
 * 的结构签名与作用对象。
 */
export const APPFRAME = hostTable({
  frame: ".PIRFFq_frame",
  sidebarCol: ".PIRFFq_sidebarCol",
  centerCol: ".PIRFFq_centerCol",
  mainPanel: ".PIRFFq_mainPanel",
  leadingSeat: ".PIRFFq_leadingSeat",
});

/**
 * 主面板（mainPanel）的面板态标记。
 * `data-global-panel` 由 AppFrame 渲染时内联发布：`panelId !== null`（打开了
 * 插件页 / 设置页等全局面板）时为 true，回到会话时为 undefined。本插件用它
 * 判定「面板 ⇄ 会话」这次开关（styles/panel-switch.js + features/panel-switch.js）。
 */
export const MAIN_PANEL = Object.freeze({
  globalPanel: "data-global-panel",
});

/**
 * AppFrame 状态属性（JS 内联发布；升级时同批核对 index.ts 的
 * data-sidebar-* / data-rightbar-* 发布点）。
 */
export const FRAME_ATTRS = Object.freeze({
  sidebarCollapsed: "[data-sidebar-collapsed]",
  sidebarDrawer: "[data-sidebar-drawer]",
  rightbarInstant: "[data-rightbar-instant]",
  animating: "[data-animating]",
  dragging: "[data-dragging]",
  rightbarFullscreen: "[data-rightbar-fullscreen]",
});

/** 右侧栏（dsh-client-ui-sidebar-right · SidebarRight）面板状态属性。 */
export const RIGHTBAR = Object.freeze({
  panelOpen: "[data-sidebar-right-open]",
});

/**
 * 上游 CSS 变量名（第二契约面：升级改名时与类名同批维护本表）。
 * 消费方：styles/fonts.js（字体族）、styles/composer.js（字号偏移）。
 * 另：--dsw-alias-… 与 --dsw-specific-… 主题 token 键名以 theme-tokens.js
 * 为契约表（第三契约面），此处不重复。
 */
export const VARS = Object.freeze({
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
  frameTopClearance: "--dsh-frame-top-clearance",
});

/**
 * 自有 CSS 变量登记表（--cx-* 唯一出处；smoke 断言 src 内出现的全部
 * --cx-* 字面量都在此登记，防命名漂移）。
 */
export const OWN_VARS = Object.freeze({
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
  cardRadius: "--cx-card-radius",
});

/** 本插件自有的类名/属性（绝不与上游冲突，全部带 cx- 前缀）。 */
export const OWN = Object.freeze({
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
  brandImage: "cx-brand-image",
});

/**
 * 自有 body 属性登记表（`data-cx-*` 唯一出处）。
 *
 * 写入方只有 settings/apply.js（按设置值 set/removeAttribute），读取方是
 * 行为 JS 与样式层的 `body[data-cx-…]` 门控。两边都从这里取值，属性名改名
 * 时不会再出现「JS 写了 A、CSS 看 B」的静默失效（smoke 断言 src 内出现的
 * 全部 `data-cx-*` 字面量都在此登记，防命名漂移）。
 */
export const OWN_ATTRS = Object.freeze({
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
  selfcheck: "data-cx-selfcheck",
});

/**
 * 设置驱动属性子表 —— apply.js 按表循环 set/removeAttribute 的那 6 个。
 *
 * 必须与 OWN_ATTRS 分开：apply.js 是**按键循环写入**的，若直接迭代全表，
 * 行为 JS 自用的标记（如 flyout）会被当作设置项写成 "undefined"。子表只
 * 收「设置页有开关、值为 on/off/档位名」的属性。
 */
export const PREF_ATTRS = Object.freeze({
  density: OWN_ATTRS.density,
  motion: OWN_ATTRS.motion,
  grabber: OWN_ATTRS.grabber,
  flyoutDots: OWN_ATTRS.flyoutDots,
  ts: OWN_ATTRS.ts,
  digest: OWN_ATTRS.digest,
});

/**
 * localStorage 键（自有命名空间）。
 * composer-height 是**首槽（单输入框）历史键**——升级到多槽位后仍沿用，
 * 保证老用户拖出的高度无损迁移；槽位 n>1 见 composerHeightSlot 前缀。
 */
export const STORAGE_KEYS = Object.freeze({
  composerHeight: "cx-composer-height",
  /** 多卡片槽位键前缀：`<prefix><slot>`（CR-5，2026-11-27）。 */
  composerHeightSlot: "cx-composer-height-slot-",
  /** 外观设置（logo / 字体 / 字号；损坏或缺失即回默认，不阻断插件）。 */
  appearance: "cx-appearance-settings",
});
