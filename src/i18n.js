/* ==========================================================================
 * i18n 核心：用户可见文案的单一出处。
 *
 * - detectLocale：统一检测链（宿主 locale 服务快照 → document.lang →
 *   zh-CN）。宿主 locale 服务在插件安装之后才写好 lang，因此任何"当前
 *   语言"都必须现取，不做安装期快照。
 * - localeKey：把 locale id 归一为词典键（zh/en），词典注册表按此取数。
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
 * 把 locale id 归一为词典键。
 * @param {unknown} active 当前 locale id（如 zh-CN / en）。
 * @returns {"zh"|"en"} 词典键。
 */
export function localeKey(active) {
  return typeof active === "string" && /^en\b/i.test(active) ? "en" : "zh";
}

/**
 * 生成带插值的翻译工厂；每次调用现取当前 locale，不在安装期固化。
 * @param {any} locale 宿主 locale 服务（可缺失）。
 * @param {Record<string, Record<string, string>>} dictionaries 词典注册表（键为语言键）。
 * @param {string} [fallbackKey] 缺键回落的词典键（默认 zh）。
 * @returns {(key: string, params?: Record<string, string | number>) => string} 翻译函数。
 */
export function makeTranslate(locale, dictionaries, fallbackKey = "zh") {
  const fallback = dictionaries[fallbackKey] || {};
  return (key, params) => {
    const dict = dictionaries[localeKey(detectLocale(locale))] || fallback;
    const template = dict[key] ?? fallback[key] ?? key;
    if (!params) return template;
    return template.replace(/\{(\w+)\}/g, (match, name) =>
      name in params ? String(params[name]) : match
    );
  };
}
