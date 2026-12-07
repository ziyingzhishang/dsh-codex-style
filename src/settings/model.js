/* ==========================================================================
 * 外观设置数据层（纯逻辑 + 受控存储）。
 *
 * 设计边界：
 *  - 只保存「用户覆盖」：空字体 / null 字号表示跟随宿主，*不*复制宿主默认；
 *  - 写入 localStore 前先归一（normalize），损坏 JSON、越界字号、超长字体、
 *    伪造 logo 一律回落默认，绝不抛错阻断插件；
 *  - 存储不可用（隐私模式 / 配额）时保留内存态，快照里带 storageError，
 *    UI 明示「本次改动仅当前页面生效」，不静默丢失；
 *  - 本模块不碰 DOM（CSS 文本生成是纯函数），DOM 层见 apply.js。
 * ========================================================================== */
import { STORAGE_KEYS } from "../dom-contract.js";

/**
 * 归一后的外观设置值。
 * @typedef {{logo: {dataUrl: string, name: string}|null, textFont: string, codeFont: string, textSize: number|null, codeSize: number|null, palette: string, accent: string, density: string, width: string, radius: string, motion: string, contrast: string, flyoutDots: boolean, grabber: boolean}} AppearanceValues
 */

/**
 * store 句柄（组件与注入面消费）。
 * @typedef {{
 *   getSnapshot: () => Readonly<{values: AppearanceValues, storageError: boolean}>,
 *   subscribe: (listener: () => void) => () => void,
 *   update: (patch: Record<string, unknown>) => void,
 *   setLogo: (logo: {dataUrl: string, name: string}) => void,
 *   clearLogo: () => void,
 *   replace: (values: unknown) => void,
 *   reset: () => void,
 * }} AppearanceStore
 */

/** 设置结构版本（v2：配色/密度/宽度/圆角/动效/对比度/浮层点/抓手）。 */
export const APPEARANCE_VERSION = 2;

/** 默认值：全部「跟随宿主 / 既有外观」。 @type {AppearanceValues} */
export const APPEARANCE_DEFAULTS = Object.freeze({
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
  grabber: true,
});

/* ---- 可选枚举（未知值一律回落默认，导入损坏数据不炸） ---- */
export const PALETTE_IDS = Object.freeze(["paper", "graphite", "slate", "sage", "indigo", "native"]);
export const ACCENT_IDS = Object.freeze(["coral", "indigo", "teal", "amber"]);
export const DENSITY_IDS = Object.freeze(["comfortable", "compact"]);
export const WIDTH_IDS = Object.freeze(["auto", "narrow", "wide"]);
export const RADIUS_IDS = Object.freeze(["standard", "sharp", "soft"]);
export const MOTION_IDS = Object.freeze(["full", "reduced"]);
export const CONTRAST_IDS = Object.freeze(["standard", "enhanced"]);

/**
 * 阅读宽度档位 → 写入 --dsh-chat-user-width 的像素值（null = 不写，跟随宿主）。
 * 760/920 取自宿主 clamp(680, …, 920) 的可用区间中部与上限。
 */
export const WIDTH_SPECS = Object.freeze({ auto: null, narrow: 760, wide: 920 });

/**
 * 圆角档位 → --dsw-radius-* 覆盖值（null = 不写，跟随宿主 token）。
 * 宿主刻度：xs4 / sm8 / md12 / lg16 / xl20 / panel28。
 */
export const RADIUS_SCALES = Object.freeze({
  standard: null,
  sharp: Object.freeze({ xs: 2, sm: 4, md: 6, lg: 8, xl: 10, panel: 12 }),
  soft: Object.freeze({ xs: 6, sm: 10, md: 14, lg: 20, xl: 24, panel: 32 }),
});

/** 字号可选范围（与宿主外观设置同源：正文 10–22 / 代码 10–16）。 */
export const SIZE_SPECS = Object.freeze({
  text: Object.freeze({ min: 10, max: 22, fallback: 14 }),
  code: Object.freeze({ min: 10, max: 16, fallback: 11 }),
});

/** 字体建议（datalist 提示，并非白名单：用户可自由输入）。 */
export const FONT_PRESETS = Object.freeze({
  text: Object.freeze([
    { label: "系统无衬线", value: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif" },
    { label: "系统衬线", value: "'Songti SC', 'Noto Serif SC', Georgia, serif" },
    { label: "Inter", value: "Inter, -apple-system, 'PingFang SC', sans-serif" },
    { label: "苹方 / PingFang", value: "'PingFang SC', -apple-system, sans-serif" },
  ]),
  code: Object.freeze([
    { label: "SF Mono", value: "'SF Mono', Menlo, monospace" },
    { label: "Menlo", value: "Menlo, monospace" },
    { label: "JetBrains Mono", value: "'JetBrains Mono', 'SF Mono', monospace" },
    { label: "Fira Code", value: "'Fira Code', 'SF Mono', monospace" },
  ]),
});

/** logo 约束：上传原图 ≤2MB，处理结果 data URL ≤600KB。 */
export const LOGO_LIMITS = Object.freeze({
  maxBytes: 2 * 1024 * 1024,
  maxEdge: 256,
  maxDataUrlLength: 600 * 1024,
  maxNameLength: 120,
});

/** 字体值危险字符：分号/花括号/尖括号/反斜杠/控制字符会破坏 CSS 声明。 */
const FONT_FORBIDDEN = /[;{}<>\\\u0000-\u001f\u007f]/;

/**
 * 归一单个字体值。
 * @param {unknown} value 原始输入。
 * @returns {string} 安全字体栈；非法即空串（跟随宿主）。
 */
export function normalizeFont(value) {
  if (typeof value !== "string") return "";
  const trimmed = value.replace(/\s+/g, " ").trim().slice(0, 300);
  if (!trimmed) return "";
  if (FONT_FORBIDDEN.test(trimmed) || /url\(/i.test(trimmed)) return "";
  return trimmed;
}

/**
 * 归一字号：整数且落在区间内才保留，否则 null（跟随宿主）。
 * @param {unknown} value 原始输入。
 * @param {"text"|"code"} role 角色。
 * @returns {number|null} 归一后的 px 值。
 */
export function normalizeSize(value, role) {
  const spec = SIZE_SPECS[role];
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(number)) return null;
  if (number < spec.min || number > spec.max) return null;
  return number;
}

/**
 * 归一 logo 记录。
 * @param {unknown} value 原始值。
 * @returns {{dataUrl: string, name: string}|null} 合法 logo 记录或 null。
 */
export function normalizeLogo(value) {
  if (value === null || typeof value !== "object") return null;
  const { dataUrl, name } = /** @type {Record<string, unknown>} */ (value);
  if (typeof dataUrl !== "string" || !/^data:image\/[a-z0-9.+-]+[;,]/i.test(dataUrl)) return null;
  if (dataUrl.length > LOGO_LIMITS.maxDataUrlLength) return null;
  const safeName = typeof name === "string"
    ? name.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, LOGO_LIMITS.maxNameLength)
    : "";
  return { dataUrl, name: safeName };
}

/**
 * 归一完整设置对象（未知字段丢弃，缺失字段补默认）。
 * @param {unknown} raw 原始设置。
 * @returns {AppearanceValues} 归一结果。
 */
export function normalizeAppearance(raw) {
  const source = raw !== null && typeof raw === "object" ? /** @type {Record<string, unknown>} */ (raw) : {};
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
    grabber: normalizeBoolean(source.grabber, true),
  });
}

/**
 * 两份设置是否等价（用于跳过多余的重绘/写盘）。
 * @param {AppearanceValues} left 左值。
 * @param {AppearanceValues} right 右值。
 * @returns {boolean} 是否等价。
 */
export function sameAppearance(left, right) {
  if (left === right) return true;
  if (left === null || right === null || typeof left !== "object" || typeof right !== "object") return false;
  /* 逐字段比较：新增偏好（配色/密度/宽度/圆角/动效/对比度/开关）必须参与，
   * 否则「只改配色」会被判等而静默丢更新（2026-12-04 实渲发现）。 */
  return Object.keys(APPEARANCE_DEFAULTS).every((field) => {
    const a = left[field];
    const b = right[field];
    if (a !== null && b !== null && typeof a === "object" && typeof b === "object") {
      return JSON.stringify(a) === JSON.stringify(b);
    }
    return a === b;
  });
}

/**
 * 生成字体/字号覆盖层 CSS（纯函数，便于单测）。
 * 空值/默认值不产出声明，确保「跟随宿主」就是真的不干预。
 * @param {AppearanceValues} values 归一设置。
 * @returns {string} 完整样式表文本。
 */
export function appearanceLayerCss(values) {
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

/**
 * 读取任意 localStorage 键（异常/缺失一律视为空）。
 * @param {Storage|undefined} storage 存储对象。
 * @returns {string|null} 原始文本。
 */
function readRaw(storage) {
  if (storage === undefined) return null;
  try {
    return storage.getItem(STORAGE_KEYS.appearance);
  } catch (_error) {
    return null;
  }
}

/**
 * 创建外观设置 store。
 * @param {{storage?: Storage|undefined}} [options] 注入存储（测试可传内存实现）。
 * @returns {AppearanceStore} store 句柄。
 */
export function createAppearanceStore(options = {}) {
  const storage = options.storage;
  let storageError = false;
  /** @type {AppearanceValues} */
  let values = APPEARANCE_DEFAULTS;

  const stored = readRaw(storage);
  if (stored !== null) {
    try {
      const parsed = JSON.parse(stored);
      values = normalizeAppearance(parsed?.value ?? parsed);
      if (parsed?.v !== undefined && parsed.v !== APPEARANCE_VERSION) {
        /* 旧版本结构：已按当前归一规则读取，下次写盘即迁移到 v1 */
        storageError = false;
      }
    } catch (_error) {
      values = APPEARANCE_DEFAULTS;
    }
  }

  /** @type {Readonly<{values: AppearanceValues, storageError: boolean}>} */
  let snapshot = Object.freeze({ values, storageError });
  const listeners = new Set();

  /** 重新生成快照并广播。 */
  const publish = () => {
    snapshot = Object.freeze({ values, storageError });
    for (const listener of listeners) {
      try {
        listener();
      } catch (_error) {
        /* 单个订阅者抛错不得阻断其它订阅者 */
      }
    }
  };

  /** 写盘；失败只置 storageError 标记，不让 UI 崩溃。 */
  const persist = () => {
    if (storage === undefined) {
      storageError = true;
      return;
    }
    try {
      storage.setItem(STORAGE_KEYS.appearance, JSON.stringify({ v: APPEARANCE_VERSION, value: values }));
      storageError = false;
    } catch (_error) {
      storageError = true;
    }
  };

  return {
    getSnapshot: () => snapshot,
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
    },
  };
}

/**
 * 解析可用存储（浏览器隐私模式下访问 localStorage 本身也可能抛错）。
 * @returns {Storage|undefined} 可用存储或 undefined。
 */
export function safeStorage() {
  try {
    if (typeof localStorage === "undefined") return undefined;
    /* 只探「可访问性」：写入探测会在配额已满时把可用存储误判为不可用，
     * 真实写入失败由 persist() 按次报告（storageError）。 */
    localStorage.getItem(STORAGE_KEYS.appearance);
    return localStorage;
  } catch (_error) {
    return undefined;
  }
}

/** 枚举归一：命中白名单否则回落默认。 */
function normalizeEnum(value, ids, field) {
  return typeof value === "string" && ids.includes(value) ? value : APPEARANCE_DEFAULTS[field];
}

/** 布尔归一：只认 true/false，其余回落默认。 */
function normalizeBoolean(value, fallback) {
  return typeof value === "boolean" ? value : fallback;
}

/* ==========================================================================
 * 导入 / 导出
 *
 * 导出是完整设置快照（含 logo data URL），带版本号；导入只做归一，不信任
 * 任何字段——损坏 JSON、未知字段、伪造枚举全部回落默认。
 * ========================================================================== */

/**
 * 序列化外观设置为可下载的 JSON 文本。
 * @param {AppearanceValues} values 当前设置。
 * @returns {string} JSON 文本。
 */
export function serializeAppearance(values) {
  return JSON.stringify(
    { v: APPEARANCE_VERSION, kind: "codex-style/appearance", value: normalizeAppearance(values) },
    null,
    2
  );
}

/**
 * 解析导入文本。
 * @param {string} text 用户选择的文件内容。
 * @returns {{ok: true, values: AppearanceValues} | {ok: false, error: "parse" | "shape"}} 结果。
 */
export function parseAppearanceImport(text) {
  if (typeof text !== "string" || text.length > 4_000_000) return { ok: false, error: "shape" };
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
