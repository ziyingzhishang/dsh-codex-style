/**
 * 最近会话浮层：纯函数单测（不碰 DOM，node 直跑）。
 *   node test/unit/session-flyout.test.mjs
 *
 * 覆盖：
 *  1. pickRecentSessions 的过滤（归档/空白草稿/子代理）与排序（updatedAt 倒序、
 *     同刻按 id 稳定）与上限；
 *  2. formatRelativeTime 的分档（刚刚/分钟/小时/天/日期）与脏输入兜底；
 *  3. 契约：行数据只含浮层需要的字段（不把宿主快照泄漏给 DOM 层）。
 */
import { pickRecentSessions, formatRelativeTime } from "../../src/features/session-flyout.js";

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
eq(Object.keys(rows[0]).sort(), ["current", "id", "title", "updatedAt"], "row shape is minimal (no host snapshot leakage)");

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

console.log(failures === 0 ? "\nALL FLYOUT UNIT CHECKS PASSED" : `\n${failures} FLYOUT UNIT CHECKS FAILED`);
process.exit(failures === 0 ? 0 : 1);
