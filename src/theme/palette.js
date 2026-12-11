/* ==========================================================================
 * 调色板派生（纯数据 + 纯函数）。
 *
 * 设计目标：不维护 4 套 × 91 个手写色值，而是以「纸张」这一套已验收的
 * 暖色 token 为基准，在 OKLCH 空间做**保明度**变换：
 *   - 表面/文字/描边（中性族）：色相整体旋转到目标色系，彩度按调色板缩放；
 *   - 强调族（品牌橙、链接、选中态、发送按钮）：只改色相，明度/彩度关系保留，
 *     保证「白字压强调色」的对比度在所有强调色下都不塌；
 *   - 语义族（错误红/成功绿/警告黄）：**不**参与变换——语义色跨主题必须稳定，
 *     否则用户会把「成功」读成别的意思；
 *   - 默认组合（纸张 + 珊瑚 + 标准对比）走 identity 快路径，逐字节沿用原值，
 *     保证既有外观零回归。
 * ========================================================================== */
import { TOKENS } from "../theme-tokens.js";
import { toOklch, fromOklch } from "./color.js";

/** 基准暖色系的平均色相（由 token 实测得到，见 2026-12-04 分析）。 */
const BASE_HUE = 90;

/**
 * 表面调色板。
 * - hue：目标中性族色相（相对基准旋转）；
 * - chroma：彩度缩放（0 = 全中性；>1 = 更明显的色味）；
 * - swatch：设置页色板卡片用的代表色（light 模式 bg-base 的派生结果由测试锁定，
 *   这里只给展示用的近似值，真实渲染以 token 层为准）。
 */
export const PALETTES = {
  paper: {
    hue: BASE_HUE,
    chroma: 1,
    label: { zh: "纸张", en: "Paper", "zh-HK": "紙張", "zh-TW": "紙張" },
    hint: { zh: "低蓝光", en: "Low blue light", "zh-HK": "低藍光", "zh-TW": "低藍光" },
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
    label: { zh: "琥珀纸", en: "Sepia", "zh-HK": "琥珀紙", "zh-TW": "琥珀紙" },
    hint: { zh: "最暖", en: "Warmest", "zh-HK": "最暖", "zh-TW": "最暖" },
  },
  /* 键序即设置页卡片排布（PALETTE_IDS 与之一致）：绿系两档紧跟暖系两档，
     再接冷蓝/中性，最后是「跟随 DSH」的原生档。 */
  sage: {
    hue: 150,
    chroma: 1.2,
    label: { zh: "苔绿", en: "Sage", "zh-HK": "苔綠", "zh-TW": "苔綠" },
    hint: { zh: "护眼绿", en: "Eye-ease", "zh-HK": "護眼綠", "zh-TW": "護眼綠" },
  },
  mint: {
    hue: 170,
    chroma: 1.15,
    label: { zh: "薄荷", en: "Mint", "zh-HK": "薄荷", "zh-TW": "薄荷" },
    hint: { zh: "清新", en: "Fresh", "zh-HK": "清新", "zh-TW": "清新" },
  },
  slate: {
    hue: 250,
    chroma: 1.6,
    label: { zh: "青灰", en: "Slate", "zh-HK": "青灰", "zh-TW": "青灰" },
    hint: { zh: "舒压", en: "Calming", "zh-HK": "舒壓", "zh-TW": "舒壓" },
  },
  graphite: {
    hue: BASE_HUE,
    chroma: 0.08,
    label: { zh: "石墨", en: "Graphite", "zh-HK": "石墨", "zh-TW": "石墨" },
    hint: { zh: "低对比", en: "Low contrast", "zh-HK": "低對比", "zh-TW": "低對比" },
  },
  indigo: {
    hue: 274,
    chroma: 1.3,
    label: { zh: "靛蓝", en: "Indigo", "zh-HK": "靛藍", "zh-TW": "靛藍" },
    hint: { zh: "深色友好", en: "Dark-friendly", "zh-HK": "深色友好", "zh-TW": "深色友好" },
  },
  native: {
    hue: null,
    chroma: null,
    label: { zh: "原生", en: "Native", "zh-HK": "原生", "zh-TW": "原生" },
    hint: { zh: "跟随 DSH", en: "Follows DSH", "zh-HK": "跟隨 DSH", "zh-TW": "跟隨 DSH" },
  },
};

/**
 * 强调色调色板：只改色相（明度、彩度关系保留）。
 * 目标色相取自 M3 / Radix 的常用强调色相分布，避免相邻色相在深色模式下糊成一片。
 */
export const ACCENTS = {
  coral: {
    h: 33.5,
    chroma: 1,
    dL: 0,
    label: { zh: "珊瑚", en: "Coral", "zh-HK": "珊瑚", "zh-TW": "珊瑚" },
  },
  indigo: {
    h: 268,
    chroma: 1.0,
    dL: -0.02,
    label: { zh: "靛蓝", en: "Indigo", "zh-HK": "靛藍", "zh-TW": "靛藍" },
  },
  teal: {
    h: 196,
    chroma: 0.92,
    dL: -0.03,
    label: { zh: "青绿", en: "Teal", "zh-HK": "青綠", "zh-TW": "青綠" },
  },
  amber: {
    h: 62,
    chroma: 1.0,
    dL: -0.02,
    label: { zh: "琥珀", en: "Amber", "zh-HK": "琥珀", "zh-TW": "琥珀" },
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
    label: { zh: "自定义", en: "Custom", "zh-HK": "自定義", "zh-TW": "自定義" },
  },
};

/** 强调族：色相跟随 accent 设置。 */
export const ACCENT_TOKENS = new Set([
  "--dsw-alias-state-business-primary",
  "--dsw-alias-state-business-tertiary",
  "--dsw-alias-interactive-bg-hover-accent",
  "--dsw-alias-button-info-fill",
  "--dsw-alias-button-info-hover",
  "--dsw-alias-label-deep-diving",
  "--dsw-alias-link",
  "--dsw-specific-sidebar-nav-item-active-accent",
  "--cx-flyout-accent",
  "--cx-flyout-dot",
]);

/** 宿主原生强调色（原生模式下浮层强调色跟宿主蓝，不跟用户选色）。 */
const NATIVE_ACCENT = { h: 258, chroma: 0.9, dL: -0.02 };

/**
 * 自定义强调色的「基准参照」：品牌强调色的实测原色。
 * 自定义档只取用户给的颜色**色相**，明度差/彩度倍率按「该色 ↔ 基准色」
 * 的 OKLCH 差值反推——保证白字压强调色的对比度契约同样成立。
 */
const CORAL_REF = "#E8583A";

/** 语义族：永远不随主题变换（错误/成功/警告/危险悬停）。 */
export const SEMANTIC_TOKENS = new Set([
  "--dsw-alias-state-error-primary",
  "--dsw-alias-state-error-secondary",
  "--dsw-alias-state-success-primary",
  "--dsw-alias-state-success-secondary",
  "--dsw-alias-state-success-tertiary",
  "--dsw-alias-state-warn-primary",
  "--dsw-alias-state-warn-secondary",
  "--dsw-alias-state-warn-tertiary",
  "--dsw-alias-state-warn-label",
  "--dsw-alias-interactive-bg-hover-danger",
]);

/** 「对比度增强」的下压/上提量（OKLab L，按 token 语义分组）。 */
export const CONTRAST_TEXT_TOKENS = new Set([
  "--dsw-alias-label-primary",
  "--dsw-alias-label-secondary",
  "--dsw-alias-label-tertiary",
  "--dsw-alias-label-caption",
  "--dsw-alias-brand-primary",
  "--dsw-alias-brand-text",
  "--dsw-alias-link",
  "--dsw-alias-label-deep-diving",
]);

/** 描边/分隔线：增强时把明度推离背景，让边界更清楚。 */
export const CONTRAST_BORDER_TOKENS = new Set([
  "--dsw-alias-border-l1",
  "--dsw-alias-border-l2",
  "--dsw-alias-border-l3",
  "--dsw-alias-border-l4",
  "--dsw-alias-settings-card-stroke",
]);

export const DEFAULT_APPEARANCE_THEME = Object.freeze({
  palette: "paper",
  accent: "coral",
  contrast: "standard",
  temp: "neutral",
  layered: "1",
});

/**
 * 背景温度：在中性族（表面/文字/描边）色相上做的微调（单位：度）。
 *
 * 只对**中性族**生效——强调族有自己的色相（accent），语义族跨主题稳定；
 * 若温度也去转它们，用户选「偏暖」会连带把成功绿变成橄榄黄。
 * 幅度刻意压得小（±6°）：温度是「体感倾向」而不是换配色，
 * 12° 以上就会与调色板本身的色相（如 40° 琥珀 / 250° 青灰）打架。
 */
const TEMP_SHIFT = { cool: -6, neutral: 0, warm: 6 };

/**
 * 侧栏分层：侧栏底色相对主区底色的明度差（OKLab L 的绝对值）。
 *
 * 1 层 = 侧栏几乎与主区同面（最扁平）；3 层 = 层次最分明。
 * 宿主本来给了 --dsw-specific-sidebar-fill 的差值，这里在它之上**再**推一步，
 * 但只推侧栏面（fill / tint / nav 项），不动 bg-base，避免整页发灰。
 */
const LAYER_DELTA = { 1: 0, 2: 0.018, 3: 0.036 };

/** 侧栏面 token：分层只作用于这一族。 */
const SIDEBAR_SURFACE_TOKENS = new Set([
  "--dsw-specific-sidebar-fill",
  "--dsw-specific-sidebar-tint",
  "--dsw-specific-sidebar-nav-item-hover",
  "--dsw-specific-sidebar-nav-item-active",
  "--dsw-specific-sidebar-nav-item-active-accent",
  "--dsw-specific-sidebar-glass-fill",
  "--dsw-specific-sidebar-glass-hover",
]);

/** 是否为「默认配色组合」——是则直接用原始 token，保证零回归。 */
export function isDefaultTheme(theme) {
  return (
    theme !== null &&
    typeof theme === "object" &&
    theme.palette === "paper" &&
    theme.accent === "coral" &&
    theme.contrast === "standard" &&
    /* 缺省（旧调用方只传三项）按默认值算，保持 identity 快路径可达 */
    (theme.temp === undefined || theme.temp === "neutral") &&
    (theme.layered === undefined || theme.layered === "1")
  );
}

/**
 * 原生模式层：不覆盖任何宿主 alias（外观完全回到宿主），只保留插件自绘
 * 浮层需要的 7 个 --cx-* token——中性面 + 宿主蓝强调，避免浮层变成透明。
 * @returns {Record<string, {light: string, dark: string}>} 仅含插件自有 token。
 */
function buildNativeLayer() {
  /** @type {Record<string, {light: string, dark: string}>} */
  const out = {};
  const theme = { palette: "graphite", accent: "native", contrast: "standard" };
  for (const [name, pair] of Object.entries(TOKENS)) {
    if (!name.startsWith("--cx-")) continue;
    out[name] = {
      light: transformToken(name, pair.light, "light", theme, 0.96),
      dark: transformToken(name, pair.dark, "dark", theme, 0.21),
    };
  }
  return out;
}

/** 取 OKLab L 的符号方向：朝「远离背景」的方向移动。 */
function awayFrom(L, bgL) {
  const sign = L > bgL ? 1 : -1;
  return (delta) => L + sign * delta;
}

/**
 * 变换单个 token 值。
 * @param {string} name token 名。
 * @param {string} hex 原色值。
 * @param {"light" | "dark"} mode 模式。
 * @param {{palette: string, accent: string, accentCustom?: string, contrast: string, temp?: string, layered?: string}} theme 主题设置。
 * @param {number} bgL 该模式 bg-base 的 OKLab L。
 * @returns {string} 变换后的色值。
 */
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
    if (theme.accent !== "coral" && lch.C > 0.004) {
      h = accent.h;
      C = lch.C * accent.chroma;
      L = L + (accent.dL || 0);
    }
  } else if (palette.hue !== null) {
    if (theme.palette !== "paper") {
      h = lch.h - BASE_HUE + palette.hue;
      C = lch.C * palette.chroma;
    }
    /* 背景温度：只旋转中性族色相，不动彩度/明度（体感倾向，不是换配色）。 */
    const shift = TEMP_SHIFT[theme.temp];
    if (typeof shift === "number" && shift !== 0) h = h + shift;
  }

  /* 侧栏分层：只推侧栏面，远离主区底色（浅色更深、深色更浅，靠 awayFrom 取符号）。 */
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

/**
 * 取强调色参数（普通档取表，自定义档从 hex 反算）。
 *
 * 自定义色只取**色相**，明度差 dL 与彩度倍率按目标色与基准珊瑚的
 * OKLCH 差值反推——这样「白字压强调色」的对比度契约对自定义色同样成立，
 * 不会出现用户挑了个亮黄导致按钮白字糊掉。
 * @param {{accent: string, accentCustom?: string}} theme 主题设置。
 * @returns {{h: number, chroma: number, dL: number}} 强调色参数。
 */
function resolveAccent(theme) {
  if (theme.accent === "native") return NATIVE_ACCENT;
  if (theme.accent === "custom") {
    const lch = toOklch(theme.accentCustom || "");
    if (lch === null) return ACCENTS.coral;
    const base = toOklch(CORAL_REF);
    /* 彩度倍率夹在 0.75–1.35：保持原色的「浓淡感」，又不至于把浅色压成灰。 */
    const ratio = base !== null && base.C > 1e-4 ? lch.C / base.C : 1;
    return {
      h: lch.h,
      chroma: Math.min(1.35, Math.max(0.75, ratio)),
      dL: Math.max(-0.06, Math.min(0.06, lch.L - (base === null ? lch.L : base.L))),
    };
  }
  return ACCENTS[theme.accent] || ACCENTS.coral;
}

/**
 * 生成完整 token 层（与 theme-tokens.js 同形状：{light, dark}）。
 * @param {{palette?: string, accent?: string, accentCustom?: string, contrast?: string, temp?: string, layered?: string}} [theme] 主题设置。
 * @returns {Record<string, {light: string, dark: string}>} token 层。
 */
export function buildTokenLayer(theme) {
  const settings = {
    palette:
      theme && typeof theme.palette === "string" ? theme.palette : DEFAULT_APPEARANCE_THEME.palette,
    accent:
      theme && typeof theme.accent === "string" ? theme.accent : DEFAULT_APPEARANCE_THEME.accent,
    accentCustom: theme && typeof theme.accentCustom === "string" ? theme.accentCustom : "",
    contrast:
      theme && typeof theme.contrast === "string"
        ? theme.contrast
        : DEFAULT_APPEARANCE_THEME.contrast,
    temp: theme && typeof theme.temp === "string" ? theme.temp : DEFAULT_APPEARANCE_THEME.temp,
    layered:
      theme && typeof theme.layered === "string" ? theme.layered : DEFAULT_APPEARANCE_THEME.layered,
  };
  if (settings.palette === "native") return buildNativeLayer();
  /* 自定义强调色缺值时退回珊瑚（不产生"无强调色"的空窗）。 */
  if (settings.accent === "custom" && settings.accentCustom === "") settings.accent = "coral";
  if (isDefaultTheme(settings)) return TOKENS;

  const bgLight = toOklch(TOKENS["--dsw-alias-bg-base"].light);
  const bgDark = toOklch(TOKENS["--dsw-alias-bg-base"].dark);
  /** @type {Record<string, {light: string, dark: string}>} */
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
      dark: transformToken(name, pair.dark, "dark", settings, bgDark === null ? 0.21 : bgDark.L),
    };
  }
  return out;
}

/**
 * 对比度契约（测试与设置页徽标共用）。
 *
 * 每项：[token, 背景 token, 最低比值, 角色]。role=text 时标准模式取 AA，
 * enhanced 模式按 +0.5 增长；role=boundary 只要求可辨识（非文本对比）。
 */
export const CONTRAST_CONTRACT = [
  ["--dsw-alias-label-primary", "--dsw-alias-bg-base", 12, "text"],
  ["--dsw-alias-brand-primary", "--dsw-alias-bg-base", 12, "text"],
  ["--dsw-alias-label-secondary", "--dsw-alias-bg-base", 7, "text"],
  ["--dsw-alias-label-tertiary", "--dsw-alias-bg-base", 4.5, "text"],
  ["--dsw-alias-label-caption", "--dsw-alias-bg-base", 4.5, "text"],
  ["--dsw-alias-link", "--dsw-alias-bg-base", 4.5, "text"],
  ["--dsw-alias-label-primary-foreground", "--dsw-alias-state-business-primary", 3, "ui"],
  ["--dsw-alias-toast-label", "--dsw-alias-toast-bg", 4.5, "text"],
  ["--dsw-alias-tooltip-label", "--dsw-alias-tooltip-bg", 4.5, "text"],
  ["--dsw-alias-border-l2", "--dsw-alias-bg-base", 1.25, "boundary"],
  ["--dsw-alias-settings-card-stroke", "--dsw-alias-bg-base", 1.15, "boundary"],
];
