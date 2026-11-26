/* ==========================================================================
 * 输入框（Composer）：3 行默认高度 + 上边沿拖拽调高 + 视口封顶（标准包）。
 * 依据：Semrush Intergalactic textarea 指南（主输入框可见高度 ≥3-4 行）、
 * 聊天 composer「自动增高 + 封顶滚动」行业通用模式；拖拽交互按底部停靠
 * 对话框惯例设计：**整条上边沿即拖动热区**（上拖增高、下拖降低），把手
 * 隐藏式——悬停上沿浮现 M3 规格的 32×4px 居中药丸抓手，离开即隐，
 * 拖动中常显为品牌色（药丸远离圆角弧线，不会悬空于卡片轮廓之外）。
 * 规格：默认 3 行 = 3×行高 + 4 上垫 + 8 下呼吸（随设置字号自适应）；
 * 上限 min(40vh, 480px)（20 行整数网格，小窗自动收缩，对话区常驻 ≥60% 视口）；
 * 拖出高度由 JS 记忆（localStorage），双击上边沿复位。
 *
 * 结构门控（fail-closed，与 rail.js 同约定）：唯一 :has() 签名
 * [data-composer-card]:has(.scroll .input) 声明一次，子规则全部嵌套继承；
 * 类名/嵌套失配 ⇒ 整块失效 ⇒ 回退原生。纯函数，选择器取自 dom-contract.js。
 * ========================================================================== */
import { COMPOSER, OWN } from "../dom-contract.js";

/** @returns {string} 输入框样式表全文（单门控嵌套结构）。 */
export function composerCss() {
  const gate = COMPOSER.card + ":has(" + COMPOSER.scroll + " " + COMPOSER.input + ")";
  const minH = "calc(3 * (24px + var(--dsh-content-font-delta, 0px)) + 12px)";
  return [
    "/* ===== @local/codex-style \u00b7 \u8f93\u5165\u6846 3 \u884c\u9ed8\u8ba4 + \u4e0a\u6cbf\u62d6\u62fd + 40vh \u5c01\u9876\uff08\u5355\u95e8\u63a7\u5d4c\u5957\uff09 ===== */",
    // 探测组合（arch-6）：:has() 与 CSS 嵌套（selector(&)）都可用才生效——
    // 只探 :has() 会让 Safari 15.4-17.1 等「有 :has 无嵌套」引擎半生效错乱。
    "@supports selector(:has(*)) and selector(&) {",
    gate + " {",
    "  & " + COMPOSER.scroll + " { min-height: " + minH + "; max-height: min(40vh, 480px); }",
    "  & " + COMPOSER.input + " { min-height: " + minH + "; }",
    // 隐藏式把手（M3 drag handle 规格：32×4px 圆角药丸、水平居中）：
    // 12px 上沿热区全宽命中（含卡片外 6px，WCAG 2.5.8 向 24px 目标靠拢），
    // 可见部分仅为中央 32×4px 药丸——远离两侧圆角弧线、永不悬空；悬停浮现、
    // 拖动高亮为品牌色。（padding + background-clip: content-box 布点，全整数
    // 像素，高低分屏同锐利。圆角 4px 经 padding 内缩后内容框圆角 = 4−2 = 2px，
    // 恰为 M3 drag handle 的 2dp 规格——2026-11-26 会诊修正：旧值 2px 内缩后
    // 内容圆角为 0，药丸实渲直角。）
    "  &::before { content: ''; position: absolute; left: 0; right: 0; top: -6px; height: 12px; box-sizing: border-box; padding: 4px calc(50% - 16px); background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 40%, transparent); background-clip: content-box; border-radius: 4px; opacity: 0; transition: opacity 120ms ease; pointer-events: auto; cursor: ns-resize; }",
    "  &." + OWN.hot + "::before, &." + OWN.dragging + "::before { opacity: 1; }",
    "  &." + OWN.dragging + "::before { background-color: var(--dsw-alias-state-business-primary); }",
    // 拖动期间锁光标与选区：范围收窄到卡片子树（2026-11-26 会诊 CR-2——旧版
    // html.cls + * 后代选择器对全文档样式失效，1200 行 transcript 下恰落拖拽
    // 首帧）。类改由 JS 挂在卡片上，失效范围 = 卡片 ~30 个元素；拖出卡片范围
    // 的光标形态由指针捕获语义承担（实测偏差如可见，可回退 html 单层无 * 规则）。
    // user-select 仅兜底（onDown 已 preventDefault 取消拖选默认行为）。
    "  &." + OWN.dragging + ", &." + OWN.dragging + " * { cursor: ns-resize !important; user-select: none !important; }",
    "}",
    "}",
  ].join("\n");
}
