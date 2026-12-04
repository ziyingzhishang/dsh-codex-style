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
  paper: { hue: BASE_HUE, chroma: 1, label: { zh: "纸张", en: "Paper" }, hint: { zh: "暖米纸感（默认）", en: "Warm paper (default)" } },
  graphite: { hue: BASE_HUE, chroma: 0.08, label: { zh: "石墨", en: "Graphite" }, hint: { zh: "中性无彩，专注", en: "Neutral, distraction-free" } },
  slate: { hue: 250, chroma: 1.6, label: { zh: "青灰", en: "Slate" }, hint: { zh: "冷调蓝灰", en: "Cool blue-grey" } },
  sage: { hue: 150, chroma: 1.2, label: { zh: "苔绿", en: "Sage" }, hint: { zh: "低饱和绿", en: "Muted green" } },
  indigo: { hue: 274, chroma: 1.3, label: { zh: "靛蓝", en: "Indigo" }, hint: { zh: "冷蓝紫", en: "Cool indigo" } },
  native: { hue: null, chroma: null, label: { zh: "原生", en: "Native" }, hint: { zh: "关闭配色层，回宿主外观", en: "Disable palette, use host look" } },
};

/**
 * 强调色调色板：只改色相（明度、彩度关系保留）。
 * 目标色相取自 M3 / Radix 的常用强调色相分布，避免相邻色相在深色模式下糊成一片。
 */
export const ACCENTS = {
  coral: { h: 33.5, chroma: 1, dL: 0, label: { zh: "珊瑚", en: "Coral" } },
  indigo: { h: 268, chroma: 1.0, dL: -0.02, label: { zh: "靛蓝", en: "Indigo" } },
  teal: { h: 196, chroma: 0.92, dL: -0.03, label: { zh: "青绿", en: "Teal" } },
  amber: { h: 62, chroma: 1.0, dL: -0.02, label: { zh: "琥珀", en: "Amber" } },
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

export const DEFAULT_APPEARANCE_THEME = Object.freeze({ palette: "paper", accent: "coral", contrast: "standard" });

/** 是否为「默认配色组合」——是则直接用原始 token，保证零回归。 */
export function isDefaultTheme(theme) {
  return (
    theme !== null &&
    typeof theme === "object" &&
    theme.palette === "paper" &&
    theme.accent === "coral" &&
    theme.contrast === "standard"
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
 * @param {{palette: string, accent: string, contrast: string}} theme 主题设置。
 * @param {number} bgL 该模式 bg-base 的 OKLab L。
 * @returns {string} 变换后的色值。
 */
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
  }

  if (theme.contrast === "enhanced") {
    if (CONTRAST_TEXT_TOKENS.has(name)) L = awayFrom(L, bgL)(0.05);
    else if (CONTRAST_BORDER_TOKENS.has(name)) L = awayFrom(L, bgL)(0.035);
  }

  return fromOklch({ L, C, h }, lch.a);
}

/**
 * 生成完整 token 层（与 theme-tokens.js 同形状：{light, dark}）。
 * @param {{palette?: string, accent?: string, contrast?: string}} [theme] 主题设置。
 * @returns {Record<string, {light: string, dark: string}>} token 层。
 */
export function buildTokenLayer(theme) {
  const settings = {
    palette: theme && typeof theme.palette === "string" ? theme.palette : DEFAULT_APPEARANCE_THEME.palette,
    accent: theme && typeof theme.accent === "string" ? theme.accent : DEFAULT_APPEARANCE_THEME.accent,
    contrast: theme && typeof theme.contrast === "string" ? theme.contrast : DEFAULT_APPEARANCE_THEME.contrast,
  };
  if (settings.palette === "native") return buildNativeLayer();
  if (isDefaultTheme(settings)) return TOKENS;

  const bgLight = toOklch(TOKENS["--dsw-alias-bg-base"].light);
  const bgDark = toOklch(TOKENS["--dsw-alias-bg-base"].dark);
  /** @type {Record<string, {light: string, dark: string}>} */
  const out = {};
  for (const [name, pair] of Object.entries(TOKENS)) {
    out[name] = {
      light: transformToken(name, pair.light, "light", settings, bgLight === null ? 0.96 : bgLight.L),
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
