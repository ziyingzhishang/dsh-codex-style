/* ==========================================================================
 * i18n 核心：用户可见文案的单一出处。
 *
 * - detectLocale：统一检测链（宿主 locale 服务快照 → document.lang →
 *   zh-CN）。宿主 locale 服务在插件安装之后才写好 lang，因此任何"当前
 *   语言"都必须现取，不做安装期快照。
 * - localeKey：把 locale id 归一为词典键（en/zh/zh-HK/zh-TW），词典注册表
 *   按此取数。宿主 locale 服务只有 8 种语言（无繁中），繁中由本插件的
 *   「界面语言」设置项覆盖（见下方覆盖注册表）。未知 locale 回落 en，
 *   与宿主 dsh-client-locale 的残余回落哲学一致（FALLBACK_LOCALE='en'）。
 * - 覆盖注册表：设置页 store 的 uiLang 经 setLocaleOverride 写入；空串 =
 *   跟随宿主。resolveKey 是「宿主 locale + 用户覆盖」的唯一合流点，
 *   所有词典消费方（copy.js / session-flyout.js / ui.js）必须走它。
 * - makeTranslate：通用插值翻译工厂（{param} 占位；缺键回落 zh；
 *   任何服务缺失都 fail-safe，绝不 throw）。
 *
 * 消费方：settings/copy.js（设置页词典）、features/session-flyout.js
 * （浮层词典）等；新增界面文案一律进词典，禁止散写硬编码字面量
 * （门禁见 scripts/check-i18n.mjs）。
 * ========================================================================== */

/**
 * 检测当前 locale id。顺序：宿主 locale 服务快照 → document.lang →
 * zh-CN。不用 navigator.language：Node 测试进程与 webview 初装期都可能
 * 给出与界面不一致的值，检测链必须与宿主 locale 服务/文档 lang 同源。
 * @param {any} [locale] 宿主 locale 服务（可缺失）。
 * @returns {string} locale id（如 zh-CN / en）。
 */
export function detectLocale(locale) {
  try {
    const snapshot =
      typeof locale?.getSnapshot === "function" ? locale.getSnapshot() : locale?.getLocale?.();
    if (typeof snapshot?.active === "string" && snapshot.active) return snapshot.active;
  } catch (_error) {
    /* locale 服务不可用时回落到文档 lang */
  }
  if (typeof document !== "undefined" && typeof document.documentElement?.lang === "string") {
    return document.documentElement.lang;
  }
  return "zh-CN";
}

/**
 * 把 locale id 归一为词典键。规则（与 FLYOUT_COPY/COPY 的键集一致）：
 *   en*                → en
 *   zh* + hk           → zh-HK（繁体·港澳用字）
 *   zh* + tw/hant/mo   → zh-TW（繁体·台港以外繁体）
 *   其余 zh*              → zh（简体）
 *   未知 locale / 非字符串 → en（与宿主残余回落一致：宿主对未覆盖语言一律
 *                            回落英文，见 dsh-client-locale FALLBACK_LOCALE；
 *                            宿主设为 ja/de 等未覆盖语言的用户应拿到英文，
 *                            而非简体中文）
 * @param {unknown} active 当前 locale id（如 zh-CN / zh-Hant-TW / en）。
 * @returns {"zh"|"en"|"zh-HK"|"zh-TW"} 词典键。
 */
export function localeKey(active) {
  if (typeof active !== "string") return "en";
  const id = active.toLowerCase().replace(/_/g, "-");
  if (/^en\b/.test(id)) return "en";
  if (!/^zh\b/.test(id)) return "en";
  if (id.includes("hk")) return "zh-HK";
  if (id.includes("tw") || id.includes("hant") || id.includes("mo")) return "zh-TW";
  return "zh";
}

/** 当前界面语言覆盖（"" = 跟随宿主；由设置页 store 写入，见 resolveKey）。 */
let localeOverride = "";

/** 合法覆盖键（与 COPY/FLYOUT_COPY 词典键集一致）；未知覆盖一律回落宿主。 */
const OVERRIDE_KEYS = ["zh", "en", "zh-HK", "zh-TW"];

/**
 * 写入界面语言覆盖。设置页 store 订阅者调用；非字符串一律视为清除。
 * @param {unknown} value 覆盖键（"" / en / zh / zh-HK / zh-TW）。
 */
export function setLocaleOverride(value) {
  localeOverride = typeof value === "string" ? value : "";
}

/**
 * 读取当前界面语言覆盖。
 * @returns {string} 覆盖键或空串（跟随宿主）。
 */
export function getLocaleOverride() {
  return localeOverride;
}

/**
 * 「宿主 locale + 用户覆盖」的唯一合流点：覆盖非空即覆盖，否则按宿主 locale
 * 归一。所有词典消费方必须经此取键，禁止自行调 localeKey 绕过覆盖。
 * @param {unknown} active 宿主 locale id（detectLocale 的返回值）。
 * @param {string} [override] 覆盖键（缺省读覆盖注册表）。
 * @returns {"zh"|"en"|"zh-HK"|"zh-TW"} 词典键。
 */
export function resolveKey(active, override) {
  const use = override === undefined ? localeOverride : override;
  if (typeof use === "string" && OVERRIDE_KEYS.includes(use)) {
    return /** @type {"zh"|"en"|"zh-HK"|"zh-TW"} */ (use);
  }
  return localeKey(active);
}

/**
 * 生成带插值的翻译工厂；每次调用现取当前 locale 与覆盖，不在安装期固化。
 * @param {any} locale 宿主 locale 服务（可缺失）。
 * @param {Record<string, Record<string, string>>} dictionaries 词典注册表（键为语言键）。
 * @param {string} [fallbackKey] 缺键回落的词典键（默认 zh）。
 * @returns {(key: string, params?: Record<string, string | number>) => string} 翻译函数。
 */
export function makeTranslate(locale, dictionaries, fallbackKey = "zh") {
  const fallback = dictionaries[fallbackKey] || {};
  return (key, params) => {
    const dict = dictionaries[resolveKey(detectLocale(locale))] || fallback;
    const template = dict[key] ?? fallback[key] ?? key;
    if (!params) return template;
    return template.replace(/\{(\w+)\}/g, (match, name) =>
      name in params ? String(params[name]) : match
    );
  };
}
