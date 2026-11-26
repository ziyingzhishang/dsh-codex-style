/* ==========================================================================
 * 会话区内容卡 v2（2026-11-27 排版反馈后重构：边界柔和化 + 右侧栏协同）。
 *
 * 表面模型（Codex 式柔和边界）：
 *  - 地表 = 暖色玻璃/暖灰一个材质：侧栏与窗体统一（F2/F3），沟槽衬垫同源；
 *  - 内容区 = bg-base 浮起的卡：**无描边、无投影**，只靠底色差 + 8pt 沟槽
 *    与 16px 内角圆角划分区域（旧版 0.5px 边框 + 投影的「外框感」被证突兀）；
 *  - 卡右侧/底部**出血到窗口边**：外缘不另起圆角，由 OS 窗口圆角收口——
 *    避免「卡圆角 × 窗口圆角」双圆角的突兀感（旧版四角全圆 + 8px 全包边）；
 *  - 右侧栏（制品区）停靠时：右侧再生一条 8pt 沟槽，卡四角改全圆角
 *    （此时四边皆为内角）；悬浮/全屏模式不套（面板覆盖在卡上是宿主语义）。
 *
 * 几何（macOS 实测推演）：expanded=衬垫 8/0/0/8；collapsed=左衬垫 64
 * （56px 常驻轨 + 8px 沟槽，见 sidebar-levels.js）；rightbar 停靠=右衬垫 8。
 *
 * 卡填充必须 = --dsw-alias-bg-base（硬耦合，勿改）：MessageItem 压缩行与
 * ReasoningRow 折叠头的 sticky 遮罩以 bg-base 平铺遮挡滚动正文
 * （chat/MessageItem.module.css:71-72、ReasoningRow.module.css:15-21），
 * 卡填充若换成 bg-layer-1 等其它色，遮罩会露出色带（会诊 F4）。
 *
 * 结构门控（fail-closed，与 rail.js 同约定）：唯一 :has() 结构签名
 * （AppFrame frame > centerCol > mainPanel）声明一次，状态变体用
 * & 属性/派生选择器表达；上游改结构/类名 ⇒ 整块失效 ⇒ 回退原生贴边。
 * 纯函数，选择器全部来自 dom-contract.js。
 * ========================================================================== */
import { APPFRAME as F, FRAME_ATTRS as FA, RIGHTBAR as R } from "../dom-contract.js";

/** @returns {string} 会话卡样式表全文（单门控嵌套结构）。 */
export function cardCss() {
  // 唯一门控：结构签名失配 ⇒ 整块规则失效 ⇒ 回退原生贴边布局
  const gate = F.frame + ":has(> " + F.centerCol + " > " + F.mainPanel + ")";
  const docked =
    "&:not(" + FA.rightbarInstant + "):not(" + FA.rightbarFullscreen + "):has(" + R.panelOpen + ")";
  return [
    "/* ===== @local/codex-style \u00b7 \u4f1a\u8bdd\u533a\u5185\u5bb9\u5361\uff08\u67d4\u548c\u8fb9\u754c\uff0c\u5355\u95e8\u63a7\uff0c\u5931\u914d\u56de\u9000\u8d34\u8fb9\uff09 ===== */",
    "@supports selector(:has(*)) and selector(&) {",
    gate + " {",
    // centerCol = 地表衬垫：8pt 沟槽由内边距形成，衬垫底色即地表材质
    "  & > " + F.centerCol + " { padding: 8px 0 0 8px; background: var(--dsw-specific-sidebar-fill); }",
    // mainPanel = 卡本体：无描边无投影，圆角只切靠地表一侧，右侧/底部出血
    "  & > " + F.centerCol + " > " + F.mainPanel + " { background: var(--dsw-alias-bg-base); border-radius: 16px 0 0 16px; }",
    // 右侧栏停靠：右侧沟槽出现，四边皆内角 → 全圆角
    "  " + docked + " > " + F.centerCol + " { padding-right: 8px; }",
    "  " + docked + " > " + F.centerCol + " > " + F.mainPanel + " { border-radius: 16px; }",
    // darwin：沟槽衬垫与侧栏同一暖玻璃材质（tint），地表一体
    "  html[data-platform=darwin] & > " + F.centerCol + " { background: var(--dsw-specific-sidebar-tint); }",
    "}",
    "}",
  ].join("\n");
}
