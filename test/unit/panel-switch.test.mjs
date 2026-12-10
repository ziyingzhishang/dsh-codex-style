/**
 * panel-switch 行为级测试（2026-11-30 用户反馈「返回主会话会话区从右往左滑入」）。
 * smoke.mjs 只断言样式表与「由面板态属性驱动」的静态契约；本文件用最小 DOM
 * stub **真实执行** installPanelSwitchGuard 生命周期：
 *   观察器只挂在 mainPanel 的单属性上 → 属性翻转才打标 → 计时到期撤回 →
 *   dispose 断开观察器、清计时器、撤回临时类（且不再打标）。
 *
 * 运行：node packages/codex-style/test/unit/panel-switch.test.mjs（无依赖）
 */
import { installPanelSwitchGuard } from "../../src/features/panel-switch.js";
import { APPFRAME as F, MAIN_PANEL, OWN } from "../../src/dom-contract.js";

let failures = 0;
const fail = (msg) => {
  failures++;
  console.log("FAIL:", msg);
};
const ok = (msg) => console.log("ok:", msg);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- 最小 DOM stub ----------
class FakeClassList {
  constructor() {
    this.set = new Set();
  }
  add(...cs) {
    cs.forEach((c) => this.set.add(c));
  }
  remove(...cs) {
    cs.forEach((c) => this.set.delete(c));
  }
  contains(c) {
    return this.set.has(c);
  }
}

class FakeElement {
  constructor() {
    this.classList = new FakeClassList();
  }
}

/** MutationObserver stub：记录 observe/disconnect，测试手动触发回调。 */
class FakeObserver {
  static instances = [];
  constructor(cb) {
    this.cb = cb;
    this.observed = null;
    this.opts = null;
    this.disconnected = false;
    FakeObserver.instances.push(this);
  }
  observe(target, opts) {
    this.observed = target;
    this.opts = opts;
  }
  disconnect() {
    this.disconnected = true;
  }
  /** 模拟一次属性变更通知。 */
  fire(records) {
    if (!this.disconnected) this.cb(records, this);
  }
}

const frame = new FakeElement();
const panel = new FakeElement();
let panelPresent = true;

globalThis.MutationObserver = FakeObserver;
globalThis.document = {
  querySelector(sel) {
    if (sel === F.frame) return frame;
    if (sel === F.mainPanel) return panelPresent ? panel : null;
    return null;
  },
};

// ---------- 1. 安装：观察器只盯面板态单属性 ----------
const dispose = installPanelSwitchGuard({ settleMs: 40 });
const obs = FakeObserver.instances[0];
if (FakeObserver.instances.length === 1) ok("one observer installed for the main panel");
else fail("expected exactly 1 observer, got " + FakeObserver.instances.length);
if (obs && obs.observed === panel) ok("observer target = mainPanel (single node, no subtree)");
else fail("observer target wrong: " + String(obs && obs.observed));
if (
  obs &&
  obs.opts &&
  obs.opts.attributes === true &&
  Array.isArray(obs.opts.attributeFilter) &&
  obs.opts.attributeFilter.length === 1 &&
  obs.opts.attributeFilter[0] === MAIN_PANEL.globalPanel
) {
  ok("observer filters the single panel-state attribute (zero subtree scans)");
} else fail("observer options wrong: " + JSON.stringify(obs && obs.opts));
if (obs && !obs.opts.subtree && !obs.opts.childList)
  ok("observer does not watch childList/subtree");
else fail("observer over-observes (childList/subtree set)");

// ---------- 2. 面板态翻转 → 打标 ----------
if (!frame.classList.contains(OWN.panelSwitch))
  ok("no marker before any panel switch (host easing untouched)");
else fail("marker present before the first switch");

obs.fire([{ attributeName: MAIN_PANEL.globalPanel }]);
if (frame.classList.contains(OWN.panelSwitch))
  ok("panel-state flip stamps cx-panel-switch on the frame");
else fail("stamp missing after panel-state flip");

// 无关属性变更不得打标（先撤回再验证）
await sleep(80);
if (!frame.classList.contains(OWN.panelSwitch))
  ok("marker retracts after the settle window (transition easing restored)");
else fail("marker never retracted");
obs.fire([{ attributeName: "data-something-else" }]);
if (!frame.classList.contains(OWN.panelSwitch))
  ok("unrelated attribute notifications do not stamp");
else fail("unrelated attribute notification stamped the frame");

// ---------- 3. 重复翻转重置计时窗口 ----------
obs.fire([{ attributeName: MAIN_PANEL.globalPanel }]);
await sleep(25);
obs.fire([{ attributeName: MAIN_PANEL.globalPanel }]);
await sleep(25);
if (frame.classList.contains(OWN.panelSwitch))
  ok("back-to-back switches extend the window (timer reset, no early retract)");
else fail("window not extended by a second switch");

// ---------- 4. 卸载：断开观察器 + 撤回标记 ----------
dispose();
if (obs.disconnected) ok("dispose disconnects the observer");
else fail("dispose left the observer connected");
if (!frame.classList.contains(OWN.panelSwitch))
  ok("dispose retracts the marker (host behaviour restored)");
else fail("dispose left the marker behind");
obs.cb([{ attributeName: MAIN_PANEL.globalPanel }], obs);
await sleep(60);
if (!frame.classList.contains(OWN.panelSwitch)) ok("post-dispose notifications cannot stamp again");
else fail("stamped after dispose");
dispose();
ok("dispose is idempotent");

// ---------- 5. mainPanel 晚挂载：有界重试 ----------
panelPresent = false;
FakeObserver.instances.length = 0;
const disposeLate = installPanelSwitchGuard({ settleMs: 40 });
if (FakeObserver.instances.length === 0)
  ok("late mount: no observer while mainPanel is absent (no crash)");
else fail("observer created before mainPanel existed");
panelPresent = true;
await sleep(220);
if (FakeObserver.instances.length === 1 && FakeObserver.instances[0].observed === panel)
  ok("late mount: bounded retry attaches the observer once the panel appears");
else fail("late mount retry did not attach: " + FakeObserver.instances.length);
disposeLate();

// ---------- 6. 环境缺 MutationObserver：安静降级 ----------
const savedMO = globalThis.MutationObserver;
delete globalThis.MutationObserver;
const disposeNoMO = installPanelSwitchGuard({ settleMs: 40 });
if (typeof disposeNoMO === "function") disposeNoMO();
ok("missing MutationObserver degrades quietly (fail-open to host easing)");
globalThis.MutationObserver = savedMO;

console.log(
  failures === 0
    ? "\npanel-switch: all assertions passed"
    : `\npanel-switch: ${failures} failure(s)`
);
process.exit(failures === 0 ? 0 : 1);
