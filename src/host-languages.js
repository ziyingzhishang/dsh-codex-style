/* ==========================================================================
 * 宿主语言目录注册：把繁体中文（zh-HK / zh-TW）注册进宿主 dsh-client-locale
 * 的开放目录（locale.addLanguage）。注册后繁中出现在宿主 General 语言选择器，
 * document.lang 原生落 zh-HK / zh-TW，本插件 detectLocale 原生接住——与宿主
 * 自己的 6 语注册（ja/es/fr/de/ru/pt，ctx.effect + addLanguage）同款模式。
 *
 * - 注销语义：宿主 addLanguage 返回 undo 函数（目录删除 + 重新发布）；本模块
 *   汇总为合并 disposer，插件禁用时经 entry.js 销毁链自动注销，无悬空注册。
 *   宿主偏好悬空（选中繁中时插件被禁用）由宿主 resolveActive 回落 provisional，
 *   无崩溃路径；重新启用即恢复。
 * - fail-open：宿主 locale 服务缺失、快照不可查、或 addLanguage 抛错（版本
 *   差异 / 已注册）时逐项跳过、绝不抛错——与 session-flyout / appearance 同
 *   口径；插件内「界面语言」覆盖通道不受影响。
 * - label 用语言自名（宿主惯例：日本語 / Español 均为自名），零翻译依赖；
 *   候选集从 settings/model.js 的 LANG_OPTIONS 派生，标签与插件界面语言选项
 *   同源（单一出处，check-i18n 门禁无需破例）。
 * ========================================================================== */

import { LANG_OPTIONS } from "./settings/model.js";

/**
 * 宿主目录注册候选：插件语言选项中 id 以 "zh-" 开头的繁中变体（宿主只内置
 * zh，繁体变体即本模块要补的缺口）。「跟随宿主」与 en/zh 天然不在候选内。
 * fallback 统一 zh；宿主目录已含同 id 时由 registeredIds 预检跳过。
 */
const HOST_LANGUAGES = Object.freeze(
  LANG_OPTIONS.filter((option) => option.id.startsWith("zh-")).map((option) =>
    Object.freeze({
      id: option.id,
      // 与 ui.js 同款 `in` 收窄；labelKey 形态（跟随宿主）已被 id 过滤排除，
      // 此分支运行时不可达，空串仅作类型兜底。
      label: "label" in option ? option.label : "",
      fallback: "zh",
    })
  )
);

/**
 * 惰性解析宿主 locale 服务（缺失返回 undefined，绝不抛错；与
 * session-flyout.js 的服务解析同口径）。
 * @param {any} ctx 插件上下文。
 * @returns {any} locale 服务实例或 undefined。
 */
function localeServiceOf(ctx) {
  if (ctx === undefined || ctx === null || typeof ctx.get !== "function") return undefined;
  try {
    return ctx.get("locale", false);
  } catch (_error) {
    return undefined;
  }
}

/**
 * 读取宿主目录中已注册的语言 id（快照不可查时返回空集，交由 addLanguage
 * 自身校验兜底）。
 * @param {any} locale 宿主 locale 服务。
 * @returns {Set<string>} 已注册 id 集合。
 */
function registeredIds(locale) {
  try {
    const snapshot = typeof locale.getSnapshot === "function" ? locale.getSnapshot() : undefined;
    const locales = snapshot?.locales;
    if (!Array.isArray(locales)) return new Set();
    return new Set(
      locales
        .filter((entry) => entry !== null && typeof entry === "object")
        .map((entry) => entry.id)
        .filter((id) => typeof id === "string")
    );
  } catch (_error) {
    return new Set();
  }
}

/**
 * 安装宿主语言目录注册。幂等防御：目录已含同 id 时跳过（不依赖 throw 兜底）。
 * @param {any} ctx 插件上下文。
 * @returns {(() => void) | undefined} 合并注销函数；无需注销时 undefined。
 */
export function installHostLanguages(ctx) {
  const locale = localeServiceOf(ctx);
  if (locale === undefined || typeof locale.addLanguage !== "function") return undefined;
  const existing = registeredIds(locale);
  const undos = [];
  for (const language of HOST_LANGUAGES) {
    if (existing.has(language.id)) continue;
    try {
      const undo = locale.addLanguage({
        id: language.id,
        label: language.label,
        fallback: language.fallback,
      });
      if (typeof undo === "function") undos.push(undo);
    } catch (_error) {
      /* 宿主版本差异 / 已注册：逐项跳过（fail-open） */
    }
  }
  if (undos.length === 0) return undefined;
  return function () {
    const errors = [];
    for (const undo of undos) {
      try {
        undo();
      } catch (error) {
        errors.push(error);
      }
    }
    if (errors.length > 0) {
      throw new Error(
        `codex-style: ${errors.length} host-language undo(s) threw during dispose (the rest were released)`,
        { cause: errors }
      );
    }
  };
}
