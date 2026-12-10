/**
 * composer-resize 行为级测试（2026-11-26 会诊 arch-2/CR-3 补洞）。
 * smoke.mjs 只做打包/契约面断言；本文件用最小 DOM stub **真实执行**
 * installComposerResize 生命周期：发现→绑定→拖拽状态机→卸载还原，
 * 并封死 CR-1（dispose 后排队 microtask 重绑定泄漏）的回归。
 *
 * 运行：node packages/codex-style/test/unit/composer-resize.test.mjs（无依赖）
 */
import { installComposerResize } from "../../src/features/composer-resize.js";
import { OWN, STORAGE_KEYS, VARS, OWN_VARS } from "../../src/dom-contract.js";
import { HANDLE } from "../../src/styles/composer.js";

let failures = 0;
const fail = (msg) => {
  failures++;
  console.log("FAIL:", msg);
};
const ok = (msg) => console.log("ok:", msg);
const tick = () => new Promise((r) => setTimeout(r, 30));

// ---------- 最小 DOM stub ----------
const stats = { add: 0, remove: 0, windowAdd: 0, windowRemove: 0 };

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
  toggle(c, on) {
    on ? this.set.add(c) : this.set.delete(c);
  }
  contains(c) {
    return this.set.has(c);
  }
}

class FakeElement {
  constructor({
    card = null,
    matchCard = false,
    top = 100,
    height = 200,
    left = 0,
    width = 800,
  } = {}) {
    this.classList = new FakeClassList();
    this.listeners = new Map();
    this.isConnected = true;
    this.clientHeight = height;
    this.nodeType = 1;
    this._card = card;
    this._matchCard = matchCard;
    this._top = top;
    this._left = left;
    this._width = width;
    this.style = {
      _h: "",
      _props: new Map(),
      get height() {
        return this._h;
      },
      set height(v) {
        this._h = v;
      },
      setProperty(k, v) {
        this._props.set(k, String(v));
      },
      removeProperty(k) {
        this._props.delete(k);
      },
      getPropertyValue(k) {
        return this._props.get(k) ?? "";
      },
    };
  }
  getBoundingClientRect() {
    return { top: this._top, left: this._left, width: this._width };
  }
  addEventListener(type, fn) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(fn);
    stats.add++;
    if (this._isWindow) stats.windowAdd++;
  }
  removeEventListener(type, fn) {
    const arr = this.listeners.get(type) || [];
    const i = arr.indexOf(fn);
    if (i >= 0) arr.splice(i, 1);
    stats.remove++;
    if (this._isWindow) stats.windowRemove++;
  }
  dispatch(type, evt) {
    for (const fn of [...(this.listeners.get(type) || [])]) fn(evt);
  }
  listenerCount() {
    let n = 0;
    for (const arr of this.listeners.values()) n += arr.length;
    return n;
  }
  closest() {
    return this._card;
  }
  matches() {
    return this._matchCard;
  }
  querySelector() {
    return null;
  }
  setPointerCapture() {}
  releasePointerCapture() {}
}

function makeComposer(top = 100) {
  const card = new FakeElement({ top });
  const scrollEl = new FakeElement({ card });
  scrollEl.closest = () => card;
  return { card, scrollEl };
}

// 全局环境（每个用例重置）
let scrollEls = [];
let moInstance = null;
class FakeMutationObserver {
  constructor(cb) {
    this.cb = cb;
    this.observed = null;
    moInstance = this;
  }
  observe(el, opts) {
    this.observed = { el, opts };
  }
  disconnect() {
    this.disconnected = true;
  }
}
class FakeResizeObserver {
  constructor(cb) {
    this.cb = cb;
  }
  observe() {}
  disconnect() {
    this.disconnected = true;
  }
}
const fakeWindow = new FakeElement();
fakeWindow._isWindow = true;
fakeWindow.innerHeight = 1000;

const storage = new Map();
/** body 内联变量（模拟宿主 `document.body.style.setProperty('--dsh-content-font-size', …)`）。 */
const fontVars = new Map();
function setupEnv({ storageThrows = false } = {}) {
  scrollEls = [];
  moInstance = null;
  fontVars.clear();
  globalThis.document = {
    querySelector: () => null,
    // 真实 DOM 语义：querySelectorAll 只返回仍在文档中的节点
    querySelectorAll: () =>
      scrollEls.filter((e) => e.isConnected && (!e._card || e._card.isConnected)),
    documentElement: new FakeElement(),
    body: { style: { getPropertyValue: (k) => fontVars.get(k) ?? "" } },
  };
  globalThis.window = fakeWindow;
  globalThis.MutationObserver = FakeMutationObserver;
  globalThis.ResizeObserver = FakeResizeObserver;
  globalThis.localStorage = {
    getItem(k) {
      if (storageThrows) throw new Error("denied");
      return storage.get(k) ?? null;
    },
    setItem(k, v) {
      if (storageThrows) throw new Error("denied");
      storage.set(k, v);
    },
    removeItem(k) {
      if (storageThrows) throw new Error("denied");
      storage.delete(k);
    },
  };
}

const evt = (extra = {}) => ({
  button: 0,
  clientY: 100,
  pointerId: 1,
  preventDefault() {
    this.prevented = true;
  },
  ...extra,
});

// ---------- 用例 1：发现与绑定（每卡 6 监听） ----------
setupEnv();
{
  const a = makeComposer(100);
  const b = makeComposer(300);
  scrollEls = [a.scrollEl, b.scrollEl];
  const dispose = installComposerResize();
  if (a.card.listenerCount() === 6 && b.card.listenerCount() === 6)
    ok("scan binds each composer card with 6 listeners (2 cards)");
  else fail(`bind counts wrong: a=${a.card.listenerCount()} b=${b.card.listenerCount()}`);
  if (stats.windowAdd === 4)
    ok("probe window listeners registered per card (resize + capture scroll, 2 cards)");
  else fail("window listener count = " + stats.windowAdd);
  // 卸载对账：add/remove 全部对称，inline height 还原
  a.scrollEl.style.height = "250px";
  dispose();
  if (stats.remove === stats.add && a.card.listenerCount() === 0 && b.card.listenerCount() === 0) {
    ok(`dispose symmetric: ${stats.add} adds == ${stats.remove} removes, zero live listeners`);
  } else
    fail(
      `dispose asymmetry: add=${stats.add} remove=${stats.remove}, live=${a.card.listenerCount() + b.card.listenerCount()}`
    );
  if (a.scrollEl.style.height === "" && b.scrollEl.style.height === "")
    ok("dispose restores inline height (non-destructive rollback)");
  else fail("inline height not restored: " + a.scrollEl.style.height);
  if (moInstance && moInstance.disconnected) ok("MutationObserver disconnected at dispose");
  else fail("MutationObserver still connected");
}

// ---------- 用例 2：CR-1 竞态——dispose 后排队的 scan 不得重绑定 ----------
setupEnv();
{
  const dispose = installComposerResize(); // 0 张卡
  const addBefore = stats.add;
  // 模拟 MutationObserver 回调：新增子树含 composer → scheduleScan 排队
  const fresh = makeComposer(200);
  moInstance.cb([
    {
      type: "childList",
      addedNodes: [{ nodeType: 1, matches: () => true, querySelector: () => null }],
    },
  ]);
  dispose(); // 在排队的 microtask 之前卸载
  await tick(); // 让排队的 scan 跑完
  scrollEls.push(fresh.scrollEl); // 即便此刻 DOM 里出现了新 composer
  await tick();
  if (stats.add === addBefore && fresh.card.listenerCount() === 0)
    ok("CR-1 latch: queued scan after dispose never re-binds (no listener leak)");
  else
    fail(
      `CR-1 leak: add delta=${stats.add - addBefore}, fresh card listeners=${fresh.card.listenerCount()}`
    );
}

// ---------- 用例 3：拖拽状态机（起手→按帧写→收尾持久化） ----------
setupEnv();
{
  const { card, scrollEl } = makeComposer(100);
  scrollEls = [scrollEl];
  const dispose = installComposerResize();
  card.dispatch("pointerdown", evt());
  if (card.classList.contains(OWN.dragging))
    ok("pointerdown within strip starts drag (class on card, not documentElement)");
  else fail("dragging class not set on card");
  if (!globalThis.document.documentElement.classList.contains(OWN.dragging))
    ok("documentElement untouched (CR-2 whole-tree invalidation avoided)");
  else fail("documentElement class churn regressed");
  card.dispatch("pointermove", evt({ clientY: 50 }));
  await tick(); // 等一帧（setTimeout 16ms 兜底调度）
  if (scrollEl.style.height === "250px")
    ok("rAF-coalesced write lands once per frame (startH 200 + delta 50 = 250px)");
  else fail("frame write wrong: " + scrollEl.style.height);
  scrollEl.clientHeight = 250; // 模拟布局回读
  card.dispatch("pointerup", evt({ clientY: 50 }));
  if (scrollEl.style.height === "250px" && storage.get(STORAGE_KEYS.composerHeight) === "250") {
    ok("pointerup persists height to localStorage (" + STORAGE_KEYS.composerHeight + "=250)");
  } else
    fail(
      `persist wrong: h=${scrollEl.style.height} store=${storage.get(STORAGE_KEYS.composerHeight)}`
    );
  if (!card.classList.contains(OWN.dragging)) ok("dragging class removed at pointerup");
  else fail("dragging class stuck after pointerup");
  // 双击复位
  card.dispatch("dblclick", evt());
  if (scrollEl.style.height === "" && !storage.has(STORAGE_KEYS.composerHeight))
    ok("dblclick on strip resets height and clears storage");
  else
    fail(
      `dblclick reset wrong: h=${scrollEl.style.height} store=${storage.get(STORAGE_KEYS.composerHeight)}`
    );
  dispose();
}

// ---------- 用例 4：localStorage 抛错降级（隐私模式） ----------
setupEnv({ storageThrows: true });
{
  const { card, scrollEl } = makeComposer(100);
  scrollEls = [scrollEl];
  const dispose = installComposerResize();
  card.dispatch("pointerdown", evt());
  scrollEl.clientHeight = 200;
  card.dispatch("pointerup", evt());
  if (scrollEl.style.height === "200px")
    ok("storage failure degrades gracefully: drag still works");
  else fail("drag broken under storage failure: " + scrollEl.style.height);
  dispose();
}

// ---------- 用例 5：卡片脱离文档自动解绑 ----------
setupEnv();
{
  const { card, scrollEl } = makeComposer(100);
  scrollEls = [scrollEl];
  const dispose = installComposerResize();
  card.isConnected = false;
  scrollEl.isConnected = false;
  moInstance.cb([{ type: "childList", addedNodes: [] }]); // 走解绑分支
  await tick();
  if (card.listenerCount() === 0) ok("detached composer auto-unbinds via observer scan");
  else fail("detached card still bound: " + card.listenerCount());
  dispose();
}

// ---------- 用例 6：CR-5 多卡高度键互不覆盖（每卡一个键） ----------
setupEnv();
{
  const a = makeComposer(100);
  const b = makeComposer(300);
  scrollEls = [a.scrollEl, b.scrollEl];
  let dispose = installComposerResize();
  // 拖 A（槽位 1 → 历史键），拖 B（槽位 2 → 槽位键）
  a.card.dispatch("pointerdown", evt());
  a.scrollEl.clientHeight = 260;
  a.card.dispatch("pointerup", evt());
  const aKey = storage.get(STORAGE_KEYS.composerHeight);
  b.card.dispatch("pointerdown", evt({ clientY: 300 }));
  b.scrollEl.clientHeight = 180;
  b.card.dispatch("pointerup", evt({ clientY: 300 }));
  const bKey = STORAGE_KEYS.composerHeightSlot + "2";
  if (aKey === "260" && storage.get(bKey) === "180" && aKey !== storage.get(bKey)) {
    ok(
      `CR-5: each composer persists to its own key (slot1=${STORAGE_KEYS.composerHeight}=260, slot2=${bKey}=180)`
    );
  } else fail(`CR-5 key collision: a=${aKey} b(slot2)=${storage.get(bKey)}`);
  if (storage.get(STORAGE_KEYS.composerHeight) === "260")
    ok("CR-5: dragging the second composer leaves the first key untouched");
  else fail("CR-5: second composer overwrote the shared legacy key");
  dispose();
  // 重装：各卡各自恢复自己的记忆高度
  scrollEls = [a.scrollEl, b.scrollEl];
  dispose = installComposerResize();
  if (a.scrollEl.style.height === "260px" && b.scrollEl.style.height === "180px") {
    ok("CR-5: re-install restores per-card heights (260px / 180px)");
  } else fail(`CR-5 restore wrong: a=${a.scrollEl.style.height} b=${b.scrollEl.style.height}`);
  dispose();
  storage.clear();
}

// ---------- 用例 7：下限随设置字号动态（与 CSS calc 同源） ----------
setupEnv();
{
  fontVars.set(VARS.contentFontSize, "16px"); // delta +2 → 3*(24+2)+12 = 90
  const { card, scrollEl } = makeComposer(100);
  scrollEls = [scrollEl];
  const dispose = installComposerResize();
  card.dispatch("pointerdown", evt());
  card.dispatch("pointermove", evt({ clientY: 900 })); // 狂拖到远低于下限
  await tick();
  if (scrollEl.style.height === "90px")
    ok("dynamic floor: 16px content font clamps drag to 90px (3*(24+2)+12)");
  else fail("dynamic floor (16px) wrong: " + scrollEl.style.height);
  scrollEl.clientHeight = 90;
  card.dispatch("pointerup", evt({ clientY: 900 }));
  if (storage.get(STORAGE_KEYS.composerHeight) === "90") ok("dynamic floor persisted (90)");
  else fail("dynamic floor persist wrong: " + storage.get(STORAGE_KEYS.composerHeight));
  dispose();

  // 字号缩小 → 下限同步变小（12px → 3*(24-2)+12 = 78）
  fontVars.set(VARS.contentFontSize, "12px");
  const small = makeComposer(100);
  scrollEls = [small.scrollEl];
  const dispose2 = installComposerResize();
  small.card.dispatch("pointerdown", evt());
  small.card.dispatch("pointermove", evt({ clientY: 900 }));
  await tick();
  if (small.scrollEl.style.height === "78px") ok("dynamic floor tracks smaller font: 12px → 78px");
  else fail("dynamic floor (12px) wrong: " + small.scrollEl.style.height);
  dispose2();
  storage.clear();
  fontVars.clear();
}

// ---------- 用例 8：抓手跟随指针（位置变量写入/钳制/清理） ----------
setupEnv();
{
  const { card, scrollEl } = makeComposer(100); // left 0, width 800
  scrollEls = [scrollEl];
  const dispose = installComposerResize();
  const pos = () => card.style.getPropertyValue(OWN_VARS.handlePos);
  card.dispatch("pointermove", evt({ clientX: 400 }));
  if (pos() === "368px")
    ok("hover on strip writes --cx-handle-pos (pointer 400 centered in 64px pill → 368px)");
  else fail("follow write wrong: " + JSON.stringify(pos()));
  if (card.classList.contains(OWN.hot))
    ok("hover also flags the card hot (handle becomes visible)");
  else fail("hot class missing on strip hover");
  // 正文里移动（不在上沿热区）：不得碰位置变量，也不得置热
  const before = pos();
  card.dispatch("pointermove", evt({ clientX: 700, clientY: 300 }));
  if (pos() === before && !card.classList.contains(OWN.hot))
    ok(
      "body pointermove leaves position var and hot state untouched (no style churn while typing area is hovered)"
    );
  else
    fail(
      `body move churned state: pos=${JSON.stringify(pos())} hot=${card.classList.contains(OWN.hot)}`
    );
  // 左缘/右缘钳制：药丸不得进圆角弧线区
  card.dispatch("pointermove", evt({ clientX: 10 }));
  const leftClamped = pos();
  card.dispatch("pointermove", evt({ clientX: 900 }));
  const rightClamped = pos();
  if (
    leftClamped === String(HANDLE.inset) + "px" &&
    rightClamped === String(800 - HANDLE.width - HANDLE.inset) + "px"
  ) {
    ok(`canvas-edge clamp: pill stays inside rounded corners (${leftClamped} … ${rightClamped})`);
  } else fail(`clamp wrong: left=${leftClamped} right=${rightClamped}`);
  // 拖拽中继续跟随（拖上沿同时左右移动）
  card.dispatch("pointerdown", evt({ clientX: 300 }));
  card.dispatch("pointermove", evt({ clientX: 500, clientY: 40 }));
  if (pos() === "468px" && card.classList.contains(OWN.dragging))
    ok("drag keeps following horizontally (position advances with pointer)");
  else fail(`drag follow wrong: pos=${JSON.stringify(pos())}`);
  await tick();
  card.dispatch("pointerup", evt({ clientX: 500, clientY: 40 }));
  // 离开即清：回落 CSS 缺省 center
  card.dispatch("pointerleave", evt({ clientX: 500 }));
  if (pos() === "") ok("pointerleave clears --cx-handle-pos (CSS falls back to center)");
  else fail("position var not cleared on leave: " + JSON.stringify(pos()));
  // 卸载还原：即便仍在悬停，dispose 也删变量
  card.dispatch("pointermove", evt({ clientX: 200 }));
  const during = pos();
  dispose();
  if (during !== "" && pos() === "")
    ok("dispose clears --cx-handle-pos (full rollback even while hovered)");
  else
    fail(
      `dispose did not clear position var: before=${JSON.stringify(during)} after=${JSON.stringify(pos())}`
    );
  storage.clear();
}

console.log(failures === 0 ? "\nUNIT TESTS PASSED" : `\n${failures} UNIT CHECKS FAILED`);
process.exit(failures === 0 ? 0 : 1);
