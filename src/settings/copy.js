/* ==========================================================================
 * 外观设置文案（中/英）。文案不依赖 locale 注册：宿主 locale 服务在插件
 * 安装之后才写好 lang（同一策略见 features/session-flyout.js），因此这里
 * 按当前 locale 快照/文档 lang 现取，任何时刻切换语言都能读到新词典。
 * ========================================================================== */

/** @type {Record<string, Record<string, string>>} */
export const COPY = {
  zh: {
    nav: "Codex 风格",
    entry: "外观设置",
    title: "Codex 风格外观",
    intro: "自定义侧栏标志与界面字体。改动即时生效，只保存在这台设备上。",
    logoTitle: "标志",
    logoDesc: "替换左栏左上角的默认标志；建议方形、透明背景的 PNG 或 SVG，会自动缩放到 256px。",
    logoChoose: "选择图片",
    logoDrop: "拖入图片，或点击选择",
    logoDropHint: "PNG / JPG / SVG / WebP，不超过 2MB",
    logoReset: "恢复默认",
    logoAria: "上传侧栏标志",
    logoCurrent: "当前：{name}",
    logoDefault: "使用默认标志",
    logoUploading: "正在处理图片…",
    logoErrorType: "不支持的图片格式，请选择 PNG / JPG / SVG / WebP。",
    logoErrorSize: "图片太大（上限 2MB），请压缩后再试。",
    logoErrorRead: "图片读取失败，请换一张再试。",
    logoErrorLarge: "图片处理结果过大，请使用更简单的图形。",
    fontTitle: "字体",
    fontDesc: "留空表示跟随宿主默认；可写多个字体名，用逗号分隔（西文在前、中文在后）。",
    textFontLabel: "正文字体",
    codeFontLabel: "代码字体",
    fontPlaceholder: "跟随宿主",
    sizeTextLabel: "正文字号",
    sizeCodeLabel: "代码字号",
    sizeDefault: "跟随宿主（{px}px）",
    sizeValue: "{px}px",
    reset: "恢复默认",
    previewTitle: "预览",
    previewText: "正文示例 · The quick brown fox jumps over 0123456789",
    previewCode: "const answer = 42 // 代码示例",
    footerReset: "全部恢复默认",
    footerNote: "只影响本机界面；插件被禁用或清除后立即恢复宿主外观。",
    storageError: "设置无法写入本机存储（可能是隐私模式或空间不足），本次改动仅在当前页面生效。",
    summary: "外观：自定义侧栏标志与界面字体",
  },
  en: {
    nav: "Codex style",
    entry: "Appearance",
    title: "Codex style appearance",
    intro: "Customize the sidebar mark and interface fonts. Changes apply immediately and stay on this device.",
    logoTitle: "Sidebar mark",
    logoDesc: "Replaces the default mark at the top-left of the sidebar. A square, transparent PNG or SVG works best; it is scaled to 256px.",
    logoChoose: "Choose image",
    logoDrop: "Drop an image, or click to choose",
    logoDropHint: "PNG / JPG / SVG / WebP, up to 2MB",
    logoReset: "Use default",
    logoAria: "Upload sidebar mark",
    logoCurrent: "Current: {name}",
    logoDefault: "Using the default mark",
    logoUploading: "Processing image…",
    logoErrorType: "Unsupported image format. Choose PNG / JPG / SVG / WebP.",
    logoErrorSize: "Image is too large (2MB max). Compress it and try again.",
    logoErrorRead: "The image could not be read. Try another one.",
    logoErrorLarge: "The processed image is too large. Try a simpler graphic.",
    fontTitle: "Fonts",
    fontDesc: "Leave empty to follow the host default; separate several family names with commas (Western first, Chinese last).",
    textFontLabel: "Text font",
    codeFontLabel: "Code font",
    fontPlaceholder: "Host default",
    sizeTextLabel: "Text size",
    sizeCodeLabel: "Code size",
    sizeDefault: "Host default ({px}px)",
    sizeValue: "{px}px",
    reset: "Reset",
    previewTitle: "Preview",
    previewText: "Body sample · The quick brown fox jumps over 0123456789",
    previewCode: "const answer = 42 // code sample",
    footerReset: "Reset all",
    footerNote: "This only affects the local interface; disabling or removing the plugin restores the host look.",
    storageError: "Settings could not be written to local storage (private mode or quota). Changes last for this page only.",
    summary: "Appearance: custom sidebar mark and interface fonts",
  },
};

/**
 * 从 locale 快照/文档 lang 归一为词典键。
 * @param {unknown} active 当前 locale id（如 zh-CN / en）。
 * @returns {"zh"|"en"} 词典键。
 */
export function copyKey(active) {
  return typeof active === "string" && /^en\b/i.test(active) ? "en" : "zh";
}

/**
 * 生成带插值的翻译函数；每次调用现取当前 locale，不在安装期固化。
 * @param {any} locale 宿主 locale 服务（可缺失）。
 * @returns {(key: string, params?: Record<string, string | number>) => string} 翻译函数。
 */
export function makeTranslate(locale) {
  /** @returns {string} 当前 locale id（未知时回落到文档 lang / zh-CN）。 */
  const current = () => {
    try {
      const snapshot = typeof locale?.getSnapshot === "function" ? locale.getSnapshot() : locale?.getLocale?.();
      if (typeof snapshot?.active === "string" && snapshot.active) return snapshot.active;
    } catch (_error) {
      /* locale 服务不可用时回落到文档 lang */
    }
    if (typeof document !== "undefined" && typeof document.documentElement?.lang === "string") {
      return document.documentElement.lang;
    }
    return "zh-CN";
  };
  return (key, params) => {
    const dict = COPY[copyKey(current())] || COPY.zh;
    const template = dict[key] ?? COPY.zh[key] ?? key;
    if (!params) return template;
    return template.replace(/\{(\w+)\}/g, (match, name) =>
      name in params ? String(params[name]) : match
    );
  };
}
