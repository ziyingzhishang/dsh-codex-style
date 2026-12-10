/* ==========================================================================
 * 输入框（Composer）：3 行默认高度 + 上边沿拖拽调高 + 视口封顶（标准包）。
 * 依据：Semrush Intergalactic textarea 指南（主输入框可见高度 ≥3-4 行）、
 * 聊天 composer「自动增高 + 封顶滚动」行业通用模式；拖拽交互按底部停靠
 * 对话框惯例设计：**整条上边沿即拖动热区**（上拖增高、下拖降低），把手
 * 隐藏式——悬停上沿浮现 64×4px **渐细**抓手（M3 drag handle 家族
 * 的 4px 细条加长版，两端各 20% 收尖），沿上沿**跟随指针**水平滑动
 * （2026-12-03 会诊：指针即锚点，抓手指哪拖哪；无指针事件时回落居中），
 * 离开即隐，拖动中常显为品牌色（64px 仍远离两侧圆角弧线，不会悬空于
 * 卡片轮廓之外）。
 * 规格：默认 3 行 = 3×行高 + 4 上垫 + 8 下呼吸（随设置字号自适应）；
 * 上限 min(40vh, 480px)（20 行整数网格，小窗自动收缩，对话区常驻 ≥60% 视口）；
 * 拖出高度由 JS 记忆（localStorage），双击上边沿复位。
 *
 * 结构门控（fail-closed，与 rail.js 同约定）：唯一 :has() 签名
 * [data-composer-card]:has(.scroll .input) 声明一次，子规则全部嵌套继承；
 * 类名/嵌套失配 ⇒ 整块失效 ⇒ 回退原生。纯函数，选择器取自 dom-contract.js。
 * ========================================================================== */
import { COMPOSER, OWN, OWN_ATTRS, OWN_VARS } from "../dom-contract.js";

/**
 * 抓手几何（CSS 与行为 JS **同源**，任何一处改动两边一起变）：
 *  - width：药丸可见宽（px）。M3 规范药丸 32×4；用户两轮反馈后定为 64px
 *    （2×，2026-12-03 定版），仍是整数尺寸，DSF1/2 下同样锐利。
 *  - taper：两端渐细幅度（百分比）。线性渐变左右各 20% 从透明升到实色，
 *    视觉上等价圆角药丸，但单层即可绘制（圆角需三图层拼接）。
 *  - inset：跟随指针时的安全内缩（px）；药丸任一端不得进入卡片圆角弧线区。
 * composer-resize.js 用 width/inset 做钳制，用不到 taper（纯 CSS 几何）。
 */
export const HANDLE = { width: 64, taper: "20%", inset: 12 };

/** @returns {string} 输入框样式表全文（单门控嵌套结构）。 */
export function composerCss() {
  const gate = COMPOSER.card + ":has(" + COMPOSER.scroll + " " + COMPOSER.input + ")";
  const minH = "calc(3 * (24px + var(--dsh-content-font-delta, 0px)) + 12px)";
  return [
    "/* ===== @ziyingzhishang/dsh-codex-style \u00b7 \u8f93\u5165\u6846 3 \u884c\u9ed8\u8ba4 + \u4e0a\u6cbf\u62d6\u62fd + 40vh \u5c01\u9876\uff08\u5355\u95e8\u63a7\u5d4c\u5957\uff09 ===== */",
    // 探测组合（arch-6）：:has() 与 CSS 嵌套（selector(&)）都可用才生效——
    // 只探 :has() 会让 Safari 15.4-17.1 等「有 :has 无嵌套」引擎半生效错乱。
    "@supports selector(:has(*)) and selector(&) {",
    gate + " {",
    "  & " + COMPOSER.scroll + " { min-height: " + minH + "; max-height: min(40vh, 480px); }",
    "  & " + COMPOSER.input + " { min-height: " + minH + "; }",
    // 隐藏式把手（M3 drag handle 家族的 4px 细条，2026-12-03 会诊改版）：
    // 12px 上沿热区全宽命中不变（含卡片外 6px，WCAG 2.5.8 向 24px 目标靠拢），
    // 可见部分改为 **跟随指针** 的 64×4px 渐细条（几何常量见文件头 HANDLE）——
    //  ① 长度 64px：M3 规范药丸为 32×4，用户两轮反馈「改长一些」后定版 2×；
    //     离卡片两侧圆角弧线 ≥ 数十 px，不会悬空出轮廓；整数尺寸，DSF1/2 同锐利。
    //  ② 两端渐细 20%（≈13px 线性渐变）替代 border-radius：圆角药丸需要
    //     三图层拼接（左右半圆帽 + 中段矩形），而渐变单层即可；且旧版
    //     padding + background-clip: content-box 的内缩取整会把圆角吃成直角
    //     （2026-11-26 会诊实渲复现），渐变不存在这条退化路径。
    //  ③ 位置走 --cx-handle-pos（行为 JS 每个指针位置写一次，值 = 药丸左缘 px）：
    //     background-position 的 X 分量直接吃这个变量，缺省回落 center——
    //     无指针事件（键盘/触屏首帧/静态截帧）时仍居中，不会跑到卡片外。
    //  ④ 颜色走 --cx-handle-color 自定义属性：悬停/拖动切换只需换一个变量，
    //     不与 background-image 的几何规则纠缠（拖动品牌色不改变形状）。
    // 渐变两端用 transparent 到实色：Chromium 的渐变插值按预乘 alpha，
    // 不会出现向黑色的灰边。
    "  &::before { content: ''; position: absolute; left: 0; right: 0; top: -6px; height: 12px; box-sizing: border-box; background-image: linear-gradient(90deg, transparent 0, var(" +
      OWN_VARS.handleColor +
      ") " +
      HANDLE.taper +
      ", var(" +
      OWN_VARS.handleColor +
      ") " +
      (100 - parseFloat(HANDLE.taper)) +
      "%, transparent 100%); background-size: " +
      HANDLE.width +
      "px 4px; background-repeat: no-repeat; background-position: var(" +
      OWN_VARS.handlePos +
      ", center) 4px; " +
      OWN_VARS.handleColor +
      ": color-mix(in srgb, var(--dsw-alias-label-tertiary) 40%, transparent); opacity: 0; transition: opacity 120ms ease; pointer-events: auto; cursor: ns-resize; }",
    "  &." + OWN.hot + "::before, &." + OWN.dragging + "::before { opacity: 1; }",
    "  &." +
      OWN.dragging +
      "::before { " +
      OWN_VARS.handleColor +
      ": var(--dsw-alias-state-business-primary); }",
    // 偏好开关：关闭抓手只隐藏可见药丸（从上沿拖拽调高仍可用）。
    "  body[" + OWN_ATTRS.grabber + '="off"] &::before { display: none; }',
    // 偏好开关：动效减弱时抓手淡入直接瞬时（偏好层已全局压时，这里保证
    // 即使偏好层因宿主升级失效，抓手本身也不再有 120ms 淡入）。
    "@media (prefers-reduced-motion: reduce) {",
    "  &::before { transition: none; }",
    "}",
    // 拖动期间锁光标与选区：范围收窄到卡片子树（2026-11-26 会诊 CR-2——旧版
    // html.cls + * 后代选择器对全文档样式失效，1200 行 transcript 下恰落拖拽
    // 首帧）。类改由 JS 挂在卡片上，失效范围 = 卡片 ~30 个元素；拖出卡片范围
    // 的光标形态由指针捕获语义承担（实测偏差如可见，可回退 html 单层无 * 规则）。
    // user-select 仅兜底（onDown 已 preventDefault 取消拖选默认行为）。
    "  &." +
      OWN.dragging +
      ", &." +
      OWN.dragging +
      " * { cursor: ns-resize !important; user-select: none !important; }",
    "}",
    "}",
  ].join("\n");
}
