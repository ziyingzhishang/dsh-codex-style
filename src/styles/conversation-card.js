/* ==========================================================================
 * 会话区内容卡 v3（2026-11-27 二次反馈：去外边距——全面贴边）。
 *
 * 表面模型（Codex 式柔和边界）：
 *  - 地表 = 暖色玻璃/暖灰一个材质：侧栏与窗体统一（F2/F3）；
 *  - 内容区 = bg-base 贴边铺满：**零外边距、零内边距、无描边、无投影**，
 *    上/右/下出血到窗口边；旧版 8pt 沟槽（外边距）被证多余（2026-11-27）；
 *  - 仅靠侧栏一侧两角 16px 圆角（外缘角由 OS 窗口圆角收口，避免双圆角），
 *    圆角弧口露出地表材质 = 「独立圆角矩形贴在侧栏上」的全部边界表达；
 *  - 右侧栏（制品区）停靠时：宿主右栏面板自带左分隔线，会话区照常贴边
 *    收窄即可，不另起沟槽。
 *
 * 卡填充必须 = --dsw-alias-bg-base（硬耦合，勿改）：MessageItem 压缩行与
 * ReasoningRow 折叠头的 sticky 遮罩以 bg-base 平铺遮挡滚动正文
 * （chat/MessageItem.module.css:71-72、ReasoningRow.module.css:15-21），
 * 卡填充若换成 bg-layer-1 等其它色，遮罩会露出色带（会诊 F4）。
 *
 * 结构门控（fail-closed，与 rail.js 同约定）：唯一 :has() 结构签名
 * （AppFrame frame > centerCol > mainPanel）声明一次；平台条件以
 * `html[...] &` 前缀表达（& 不含 html 层，组合合法）。纯函数。
 * ========================================================================== */
import { APPFRAME as F, FRAME_ATTRS as FA } from "../dom-contract.js";

/** @returns {string} 会话卡样式表全文（单门控嵌套结构）。 */
export function cardCss() {
  // 唯一门控：结构签名失配 ⇒ 整块规则失效 ⇒ 回退原生贴边布局
  const gate = F.frame + ":has(> " + F.centerCol + " > " + F.mainPanel + ")";
  return [
    "/* ===== @ziyingzhishang/dsh-codex-style \u00b7 \u4f1a\u8bdd\u533a\u5185\u5bb9\u5361\uff08\u96f6\u5916\u8fb9\u8ddd\u8d34\u8fb9\uff0c\u5355\u95e8\u63a7\uff0c\u5931\u914d\u56de\u9000\uff09 ===== */",
    "@supports selector(:has(*)) and selector(&) {",
    gate + " {",
    // centerCol = 地表衬垫：只在圆角弧口露出地表材质（无外边距/内边距）
    // 收起态（2026-11-28 用户反馈"折叠后 sidebar 与会话区有明显色差"）：地表与
    // 会话卡统一为 bg-base，并做 background-color 过渡（展开回落地表原色）；
    // darwin 规则同特异性前缀，避免被下面的 tint 规则盖掉
    "  & > " +
      F.centerCol +
      " { background: var(--dsw-specific-sidebar-fill); transition: background-color var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
    "  &" +
      FA.sidebarCollapsed +
      " > " +
      F.centerCol +
      " { background: var(--dsw-alias-bg-base); }",
    "  html[data-platform=darwin] &" +
      FA.sidebarCollapsed +
      " > " +
      F.centerCol +
      " { background: var(--dsw-alias-bg-base); }",
    // mainPanel = 卡本体：零外边距全面贴边，靠侧栏一侧两角 16px 圆角
    "  & > " +
      F.centerCol +
      " > " +
      F.mainPanel +
      " { background: var(--dsw-alias-bg-base); border-radius: 16px 0 0 16px; }",
    // darwin：弧口露出的地表与侧栏同一暖玻璃材质（tint），地表一体
    "  html[data-platform=darwin] & > " +
      F.centerCol +
      " { background: var(--dsw-specific-sidebar-tint); }",
    "  @media (prefers-reduced-motion: reduce) {",
    "    & > " + F.centerCol + " { transition: none; }",
    "  }",
    "}",
    "}",
  ].join("\n");
}
