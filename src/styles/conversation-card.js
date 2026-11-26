/* ==========================================================================
 * 会话区独立圆角卡（2026-11-26 多专家会诊 · 主题视觉 F1 方案 A 第 3 步）。
 *
 * 目标视觉：sidebar 与窗体是同一地表（由 F2 轨带删除 + F3 暖化 token 承担，
 * 见 theme-tokens.js），会话区从中"浮起"为一张独立圆角矩形卡——8px 边距
 * （8pt 网格）、16px 圆角（复用宿主 --dsh-windows-content-radius 的既定
 * 量级，AppFrame.module.css:28）、0.5px 发丝边框（宿主发丝线惯例，2× 屏
 * 恰 1 设备像素，1× 屏由投影兜轮廓）、M3 elevation-1 / Apple HIG 量级的
 * 轻投影（0 1px 2px / 6%）。
 *
 * 卡填充必须 = --dsw-alias-bg-base（硬耦合，勿改）：MessageItem 压缩行与
 * ReasoningRow 折叠头的 sticky 遮罩以 bg-base 平铺遮挡滚动正文
 * （chat/MessageItem.module.css:71-72、ReasoningRow.module.css:15-21），
 * 卡填充若换成 bg-layer-1 等其它色，遮罩会露出色带（会诊 F4）。
 *
 * 双路径成立性：
 *  - macOS：frame 透明（vibrancy）→ 暖化 tint 后 sidebar 与窗体同一暖玻璃，
 *    centerCol 成不透明 bg-base 卡浮起；宿主 border-left 缝线被卡 border 取代。
 *  - Windows：frame/标题栏/侧栏 = sidebar-fill 一个面，宿主本有 16px 单角
 *    内容卡意图（centerCol border-radius:16px 0 0 0），本卡补成四角卡。
 *  - 未验证（需实机截图验收）：拖拽手柄骑跨列缝落点、全屏/收侧栏时
 *    traffic lights 与卡角关系、右栏悬浮面板压卡边缘观感。
 *
 * 结构门控（fail-closed，与 rail.js 同约定）：唯一 :has() 结构签名
 * （AppFrame frame > centerCol > mainPanel）声明一次，子规则嵌套继承；
 * 上游改结构/类名 ⇒ 签名失配 ⇒ 整块失效 ⇒ 回退原生贴边布局。
 * 纯函数，类名全部来自 dom-contract.js（APPFRAME）。
 * ========================================================================== */
import { APPFRAME as F } from "../dom-contract.js";

/** @returns {string} 会话卡样式表全文（单门控嵌套结构）。 */
export function cardCss() {
  // 唯一门控：结构签名失配 ⇒ 整块规则失效 ⇒ 回退原生贴边布局
  const gate = F.frame + ":has(> " + F.centerCol + " > " + F.mainPanel + ")";
  return [
    "/* ===== @local/codex-style \u00b7 \u4f1a\u8bdd\u533a\u72ec\u7acb\u5706\u89d2\u5361\uff08\u5355\u95e8\u63a7\uff0c\u5931\u914d\u56de\u9000\u8d34\u8fb9\uff09 ===== */",
    "@supports selector(:has(*)) and selector(&) {",
    gate + " {",
    // 卡片本体：地表留出 8pt 边距后浮起的 bg-base 圆角面
    "  & > " + F.centerCol + " { margin: 8px; background: var(--dsw-alias-bg-base); border-radius: 16px; corner-shape: round; border: 0.5px solid var(--dsw-alias-border-l2); box-shadow: 0 1px 2px rgb(25 23 18 / 0.06); }",
    "}",
    "}",
  ].join("\n");
}
