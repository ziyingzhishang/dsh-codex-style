/* ==========================================================================
 * 上游 DOM 契约（DSH 0.2.2 实测）—— 本插件引用的全部上游类名/选择器/键名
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
export const SOURCE = "@local/codex-style";

/**
 * 侧栏（dsh-client-ui-sidebar）类名哈希前缀。
 * 注意：哈希按源文件路径稳定，DSH 升级只可能改嵌套结构，不可能在不改
 * 路径的前提下改类名；结构门控签名见 styles/rail.js。
 */
export const SIDEBAR = {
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
  settingsArea: ".kB3qhq_settingsArea",
};

/**
 * 窗口 chrome 档（dsh-client-ui-sidebar · HeaderLeadingControls，挂在
 * AppFrame 的 shell.leading 座内，frame 的直接后代、不在 sidebar root 下）。
 * darwin 收起态宿主原生挂载：重开钮（[data-sidebar-opener]）+ New Session，
 * 座几何 = 放大图标右侧（AppFrame 自述 "traffic lights to x 68,
 * controls at x 88"）。
 */
export const LEADING = {
  controls: ".xoYuoq_controls",
  iconButton: ".xoYuoq_iconButton",
  opener: "[data-sidebar-opener]",
};

/** 账户区（hjANda）与设置壳（_77Pn0W）类名。 */
export const ACCOUNT = {
  trigger: ".hjANda_trigger",
  label: ".hjANda_label",
  avatar: ".hjANda_avatar",
  triggerRow: "._77Pn0W_triggerRow",
};

/** 状态指示器：连接（_16cyo）与桌面升级（G-tjAW）。 */
export const INDICATOR = {
  connectionRoot: "._16cyo_indicator",
  connectionIcon: "._16cyo_icon",
  connectionLabel: "._16cyo_label",
  updateRoot: ".G-tjAW_indicator",
  updateIcon: ".G-tjAW_icon",
  updateLabel: ".G-tjAW_indicator > span + span",
};

/** Cordis 插件面板按钮（sidebar.footer.action 占位）。 */
export const CORDIS = {
  layer: ".sB3NaG_layer",
  footerButtons: ".sB3NaG_footerButtons",
  badge: ".sB3NaG_badge",
  badgeLabel: ".sB3NaG_badgeLabel",
  badgeCount: ".sB3NaG_badgeCount",
  hoverBadge: "[data-cordis-badge]",
};

/** 输入框（InputBar）：卡片标记与内部滚动盒/输入区。 */
export const COMPOSER = {
  card: "[data-composer-card]",
  scroll: ".JZLxKW_scroll",
  input: ".JZLxKW_input",
};

/**
 * 应用外框（dsh-client-ui-layout · AppFrame，0.2.2 编译哈希实测）。
 * 会话卡（styles/conversation-card.js）与两级侧栏（styles/sidebar-levels.js）
 * 的结构签名与作用对象。
 */
export const APPFRAME = {
  frame: ".PIRFFq_frame",
  sidebarCol: ".PIRFFq_sidebarCol",
  centerCol: ".PIRFFq_centerCol",
  mainPanel: ".PIRFFq_mainPanel",
  leadingSeat: ".PIRFFq_leadingSeat",
};

/**
 * 主面板（mainPanel）的面板态标记。
 * `data-global-panel` 由 AppFrame 渲染时内联发布：`panelId !== null`（打开了
 * 插件页 / 设置页等全局面板）时为 true，回到会话时为 undefined。本插件用它
 * 判定「面板 ⇄ 会话」这次开关（styles/panel-switch.js + features/panel-switch.js）。
 */
export const MAIN_PANEL = {
  globalPanel: "data-global-panel",
};

/**
 * AppFrame 状态属性（JS 内联发布；升级时同批核对 index.ts 的
 * data-sidebar-* / data-rightbar-* 发布点）。
 */
export const FRAME_ATTRS = {
  sidebarCollapsed: "[data-sidebar-collapsed]",
  sidebarDrawer: "[data-sidebar-drawer]",
  rightbarInstant: "[data-rightbar-instant]",
  animating: "[data-animating]",
  dragging: "[data-dragging]",
  rightbarFullscreen: "[data-rightbar-fullscreen]",
};

/** 右侧栏（dsh-client-ui-sidebar-right · SidebarRight）面板状态属性。 */
export const RIGHTBAR = {
  panelOpen: "[data-sidebar-right-open]",
};

/**
 * 上游 CSS 变量名（第二契约面：升级改名时与类名同批维护本表）。
 * 消费方：styles/fonts.js（字体族）、styles/composer.js（字号偏移）。
 * 另：--dsw-alias-… 与 --dsw-specific-… 主题 token 键名以 theme-tokens.js
 * 为契约表（第三契约面），此处不重复。
 */
export const VARS = {
  fontFamilyText: "--dsh-font-family-text",
  fontFamilyCode: "--dsh-font-family-code",
  fontFamilyTextDefault: "--dsh-font-family-text-default",
  fontFamilyCodeDefault: "--dsh-font-family-code-default",
  fontPreview: "--dsw-font",
  fontMonoPreview: "--dsw-font-mono",
  contentFontDelta: "--dsh-content-font-delta",
  frameTopClearance: "--dsh-frame-top-clearance",
};

/**
 * 自有 CSS 变量登记表（--cx-* 唯一出处；smoke 断言 src 内出现的全部
 * --cx-* 字面量都在此登记，防命名漂移）。
 */
export const OWN_VARS = {
  icon: "--cx-icon",
  iconDense: "--cx-icon-dense",
  fontText: "--cx-font-text",
  fontCode: "--cx-font-code",
  anchorPanelHover: "--cx-panel-hover",
  anchorAccountHover: "--cx-account-hover",
  railDelta: "--cx-rail-delta",
};

/** 本插件自有的类名/属性（绝不与上游冲突，全部带 cx- 前缀）。 */
export const OWN = {
  hot: "cx-composer-hot",
  dragging: "cx-composer-dragging",
  panelSwitch: "cx-panel-switch",
};

/** localStorage 键（自有命名空间）。 */
export const STORAGE_KEYS = {
  composerHeight: "cx-composer-height",
};
