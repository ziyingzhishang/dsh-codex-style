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
 *     滚动（2026-12 用户裁定场景）必须返回 false，浮层不被抽走；
 *  6. 目录分组（v1.11.4）：directoryNameOf 的路径边界；groupRecentSessions 的
 *     归属优先级（工作区 sessionIds > cwd 精确匹配 > cwd 末级名 > 未分组）、
 *     组顺序（按最近活跃）、组内顺序与 cwd 透传。
 */
import {
  pickRecentSessions,
  lookupStatus,
  formatRelativeTime,
  scrollMovesAnchor,
  directoryNameOf,
  groupRecentSessions,
  invokeOn,
} from "../../src/features/session-flyout.js";

let failures = 0;
const fail = (msg) => {
  failures++;
  console.log("FAIL:", msg);
};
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
const rows = pickRecentSessions(snapshot, {
  archived: ["s-archived"],
  currentId: "s-new",
  limit: 10,
});
eq(
  rows.map((r) => r.id),
  ["s-new", "s-dup", "s-mid", "s-old"],
  "filters archived/blank/subagent and sorts by updatedAt desc (ties by id)"
);
eq(rows[0].current, true, "marks the current session");
eq(rows[2].title, "s-mid", "falls back to the id when the host has no title yet");
eq(pickRecentSessions(snapshot, { archived: [], limit: 2 }).length, 2, "respects the row cap");
eq(pickRecentSessions(undefined, {}), [], "tolerates a missing snapshot");
eq(pickRecentSessions({ ids: [], byId: {} }, {}), [], "handles an empty snapshot");
eq(pickRecentSessions({ ids: ["missing"], byId: {} }, {}), [], "ignores ids without a byId row");
const setArchived = pickRecentSessions(snapshot, { archived: new Set(["s-old", "s-archived"]) });
eq(
  setArchived.map((r) => r.id),
  ["s-new", "s-dup", "s-mid"],
  "accepts a Set for archived ids"
);
eq(
  Object.keys(rows[0]).sort(),
  ["completed", "current", "cwd", "id", "running", "title", "updatedAt"],
  "row shape is minimal (no host snapshot leakage; cwd is the grouping key)"
);

// ---------- 1b. 运行态（uiSession.sessionStatus → running / completed） ----------
eq(
  rows.map((r) => r.running),
  [false, false, false, false],
  "no statuses: nothing claims to be running"
);
eq(
  rows.map((r) => r.completed),
  [false, false, false, false],
  "no statuses: nothing claims an unread completion"
);
const statuses = new Map([
  ["s-new", { running: true, completionUnread: false }],
  ["s-mid", { running: false, completionUnread: true }],
  ["s-dup", { running: false, completionUnread: false }],
]);
const withStatus = pickRecentSessions(snapshot, {
  archived: ["s-archived"],
  currentId: "s-new",
  statuses,
  limit: 10,
});
eq(
  withStatus.map((r) => r.id),
  ["s-new", "s-dup", "s-mid", "s-old"],
  "statuses do not change ordering"
);
eq(
  withStatus.map((r) => r.running),
  [true, false, false, false],
  "Map status marks the running session"
);
eq(
  withStatus.map((r) => r.completed),
  [false, false, true, false],
  "Map status marks the finished-but-unopened session"
);
eq(withStatus[3].running, false, "absent status entry does not invent a running flag");
const runningUnknown = pickRecentSessions(
  {
    ids: ["s-run"],
    byId: { "s-run": { displayTitle: "跑着", updatedAt: now, blank: false, running: true } },
  },
  { statuses: new Map() }
);
eq(
  runningUnknown[0].running,
  true,
  "falls back to the list snapshot running bit when the status map is silent"
);
eq(runningUnknown[0].completed, false, "list-snapshot running does not imply unread completion");
const bothFlags = pickRecentSessions(
  { ids: ["s-both"], byId: { "s-both": { displayTitle: "都有", updatedAt: now, blank: false } } },
  { statuses: { "s-both": { running: true, completionUnread: true } } }
);
eq(bothFlags[0].running, true, "plain-object statuses are accepted (Map or Record)");
eq(
  bothFlags[0].completed,
  false,
  "running suppresses completed (host clears the done reminder while running)"
);
eq(lookupStatus(undefined, "x"), undefined, "lookupStatus tolerates a missing source");
eq(
  lookupStatus(new Map([["x", { running: true }]]), "x").running,
  true,
  "lookupStatus reads a Map entry"
);
eq(
  lookupStatus({ x: { running: false } }, "x").running,
  false,
  "lookupStatus reads a plain-object entry"
);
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
eq(
  scrollMovesAnchor(ancestor, button),
  true,
  "rail scroll column owns the anchor → flyout closes (anchor moved)"
);
eq(
  scrollMovesAnchor(contentArea, button),
  false,
  "conversation-area scroll does not own the anchor → keep the flyout (user ruling 2026-12)"
);
eq(scrollMovesAnchor(docLike, button), true, "document scroll owns the anchor → flyout closes");
eq(scrollMovesAnchor(null, button), true, "unknown scroll target degrades to close (conservative)");
eq(scrollMovesAnchor(ancestor, null), true, "missing anchor degrades to close");
eq(scrollMovesAnchor({}, button), true, "window-like target without contains() degrades to close");
const throwing = {
  contains: () => {
    throw new Error("boom");
  },
};
eq(
  scrollMovesAnchor(throwing, button),
  true,
  "throwing contains() degrades to close (never keeps a floating card on a bad host object)"
);

// ---------- 6. 目录分组 ----------
const withCwd = pickRecentSessions(
  {
    ids: ["a", "b", "c"],
    byId: {
      a: { displayTitle: "A", updatedAt: now - 1_000, blank: false, cwd: "/Users/me/proj-alpha" },
      b: { displayTitle: "B", updatedAt: now - 2_000, blank: false, cwd: "/Users/me/proj-beta/" },
      c: { displayTitle: "C", updatedAt: now - 3_000, blank: false },
    },
  },
  {}
);
eq(
  withCwd.map((r) => r.cwd),
  ["/Users/me/proj-alpha", "/Users/me/proj-beta/", null],
  "cwd is carried through for grouping (null when the host omits it)"
);

eq(directoryNameOf("/Users/me/proj-alpha"), "proj-alpha", "directoryNameOf: posix path");
eq(
  directoryNameOf("/Users/me/proj-alpha/"),
  "proj-alpha",
  "directoryNameOf: trailing slash ignored"
);
eq(directoryNameOf("C:\\Users\\me\\proj"), "proj", "directoryNameOf: windows separators");
eq(directoryNameOf("/"), "/", "directoryNameOf: filesystem root keeps the root");
eq(directoryNameOf(""), "", "directoryNameOf: empty path stays empty");
eq(directoryNameOf(undefined), "", "directoryNameOf: non-string degrades to empty");

const workspaceSnapshot = {
  items: [
    {
      workspaceId: "w1",
      path: "/Users/me/proj-alpha",
      title: "Alpha 项目",
      sessionIds: ["a", "c-moved"],
    },
    { workspaceId: "w2", path: "/Users/me/proj-beta", title: "", sessionIds: [] },
  ],
};
const ungrouped = "未分组";
const moved = pickRecentSessions(
  {
    ids: ["c-moved"],
    byId: {
      "c-moved": { displayTitle: "被移动的会话", updatedAt: now, blank: false, cwd: "/elsewhere" },
    },
  },
  {}
);
const groups = groupRecentSessions([...withCwd, ...moved], workspaceSnapshot, ungrouped);
eq(
  groups.map((g) => g.key),
  ["ws:w1", "ws:w2", "ungrouped"],
  "groups ordered by first appearance (most recent directory first)"
);
eq(
  groups.map((g) => g.label),
  ["Alpha 项目", "proj-beta", ungrouped],
  "workspace title wins, cwd basename is the fallback, ungrouped label last"
);
eq(
  groups.map((g) => g.rows.length),
  [2, 1, 1],
  "each row lands in exactly one group"
);
eq(
  groups[0].rows.map((r) => r.id),
  ["a", "c-moved"],
  "workspace sessionIds membership beats a conflicting cwd (rows keep their input order)"
);
eq(
  groups[0].path,
  "/Users/me/proj-alpha",
  "group carries the workspace path (full path in the header tooltip)"
);
eq(
  groups[1].rows.map((r) => r.id),
  ["b"],
  "cwd matched to a workspace by path (trailing slash tolerated)"
);

const unmatched = groupRecentSessions(
  [{ id: "x", cwd: "/Users/me/other/", title: "X" }],
  { items: workspaceSnapshot.items },
  ungrouped
);
eq(
  unmatched.map((g) => [g.key, g.label, g.path]),
  [["dir:/Users/me/other", "other", "/Users/me/other"]],
  "unregistered directory groups by its own last segment"
);
eq(groupRecentSessions([], workspaceSnapshot, ungrouped), [], "no rows means no groups");
eq(
  groupRecentSessions([{ id: "n", cwd: null, title: "N" }], undefined, ungrouped).map(
    (g) => g.label
  ),
  [ungrouped],
  "no workspace snapshot and no cwd degrades to the ungrouped label"
);

// ---------- 7. invokeOn：服务方法必须保留接收者（1.15.7 回归锁） ----------
// 宿主 openSession/toggleSidebar 都是依赖 this 的方法；抽成局部常量再裸调用会
// 抛 TypeError，而外层 try/catch 把它降级成「浮层关了、会话没切」。这里的假服务
// 刻意用「原型方法 + 读 this」的形态，裸调用必然失败，从而锁住该回归。
class FakeWorkspaceService {
  constructor() {
    this.opened = [];
    this.calls = 0;
  }
  openSession(id) {
    this.calls += 1;
    this.opened.push(id);
    return "ok";
  }
  get ghost() {
    throw new Error('cannot get property "ghost" without inject');
  }
}

const fakeService = new FakeWorkspaceService();
eq(invokeOn(fakeService, "openSession", "s-1"), true, "invokeOn calls a prototype method");
eq(fakeService.opened, ["s-1"], "invokeOn keeps the receiver (this === owner)");

const detached = fakeService.openSession;
let detachedThrew = false;
try {
  // 演示被锁住的旧写法：抽出来裸调用 ⇒ this undefined ⇒ TypeError
  detached("s-2");
} catch (error) {
  detachedThrew = error instanceof TypeError;
}
eq(detachedThrew, true, "control: the old `const m = o.m; m()` form really does throw");
eq(
  fakeService.opened,
  ["s-1"],
  "control: the detached call never reached the receiver (the 1.15.7 bug)"
);

eq(invokeOn({}, "openSession", "x"), false, "missing method reports false instead of throwing");
eq(invokeOn(null, "openSession", "x"), false, "null owner reports false");
eq(invokeOn(undefined, "openSession", "x"), false, "undefined owner reports false");
eq(
  invokeOn({ openSession: "nope" }, "openSession", "x"),
  false,
  "non-function member reports false"
);
eq(invokeOn(fakeService, "ghost"), false, "throwing getter (inject guard) degrades to false");

// 调用期异常不吞：交给上层登记 FLYOUT_DIAG.activateError
let callThrew = null;
try {
  invokeOn(
    {
      openSession() {
        throw new Error("boom");
      },
    },
    "openSession",
    "x"
  );
} catch (error) {
  callThrew = error;
}
eq(callThrew && callThrew.message, "boom", "invoke-time errors surface to the caller (observable)");

console.log(
  failures === 0 ? "\nALL FLYOUT UNIT CHECKS PASSED" : `\n${failures} FLYOUT UNIT CHECKS FAILED`
);
process.exit(failures === 0 ? 0 : 1);
