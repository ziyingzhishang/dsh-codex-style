/* ==========================================================================
 * 字体栈：西文/中文配对 + 设置优先。
 * 原则一（根据西文/中文来定）：西文字体在前、中文字体在后——CSS 按字形
 * 逐字回退，拉丁字符落在西文字体、汉字落在中文字体，默认用系统组合
 * （西文 SF Pro / Segoe UI，中文 苹方 / 雅黑），零字体依赖。
 * 原则二（以设置为准）：用户在「设置 · 外观」指定的字体
 * （textFontFamily/codeFontFamily → body 的 --dsh-font-family-text/-code）
 * 永远排在最前，仅未指定或缺字形时才落到默认配对栈。
 * 默认配对栈同时写进 --dsh-font-family-*-default，令全应用合成变量
 * （--dsw-font-family / --ds-font-family-code）遵循同一原则；并补齐
 * 0.2.2 文件/文档预览引用却无定义的 --dsw-font / --dsw-font-mono。
 * 官方补齐后此块可整块删除。
 * 纯函数：无副作用。
 * ========================================================================== */

/** @returns {string} 字体栈样式表全文。 */
export function fontCss() {
  return [
    "/* ===== @ziyingzhishang/dsh-codex-style \u00b7 \u5b57\u4f53\u6808\uff08\u897f\u6587/\u4e2d\u6587\u914d\u5bf9 \u00b7 \u8bbe\u7f6e\u4f18\u5148\uff09 ===== */",
    "body {",
    "  /* \u9ed8\u8ba4\u914d\u5bf9\u6808\uff1a\u897f\u6587\u5728\u524d\uff08SF Pro / Segoe UI\uff09\uff0c\u4e2d\u6587\u5728\u540e\uff08\u82f9\u65b9 / \u96c5\u9ed1\uff09 */",
    "  --cx-font-text: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif;",
    "  --cx-font-code: 'SF Mono', ui-monospace, 'JetBrains Mono', 'Fira Code', Menlo, Consolas, 'Liberation Mono', Courier, 'PingFang SC', 'Microsoft YaHei';",
    "  /* \u5e94\u7528\u9ed8\u8ba4\u6808\u91cd\u5b9a\u5411\u5230\u914d\u5bf9\u6808\uff08\u6b63\u6587/\u4ee3\u7801\u5408\u6210\u53d8\u91cf\u968f\u4e4b\u9075\u5faa\uff09 */",
    "  --dsh-font-family-text-default: var(--cx-font-text);",
    "  --dsh-font-family-code-default: var(--cx-font-code);",
    "  /* \u6587\u4ef6/\u6587\u6863\u9884\u89c8\u7f3a\u5931\u53d8\u91cf\u8865\u9f50\uff1a\u8bbe\u7f6e\uff08--dsh-font-family-*\uff09\u4f18\u5148\uff0c\u515c\u5e95\u914d\u5bf9\u6808 */",
    "  --dsw-font: var(--dsh-font-family-text, var(--cx-font-text)), var(--cx-font-text);",
    "  --dsw-font-mono: var(--dsh-font-family-code, var(--cx-font-code)), var(--cx-font-code);",
    "}",
  ].join("\n");
}
