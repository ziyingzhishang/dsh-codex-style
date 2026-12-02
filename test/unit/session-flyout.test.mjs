/**
 * 最近会话浮层：纯函数单测（不碰 DOM，node 直跑）。
 *   node test/unit/session-flyout.test.mjs
 *
 * 覆盖：
 *  1. pickRecentSessions 的过滤（归档/空白草稿/子代理）与排序（updatedAt 倒序、
 *     同刻按 id 稳定）与上限；
 *  2. formatRelativeTime 的分档（刚刚/分钟/小时/天/日期）与脏输入兜底；
 *  3. 契约：行数据只含浮层需要的字段（不把宿主快照泄漏给 DOM 层）；
 *  4. 运行态归并：uiSession.sessionStatus 的 running/completionUnread → 行内
 *     running/completed（running 优先、列表快照 running 兜底、Map/普通对象都接）；
 *  5. 滚动归因：scrollMovesAnchor 只对「锚点的滚动祖先」返回 true——会话正文
 *     滚动（2026-12 用户裁定场景）必须返回 false，浮层不被抽走。
 */
import { pickRecentSessions, lookupStatus, formatRelativeTime, scrollMovesAnchor } from "../../src/features/session-flyout.js";

let failures = 0;
const fail = (msg) => { failures++; console.log("FAIL:", msg); };
const ok = (msg) => console.log("ok:", msg);
const eq = (actual, expected, msg) => {
  const a = JSON.stringify(actual);
  const b = JSON.stringify(expected);
  if (a === b) ok(msg);
  else fail(`${msg}\n  actual:   ${a}\n  expected: ${b}`);
};

const copy = {
  title: "最近会话",
  all: "全部会话",
  empty: "暂无最近会话",
  justNow: "刚刚",
  minutes: (n) => `${n} 分钟前`,
  hours: (n) => `${n} 小时前`,
  days: (n) => `${n} 天前`,
  date: (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`,
};

// ---------- 1. pickRecentSessions ----------
const now = Date.UTC(2026, 10, 30, 12, 0, 0);
const snapshot = {
  ids: ["s-old", "s-archived", "s-blank", "s-sub", "s-new", "s-mid", "s-dup"],
  byId: {
    "s-old": { displayTitle: "旧会话", updatedAt: now - 3 * 86400000, blank: false },
    "s-archived": { displayTitle: "已归档", updatedAt: now - 1000, blank: false },
    "s-blank": { displayTitle: "空白草稿", updatedAt: now - 500, blank: true },
    "s-sub": { displayTitle: "子代理", updatedAt: now - 600, blank: false, origin: "subagent" },
    "s-new": { displayTitle: "最新会话", updatedAt: now - 10, blank: false },
    "s-mid": { displayTitle: "", updatedAt: now - 60_000, blank: false },
    "s-dup": { displayTitle: "同刻", updatedAt: now - 60_000, blank: false },
  },
};
const rows = pickRecentSessions(snapshot, { archived: ["s-archived"], currentId: "s-new", limit: 10 });
eq(rows.map((r) => r.id), ["s-new", "s-dup", "s-mid", "s-old"], "filters archived/blank/subagent and sorts by updatedAt desc (ties by id)");
eq(rows[0].current, true, "marks the current session");
eq(rows[2].title, "s-mid", "falls back to the id when the host has no title yet");
eq(pickRecentSessions(snapshot, { archived: [], limit: 2 }).length, 2, "respects the row cap");
eq(pickRecentSessions(undefined, {}), [], "tolerates a missing snapshot");
eq(pickRecentSessions({ ids: [], byId: {} }, {}), [], "handles an empty snapshot");
eq(pickRecentSessions({ ids: ["missing"], byId: {} }, {}), [], "ignores ids without a byId row");
const setArchived = pickRecentSessions(snapshot, { archived: new Set(["s-old", "s-archived"]) });
eq(setArchived.map((r) => r.id), ["s-new", "s-dup", "s-mid"], "accepts a Set for archived ids");
eq(Object.keys(rows[0]).sort(), ["completed", "current", "id", "running", "title", "updatedAt"], "row shape is minimal (no host snapshot leakage)");

// ---------- 1b. 运行态（uiSession.sessionStatus → running / completed） ----------
eq(rows.map((r) => r.running), [false, false, false, false], "no statuses: nothing claims to be running");
eq(rows.map((r) => r.completed), [false, false, false, false], "no statuses: nothing claims an unread completion");
const statuses = new Map([
  ["s-new", { running: true, completionUnread: false }],
  ["s-mid", { running: false, completionUnread: true }],
  ["s-dup", { running: false, completionUnread: false }],
]);
const withStatus = pickRecentSessions(snapshot, { archived: ["s-archived"], currentId: "s-new", statuses, limit: 10 });
eq(withStatus.map((r) => r.id), ["s-new", "s-dup", "s-mid", "s-old"], "statuses do not change ordering");
eq(withStatus.map((r) => r.running), [true, false, false, false], "Map status marks the running session");
eq(withStatus.map((r) => r.completed), [false, false, true, false], "Map status marks the finished-but-unopened session");
eq(withStatus[3].running, false, "absent status entry does not invent a running flag");
const runningUnknown = pickRecentSessions(
  { ids: ["s-run"], byId: { "s-run": { displayTitle: "跑着", updatedAt: now, blank: false, running: true } } },
  { statuses: new Map() },
);
eq(runningUnknown[0].running, true, "falls back to the list snapshot running bit when the status map is silent");
eq(runningUnknown[0].completed, false, "list-snapshot running does not imply unread completion");
const bothFlags = pickRecentSessions(
  { ids: ["s-both"], byId: { "s-both": { displayTitle: "都有", updatedAt: now, blank: false } } },
  { statuses: { "s-both": { running: true, completionUnread: true } } },
);
eq(bothFlags[0].running, true, "plain-object statuses are accepted (Map or Record)");
eq(bothFlags[0].completed, false, "running suppresses completed (host clears the done reminder while running)");
eq(lookupStatus(undefined, "x"), undefined, "lookupStatus tolerates a missing source");
eq(lookupStatus(new Map([["x", { running: true }]]), "x").running, true, "lookupStatus reads a Map entry");
eq(lookupStatus({ x: { running: false } }, "x").running, false, "lookupStatus reads a plain-object entry");
eq(lookupStatus({ x: null }, "x"), undefined, "lookupStatus treats null entries as absent");

// ---------- 2. formatRelativeTime ----------
eq(formatRelativeTime(now - 5_000, now, copy), "刚刚", "under a minute reads just now");
eq(formatRelativeTime(now - 5 * 60_000, now, copy), "5 分钟前", "minutes bucket");
eq(formatRelativeTime(now - 3 * 3600_000, now, copy), "3 小时前", "hours bucket");
eq(formatRelativeTime(now - 2 * 86400_000, now, copy), "2 天前", "days bucket (under 30)");
const dateLabel = formatRelativeTime(Date.UTC(2026, 0, 5, 0, 0, 0), now, copy);
if (/2026-1-5/.test(dateLabel)) ok("beyond 30 days falls back to an absolute date");
else fail("absolute date fallback wrong: " + dateLabel);
eq(formatRelativeTime(0, now, copy), "刚刚", "unknown timestamp degrades to just now (no NaN)");
eq(formatRelativeTime(Number.NaN, now, copy), "刚刚", "NaN timestamp degrades to just now");
eq(formatRelativeTime(now + 60_000, now, copy), "刚刚", "future timestamps clamp to just now");

// ---------- 5. scrollMovesAnchor（滚动来源归因） ----------
const button = { id: "rail-icon" };
const ancestor = { contains: (node) => node === button, id: "rail-scroll-column" };
const contentArea = { contains: () => false, id: "conversation-scroller" };
const docLike = { contains: (node) => node === button, id: "document" };
eq(scrollMovesAnchor(ancestor, button), true, "rail scroll column owns the anchor → flyout closes (anchor moved)");
eq(scrollMovesAnchor(contentArea, button), false, "conversation-area scroll does not own the anchor → keep the flyout (user ruling 2026-12)");
eq(scrollMovesAnchor(docLike, button), true, "document scroll owns the anchor → flyout closes");
eq(scrollMovesAnchor(null, button), true, "unknown scroll target degrades to close (conservative)");
eq(scrollMovesAnchor(ancestor, null), true, "missing anchor degrades to close");
eq(scrollMovesAnchor({}, button), true, "window-like target without contains() degrades to close");
const throwing = { contains: () => { throw new Error("boom"); } };
eq(scrollMovesAnchor(throwing, button), true, "throwing contains() degrades to close (never keeps a floating card on a bad host object)");

console.log(failures === 0 ? "\nALL FLYOUT UNIT CHECKS PASSED" : `\n${failures} FLYOUT UNIT CHECKS FAILED`);
process.exit(failures === 0 ? 0 : 1);
