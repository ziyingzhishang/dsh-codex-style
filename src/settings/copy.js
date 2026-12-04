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
    intro: "配色、排版与界面偏好集中在这里；改动即时生效，只保存在这台设备上。",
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
    navColor: "配色",
    navType: "排版",
    navInterface: "界面",
    navData: "数据",
    sectionColorTitle: "配色",
    sectionColorDesc: "换掉默认的暖米纸感：调色板只改表面与中性文字，语义色（错误/成功/警告）不动。",
    sectionTypeTitle: "排版",
    sectionTypeDesc: "字体、字号、正文列宽与信息密度。",
    sectionInterfaceTitle: "界面",
    sectionInterfaceDesc: "侧栏标志与几个结构开关；改动即时生效。",
    sectionDataTitle: "数据",
    sectionDataDesc: "备份或迁移本机的全部外观设置。",
    previewTitleLive: "实时预览",
    previewSubtitle: "下面的样张会随设置立即变化",
    previewSidebar: "新会话",
    previewUser: "把这个页面换成青灰配色，密度紧凑一点",
    previewAssistant: "好的，已应用：青灰表面、靛蓝强调、紧凑密度。",
    modifiedCount: "已改 {count} 项",
    sectionReset: "本区恢复默认",
    paletteLabel: "页面色彩",
    paletteDesc: "以同一套 token 为基准在 OKLCH 空间派生，浅深双模式自动同步；对比度在测试里逐套断言。",
    paletteNative: "原生",
    accentLabel: "强调色",
    accentDesc: "只驱动选中态、链接、发送按钮与状态点，不动表面色。",
    contrastLabel: "对比度",
    contrastStandard: "标准（AA）",
    contrastEnhanced: "增强",
    contrastHint: "增强档把正文与描边的明度再推开约 5%，适合强光或低视力场景。",
    nativeLimitedHint: "原生模式关闭本插件配色层：强调色与对比度增强不再生效，外观完全跟随宿主。",
    densityLabel: "信息密度",
    densityComfortable: "舒展",
    densityCompact: "紧凑",
    densityHint: "影响插件自绘表面（最近会话浮层、设置页、输入框栈间距）；宿主正文排版保持不变。",
    widthLabel: "正文宽度",
    widthAuto: "适应窗口",
    widthNarrow: "窄（760px）",
    widthWide: "宽（920px）",
    widthHint: "固定档会锁住正文列宽，宿主的宽度拖动手柄在该档下不再生效。",
    radiusLabel: "圆角",
    radiusStandard: "标准",
    radiusSharp: "硬朗",
    radiusSoft: "柔和",
    radiusHint: "按宿主 --dsw-radius-* 六档刻度整体缩放（4/8/12/16/20/28）。",
    motionLabel: "动效",
    motionFull: "标准",
    motionReduced: "减弱",
    motionHint: "减弱档把过渡压到接近瞬时；系统开启「减少动态效果」时同样自动生效。",
    flyoutDotsLabel: "会话浮层状态点",
    flyoutDotsHint: "运行中显示脉冲点，结束但未打开显示绿点。",
    grabberLabel: "输入框抓手",
    grabberHint: "悬停输入框上沿时的 64px 渐细抓手；关闭后仍可拖拽调高。",
    dataExport: "导出配置",
    dataImport: "导入配置",
    dataImportHint: "导出为 JSON 文件（含自定义标志），可在另一台设备导入。",
    importOk: "配置已导入",
    importErrorParse: "文件不是合法的 JSON",
    importErrorShape: "文件结构不符合外观配置",
    exportDone: "已导出",
    optionOn: "开",
    optionOff: "关",
    widthLockedNote: "固定宽度档下，宿主的宽度拖动手柄不再生效。",

    summary: "外观：配色、排版与界面偏好",
  },
  en: {
    nav: "Codex style",
    entry: "Appearance",
    title: "Codex style appearance",
    intro: "Color, typography and interface preferences in one place. Changes apply immediately and stay on this device.",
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
    navColor: "Color",
    navType: "Type",
    navInterface: "Interface",
    navData: "Data",
    sectionColorTitle: "Color",
    sectionColorDesc: "Replace the default warm paper: palettes only shift surfaces and neutral text — semantic colors (error/success/warning) stay intact.",
    sectionTypeTitle: "Typography",
    sectionTypeDesc: "Fonts, sizes, transcript width, and information density.",
    sectionInterfaceTitle: "Interface",
    sectionInterfaceDesc: "Sidebar mark and a few structural switches; changes apply immediately.",
    sectionDataTitle: "Data",
    sectionDataDesc: "Back up or migrate all appearance settings on this device.",
    previewTitleLive: "Live preview",
    previewSubtitle: "The sample below follows every change immediately",
    previewSidebar: "New session",
    previewAssistant: "Applied: slate surfaces, indigo accent, compact density.",
    previewUser: "Switch this page to slate and tighten the density",
    modifiedCount: "{count} changed",
    sectionReset: "Reset section",
    paletteLabel: "Page color",
    paletteDesc: "Derived in OKLCH from one verified token set, light and dark stay in sync; contrast is asserted per palette in tests.",
    paletteNative: "Native",
    accentLabel: "Accent",
    accentDesc: "Drives selected states, links, send button and status dots only.",
    contrastLabel: "Contrast",
    contrastStandard: "Standard (AA)",
    contrastEnhanced: "Enhanced",
    contrastHint: "Enhanced pushes text and hairline lightness about 5% further apart — useful in bright light or low vision.",
    nativeLimitedHint: "Native mode turns the plugin palette layer off: accent and contrast boost are ignored and the look follows the host exactly.",
    densityLabel: "Density",
    densityComfortable: "Comfortable",
    densityCompact: "Compact",
    densityHint: "Affects plugin-drawn surfaces (recent-session flyout, settings page, composer stack gap); host transcript typography is untouched.",
    widthLabel: "Transcript width",
    widthAuto: "Fit window",
    widthNarrow: "Narrow (760px)",
    widthWide: "Wide (920px)",
    widthHint: "Fixed widths pin the transcript column; the host width handles do not apply in those modes.",
    radiusLabel: "Corners",
    radiusStandard: "Standard",
    radiusSharp: "Sharp",
    radiusSoft: "Soft",
    radiusHint: "Scales the six host --dsw-radius-* steps (4/8/12/16/20/28).",
    motionLabel: "Motion",
    motionFull: "Standard",
    motionReduced: "Reduced",
    motionHint: "Reduced collapses transitions to near-instant; the OS \u201creduce motion\u201d preference applies automatically too.",
    flyoutDotsLabel: "Flyout status dots",
    flyoutDotsHint: "Pulsing dot while running, green dot for finished-but-unopened sessions.",
    grabberLabel: "Composer grabber",
    grabberHint: "The 64px tapered handle shown when hovering the composer's top edge; dragging still works when hidden.",
    dataExport: "Export settings",
    dataImport: "Import settings",
    dataImportHint: "Exports a JSON file (including a custom mark) that can be imported on another device.",
    importOk: "Settings imported",
    importErrorParse: "The file is not valid JSON",
    importErrorShape: "The file is not an appearance settings file",
    exportDone: "Exported",
    optionOn: "On",
    optionOff: "Off",
    widthLockedNote: "Fixed width modes ignore the host width drag handles.",

    summary: "Appearance: color, typography and interface preferences",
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
