/* ==========================================================================
 * 消息区开关回归锁（1.15.11）
 *
 * 1. digest 在 0.3+ 已完成轮次被宿主整轮折叠，旧 CSS 无法穿透 JS hidden；
 *    继续展示开关会误导用户。该选项应从状态、属性层、CSS 与设置 UI 一并退场，
 *    旧配置中的 digest 字段只作为未知字段被忽略。
 * 2. ts 只能改动宿主要求悬停才显的行；宿主标为 always 的回复按钮、最新用户
 *    消息按钮与进行中操作必须保持原生可见性。
 * ========================================================================== */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { APPEARANCE_DEFAULTS, normalizeAppearance } from "../../src/settings/model.js";
import { installUiAttributes } from "../../src/settings/apply.js";
import { MESSAGE, OWN_ATTRS, PREF_ATTRS } from "../../src/dom-contract.js";
import { messageExtrasCss } from "../../src/styles/message-extras.js";

const ROOT = join(import.meta.dirname, "../..");
const ui = readFileSync(join(ROOT, "src/settings/ui.js"), "utf8");
const copy = readFileSync(join(ROOT, "src/settings/copy.js"), "utf8");
const css = messageExtrasCss();
const ACTIONS = MESSAGE.actionsBar;
const ACTION = MESSAGE.action;
const FEEDBACK_ACTION = MESSAGE.feedbackAction;

// digest：不再有设置值、属性写入、样式或 UI/文案残留。
assert.equal(Object.hasOwn(APPEARANCE_DEFAULTS, "digest"), false);
assert.equal(Object.hasOwn(normalizeAppearance({ digest: true }), "digest"), false);
assert.equal(Object.hasOwn(OWN_ATTRS, "digest"), false);
assert.equal(Object.hasOwn(PREF_ATTRS, "digest"), false);
assert.equal(Object.hasOwn(MESSAGE, "reasoningRoot"), false);
assert.doesNotMatch(css, /digest|reasoningRoot|reasoningSummary|reasoningSeparator/i);
assert.doesNotMatch(
  ui,
  /values\.digest|digestLabel|digestHint|previewDigest|cx-settings-preview-digest/
);
assert.doesNotMatch(copy, /digestLabel|digestHint|previewDigest/);

const attributes = new Map();
globalThis.document = {
  body: {
    setAttribute(name, value) {
      attributes.set(name, String(value));
    },
    removeAttribute(name) {
      attributes.delete(name);
    },
  },
};
const layer = installUiAttributes({ ts: true, digest: true });
assert.equal(attributes.get(OWN_ATTRS.ts), "on");
assert.equal(attributes.has("data-cx-digest"), false);
layer.dispose();

// ts：操作栏常显，但只在宿主原生会隐藏的上下文里压暗图标按钮。
assert.match(css, /body\[data-cx-ts=on\] .*\{ opacity: 1 !important; \}/);
assert.ok(css.includes("[data-actions-reveal='hover']"), "应限定宿主 hover 行");
assert.ok(
  css.includes(":has(~ :is([data-chat-flow-kind='user'], [data-chat-flow-kind='steering']))"),
  "应限定宿主的较早用户消息行"
);
assert.ok(css.includes(":has([data-action-ongoing])"), "进行中操作应保持可见");
assert.match(
  css,
  /:has\(\[data-action-ongoing\]\)[\s\S]*?\{\n {2}opacity: 1 !important;\n\}/,
  "进行中分支必须压过 hover 行上下文的选择器优先级（仅存在规则还不够，静止态实测曾仍为 0）"
);
assert.ok(css.includes(ACTION), "通用操作图标应纳入 ts 规则");
assert.ok(
  css.includes(FEEDBACK_ACTION),
  "消息反馈按钮（赞/踩）与复制/分支同栏，必须一起压暗并在 hover/focus 恢复"
);
assert.ok(
  css.includes("._5JWOia_action") && css.includes("._8_XoUG_action"),
  "反馈按钮须同时覆盖本地桌面旧前缀与官方 npm 新前缀"
);
assert.ok(
  css.includes(`:is(${ACTION}, ${FEEDBACK_ACTION})`),
  "两族图标应作为同一个图标集合逐条应用可见性规则，不能只处理第一族"
);
assert.ok(
  !css.includes(`body[data-cx-ts=on] ${ACTIONS} ${ACTION} {\n  opacity: 0;`),
  "不得再无条件压暗所有操作图标"
);
assert.equal(
  css.includes("data-actions-reveal='always'"),
  false,
  "不得为 always 行写覆盖规则，应由宿主原生样式与状态决定"
);

console.log("message-extras test OK");
