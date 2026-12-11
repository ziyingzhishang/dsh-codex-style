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
import { APPFRAME, STORAGE_KEYS } from "../dom-contract.js";

/**
 * 归一后的外观设置值。
 * @typedef {{logo: {dataUrl: string, name: string}|null, textFont: string, codeFont: string, textSize: number|null, codeSize: number|null, palette: string, accent: string, accentCustom: string, density: string, width: string, lineHeight: string, radius: string, motion: string, contrast: string, temp: string, layered: string, rail: string, flyoutDots: boolean, grabber: boolean, ts: boolean, digest: boolean, previewOpen: boolean, uiLang: string}} AppearanceValues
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

/**
 * 设置结构版本。
 * v3：新增 previewOpen（外观页右栏预览的折叠状态）。存量记录里没有该字段
 * 即视为老用户，迁移时补 false 保持原纵向长页；全新记录走默认 true。
 * v4：新增 uiLang（界面语言覆盖："" = 跟随宿主 / en / zh / zh-HK / zh-TW）。
 * 缺失字段由 normalizeAppearance 补默认空串（跟随宿主），旧导出文件同样
 * 按归一规则兼容导入，无需单独迁移逻辑。
 */
export const APPEARANCE_VERSION = 4;

/** 默认值：全部「跟随宿主 / 既有外观」。 @type {AppearanceValues} */
export const APPEARANCE_DEFAULTS = Object.freeze({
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
  uiLang: "",
});

/* ---- 可选枚举（未知值一律回落默认，导入损坏数据不炸） ---- */
/**
 * 色板档位顺序即设置页卡片顺序：暖 → 中性 → 冷 → 绿 → 紫 → 原生。
 * native 永远在末位（它关闭配色层，语义上不是一种「颜色」）。
 * 8 档正好铺满 4×2 网格，无落单卡。
 */
/* 顺序对齐 settings-v4 原型：暖色 → 绿系 → 冷色 → 原生，两行 4 列正好按
    「护眼程度」由暖到冷走一遍。仅影响展示顺序，不影响取值与存储。 */
export const PALETTE_IDS = Object.freeze([
  "paper",
  "sepia",
  "sage",
  "mint",
  "slate",
  "graphite",
  "indigo",
  "native",
]);
export const ACCENT_IDS = Object.freeze(["coral", "indigo", "teal", "amber", "custom"]);
export const DENSITY_IDS = Object.freeze(["comfortable", "compact"]);
export const WIDTH_IDS = Object.freeze(["auto", "narrow", "wide"]);
export const LINE_HEIGHT_IDS = Object.freeze(["compact", "standard", "relaxed"]);
export const RADIUS_IDS = Object.freeze(["standard", "sharp", "soft"]);
export const MOTION_IDS = Object.freeze(["full", "reduced"]);
export const CONTRAST_IDS = Object.freeze(["standard", "enhanced"]);
export const TEMP_IDS = Object.freeze(["cool", "neutral", "warm"]);
export const LAYERED_IDS = Object.freeze(["1", "2", "3"]);
export const RAIL_IDS = Object.freeze(["compact", "standard", "wide"]);

/**
 * 界面语言档位（设置页「界面语言」行）。"" = 跟随宿主；其余强制覆盖插件
 * 全部界面文案（宿主 locale 服务无繁中，由插件词典补齐）。
 * 顺序即下拉排布：跟随宿主在前，英语次之，简中 → 繁港 → 繁台。
 */
export const LANG_IDS = Object.freeze(["", "en", "zh", "zh-HK", "zh-TW"]);

/**
 * 语言选项（UI 无关：选项名是语言本身的自称，不随当前界面语言翻译，
 * 保证「切到繁中后选项仍显示繁中自称」）。labelKey 项由设置页经 t()
 * 解析（「跟随宿主」需要随当前界面语言翻译）；label 项为字面量。
 */
export const LANG_OPTIONS = Object.freeze([
  Object.freeze({ id: "", labelKey: "langFollowHost" }),
  Object.freeze({ id: "en", label: "English" }),
  Object.freeze({ id: "zh", label: "\u7b80\u4f53\u4e2d\u6587" }),
  Object.freeze({ id: "zh-HK", label: "\u7e41\u9ad4\u4e2d\u6587\uff08\u6e2f\u6fb3\uff09" }),
  Object.freeze({ id: "zh-TW", label: "\u7e41\u9ad4\u4e2d\u6587\uff08\u53f0\u7063\uff09" }),
]);

/**
 * 阅读宽度档位 → 写入 --dsh-chat-user-width 的像素值（null = 不写，跟随宿主）。
 * 760/920 取自宿主 clamp(680, …, 920) 的可用区间中部与上限。
 */
export const WIDTH_SPECS = Object.freeze({ auto: null, narrow: 760, wide: 920 });

/**
 * 图标轨宽度档 → 写入 --cx-rail-w 的像素值（standard = 56px 即历史原生宽度）。
 *
 * 为什么 56 是 standard 而不是 compact：56px 是插件自 0.2.x 起就钉死的轨道
 * 宽度，也是全部几何回归锁（smoke/harness）的基线。把它设成默认档，意味着
 * 「用户没动过设置」时输出的 var 回落到 56px 与旧版逐像素一致；compact/wide
 * 才是新增自由度。rail.js / sidebar-levels.js 里全部 `56px` 已换成
 * `var(--cx-rail-w, 56px)`，变量缺失时自动退回基线值。
 */
export const RAIL_SPECS = Object.freeze({ compact: 48, standard: 56, wide: 64 });

/**
 * 行距档位 → 正文行高倍数（null = 不写声明，跟随宿主）。
 * 宿主没有暴露行高变量，这里是插件对会话正文段落的一次显式覆盖；
 * standard 保持 null，确保「默认就是原生排版」。
 */
export const LINE_HEIGHT_SPECS = Object.freeze({ compact: 1.45, standard: null, relaxed: 1.7 });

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

/**
 * 字体快捷选项（排版页下拉用；不是白名单，用户仍可在「自定义…」里写任意字体栈）。
 * label 为 { zh, en, zh-HK, zh-TW } 四语标签，随界面语言切换（形态与
 * theme/palette.js 对齐；键集由测试锁定，新增档位必须四语齐全）。
 */
export const FONT_PRESETS = Object.freeze({
  text: Object.freeze([
    {
      label: {
        zh: "系统无衬线",
        en: "System sans",
        "zh-HK": "\u7cfb\u7d71\u7121\u896f\u7dda",
        "zh-TW": "\u7cfb\u7d71\u7121\u896f\u7dda",
      },
      value: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif",
    },
    {
      label: {
        zh: "\u82f9\u65b9",
        en: "PingFang",
        "zh-HK": "\u860b\u65b9",
        "zh-TW": "\u860b\u65b9",
      },
      value: "'PingFang SC', -apple-system, sans-serif",
    },
    {
      label: {
        zh: "系统衬线",
        en: "System serif",
        "zh-HK": "\u7cfb\u7d71\u896f\u7dda",
        "zh-TW": "\u7cfb\u7d71\u896f\u7dda",
      },
      value: "'Songti SC', 'Noto Serif SC', Georgia, serif",
    },
    {
      label: {
        zh: "思源黑体",
        en: "Source Han Sans",
        "zh-HK": "\u601d\u6e90\u9ed1\u9ad4",
        "zh-TW": "\u601d\u6e90\u9ed1\u9ad4",
      },
      value: "'Source Han Sans SC', 'Noto Sans SC', -apple-system, sans-serif",
    },
    {
      label: { zh: "Inter", en: "Inter", "zh-HK": "Inter", "zh-TW": "Inter" },
      value: "Inter, -apple-system, 'PingFang SC', sans-serif",
    },
  ]),
  code: Object.freeze([
    {
      label: { zh: "SF Mono", en: "SF Mono", "zh-HK": "SF Mono", "zh-TW": "SF Mono" },
      value: "'SF Mono', Menlo, monospace",
    },
    {
      label: { zh: "Menlo", en: "Menlo", "zh-HK": "Menlo", "zh-TW": "Menlo" },
      value: "Menlo, monospace",
    },
    {
      label: {
        zh: "JetBrains Mono",
        en: "JetBrains Mono",
        "zh-HK": "JetBrains Mono",
        "zh-TW": "JetBrains Mono",
      },
      value: "'JetBrains Mono', 'SF Mono', monospace",
    },
    {
      label: {
        zh: "Fira Code",
        en: "Fira Code",
        "zh-HK": "Fira Code",
        "zh-TW": "Fira Code",
      },
      value: "'Fira Code', 'SF Mono', monospace",
    },
  ]),
});

/**
 * 排版预设（方向 B：预设优先）。
 *
 * 一个预设只调「正文字号 + 正文列宽」这一对阅读参数：字体与信息密度是
 * 另一类偏好（身份/密度），换预设时不清空它们，避免「选个字号把自定义
 * 字体丢了」。standard = 全跟随宿主（textSize null 即不写声明）。
 * 行距不在预设里：宿主没有暴露行高变量，插件不凭空覆写正文行高。
 */
export const TYPOGRAPHY_PRESETS = Object.freeze([
  Object.freeze({ id: "standard", textSize: null, width: "auto", lineHeight: "standard" }),
  Object.freeze({ id: "comfort", textSize: 15, width: "narrow", lineHeight: "relaxed" }),
  Object.freeze({ id: "compact", textSize: 13, width: "wide", lineHeight: "compact" }),
  Object.freeze({ id: "large", textSize: 17, width: "wide", lineHeight: "relaxed" }),
]);

/**
 * 当前值命中了哪个排版预设（只看正文字号、列宽与行距；字体与代码字号不参与）。
 * @param {AppearanceValues} values 归一设置。
 * @returns {string|null} 预设 id，或 null（自定义）。
 */
export function matchTypographyPreset(values) {
  const hit = TYPOGRAPHY_PRESETS.find(
    (preset) =>
      preset.textSize === values.textSize &&
      preset.width === values.width &&
      preset.lineHeight === values.lineHeight
  );
  return hit === undefined ? null : hit.id;
}

/**
 * 预设 → store.update 补丁（只含预设声明的两个字段）。
 * @param {string} id 预设 id（未知即 standard）。
 * @returns {{textSize: number|null, width: string, lineHeight: string}} 补丁。
 */
export function typographyPresetPatch(id) {
  const preset = TYPOGRAPHY_PRESETS.find((item) => item.id === id) ?? TYPOGRAPHY_PRESETS[0];
  return { textSize: preset.textSize, width: preset.width, lineHeight: preset.lineHeight };
}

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
  const safeName =
    typeof name === "string"
      ? name
          .replace(/[\u0000-\u001f\u007f]/g, "")
          .trim()
          .slice(0, LOGO_LIMITS.maxNameLength)
      : "";
  return { dataUrl, name: safeName };
}

/**
 * 归一完整设置对象（未知字段丢弃，缺失字段补默认）。
 * @param {unknown} raw 原始设置。
 * @returns {AppearanceValues} 归一结果。
 */
export function normalizeAppearance(raw) {
  const source =
    raw !== null && typeof raw === "object" ? /** @type {Record<string, unknown>} */ (raw) : {};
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
    uiLang: normalizeEnum(source.uiLang, LANG_IDS, "uiLang"),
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
  if (left === null || right === null || typeof left !== "object" || typeof right !== "object")
    return false;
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

/** 列宽档 → 样张气泡宽度占比（auto 即原型基线 88%）。 */
export const PREVIEW_MEASURE = Object.freeze({ auto: null, narrow: "76%", wide: "96%" });

/**
 * 设置 → 样张（设置页实时预览卡）的 CSS 变量映射。
 *
 * 为什么需要这一层：样张是手工搭的迷你会话，真机上生效的 `--dsh-content-font-size`、
 * `--dsw-radius-*`、`body[data-cx-ts]` 这些通道它一个都不消费，几何值全是写死的
 * px —— 于是排版页改字号、界面页改圆角、数据页开时间戳，样张都不动，看着像
 * 「改了设置却没生效」。这里按真机的同一套刻度（SIZE_SPECS / RADIUS_SCALES /
 * RAIL_SPECS / LINE_HEIGHT_SPECS）算出缩放比，交给样式层用 `var(变量, 原值)` 消费。
 *
 * 关键约定：**默认档一律不写变量**。样式层的回退值就是原型像素基线，所以
 * 「没动过设置」时样张与统一原型 settings-v4 逐像素一致（像素回归锁不放宽）。
 * @param {AppearanceValues} values 外观设置快照。
 * @returns {Record<string, string>} 可直接作为内联 style 的自定义属性。
 */
export function previewStyle(values) {
  /** @type {Record<string, string>} */
  const vars = {};
  const textScale = values.textSize === null ? 1 : values.textSize / SIZE_SPECS.text.fallback;
  const codeScale = values.codeSize === null ? 1 : values.codeSize / SIZE_SPECS.code.fallback;
  if (textScale !== 1) vars["--cx-pv-text-scale"] = String(Math.round(textScale * 1000) / 1000);
  if (codeScale !== 1) vars["--cx-pv-code-scale"] = String(Math.round(codeScale * 1000) / 1000);
  const lineHeight = LINE_HEIGHT_SPECS[values.lineHeight];
  if (typeof lineHeight === "number") vars["--cx-pv-line-height"] = String(lineHeight);
  const measure = PREVIEW_MEASURE[values.width];
  if (measure) vars["--cx-pv-measure"] = measure;
  /* 圆角：宿主 md 刻度是 12px，样张的 9/7/8/11 按同一比例缩放 —— 尖锐与柔和
     在样张上是同一条曲线，而不是另编一套数字。 */
  const radius = RADIUS_SCALES[values.radius];
  if (radius) {
    vars["--cx-pv-radius-lg"] = (11 * radius.md) / 12 + "px";
    vars["--cx-pv-radius-msg"] = (9 * radius.md) / 12 + "px";
    vars["--cx-pv-radius-md"] = (7 * radius.md) / 12 + "px";
    vars["--cx-pv-radius-sm"] = (8 * radius.md) / 12 + "px";
  }
  /* 图标轨：46px 是原型基线，按 rail 档相对 standard(56px) 等比缩放。 */
  const railPx = RAIL_SPECS[values.rail];
  if (values.rail !== "standard" && typeof railPx === "number") {
    vars["--cx-pv-rail-w"] = Math.round(((46 * railPx) / RAIL_SPECS.standard) * 10) / 10 + "px";
  }
  /* 时间戳：默认（悬停才显）保持 8.5px 三级灰；常显档提对比、放大半号。 */
  if (values.ts) {
    vars["--cx-pv-ts-color"] = "var(--dsw-alias-label-secondary)";
    vars["--cx-pv-ts-size"] = "9.5px";
  }
  return vars;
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
  if (values.textSize !== null)
    body.push(`  --dsh-content-font-size: ${values.textSize}px !important;`);
  if (values.codeSize !== null)
    body.push(`  --dsh-code-font-size: ${values.codeSize}px !important;`);
  const widthPx = WIDTH_SPECS[values.width];
  if (typeof widthPx === "number") body.push(`  --dsh-chat-user-width: ${widthPx}px !important;`);
  /* 图标轨宽度：只在非 standard 档显式声明 —— standard 正是 56px 历史基线，
     不写声明时 rail.js / sidebar-levels.js 的 var(--cx-rail-w, 56px) 回落到
     56px，与旧版逐像素一致（也能让用户看到「默认即原生」）。 */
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
    /* 行距没有宿主变量可覆盖，只落在会话主面板的正文块上；
       插件自己的设置页（data-codex-settings）显式排除，避免自伤。 */
    rules.push(
      [
        "@supports selector(:has(*)) {",
        `  ${APPFRAME.frame}:has(> ${APPFRAME.centerCol} > ${APPFRAME.mainPanel}) ${APPFRAME.mainPanel} :where(p, li, blockquote, dd):not([data-codex-settings] *) {`,
        `    line-height: ${lineHeight} !important;`,
        "  }",
        "}",
      ].join("\n")
    );
  }
  if (rules.length === 0) return "/* @ziyingzhishang/dsh-codex-style appearance layer (empty) */";
  return ["/* @ziyingzhishang/dsh-codex-style appearance layer */", ...rules].join("\n");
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
      const body = parsed?.value ?? parsed;
      values = normalizeAppearance(body);
      /* 存量用户（v2 及更早数据里没有 previewOpen 字段）保持他们熟悉的纵向长页：
       * 新布局的右栏预览对他们是一次「布局突变」，默认折叠、由他们自己展开。
       * 全新用户没有存量数据，走 APPEARANCE_DEFAULTS 的 previewOpen=true。 */
      if (body !== null && typeof body === "object" && !("previewOpen" in body)) {
        values = Object.freeze({ ...values, previewOpen: false });
      }
      if (parsed?.v !== undefined && parsed.v !== APPEARANCE_VERSION) {
        /* 旧版本结构：已按当前归一规则读取，下次写盘即迁移到当前版本 */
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
      storage.setItem(
        STORAGE_KEYS.appearance,
        JSON.stringify({ v: APPEARANCE_VERSION, value: values })
      );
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

/**
 * 十六进制色归一：只认 #RGB / #RRGGBB（大小写不敏感，统一成小写 #rrggbb）。
 * 其余（空串/非法字符/超长）一律回落空字符串 = 未启用自定义色。
 * 设置页的 hex 输入框复用同一份判定，保证「UI 说合法」≡「store 存得下」。
 * @param {unknown} value 原始值。
 * @returns {string} 归一后的 #rrggbb 或空字符串。
 */
export function normalizeHexColor(value) {
  if (typeof value !== "string") return "";
  const raw = value.trim();
  if (!/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(raw)) return "";
  const hex = raw.slice(1).toLowerCase();
  if (hex.length === 3) {
    return "#" + hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  return "#" + hex;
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
  if (raw === null || typeof raw !== "object" || Array.isArray(raw))
    return { ok: false, error: "shape" };
  const body =
    "value" in raw && raw.value !== null && typeof raw.value === "object" ? raw.value : raw;
  if (body === null || typeof body !== "object" || Array.isArray(body))
    return { ok: false, error: "shape" };
  return { ok: true, values: normalizeAppearance(body) };
}
