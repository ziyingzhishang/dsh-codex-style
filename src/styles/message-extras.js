/* ==========================================================================
 * 消息区两个「常显」开关（设置页 · 数据 Tab）
 *
 * 这两个偏好都没有对应的宿主渲染逻辑可改写——它们纯粹是**视觉显隐**，
 * 因此走 body 属性门控的纯 CSS 覆写（见 settings/apply.js 的 UI_ATTRS），
 * 不打 JS 补丁、不改宿主 React 树：去掉属性即瞬时回到宿主默认。
 *
 * 选择器来自宿主已编译样式表中的真实类名（从 dom-contract.js 的 MESSAGE 表
 * 取值；哈希前缀会随上游版本变，属既有签名门控策略的一部分：失配则本表规则
 * 自然失效，回退默认外观）。
 *
 * ── ts（每条消息旁常显发送时间） ─────────────────────────────
 * 宿主 MessageIconActions 把时间戳渲染在消息操作栏 `.ZITbJG_actions` 内：
 *   clock === "start" → 时间戳在栏首；clock === "end" → 在栏尾 .ZITbJG_endInfo。
 * 该栏默认只在 `[data-actions-reveal=always]`（整个回复结束时的那条）或
 * 悬停 / 聚焦时可见，其余消息的时间戳因此跟着隐形。
 * 覆写：把操作栏整体设为常显（opacity:1），但**保留**图标按钮的悬停淡出
 * 手感——只让时间戳常显，避免满屏复制/分支图标抢注意力。
 *
 * ── digest（思考 / 工具摘要行常显） ──────────────────────────
 * 宿主 ReasoningRow 的摘要行 `.ijfCxa_summary`（含分隔点）默认被
 *   `.ijfCxa_root:not([data-preview]) .ijfCxa_summary { display: none }`
 * 关掉——即只有流式进行中（data-preview）才显示标题摘要，结束即收起。
 * 覆写：取消这条限制，让每条推理块都露出摘要行。`data-preview` 本身的
 * 规则保留，因此流式期间行为与宿主一致。
 * ========================================================================== */

import { MESSAGE, OWN_ATTRS } from "../dom-contract.js";

/** 消息操作栏（MessageIconActions）。 */
const ACTIONS = MESSAGE.actionsBar;
/** 操作栏内图标按钮。 */
const ACTION = MESSAGE.action;
/** 推理行摘要容器（ReasoningRow）。 */
const REASONING_ROOT = MESSAGE.reasoningRoot;
const REASONING_SUMMARY = MESSAGE.reasoningSummary;
const REASONING_SEPARATOR = MESSAGE.reasoningSeparator;

/** 门控前缀：`body[<属性>=on]`（属性名见 OWN_ATTRS）。 */
const gate = (attr) => "body[" + attr + "=on] ";
const TS_GATE = gate(OWN_ATTRS.ts);
const DIGEST_GATE = gate(OWN_ATTRS.digest);

/**
 * 消息区常显开关的样式表。
 * @returns {string} 样式表全文。
 */
export function messageExtrasCss() {
  return (
    "/* ts: 消息操作栏常显，时间戳随之可见 */\n" +
    TS_GATE +
    ACTIONS +
    " { opacity: 1 !important; }\n" +
    /* 图标按钮仍保持「悬停才浮现」，只留下时间戳常显 */
    TS_GATE +
    ACTIONS +
    " " +
    ACTION +
    " {\n" +
    "  opacity: 0; transition: opacity 80ms;\n" +
    "}\n" +
    TS_GATE +
    ACTIONS +
    ":hover " +
    ACTION +
    ",\n" +
    TS_GATE +
    ACTIONS +
    ":focus-within " +
    ACTION +
    " {\n" +
    "  opacity: 1;\n" +
    "}\n" +
    /* 触屏 / 无悬停环境：图标也常显，否则永远点不到 */
    "@media (hover: none) {\n" +
    "  " +
    TS_GATE +
    ACTIONS +
    " " +
    ACTION +
    " { opacity: 1; }\n" +
    "}\n" +
    "\n" +
    "/* digest: 取消「仅流式中显示摘要」的限制 */\n" +
    DIGEST_GATE +
    REASONING_ROOT +
    ":not([data-preview]) " +
    REASONING_SUMMARY +
    ",\n" +
    DIGEST_GATE +
    REASONING_ROOT +
    ":not([data-preview]) " +
    REASONING_SEPARATOR +
    " {\n" +
    "  display: block;\n" +
    "}\n" +
    /* 分隔点原本是 2\u00d72 的 inline 方块，display:block 会拉成竖条，用 inline-block 还原 */
    DIGEST_GATE +
    REASONING_ROOT +
    ":not([data-preview]) " +
    REASONING_SEPARATOR +
    " {\n" +
    "  display: inline-block;\n" +
    "}\n"
  );
}
