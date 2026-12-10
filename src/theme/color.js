/* ==========================================================================
 * 颜色工具（纯函数，无 DOM）：sRGB ↔ OKLab/OKLCH、hex 解析/格式化、
 * WCAG 相对亮度与对比度、sRGB 色域钳制。
 *
 * 为什么用 OKLab：调色板派生需要在「保持明度、只换色相/彩度」的前提下
 * 批量变换 91 个 token。sRGB/HSL 的亮度不是感知亮度（同样 L 的蓝和绿看起来
 * 差很多），HSL 旋转色相会让同一套调色板在冷暖切换后对比度漂移；OKLab
 * 的 L 是感知明度，固定 L 旋转 H 能把「谁压谁」的关系整体保住。
 *
 * 算法来源（Björn Ottosson, 2020）：公共领域公式，无第三方依赖。
 * ========================================================================== */

/** 数字钳制。 */
function clamp01(x) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

/**
 * 解析 #RGB / #RRGGBB / #RRGGBBAA。
 * @param {string} hex 颜色文本。
 * @returns {{r: number, g: number, b: number, a: number} | null} 0..1 通道；非法输入 null。
 */
export function parseHex(hex) {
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

/** 通道 0..1 → 两位十六进制。 */
function hex2(x) {
  const n = Math.round(clamp01(x) * 255);
  return n.toString(16).padStart(2, "0").toUpperCase();
}

/**
 * 格式化回 #RRGGBB / #RRGGBBAA（保留原 alpha 语义：a=1 时不输出末两位）。
 * @param {{r: number, g: number, b: number, a?: number}} rgb 0..1 通道。
 * @returns {string} 颜色文本。
 */
export function formatHex(rgb) {
  const a = rgb.a === undefined ? 1 : rgb.a;
  const base = "#" + hex2(rgb.r) + hex2(rgb.g) + hex2(rgb.b);
  if (a >= 0.999) return base;
  return base + hex2(a);
}

/** sRGB 传输函数 → 线性光。 */
function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/** 线性光 → sRGB 传输函数。 */
function linearToSrgb(c) {
  return c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
}

/**
 * sRGB（0..1）→ OKLab。
 * @param {{r: number, g: number, b: number}} rgb sRGB 通道。
 * @returns {{L: number, a: number, b: number}} OKLab。
 */
export function rgbToOklab(rgb) {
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
    b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
  };
}

/**
 * OKLab → sRGB（未钳制，调用方按需判断是否出界）。
 * @param {{L: number, a: number, b: number}} lab OKLab。
 * @returns {{r: number, g: number, b: number}} sRGB 通道（可能超出 0..1）。
 */
export function oklabToRgb(lab) {
  const l_ = lab.L + 0.3963377774 * lab.a + 0.2158037573 * lab.b;
  const m_ = lab.L - 0.1055613458 * lab.a - 0.0638541728 * lab.b;
  const s_ = lab.L - 0.0894841775 * lab.a - 1.291485548 * lab.b;
  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;
  return {
    r: linearToSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    g: linearToSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    b: linearToSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  };
}

/** OKLab → OKLCH（h 单位为度，0..360）。 */
export function oklabToOklch(lab) {
  const C = Math.sqrt(lab.a * lab.a + lab.b * lab.b);
  let h = (Math.atan2(lab.b, lab.a) * 180) / Math.PI;
  if (h < 0) h += 360;
  return { L: lab.L, C, h };
}

/** OKLCH → OKLab。 */
export function oklchToOklab(lch) {
  const rad = (lch.h * Math.PI) / 180;
  return { L: lch.L, a: lch.C * Math.cos(rad), b: lch.C * Math.sin(rad) };
}

/**
 * 是否在 sRGB 色域内（容差 0.5/255，吸收浮点误差）。
 * @param {{L: number, a: number, b: number}} lab OKLab。
 * @returns {boolean} 在域内 true。
 */
export function inGamut(lab) {
  const rgb = oklabToRgb(lab);
  const eps = 0.5 / 255;
  return [rgb.r, rgb.g, rgb.b].every((c) => c >= -eps && c <= 1 + eps);
}

/**
 * 把 OKLCH 钳到 sRGB 内：先钳 L，再二分压低 C（色相不变）。
 * 这是「保色相、只降彩度」的标准做法，避免裁剪通道导致的色相漂移。
 * @param {{L: number, C: number, h: number}} lch OKLCH。
 * @returns {{L: number, C: number, h: number}} 域内 OKLCH。
 */
export function clampOklch(lch) {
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

/**
 * 解析颜色文本为 OKLCH + alpha。
 * @param {string} hex 颜色文本。
 * @returns {{L: number, C: number, h: number, a: number} | null} OKLCH；非法输入 null。
 */
export function toOklch(hex) {
  const rgb = parseHex(hex);
  if (rgb === null) return null;
  const lch = oklabToOklch(rgbToOklab(rgb));
  return { L: lch.L, C: lch.C, h: lch.h, a: rgb.a };
}

/**
 * OKLCH + alpha → 颜色文本（先钳色域）。
 * @param {{L: number, C: number, h: number}} lch OKLCH。
 * @param {number} [alpha] 透明度（0..1，缺省 1）。
 * @returns {string} #RRGGBB / #RRGGBBAA。
 */
export function fromOklch(lch, alpha) {
  const safe = clampOklch(lch);
  const rgb = oklabToRgb(oklchToOklab(safe));
  return formatHex({
    r: clamp01(rgb.r),
    g: clamp01(rgb.g),
    b: clamp01(rgb.b),
    a: alpha === undefined ? 1 : clamp01(alpha),
  });
}

/**
 * WCAG 相对亮度（sRGB，按 2.2 定义）。
 * @param {string} hex 颜色文本。
 * @returns {number} 相对亮度 0..1（非法输入按 0）。
 */
export function relativeLuminance(hex) {
  const rgb = parseHex(hex);
  if (rgb === null) return 0;
  const r = srgbToLinear(rgb.r);
  const g = srgbToLinear(rgb.g);
  const b = srgbToLinear(rgb.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * WCAG 2.x 对比度。alpha < 1 的颜色先与给定背景做「等效不透明」合成，
 * 否则半透明描边/悬停底色的对比度会被高估。
 * @param {string} fg 前景色。
 * @param {string} bg 背景色（须不透明，否则按白底处理）。
 * @returns {number} 对比度（1..21）。
 */
export function contrastRatio(fg, bg) {
  const f = parseHex(fg);
  const b = parseHex(bg);
  if (f === null || b === null) return 1;
  const bgOpaque = { r: b.r, g: b.g, b: b.b, a: 1 };
  const a = f.a === undefined ? 1 : f.a;
  const fgOpaque = {
    r: f.r * a + bgOpaque.r * (1 - a),
    g: f.g * a + bgOpaque.g * (1 - a),
    b: f.b * a + bgOpaque.b * (1 - a),
  };
  const l1 =
    0.2126 * srgbToLinear(fgOpaque.r) +
    0.7152 * srgbToLinear(fgOpaque.g) +
    0.0722 * srgbToLinear(fgOpaque.b);
  const l2 =
    0.2126 * srgbToLinear(bgOpaque.r) +
    0.7152 * srgbToLinear(bgOpaque.g) +
    0.0722 * srgbToLinear(bgOpaque.b);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}
