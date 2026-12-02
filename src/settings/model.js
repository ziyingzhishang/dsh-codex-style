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
 * @typedef {{logo: {dataUrl: string, name: string}|null, textFont: string, codeFont: string, textSize: number|null, codeSize: number|null}} AppearanceValues
 */

/**
 * store 句柄（组件与注入面消费）。
 * @typedef {{
 *   getSnapshot: () => Readonly<{values: AppearanceValues, storageError: boolean}>,
 *   subscribe: (listener: () => void) => () => void,
 *   update: (patch: Record<string, unknown>) => void,
 *   setLogo: (logo: {dataUrl: string, name: string}) => void,
 *   clearLogo: () => void,
 *   reset: () => void,
 * }} AppearanceStore
 */

/** 设置结构版本（未来迁移用；当前仅 v1）。 */
export const APPEARANCE_VERSION = 1;

/** 默认值：全部「跟随宿主」。 @type {AppearanceValues} */
export const APPEARANCE_DEFAULTS = Object.freeze({
  logo: null,
  textFont: "",
  codeFont: "",
  textSize: null,
  codeSize: null,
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
  });
}

/**
 * 两份设置是否等价（用于跳过多余的重绘/写盘）。
 * @param {AppearanceValues} left 左值。
 * @param {AppearanceValues} right 右值。
 * @returns {boolean} 是否等价。
 */
export function sameAppearance(left, right) {
  return left.textFont === right.textFont
    && left.codeFont === right.codeFont
    && left.textSize === right.textSize
    && left.codeSize === right.codeSize
    && left.logo?.dataUrl === right.logo?.dataUrl
    && left.logo?.name === right.logo?.name;
}

/**
 * 生成字体/字号覆盖层 CSS（纯函数，便于单测）。
 * 空值/默认值不产出声明，确保「跟随宿主」就是真的不干预。
 * @param {AppearanceValues} values 归一设置。
 * @returns {string} 完整样式表文本。
 */
export function appearanceLayerCss(values) {
  const lines = ["/* @local/codex-style appearance layer */", "body {"];
  if (values.textFont) lines.push(`  --dsh-font-family-text: ${values.textFont} !important;`);
  if (values.codeFont) lines.push(`  --dsh-font-family-code: ${values.codeFont} !important;`);
  if (values.textSize !== null) lines.push(`  --dsh-content-font-size: ${values.textSize}px !important;`);
  if (values.codeSize !== null) lines.push(`  --dsh-code-font-size: ${values.codeSize}px !important;`);
  lines.push("}");
  return lines.join("\n");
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
