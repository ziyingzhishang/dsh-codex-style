/* ==========================================================================
 * 消息区「时间戳常显」开关（设置页 · 数据 Tab）
 *
 * 这个偏好没有对应的宿主渲染逻辑，只改变时间戳的视觉可见性，因此走 body
 * 属性门控的纯 CSS 覆写（见 settings/apply.js）。宿主 MessageIconActions
 * 把时间戳渲染在操作栏 `.ZITbJG_actions` 内，该栏默认只在回复结束的最新项
 * （`data-actions-reveal=always`）或悬停 / 聚焦时可见。
 *
 * v1.15.11 起图标压暗只作用于宿主自己标为 hover 的回复尾部，以及被宿主
 * `:has(~ user)` 规则隐藏的较早用户消息；`always` 行、最新用户行、进行中
 * 操作与触屏环境一律不压暗。时间戳常显不再以「把所有操作图标都藏起来」为代价。
 *
 * v1.15.11 退场 digest：0.3+ 的完成轮次由宿主 React 状态整轮折叠，旧 CSS
 * 只能命中内部摘要节点却无法穿过 hidden 祖先；在全部声明支持的宿主上它都
 * 无法兑现承诺，因此不保留失效开关，交给宿主原生的摘要与分组。
 * ========================================================================== */

import { MESSAGE, OWN_ATTRS } from "../dom-contract.js";

/** 消息操作栏（MessageIconActions）。 */
const ACTIONS = MESSAGE.actionsBar;
/** 操作栏内通用图标按钮（复制、分支等）。 */
const ACTION = MESSAGE.action;
/** 操作栏内消息反馈按钮（赞、踩）；由独立宿主模块渲染，须与通用图标同显隐。 */
const FEEDBACK_ACTION = MESSAGE.feedbackAction;
/** 一栏内的全部图标按钮：只压暗其中一族会留下常亮残影。 */
const ICON = ":is(" + ACTION + ", " + FEEDBACK_ACTION + ")";

/** 门控前缀：`body[<属性>=on]`（属性名见 OWN_ATTRS）。 */
const gate = (attr) => "body[" + attr + "=on] ";
const TS_GATE = gate(OWN_ATTRS.ts);

/** 用户消息行（含 steering），与宿主 MessageIconActions.module.css 同口径。 */
const USER_ROW = ":is([data-chat-flow-kind='user'], [data-chat-flow-kind='steering'])";
/** 宿主用相邻用户消息判断「较早的用户消息」并隐藏整条操作栏。 */
const EARLIER_USER_ROW = USER_ROW + ":has(~ " + USER_ROW + ")";
/** 仅这两类上下文由宿主在静止态隐藏操作栏，ts 才需要恢复其图标压暗手感。 */
const HOST_HIDDEN_ROW = ":is([data-actions-reveal='hover'], " + EARLIER_USER_ROW + ")";

/**
 * 消息区时间戳常显的样式表。
 * @returns {string} 样式表全文。
 */
export function messageExtrasCss() {
  return (
    "/* ts: 消息操作栏常显，时间戳随之可见；图标显隐仍服从宿主上下文 */\n" +
    TS_GATE +
    ACTIONS +
    " { opacity: 1 !important; }\n" +
    "@media (hover: hover) {\n" +
    /* 只把宿主原生会隐藏的 hover 行 / 较早用户行压回 hover-only，不动 always 行 */
    "  " +
    TS_GATE +
    HOST_HIDDEN_ROW +
    " " +
    ACTIONS +
    " " +
    ICON +
    " {\n" +
    "    opacity: 0;\n" +
    "    transition: opacity 80ms;\n" +
    "  }\n" +
    "  " +
    TS_GATE +
    HOST_HIDDEN_ROW +
    ":hover " +
    ACTIONS +
    " " +
    ICON +
    ",\n" +
    "  " +
    TS_GATE +
    HOST_HIDDEN_ROW +
    ":focus-within " +
    ACTIONS +
    " " +
    ICON +
    " {\n" +
    "    opacity: 1;\n" +
    "  }\n" +
    "}\n" +
    /* 进行中的操作（如朗读）在静止态也必须可点，宿主 0.3+ 已有同口径规则。
     * !important 必须保留：上面的 hover 行选择器含 [data-actions-reveal='hover']
     * 与 :has(~ user) 两组上下文，优先级高于本分支；只写普通声明时即使本分支
     * 在后面，静止态图标仍会被压成 opacity:0（0.4.0-alpha.1 实测）。 */
    TS_GATE +
    ACTIONS +
    ":has([data-action-ongoing]) " +
    ICON +
    " {\n" +
    "  opacity: 1 !important;\n" +
    "}\n"
  );
}
