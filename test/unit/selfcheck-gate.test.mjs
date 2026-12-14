/**
 * 自检探针的「默认零输出」契约（发布卫生回归锁）。
 *   node test/unit/selfcheck-gate.test.mjs
 *
 * 背景（2026-12-15 发布前核查）：排障期引入的调试输出绝不能进入发布版。
 * features/selfcheck.js 会写 html[data-cx-selfcheck]、打 console.info/table、
 * 并自驱动一次合成悬停（浮层会短暂弹出），因此它**必须默认关闭**。
 *
 * 这里用桩 DOM / 桩 window 直接调用 installSelfcheck，锁住三件事：
 *   1. 未开开关时：零 console 调用、零 setAttribute、零 setTimeout、零监听；
 *   2. 开关只认显式值：localStorage 为 "1" 或 hash/search 含 cx-selfcheck；
 *      其它取值（"0" / "true" / 缺失）一律不启用；
 *   3. 环境能力不足（无 document / 无 getComputedStyle）时 no-op 且不抛，
 *      不能因为探针跑不起来拖垮插件装配链（fail-open）。
 *
 * 注意：本测试只覆盖关闭态。开启态的采集逻辑由 smoke 的结构断言守护
 * （console 调用必须排在 `if (!enabled()) return` 之后）。
 */
import { installSelfcheck } from "../../src/features/selfcheck.js";
import { readFileSync } from "node:fs";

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

const CONSOLE_METHODS = ["log", "info", "warn", "error", "table", "debug", "trace", "dir"];

/** 记录式 console：install 期间任何输出都会被记账。 */
function captureConsole() {
  const calls = [];
  const saved = {};
  for (const method of CONSOLE_METHODS) {
    saved[method] = console[method];
    console[method] = (...args) => {
      calls.push({ method, text: args.map((a) => String(a)).join(" ") });
    };
  }
  return {
    calls,
    restore() {
      for (const method of CONSOLE_METHODS) console[method] = saved[method];
    },
    /** 只保留带插件前缀的记账（测试自身的输出不会被误计）。 */
    pluginCalls() {
      return calls.filter((c) => c.text.includes("codex-style"));
    },
  };
}

/** 最小 DOM 桩：只提供 installSelfcheck 提前读取的能力。 */
function makeDom(options = {}) {
  const attrs = [];
  const element = {
    setAttribute(name, value) {
      attrs.push({ name, value });
    },
    removeAttribute(name) {
      attrs.push({ name, removed: true });
    },
    getAttribute() {
      return null;
    },
  };
  const doc = {
    documentElement: element,
    body: { querySelector: () => null },
    querySelector: () => null,
    createElement: () => ({ appendChild() {}, setAttribute() {}, style: {} }),
  };
  const timers = [];
  const listeners = [];
  const win = {
    getComputedStyle: () => ({ getPropertyValue: () => "" }),
    setTimeout: (fn, ms) => {
      timers.push({ fn, ms });
      return timers.length;
    },
    clearTimeout: () => {},
    addEventListener: (type) => listeners.push(type),
    removeEventListener: () => {},
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
    innerWidth: 1440,
    innerHeight: 900,
    localStorage: options.localStorage,
    location: options.location || { hash: "", search: "" },
  };
  return { doc, win, attrs, timers, listeners };
}

/** 在桩环境里跑一次 install，返回全部观测结果。 */
function runInstall(options = {}) {
  const dom = makeDom(options);
  const capture = captureConsole();
  let disposer;
  let threw = null;
  try {
    globalThis.document = options.document === undefined ? dom.doc : options.document;
    globalThis.window = options.window === undefined ? dom.win : options.window;
    disposer = installSelfcheck({});
  } catch (error) {
    threw = error;
  } finally {
    capture.restore();
    delete globalThis.document;
    delete globalThis.window;
  }
  return {
    ...dom,
    threw,
    disposer,
    consoleCalls: capture.calls,
    pluginCalls: capture.pluginCalls(),
  };
}

const ok_flag = { getItem: () => "1" };
const off_flag = { getItem: () => null };
const zero_flag = { getItem: () => "0" };
const true_flag = { getItem: () => "true" };
const throwing_flag = {
  getItem() {
    throw new Error("SecurityError: storage disabled");
  },
};

// ---------- 1. 默认关闭：零输出、零写入、零定时器 ----------
{
  const r = runInstall({ localStorage: off_flag });
  eq(r.threw, null, "default (no flag) installs without throwing");
  eq(typeof r.disposer, "function", "default install returns a disposer");
  eq(r.consoleCalls, [], "default install writes nothing to console (no debug noise in release)");
  eq(r.attrs, [], "default install writes no DOM attribute");
  eq(r.timers, [], "default install schedules no timer (probe never wakes up)");
  eq(r.listeners, [], "default install registers no listener");
  r.disposer();
  ok("default-off disposer is a safe no-op");
}

// ---------- 2. 开关只认显式值 ----------
for (const [name, storage, expected] of [
  ["localStorage '0'", zero_flag, false],
  ["localStorage 'true'", true_flag, false],
  ["localStorage absent key", off_flag, false],
  ["localStorage throws (private mode)", throwing_flag, false],
  ["localStorage '1'", ok_flag, true],
  ["hash #cx-selfcheck", off_flag, true],
]) {
  const r = runInstall({
    localStorage: storage,
    location: name.startsWith("hash")
      ? { hash: "#cx-selfcheck", search: "" }
      : { hash: "", search: "" },
  });
  const enabled = r.timers.length > 0 || r.consoleCalls.length > 0 || r.attrs.length > 0;
  eq(enabled, expected, `probe ${expected ? "starts" : "stays silent"} for ${name}`);
  if (enabled) {
    r.disposer();
    eq(
      r.listeners.includes("resize"),
      true,
      `enabled probe (${name}) hooks resize for invalidation`
    );
  }
}

// ---------- 3. 能力守卫：环境不足时 no-op（fail-open） ----------
{
  const r = runInstall({ document: undefined });
  eq(r.threw, null, "missing document degrades to no-op (never breaks the install chain)");
  eq(r.consoleCalls, [], "missing document produces no console output");
  eq(r.attrs, [], "missing document writes no attribute");
  eq(typeof r.disposer, "function", "missing document still returns a disposer");
}

// ---------- 4. 代码形态：console 输出必须排在开关之后 ----------
// （结构断言在 smoke 里对全仓生效；此处补一条针对本模块的直读校验）
{
  const src = readFileSync(new URL("../../src/features/selfcheck.js", import.meta.url), "utf8");
  const gateAt = src.indexOf("if (!enabled()) return");
  // 只认真实调用点（banner 注释里也有 `console.info` 字样，不能按裸字符串判）。
  const callSites = ["console.info(TAG", "console.table(", "console.warn(TAG"].map((marker) => ({
    marker,
    at: src.indexOf(marker),
  }));
  if (gateAt === -1) fail("selfcheck must gate on enabled() before any collection");
  else if (callSites.every((site) => site.at === -1 || site.at > gateAt))
    ok("every selfcheck console call sits after the enabled() gate (unreachable when off)");
  else
    fail(
      "selfcheck emits console before the gate: " +
        callSites
          .filter((site) => site.at !== -1 && site.at <= gateAt)
          .map((site) => `${site.marker}@${site.at} < gate@${gateAt}`)
          .join(", ")
    );
  if (src.includes("console.log(") || src.includes("console.debug("))
    fail("selfcheck must not ship console.log/console.debug (debug leftovers)");
  else ok("selfcheck ships no console.log / console.debug");
}

console.log(
  failures === 0
    ? "\nALL SELFCHECK GATE CHECKS PASSED"
    : `\n${failures} SELFCHECK GATE CHECKS FAILED`
);
process.exit(failures === 0 ? 0 : 1);
