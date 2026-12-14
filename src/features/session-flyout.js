/* ==========================================================================
 * 最近会话浮层（折叠 rail 上悬停「新会话」图标 → 弹出最近会话，一键切换）。
 *
 * 动机（2026-11-30 用户需求）：收起态侧栏只剩图标轨，切回旧会话必须先
 * 展开、滚动、再点行；希望图标悬停就能直接切到最近用过的会话。
 *
 * 为什么必须用服务而不是 DOM：
 *  - 宿主收起 settle 后把整个工作区/会话区卸载（SidebarRoot:
 *    `wide = drawer || !collapsed || !settled`，settle 后 regionArea 显示
 *    none），轨道里没有任何会话行可点；
 *  - 故本模块只读宿主**公开客户端服务**：
 *      sessions.list（快照：ids/byId/displayTitle/updatedAt/blank/origin/running）
 *      uiSession.sessionStatus（运行态 Map：running / completionUnread，
 *        宿主 SessionStatusDots 的同一份数据源）
 *      workspaces.list（archivedSessionIds，过滤已归档）
 *      uiWorkspace.openSession(id)（宿主唯一公开的会话导航入口；ISessions
 *      明确"navigation belongs to view owners"）
 *      layout.toggleSidebar()（底部「全部会话」展开侧栏）
 *  - 任一服务缺失（宿主版本差异）⇒ 本模块安静不装，样式与主题不受影响
 *    （fail-open：最坏退回宿主原行为，不阻断任何既有功能）。
 *
 * 交互时序：
 *  - 悬停图标 320ms 打开（< 宿主 500ms Tooltip 延迟；打开即撤宿主 Tooltip，
 *    保证同一位置只有一层浮层）；
 *  - 指针在「图标 ↔ 浮层」之间移动有 180ms 宽限，不闪断；
 *  - 键盘：聚焦图标（Tab）120ms 后打开；Esc 关闭并回焦图标；↑/↓ 在行间
 *    移动；Tab 关闭；点外部/缩放/侧栏展开都会关闭（不留悬空浮层）。
 *  - 滚动按来源分类（2026-12 用户裁定）：滚动容器**是锚点（图标）的祖先**
 *    （图标轨滚动列、文档滚动）才收起；与锚点无关的滚动（会话正文/工作区
 *    内容区）**一律忽略**——浮层是 fixed 定位、锚点没动就无需重排，悬停中
 *    内容区流式滚动不该把浮层从指针下抽走。
 *
 * 性能约定（与全插件同标准）：
 *  - 打开时一次 getBoundingClientRect（锚点定位），高度用 CSS 上限估算，
 *    不读浮层自身布局；
 *  - 事件全部 document 级委托，指针事件 passive；只有 pointerdown 捕获
 *    阶段非 passive（需要在宿主处理前收起浮层）；
 *  - 浮层正文每次重绘最多 10 行（上限常量），按会话所在目录分组渲染
 *    （v1.11.4 用户需求；分组键取自 sessions.list 的 cwd + workspaces.list
 *    的 items，均为宿主公开快照字段），无子树扫描；
 *  - 关闭即解绑订阅/观察器，卸载（dispose）后宿主行为原样恢复。
 * ========================================================================== */

import { resolveKey } from "../i18n.js";
import { SIDEBAR as S, CONVERSATION as C, OWN, OWN_ATTRS } from "../dom-contract.js";
import { FLYOUT } from "../styles/session-flyout.js";

/** 悬停意图延迟（ms）：短于宿主 Tooltip 的 500ms，避免两层浮层先后闪出。 */
const OPEN_DELAY_MS = 320;
/** 焦点进入触发按钮后的打开延迟（ms）：键盘用户不必等悬停意图。 */
const FOCUS_OPEN_DELAY_MS = 120;
/** 指针离开触发/浮层后的关闭宽限（ms）：跨 8px 缝隙不闪断。 */
const CLOSE_DELAY_MS = 180;
/** 最多展示的最近会话数。 */
const MAX_ROWS = 10;
/** 浮层与图标轨的水平间隙（px）。 */
const GAP_X = 8;
/** 浮层宽/高估算（与 styles/session-flyout.js 的 CSS 上限保持一致，仅用于定位）。 */
const FLYOUT_WIDTH = 296;
const FLYOUT_MAX_HEIGHT = 464;
const FLYOUT_MAX_HEIGHT_RATIO = 0.62;
/** 视口安全边距（px）。 */
const EDGE = 12;
/** rail 布局生效的最小视口宽度（与 rail 样式表的 @media 一致）。 */
const RAIL_MEDIA = "(min-width: 768px)";

/**
 * 相对时间文案（纯函数，单测覆盖）。
 * @param {number} updatedAt 最后更新时间（epoch ms）。
 * @param {number} now 当前时间（epoch ms）。
 * @param {{ justNow: string, minutes: (n: number) => string, hours: (n: number) => string, days: (n: number) => string, date: (d: Date) => string }} copy 文案表（仅用时间相关字段）。
 * @returns {string} 人类可读的时间标签。
 */
export function formatRelativeTime(updatedAt, now, copy) {
  const stamp = typeof updatedAt === "number" && Number.isFinite(updatedAt) ? updatedAt : 0;
  const delta = Math.max(0, now - stamp);
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  if (stamp === 0) return copy.justNow;
  if (delta < minute) return copy.justNow;
  if (delta < hour) return copy.minutes(Math.floor(delta / minute));
  if (delta < day) return copy.hours(Math.floor(delta / hour));
  if (delta < 30 * day) return copy.days(Math.floor(delta / day));
  return copy.date(new Date(stamp));
}

/**
 * 读取一个会话的运行态条目（纯函数）。
 * @param {any} statuses uiSession.sessionStatus 快照（Map 或普通对象；缺失为 undefined）。
 * @param {string} id 会话 id。
 * @returns {any} 状态条目，缺失时 undefined。
 */
export function lookupStatus(statuses, id) {
  if (statuses === undefined || statuses === null) return undefined;
  if (typeof statuses.get === "function") {
    const entry = statuses.get(id);
    return entry === undefined || entry === null ? undefined : entry;
  }
  const entry = statuses[id];
  return entry === undefined || entry === null ? undefined : entry;
}

/**
 * 从宿主会话快照里挑出「最近会话」行（纯函数，单测覆盖）。
 * 过滤：未归档、非空白草稿、非子代理会话；按 updatedAt 倒序，取前 limit 条。
 * @param {{ ids?: string[], byId?: Record<string, any> } | undefined} snapshot sessions.list 快照。
 * @param {{ archived?: string[] | Set<string>, currentId?: string | null, limit?: number, statuses?: Iterable<[string, any]> | Record<string, any> }} [options] 过滤与上限；statuses 为 uiSession.sessionStatus 快照。
 * @returns {Array<{ id: string, title: string, updatedAt: number, cwd: string | null, current: boolean, running: boolean, completed: boolean }>} 浮层行数据。
 */
export function pickRecentSessions(snapshot, options) {
  const rows = [];
  if (snapshot === undefined || snapshot === null) return rows;
  if (!Array.isArray(snapshot.ids) || snapshot.byId === undefined) return rows;
  const opts = options || {};
  const archived = opts.archived instanceof Set ? opts.archived : new Set(opts.archived || []);
  const currentId = typeof opts.currentId === "string" ? opts.currentId : null;
  const limit = typeof opts.limit === "number" && opts.limit > 0 ? opts.limit : MAX_ROWS;
  const byId = snapshot.byId;
  const statuses = opts.statuses;
  for (const id of snapshot.ids) {
    const row = byId[id];
    if (row === undefined || row === null) continue;
    if (row.blank === true) continue;
    if (row.origin === "subagent") continue;
    if (archived.has(id)) continue;
    // 运行态：uiSession.sessionStatus 为权威（宿主同源），缺失时退回列表快照
    // 自带的 running 位；completed 只认 completionUnread（结束但还没被打开）。
    const status = lookupStatus(statuses, id);
    const running =
      status !== undefined && typeof status.running === "boolean"
        ? status.running
        : row.running === true;
    rows.push({
      id,
      title:
        typeof row.displayTitle === "string" && row.displayTitle !== "" ? row.displayTitle : id,
      updatedAt: typeof row.updatedAt === "number" ? row.updatedAt : 0,
      // 宿主列表快照自带会话的项目目录（dsh-api-session-controller 的
      // projectList：`cwd` 为可选字段），分组只依赖它，不额外取服务。
      cwd: typeof row.cwd === "string" && row.cwd !== "" ? row.cwd : null,
      current: id === currentId,
      running: running === true,
      completed: running !== true && status !== undefined && status.completionUnread === true,
    });
  }
  rows.sort(function (left, right) {
    if (right.updatedAt !== left.updatedAt) return right.updatedAt - left.updatedAt;
    return left.id < right.id ? -1 : left.id > right.id ? 1 : 0;
  });
  return rows.slice(0, limit);
}

/**
 * 路径末级目录名（纯函数，单测覆盖）：分组标题的兜底来源。
 * 兼容 `/` 与 `\`；尾部斜杠忽略；根或空路径退回原值（如 `/` 仍是 `/`）。
 * @param {string} path 目录路径。
 * @returns {string} 末级目录名。
 */
export function directoryNameOf(path) {
  if (typeof path !== "string") return "";
  const trimmed = path.replace(/[\\/]+$/, "");
  if (trimmed === "") return typeof path === "string" ? path : "";
  const cut = Math.max(trimmed.lastIndexOf("/"), trimmed.lastIndexOf("\\"));
  const name = cut === -1 ? trimmed : trimmed.slice(cut + 1);
  return name === "" ? trimmed : name;
}

/**
 * 路径归一化（分组键去重）：去尾部斜杠、Windows 反斜杠转正斜杠。
 * @param {string} path 目录路径。
 * @returns {string} 归一化路径。
 */
function normalizePath(path) {
  return typeof path === "string" ? path.replace(/\\/g, "/").replace(/\/+$/, "") : "";
}

/**
 * 按会话所在目录分组（纯函数，单测覆盖）。
 *
 * 归属优先级：① 工作区快照里 `sessionIds` 命中该会话的工作区（宿主权威，
 * 覆盖"会话被移动/目录改名"）；② `cwd` 与工作区 `path` 精确相等；③ 只有
 * `cwd` ⇒ 用末级目录名当组名；④ 都没有 ⇒ ungrouped 组。
 * 组的顺序 = 行首次出现的顺序（行已按 updatedAt 倒序 ⇒ 最近活跃的目录在前）。
 *
 * @param {Array<{ id: string, cwd?: string | null, [key: string]: any }>} rows pickRecentSessions 的行。
 * @param {{ items?: Array<{ workspaceId?: string, path?: string, title?: string, sessionIds?: string[] }> } | undefined} workspaceSnapshot workspaces.list 快照。
 * @param {string} ungroupedLabel 未分组文案。
 * @returns {Array<{ key: string, label: string, path: string, rows: any[] }>} 分组（每组至少一行）。
 */
export function groupRecentSessions(rows, workspaceSnapshot, ungroupedLabel) {
  const groups = [];
  if (!Array.isArray(rows) || rows.length === 0) return groups;
  const items =
    workspaceSnapshot !== undefined &&
    workspaceSnapshot !== null &&
    Array.isArray(workspaceSnapshot.items)
      ? workspaceSnapshot.items
      : [];
  const ownerBySession = new Map();
  const byPath = new Map();
  for (const workspace of items) {
    if (workspace === undefined || workspace === null) continue;
    if (Array.isArray(workspace.sessionIds)) {
      for (const sessionId of workspace.sessionIds) ownerBySession.set(sessionId, workspace);
    }
    const workspacePath = normalizePath(workspace.path);
    if (workspacePath !== "") byPath.set(workspacePath, workspace);
  }
  const index = new Map();
  for (const row of rows) {
    const cwdPath = normalizePath(row.cwd);
    const workspace =
      ownerBySession.get(row.id) || (cwdPath === "" ? undefined : byPath.get(cwdPath));
    const key =
      workspace !== undefined &&
      typeof workspace.workspaceId === "string" &&
      workspace.workspaceId !== ""
        ? "ws:" + workspace.workspaceId
        : cwdPath !== ""
          ? "dir:" + cwdPath
          : "ungrouped";
    const label =
      workspace !== undefined && typeof workspace.title === "string" && workspace.title !== ""
        ? workspace.title
        : cwdPath !== ""
          ? directoryNameOf(row.cwd)
          : ungroupedLabel;
    const path =
      workspace !== undefined && typeof workspace.path === "string" && workspace.path !== ""
        ? workspace.path
        : cwdPath;
    let group = index.get(key);
    if (group === undefined) {
      group = { key, label, path, rows: [] };
      index.set(key, group);
      groups.push(group);
    }
    group.rows.push(row);
  }
  return groups;
}

/**
 * 滚动来源是否会移动浮层锚点（纯函数，单测覆盖）。
 *
 * 判据只有一条：**滚动容器是否是锚点按钮的祖先**（含 document 本身，
 * `document.contains(button) === true`）。会话正文/工作区内容区与 rail 图标
 * 不在同一滚动链上，它们的滚动事件命中捕获阶段时也绝不该关闭浮层。
 *
 * @param {any} target scroll 事件目标（document / Element / window / null）。
 * @param {any} button 浮层锚点（触发按钮）。
 * @returns {boolean} true = 可能移动锚点，需要重定位（或锚点出视口后收起）；
 *   false = 与锚点无关，浮层保持原样。
 */
export function scrollMovesAnchor(target, button) {
  if (button === null || button === undefined) return true;
  if (target === null || target === undefined) return true;
  // window 没有 contains：文档级滚动交给调用方按「视口变化」处理。
  if (typeof target.contains !== "function") return true;
  try {
    return target.contains(button) === true;
  } catch (error) {
    return true;
  }
}

/**
 * 浮层文案词典（四语：简中 / 英 / 繁港 / 繁台）。词典键归一与用户语言
 * 覆盖统一走 i18n.js resolveKey（宿主 locale 服务无繁中，由插件「界面
 * 语言」设置补齐）。相对时间保留紧凑格式（"5 分钟前" / "5m ago"）：
 * 浮层行空间有限，Intl.RelativeTimeFormat 的完整形式过长。
 */
export const FLYOUT_COPY = Object.freeze({
  zh: Object.freeze({
    title: "最近会话",
    all: "全部会话",
    empty: "暂无最近会话",
    ungrouped: "未分组",
    running: "运行中",
    completed: "运行结束，未打开",
    justNow: "刚刚",
    minutes: (n) => n + " 分钟前",
    hours: (n) => n + " 小时前",
    days: (n) => n + " 天前",
    date: (d) => d.getFullYear() + " 年 " + (d.getMonth() + 1) + " 月 " + d.getDate() + " 日",
  }),
  en: Object.freeze({
    title: "Recent sessions",
    all: "All sessions",
    empty: "No recent sessions",
    ungrouped: "Ungrouped",
    running: "Running",
    completed: "Finished, not opened",
    justNow: "just now",
    minutes: (n) => n + "m ago",
    hours: (n) => n + "h ago",
    days: (n) => n + "d ago",
    date: (d) => d.toISOString().slice(0, 10),
  }),
  /* 繁中（港澳用字）。键集与 zh/en 一致，由测试锁定。 */
  "zh-HK": Object.freeze({
    title: "最近會話",
    all: "全部會話",
    empty: "暫無最近會話",
    ungrouped: "未分組",
    running: "運行中",
    completed: "運行結束，未打開",
    justNow: "剛剛",
    minutes: (n) => n + " 分鐘前",
    hours: (n) => n + " 小時前",
    days: (n) => n + " 天前",
    date: (d) => d.getFullYear() + " 年 " + (d.getMonth() + 1) + " 月 " + d.getDate() + " 日",
  }),
  /* 繁中（台灣用字）。与 zh-HK 仅「打開/開啟」一处地区词差异。 */
  "zh-TW": Object.freeze({
    title: "最近會話",
    all: "全部會話",
    empty: "暫無最近會話",
    ungrouped: "未分組",
    running: "運行中",
    completed: "運行結束，未開啟",
    justNow: "剛剛",
    minutes: (n) => n + " 分鐘前",
    hours: (n) => n + " 小時前",
    days: (n) => n + " 天前",
    date: (d) => d.getFullYear() + " 年 " + (d.getMonth() + 1) + " 月 " + d.getDate() + " 日",
  }),
});

/**
 * 文案表（跟随文档语言）；浮层每次打开时现取，不在安装期固化。
 * @param {string} lang documentElement.lang。
 * @returns {{ title: string, all: string, empty: string, ungrouped: string, running: string, completed: string, justNow: string, minutes: (n: number) => string, hours: (n: number) => string, days: (n: number) => string, date: (d: Date) => string }} 文案。
 */
function copyFor(lang) {
  return FLYOUT_COPY[resolveKey(lang)] || FLYOUT_COPY.zh;
}

/**
 * 以「保留接收者」的方式调用宿主服务方法（一行都不能省成 `const m = x.m; m()`）。
 *
 * 背景（2026-12-15，1.15.7 回归）：0.3.0 的 `ctx.get('uiWorkspace')` 返回的是
 * 可追溯代理，`uiWorkspace.openSession` 取出来的是**未绑定方法**；而宿主
 * `openSession(target){ this.replaceMain(...) }`、`toggleSidebar(){ this.panels... }`
 * 都依赖 `this`。抽成局部常量再裸调用 ⇒ `this === undefined` ⇒ TypeError：
 *   ① `typeof fn === "function"` 判断照样通过，浮层正常弹出；
 *   ② 异常被上层 try/catch 降级成 `return false`，界面上只剩「浮层关了、会话没切」。
 * 因此服务方法一律经此调用（`fn.call(owner, ...)` 在代理与裸实例下都能正确解析）。
 *
 * 读取期异常（inject 守卫）按「该能力不可用」处理返回 false；**调用期异常不吞**，
 * 交给上层登记诊断——能力失效必须可观测。
 * @param {any} owner 服务实例（可为代理、可为裸对象）。
 * @param {string} key 方法名。
 * @param {...any} args 透传参数。
 * @returns {boolean} 是否真的调用到了方法。
 */
export function invokeOn(owner, key, ...args) {
  if (owner === undefined || owner === null) return false;
  let fn;
  try {
    fn = owner[key];
  } catch (error) {
    return false;
  }
  if (typeof fn !== "function") return false;
  fn.call(owner, ...args);
  return true;
}

/**
 * 浮层打开链路的现场诊断（模块级、跨安装共享，只读快照给 selfcheck 读）。
 *
 * 背景（2026-12-14）：0.3.0 上「悬停不弹」在外部只能观测到 present=false，
 * 无法区分三种静默失效——① pointerover 没命中触发按钮 ② isRailMode 判否
 * ③ open() 在数据/导航前置条件处提前 return ④ paint() 抛错导致 appendChild
 * 从未执行（最阴的一种：state 已建、DOM 没有）。这里把每一步的落点记成
 * 一个可枚举字符串，探针直接读，避免继续靠「再猜一轮」定位。
 */
export const FLYOUT_DIAG = {
  /** 收到 pointerover 的次数。 */
  pointerEvents: 0,
  /** pointerover 命中触发按钮（newSession 芯片）的次数。 */
  pointerHits: 0,
  /** 命中但 isRailMode 判否的次数。 */
  railModeRejects: 0,
  /** scheduleOpen 排期的打开意图数。 */
  scheduled: 0,
  /** 真正执行 open() 的次数。 */
  opens: 0,
  /** open() 里提前 return 的原因（最近一次）：null 表示未受阻。 */
  blocked: /** @type {string | null} */ (null),
  /** 成功挂载到 body 的次数。 */
  mounted: 0,
  /** 打开链路抛出的最近一次异常文案（含 paint/appendChild 阶段）。 */
  lastError: /** @type {string | null} */ (null),
  /** 点击行/「全部会话」时导航调用抛出的最近一次异常文案（空 = 未发生）。 */
  activateError: /** @type {string | null} */ (null),
  /** 清空诊断计数（探针在自驱动悬停前调用，保证读数对应当次动作）。 */
  reset() {
    FLYOUT_DIAG.pointerEvents = 0;
    FLYOUT_DIAG.pointerHits = 0;
    FLYOUT_DIAG.railModeRejects = 0;
    FLYOUT_DIAG.scheduled = 0;
    FLYOUT_DIAG.opens = 0;
    FLYOUT_DIAG.blocked = null;
    FLYOUT_DIAG.mounted = 0;
    FLYOUT_DIAG.lastError = null;
    FLYOUT_DIAG.activateError = null;
  },
};

/**
 * 安装最近会话浮层。
 * @param {{ get?: (name: string, strict?: boolean) => any }} [ctx] 客户端根上下文（服务按需惰性解析）。
 * @returns {() => void} 销毁函数（幂等安全）。
 */
export function installSessionFlyout(ctx) {
  const doc = typeof document === "undefined" ? undefined : document;
  const canRun =
    doc !== undefined &&
    typeof doc.querySelector === "function" &&
    typeof doc.addEventListener === "function" &&
    typeof window !== "undefined" &&
    typeof window.addEventListener === "function";
  if (!canRun) return function () {};

  /** @type {any} 当前打开的浮层状态（null = 关闭）。 */
  let state = null;
  /** @type {number | null} 打开意图计时器。 */
  let openTimer = null;
  /** @type {number | null} 关闭宽限计时器。 */
  let closeTimer = null;
  let disposed = false;

  /**
   * 惰性解析宿主客户端服务（未安装时返回 undefined，绝不抛错）。
   * @param {string} name 服务名。
   * @returns {any} 服务实例或 undefined。
   */
  const service = (name) => {
    if (ctx === undefined || ctx === null || typeof ctx.get !== "function") return undefined;
    try {
      return ctx.get(name, false);
    } catch (error) {
      return undefined;
    }
  };

  /**
   * 惰性读服务成员（读不到就当没有，绝不抛错）。
   *
   * 0.3.0 起宿主把部分服务成员登记为 Context 的「点号属性」
   * （如 uiSession.sessionStatus），读它会走 Cordis 的 inject 守卫：
   * 插件未在 inject 里声明该点号成员时直接抛
   * "cannot get property \"uiSession.sessionStatus\" without inject"。
   * 该守卫异常一旦冒泡就会打断整条打开链路（浮层不挂载），所以这里
   * 统一收口：inject 声明是正解，成员读取仍兜一层，保证降级而不是白屏。
   * @param {any} owner 服务实例。
   * @param {string} key 成员名。
   * @returns {any} 成员值或 undefined。
   */
  const prop = (owner, key) => {
    if (owner === undefined || owner === null) return undefined;
    try {
      return owner[key];
    } catch (error) {
      return undefined;
    }
  };

  // 文案在每次打开时按 documentElement.lang 现取：locale 服务在插件安装之后
  // 才把 lang 写成 zh-CN/en（dsh-client-locale:152-153），安装期快照会漏。
  let copy = copyFor(doc.documentElement ? doc.documentElement.lang : "");

  /** 清空打开意图计时器。 */
  const cancelOpen = () => {
    if (openTimer !== null) {
      window.clearTimeout(openTimer);
      openTimer = null;
    }
  };
  /** 清空关闭宽限计时器。 */
  const cancelClose = () => {
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
  };

  /**
   * 是否处于「轨布局」：收起态 + 非抽屉 + 非 Windows 标题栏档 + 视口 ≥768px。
   * 与 styles/rail.js 的门控同条件，避免在宽态/抽屉里弹出重复列表。
   * @param {Element} button 触发按钮。
   * @returns {boolean} 是否显示浮层。
   */
  const isRailMode = (button) => {
    const root = button.closest(S.root);
    if (root === null) return false;
    if (!root.classList.contains(S.collapsed.slice(1))) return false;
    if (root.hasAttribute(S.shortcutModal.slice(1, -1))) return false;
    if (doc.documentElement.hasAttribute(S.windowsTitlebar.slice(1, -1))) return false;
    if (typeof window.matchMedia === "function" && !window.matchMedia(RAIL_MEDIA).matches)
      return false;
    return true;
  };

  /**
   * 运行态快照：uiSession.sessionStatus 是宿主 SessionStatusDots 的同一份数据
   * （running / completionUnread）。服务或快照缺失时返回 undefined（=不显示状态点）。
   * @returns {any} ReadonlyMap<SessionId, {running?: boolean, completionUnread: boolean}> 或 undefined。
   */
  const statusesSnapshot = () => {
    const uiSession = service("uiSession");
    if (uiSession === undefined || uiSession === null) return undefined;
    const source = prop(uiSession, "sessionStatus");
    if (source === undefined || source === null || typeof source.getSnapshot !== "function")
      return undefined;
    try {
      return source.getSnapshot();
    } catch (error) {
      return undefined;
    }
  };

  /** 当前打开的会话 id（宿主在对话根内联发布）。 */
  const currentSessionId = () => {
    const root = doc.querySelector(C.root);
    const id = root === null ? null : root.getAttribute(C.sessionAttr);
    return typeof id === "string" && id !== "" ? id : null;
  };

  /** 打开一个会话（宿主公开导航入口）。 */
  const activate = (id) => {
    try {
      return invokeOn(service("uiWorkspace"), "openSession", id);
    } catch (error) {
      // 静默失败是上次回归的放大器：保留 this 修复前，这里的异常被吞掉，
      // 表现为「浮层关了、会话没切」。记进诊断，同类故障不再无声。
      FLYOUT_DIAG.activateError = String(error && error.message ? error.message : error);
      return false;
    }
  };

  /**
   * 构造浮层壳（不含行）。
   * @param {boolean} includeAll 是否渲染底部「全部会话」（需 layout.toggleSidebar 可用）。
   * @returns {{ root: Element, list: Element, all: Element | null }} 浮层节点。
   */
  const buildShell = (includeAll) => {
    const root = doc.createElement("div");
    root.className = FLYOUT.rootClass;
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-label", copy.title);
    root.setAttribute(OWN_ATTRS.flyout, "");
    const head = doc.createElement("div");
    head.className = FLYOUT.headClass;
    head.textContent = copy.title;
    const list = doc.createElement("div");
    list.className = FLYOUT.listClass;
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", copy.title);
    root.appendChild(head);
    root.appendChild(list);
    let all = null;
    if (includeAll) {
      all = doc.createElement("button");
      all.type = "button";
      all.className = FLYOUT.allClass;
      all.textContent = copy.all;
      root.appendChild(all);
    }
    return { root, list, all };
  };

  /** 单行 DOM。 */
  const buildRow = (entry) => {
    const row = doc.createElement("button");
    row.type = "button";
    row.className = FLYOUT.rowClass;
    row.setAttribute(FLYOUT.rowIdAttr, entry.id);
    if (entry.current) row.setAttribute("aria-current", "true");
    const dot = doc.createElement("span");
    dot.className = FLYOUT.dotClass;
    dot.setAttribute("aria-hidden", "true");
    const title = doc.createElement("span");
    title.className = FLYOUT.titleClass;
    title.textContent = entry.title;
    const meta = doc.createElement("span");
    meta.className = FLYOUT.metaClass;
    meta.textContent = formatRelativeTime(entry.updatedAt, Date.now(), copy);
    row.appendChild(dot);
    row.appendChild(title);
    row.appendChild(meta);
    // 运行态指示器：槽位常驻（无状态时点 visibility:hidden），避免状态切换时
    // 标题/时间左右跳。running 优先（宿主语义：运行中不显示 done）。
    const runState = entry.running === true ? "running" : entry.completed === true ? "done" : null;
    const status = doc.createElement("span");
    status.className = FLYOUT.statusClass;
    const statusDot = doc.createElement("span");
    statusDot.className = FLYOUT.statusDotClass;
    if (runState !== null) {
      statusDot.setAttribute(FLYOUT.statusStateAttr, runState);
      statusDot.setAttribute("role", "img");
      statusDot.setAttribute("aria-label", runState === "running" ? copy.running : copy.completed);
    } else {
      statusDot.setAttribute("aria-hidden", "true");
    }
    status.appendChild(statusDot);
    row.appendChild(status);
    row.addEventListener("click", () => {
      activate(entry.id);
      close();
    });
    return row;
  };

  /**
   * 一个目录分组：组头（目录名 + 会话数）+ 组内会话行。
   * @param {{ key: string, label: string, path: string, rows: any[] }} group groupRecentSessions 的分组。
   * @returns {Element} 分组容器。
   */
  const buildGroup = (group) => {
    const box = doc.createElement("div");
    box.className = FLYOUT.groupClass;
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", group.label + " (" + group.rows.length + ")");
    const head = doc.createElement("div");
    head.className = FLYOUT.groupHeadClass;
    // 组名可能被 truncate：完整目录路径挂原生 title，指针停下可读全文。
    if (group.path !== "") head.title = group.path;
    const name = doc.createElement("span");
    name.className = FLYOUT.groupNameClass;
    name.textContent = group.label;
    const count = doc.createElement("span");
    count.className = FLYOUT.groupCountClass;
    count.textContent = String(group.rows.length);
    head.appendChild(name);
    head.appendChild(count);
    box.appendChild(head);
    for (const entry of group.rows) box.appendChild(buildRow(entry));
    return box;
  };

  /**
   * 惰性绑定运行态订阅：uiSession 可能在插件安装后才就绪，故每次绘制都试一次；
   * 绑定成功后只绑一次（state.statusesBound）。
   */
  const bindStatuses = () => {
    if (state === null || state.statusesBound === true) return;
    const uiSession = service("uiSession");
    if (uiSession === undefined || uiSession === null) return;
    const source = prop(uiSession, "sessionStatus");
    if (source === undefined || source === null || typeof source.subscribe !== "function") return;
    try {
      const stop = source.subscribe(paint);
      if (typeof stop === "function") {
        state.stops.push(stop);
        state.statusesBound = true;
      }
    } catch (error) {
      /* 订阅失败不影响静态渲染 */
    }
  };

  /** 重绘行（订阅变更/首次打开时调用）。 */
  const paint = () => {
    if (state === null || disposed) return;
    if (typeof state.button.isConnected === "boolean" && !state.button.isConnected) {
      close();
      return;
    }
    const sessions = service("sessions");
    const list = prop(sessions, "list");
    const snapshot =
      list !== undefined && list !== null && typeof list.getSnapshot === "function"
        ? list.getSnapshot()
        : undefined;
    const workspaces = service("workspaces");
    const workspaceList = prop(workspaces, "list");
    const workspaceSnapshot =
      workspaceList !== undefined &&
      workspaceList !== null &&
      typeof workspaceList.getSnapshot === "function"
        ? workspaceList.getSnapshot()
        : undefined;
    const archived =
      workspaceSnapshot !== undefined && Array.isArray(workspaceSnapshot.archivedSessionIds)
        ? workspaceSnapshot.archivedSessionIds
        : [];
    const statuses = statusesSnapshot();
    const rows = pickRecentSessions(snapshot, {
      archived,
      currentId: currentSessionId(),
      limit: MAX_ROWS,
      statuses,
    });
    const fragment = doc.createDocumentFragment();
    if (rows.length === 0) {
      const empty = doc.createElement("div");
      empty.className = FLYOUT.emptyClass;
      empty.textContent = copy.empty;
      fragment.appendChild(empty);
    } else {
      // 按会话所在目录分组（工作区快照是权威归属，cwd 兜底）：
      // MAX_ROWS 仍按会话行计，组头不占行数预算。
      const groups = groupRecentSessions(rows, workspaceSnapshot, copy.ungrouped);
      for (const group of groups) fragment.appendChild(buildGroup(group));
    }
    state.list.replaceChildren(fragment);
    bindStatuses();
  };

  /** 锚点定位（一次 rect：图标右上角，超出视口则上收）。 */
  const place = (button, root) => {
    const rect = button.getBoundingClientRect();
    const viewportHeight = window.innerHeight || 800;
    const viewportWidth = window.innerWidth || 1200;
    const estimate = Math.min(viewportHeight * FLYOUT_MAX_HEIGHT_RATIO, FLYOUT_MAX_HEIGHT);
    let top = rect.top;
    if (top + estimate > viewportHeight - EDGE)
      top = Math.max(EDGE, viewportHeight - EDGE - estimate);
    let left = rect.right + GAP_X;
    if (left + FLYOUT_WIDTH > viewportWidth - EDGE)
      left = Math.max(EDGE, viewportWidth - EDGE - FLYOUT_WIDTH);
    root.style.left = Math.round(left) + "px";
    root.style.top = Math.round(top) + "px";
  };

  /** 打开浮层（幂等：同按钮重复调用只重绘）。 */
  const open = (button) => {
    FLYOUT_DIAG.opens += 1;
    if (disposed) {
      FLYOUT_DIAG.blocked = "disposed";
      return;
    }
    if (state !== null && state.button === button) {
      paint();
      return;
    }
    close();
    const sessions = service("sessions");
    const uiWorkspace = service("uiWorkspace");
    const canNavigate = typeof prop(uiWorkspace, "openSession") === "function";
    // 数据或导航任一缺失都不弹：弹出来点不动比不弹更糟（fail-open）。
    if (sessions === undefined || sessions === null || !canNavigate) {
      FLYOUT_DIAG.blocked =
        "missing:" +
        (sessions === undefined || sessions === null ? "sessions" : "") +
        (!canNavigate
          ? (sessions === undefined || sessions === null ? "+" : "") + "openSession"
          : "");
      return;
    }
    FLYOUT_DIAG.blocked = null;
    const layout = service("layout");
    const canExpand = typeof prop(layout, "toggleSidebar") === "function";
    copy = copyFor(doc.documentElement ? doc.documentElement.lang : "");
    const shell = buildShell(canExpand);
    state = {
      button,
      root: shell.root,
      list: shell.list,
      stops: [],
      observer: null,
      statusesBound: false,
    };
    if (shell.all !== null) {
      shell.all.addEventListener("click", () => {
        close();
        try {
          invokeOn(layout, "toggleSidebar");
        } catch (error) {
          /* 展开失败不影响已完成的收起动作 */
        }
      });
    }
    // 先挂载再绘制：绘制途中任何意外异常都不能让浮层停在「未挂载」状态
    // （曾因 inject 守卫异常打断 paint()，导致 mounted 永远为 0）。
    doc.body.appendChild(shell.root);
    FLYOUT_DIAG.mounted += 1;
    place(button, shell.root);
    try {
      paint();
    } catch (error) {
      FLYOUT_DIAG.lastError = String(error && error.message ? error.message : error);
    }
    doc.body.classList.add(OWN.flyoutOpen);
    const list = prop(sessions, "list");
    if (list !== undefined && list !== null && typeof list.subscribe === "function") {
      try {
        const stop = list.subscribe(paint);
        if (typeof stop === "function") state.stops.push(stop);
      } catch (error) {
        /* 订阅失败仍可用（首次 paint 已渲染） */
      }
    }
    const root = button.closest(S.root);
    if (root !== null && typeof MutationObserver === "function") {
      state.observer = new MutationObserver(() => {
        if (state === null || root.classList.contains(S.collapsed.slice(1))) return;
        close();
      });
      state.observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    }
  };

  /** 关闭浮层并释放订阅/观察器（幂等）。 */
  const close = () => {
    cancelOpen();
    cancelClose();
    if (state === null) return;
    const current = state;
    state = null;
    if (current.observer !== null) current.observer.disconnect();
    for (const stop of current.stops) {
      try {
        stop();
      } catch (error) {
        /* 单个订阅释放失败不阻断其余清理 */
      }
    }
    if (current.root.parentNode !== null) current.root.parentNode.removeChild(current.root);
    doc.body.classList.remove(OWN.flyoutOpen);
  };

  /**
   * 安排打开（重复意图重置计时）。
   * @param {Element} button 触发按钮。
   * @param {number} [delay] 延迟（ms），缺省 OPEN_DELAY_MS。
   */
  const scheduleOpen = (button, delay) => {
    cancelOpen();
    cancelClose();
    FLYOUT_DIAG.scheduled += 1;
    openTimer = window.setTimeout(
      () => {
        openTimer = null;
        if (disposed) return;
        // paint/appendChild 阶段抛错时，state 已建立但 DOM 从未落地——外部
        // 只能看到 present=false。这里兜住并记录，close() 负责回滚半成品。
        try {
          open(button);
        } catch (error) {
          FLYOUT_DIAG.lastError = String((error && error.message) || error);
          close();
        }
      },
      delay === undefined ? OPEN_DELAY_MS : delay
    );
  };

  /** 安排关闭（宽限内再次进入会取消；同时撤销尚未落地的打开意图）。 */
  const scheduleClose = () => {
    cancelOpen();
    cancelClose();
    closeTimer = window.setTimeout(() => {
      closeTimer = null;
      close();
    }, CLOSE_DELAY_MS);
  };

  /** 在行间移动焦点。 */
  const moveFocus = (step) => {
    if (state === null) return;
    const rows = Array.prototype.slice.call(state.root.querySelectorAll(FLYOUT.row));
    if (rows.length === 0) return;
    const index = rows.indexOf(doc.activeElement);
    const next = index === -1 ? 0 : Math.min(rows.length - 1, Math.max(0, index + step));
    if (typeof rows[next].focus === "function") rows[next].focus();
  };

  const onPointerOver = (event) => {
    if (disposed) return;
    FLYOUT_DIAG.pointerEvents += 1;
    const target = event.target;
    if (target === null || target === undefined || typeof target.closest !== "function") return;
    if (state !== null && state.root.contains(target)) {
      cancelClose();
      return;
    }
    const button = target.closest(S.newSession);
    if (button === null) return;
    FLYOUT_DIAG.pointerHits += 1;
    if (!isRailMode(button)) {
      FLYOUT_DIAG.railModeRejects += 1;
      return;
    }
    cancelClose();
    if (state !== null && state.button === button) return;
    scheduleOpen(button);
  };

  const onPointerOut = (event) => {
    if (disposed) return;
    const target = event.target;
    if (target === null || target === undefined || typeof target.closest !== "function") return;
    const inTrigger = target.closest(S.newSession) !== null;
    const inFlyout = state !== null && state.root.contains(target);
    if (!inTrigger && !inFlyout) return;
    scheduleClose();
  };

  const onPointerDown = (event) => {
    if (disposed || state === null) return;
    const target = event.target;
    if (target === null || target === undefined || typeof target.closest !== "function") return;
    if (state.root.contains(target)) return;
    close();
  };

  /** 点击外部/触发按钮本身即收起（键盘 Enter 与程序化点击不走 pointerdown）。 */
  const onClick = (event) => {
    if (disposed || state === null) return;
    const target = event.target;
    if (
      target !== null &&
      target !== undefined &&
      typeof state.root.contains === "function" &&
      state.root.contains(target)
    )
      return;
    close();
  };

  const onKeyDown = (event) => {
    if (disposed) return;
    const target = event.target;
    if (target === null || target === undefined || typeof target.closest !== "function") return;
    if (state === null) {
      if (event.key !== "ArrowDown") return;
      const button = target.closest(S.newSession);
      if (button === null || !isRailMode(button)) return;
      event.preventDefault();
      open(button);
      moveFocus(1);
      return;
    }
    // Esc 一律关闭（悬停打开时焦点可能仍在 body，不做包含判断）
    if (event.key === "Escape") {
      event.preventDefault();
      const button = state.button;
      close();
      if (typeof button.focus === "function") button.focus();
      return;
    }
    if (state.root.contains(target) || target.closest(S.newSession) === state.button) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        moveFocus(event.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (event.key === "Tab") close();
    }
  };

  const onFocusIn = (event) => {
    if (disposed) return;
    const target = event.target;
    if (target === null || target === undefined || typeof target.closest !== "function") return;
    if (state !== null && state.root.contains(target)) {
      cancelClose();
      return;
    }
    const button = target.closest(S.newSession);
    // 焦点离开「触发按钮 + 浮层」这一组：收起浮层（不遮挡新焦点处的操作）
    if (button === null) {
      if (state !== null) close();
      return;
    }
    if (!isRailMode(button)) return;
    cancelClose();
    scheduleOpen(button, FOCUS_OPEN_DELAY_MS);
  };

  /** 视口变化：浮层位置/列表锚定会失效，直接收起（避免悬空错位）。 */
  const onResize = () => {
    if (state !== null) close();
  };
  /**
   * 捕获阶段滚动：只处理「会移动锚点」的滚动。
   *  1) 浮层自身列表滚动 → 不算（否则一滚就关）；
   *  2) 会话正文/工作区内容区滚动 → **忽略**（与锚点无关；fixed 浮层无需重排。
   *     2026-12 用户裁定：悬停中内容区流式滚动不该把浮层从指针下抽走）；
   *  3) 图标轨滚动列 / 文档滚动 → 收起（锚点位置已变，不留悬空浮层）。
   */
  const onScroll = (event) => {
    if (state === null || disposed) return;
    const target = event.target;
    if (
      target !== null &&
      target !== undefined &&
      typeof state.root.contains === "function" &&
      state.root.contains(target)
    )
      return;
    if (!scrollMovesAnchor(target, state.button)) return;
    close();
  };

  doc.addEventListener("pointerover", onPointerOver, { passive: true });
  doc.addEventListener("pointerout", onPointerOut, { passive: true });
  doc.addEventListener("pointerdown", onPointerDown, true);
  doc.addEventListener("click", onClick, true);
  doc.addEventListener("keydown", onKeyDown, true);
  doc.addEventListener("focusin", onFocusIn, true);
  doc.addEventListener("scroll", onScroll, { capture: true, passive: true });
  window.addEventListener("resize", onResize, { passive: true });

  return function () {
    if (disposed) return;
    disposed = true;
    close();
    doc.removeEventListener("pointerover", onPointerOver);
    doc.removeEventListener("pointerout", onPointerOut);
    doc.removeEventListener("pointerdown", onPointerDown, true);
    doc.removeEventListener("click", onClick, true);
    doc.removeEventListener("keydown", onKeyDown, true);
    doc.removeEventListener("focusin", onFocusIn, true);
    doc.removeEventListener("scroll", onScroll, { capture: true });
    window.removeEventListener("resize", onResize);
  };
}
