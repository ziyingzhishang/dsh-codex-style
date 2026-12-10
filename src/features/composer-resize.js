/* ==========================================================================
 * 输入框上边沿拖拽（B 档，极小 JS）。
 * 底部停靠对话框惯例：整条上边沿是拖动热区，**上拖增高、下拖降低**；
 * 把手隐藏式——悬停上沿浮现（.cx-composer-hot），离开即隐，拖动中常显。
 * 把手**跟随指针**水平滑动（2026-12-03）：本文件算药丸左缘（钳制在卡片
 * 圆角安全区内）写进 --cx-handle-pos，CSS 的 background-position 直接消费；
 * 指针离开或卡片解绑时删掉该变量，回落 CSS 缺省的 center。
 * 拖动结束记住高度（localStorage，**每张卡片一个键**——多分屏互不覆盖），
 * 下次进入会话恢复；双击上边沿复位。
 * 只写自有的 inline height / class / storage key，卸载时还原现场（非破坏）；
 * 把手经卡片 ::before 绘制并转发指针事件，不向 React 树注入任何节点。
 *
 * 性能约定（2026-11 卡顿走查后定稿）：
 *  1. 布局读缓存：热区命中判定不逐事件读 getBoundingClientRect（强制同步
 *     布局）。缓存卡片顶边，仅在失效源触发时重读——ResizeObserver（自身
 *     尺寸变化）、window resize、任意容器滚动（capture + passive）、
 *     pointerdown（拖拽起手强制新读）以及 250ms 兜底过期。
 *  2. 写合并：拖拽中的高度写入按 requestAnimationFrame 对齐渲染帧
 *     （pointermove 频率可超帧率 2~4 倍，逐事件写 style.height 会每帧多次
 *     触发 style recalc + 全页连锁 reflow）。
 *  3. 观察器预筛：MutationObserver 虽观察全树 childList（composer 挂载点
 *     无稳定容器），但回调先按 addedNodes 形态过滤，仅当新增子树确含
 *     [data-composer-card] 时才做一次扫描——零全树扫描（每个新增元素节点
 *     一次有界子树查询，无匹配即弃，2026-11-26 会诊 CR-4 修正措辞）。
 *  4. 抓手位置写入**只发生在热区命中或拖拽中**（悬停上沿/拖动），且值不变
 *     不写：正文里移动鼠标（绝大多数指针事件）不碰自定义属性，不引发卡片
 *     子树的样式失效。
 *
 * 结构：每个 composer 卡片一个独立 binding（多分屏各自可拖）；
 * 发现（scan）/ 绑定（bind）/ 拖拽状态机三层职责分离，无共享可变态。
 * ========================================================================== */
import { COMPOSER, OWN, OWN_ATTRS, STORAGE_KEYS, VARS, OWN_VARS } from "../dom-contract.js";
import { HANDLE } from "../styles/composer.js";

/**
 * 下限几何（与 styles/composer.js 的 CSS 同源，2026-11-27 CR-5 修正）：
 * CSS = calc(3 * (24px + --dsh-content-font-delta) + 12px)，JS 必须逐项对齐，
 * 否则大字号下 JS 先截断、CSS 下限被绕过（旧版常量 84 的 6px+ 偏差）。
 */
const MIN_ROWS = 3;
const LINE_HEIGHT = 24;
const VERTICAL_PADDING = 12;
/** 宿主默认正文字号（--dsh-content-font-delta 的基准）。 */
const BASE_CONTENT_FONT_SIZE = 14;
/** 上沿热区半高（px）：卡片外 6px + 卡片内 6px（WCAG 2.5.8 向 24px 目标靠拢）。 */
const STRIP = 6;
/** 布局读缓存兜底过期（ms）：覆盖无失效事件的 CSS 布局漂移。 */
const REVALIDATE_MS = 250;

/**
 * 当前字号偏移（px）：读宿主写在 body 内联样式上的 `--dsh-content-font-size`
 * 再减基准——**不读 computed style**（避免强制布局，性能预算见 smoke）。
 * 与 CSS 消费的是同一个变量：变量怎么变，JS 与 CSS 的下限就怎么同步变。
 */
function contentFontDelta() {
  try {
    const size = parseFloat(
      /** @type {HTMLElement} */ (document.body).style.getPropertyValue(VARS.contentFontSize)
    );
    return Number.isFinite(size) ? size - BASE_CONTENT_FONT_SIZE : 0;
  } catch (_) {
    return 0;
  }
}

/** 动态下限（px）：与 CSS 的 calc(3 * (24px + delta) + 12px) 同式。 */
function minHeight() {
  return MIN_ROWS * (LINE_HEIGHT + contentFontDelta()) + VERTICAL_PADDING;
}

/** 高度钳制：下限随字号动态，上限 min(40vh, 480px)（与 CSS 封顶一致）。 */
function clampHeight(px, min) {
  const max = Math.max(min, Math.round(Math.min(window.innerHeight * 0.4, 480)));
  return Math.min(Math.max(px, min), max);
}

/**
 * 每张卡片自己的高度键（CR-5 修复）：多分屏/多输入框各自记忆。
 * 槽位 = 该卡片在文档序中的位置（1 起，由 scan 传入）；槽位 1 沿用历史键
 * `cx-composer-height`，其余用 `<prefix><slot>`。已知边界：分屏关闭后重新
 * 绑定的卡片会按新槽位取键，取不到即回落默认高度（宁可复位，不串高度）。
 */
function heightKeyFor(slot) {
  return slot <= 1 ? STORAGE_KEYS.composerHeight : STORAGE_KEYS.composerHeightSlot + slot;
}

/** 帧调度：浏览器走 rAF，缺失时退化为 16ms 定时器（Node 冒烟安全）。 */
function nextFrame(fn) {
  return typeof requestAnimationFrame === "function"
    ? requestAnimationFrame(fn)
    : setTimeout(fn, 16);
}
function cancelFrame(handle) {
  if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(handle);
  else clearTimeout(handle);
}

/**
 * 高度持久化（localStorage 读写，全部 try/catch 包裹——隐私模式下抛错
 * 不得影响拖拽本身）。
 */
function createHeightStore(key) {
  return {
    read() {
      try {
        return parseInt(localStorage.getItem(key) || "", 10) || 0;
      } catch (_) {
        return 0;
      }
    },
    write(px) {
      try {
        localStorage.setItem(key, String(px));
      } catch (_) {}
    },
    clear() {
      try {
        localStorage.removeItem(key);
      } catch (_) {}
    },
  };
}

/**
 * 抓手偏好是否关闭（body 属性由 settings/apply.js 写入；读不到按「开」处理）。
 * @returns {boolean} 关闭 true。
 */
function grabberOff() {
  try {
    return typeof document !== "undefined" && document.body !== null
      ? document.body.getAttribute(OWN_ATTRS.grabber) === "off"
      : false;
  } catch (_error) {
    return false;
  }
}

/**
 * 卡片上沿命中探针：缓存顶边（及左缘/宽度，供抓手跟随复用）坐标，
 * 杜绝逐事件强制布局。
 * 失效源：自身尺寸（ResizeObserver）、窗口 resize、任意滚动（capture）、
 * 拖拽起手强制新读、250ms 兜底过期。三者在同一次 getBoundingClientRect
 * 里一起取，读一次够两处用（命中判定 + 药丸钳制）。
 */
function createTopEdgeProbe(card, strip) {
  let top = 0;
  let left = 0;
  let width = 0;
  let valid = false;
  let checkedAt = 0;
  const invalidate = () => {
    valid = false;
  };
  const cleanups = [];
  if (typeof ResizeObserver === "function") {
    const ro = new ResizeObserver(invalidate);
    ro.observe(card);
    cleanups.push(() => ro.disconnect());
  }
  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("resize", invalidate);
    cleanups.push(() => window.removeEventListener("resize", invalidate));
    // 捕获阶段监听任意容器滚动（消息列表/轨内滚动均会推移卡片顶边）
    window.addEventListener("scroll", invalidate, { capture: true, passive: true });
    cleanups.push(() => window.removeEventListener("scroll", invalidate, { capture: true }));
  }
  const read = () => {
    const rect = card.getBoundingClientRect();
    top = rect.top;
    left = rect.left;
    width = rect.width;
    valid = true;
    checkedAt = Date.now();
  };
  const ensure = (force) => {
    if (force || !valid || Date.now() - checkedAt > REVALIDATE_MS) read();
  };
  return {
    /** 命中判定；force=true 强制重读（拖拽起手必须用新坐标）。 */
    hit(e, force = false) {
      ensure(force);
      return e.clientY >= top - strip && e.clientY <= top + strip;
    },
    /**
     * 药丸左缘 px（指针水平居中，钳制在卡片圆角安全区内）。
     * @returns {number | null} null = 无法定位（宽度未知/卡片比药丸还窄），
     *   调用方应删掉位置变量、回落 CSS 的 center。
     */
    anchorX(e, force = false) {
      ensure(force);
      if (!Number.isFinite(e.clientX)) return null;
      if (!Number.isFinite(width) || width <= 0) return null;
      const min = HANDLE.inset;
      const max = width - HANDLE.width - HANDLE.inset;
      if (max < min) return null;
      const raw = e.clientX - left - HANDLE.width / 2;
      return Math.round(Math.min(Math.max(raw, min), max));
    },
    dispose() {
      for (const fn of cleanups) fn();
    },
  };
}

/**
 * 单个 composer 卡片的拖拽绑定。
 * @param {Element} card 卡片（[data-composer-card]）
 * @param {HTMLElement} scrollEl 卡片内的滚动盒（写 inline height 的对象）
 * @param {number} slot 文档序槽位（1 起；决定高度记忆键，CR-5）
 * @returns {{ scrollEl: HTMLElement, dispose: () => void }} 解绑并还原现场。
 */
function bindComposer(card, scrollEl, slot) {
  const probe = createTopEdgeProbe(card, STRIP);
  const store = createHeightStore(heightKeyFor(slot));
  const state = {
    dragging: false,
    hot: false,
    startY: 0,
    startH: 0,
    pendingY: 0,
    frame: 0,
    /** 起手时快照的动态下限：拖拽期间字号变化不影响本次拖动的手感。 */
    min: minHeight(),
    /** 最近一次写入的抓手左缘（px；null = 未写/已删）。仅在值变化时碰样式。 */
    pos: null,
  };

  const saved = store.read();
  if (saved > 0) scrollEl.style.height = clampHeight(saved, minHeight()) + "px";

  const setHot = (on) => {
    if (state.hot === on) return;
    state.hot = on;
    card.classList.toggle(OWN.hot, on);
  };

  // 写合并：一帧最多落一次高度（用本帧最后一条 pointermove 的 Y）
  const applyDragFrame = () => {
    state.frame = 0;
    scrollEl.style.height =
      clampHeight(state.startH + (state.startY - state.pendingY), state.min) + "px";
  };

  // 抓手位置写入（值 = 药丸左缘 px；null 删除变量回落 center）。
  // 只在热区命中/拖拽中调用，且值不变不写——正文移动鼠标零样式失效。
  const setHandlePos = (x) => {
    if (grabberOff()) return;
    if (state.pos === x) return;
    state.pos = x;
    const style = /** @type {HTMLElement} */ (card).style;
    if (style === undefined || typeof style.setProperty !== "function") return;
    if (x === null) style.removeProperty(OWN_VARS.handlePos);
    else style.setProperty(OWN_VARS.handlePos, x + "px");
  };

  const onMove = (e) => {
    const active = state.dragging || probe.hit(e);
    setHot(active);
    if (active) setHandlePos(probe.anchorX(e));
    if (!state.dragging) return;
    state.pendingY = e.clientY;
    if (!state.frame) state.frame = /** @type {number} */ (nextFrame(applyDragFrame));
  };

  const onDown = (e) => {
    if (e.button !== 0 || !probe.hit(e, true)) return;
    state.dragging = true;
    state.startY = e.clientY;
    state.pendingY = e.clientY;
    state.startH = scrollEl.clientHeight;
    state.min = minHeight();
    setHot(true);
    setHandlePos(probe.anchorX(e, true));
    // 拖拽态类挂在卡片上（CSS 门控内 .dragging 子树锁光标/选区；2026-11-26
    // 会诊 CR-2：不再挂 documentElement——html.cls + * 后代选择器会触发
    // 整文档样式失效，恰落拖拽首帧）。
    card.classList.add(OWN.dragging);
    try {
      card.setPointerCapture(e.pointerId);
    } catch (_) {}
    e.preventDefault();
  };

  const endDrag = (e) => {
    if (!state.dragging) return;
    state.dragging = false;
    if (state.frame) {
      cancelFrame(state.frame);
      state.frame = 0;
    }
    try {
      card.releasePointerCapture(e.pointerId);
    } catch (_) {}
    card.classList.remove(OWN.dragging);
    const h = clampHeight(scrollEl.clientHeight, state.min);
    scrollEl.style.height = h + "px";
    store.write(h);
  };

  const onDbl = (e) => {
    if (!probe.hit(e)) return;
    scrollEl.style.height = "";
    store.clear();
  };

  const onLeave = () => {
    if (state.dragging) return;
    setHot(false);
    setHandlePos(null);
  };

  // passive 约定：只有 pointerdown 调 preventDefault（起拖拦原生手势），
  // 其余指针事件均标 passive——浏览器可免去取消检查，事件路径更友好。
  card.addEventListener("pointermove", onMove, { passive: true });
  card.addEventListener("pointerdown", onDown);
  card.addEventListener("pointerup", endDrag, { passive: true });
  card.addEventListener("pointercancel", endDrag, { passive: true });
  card.addEventListener("pointerleave", onLeave, { passive: true });
  card.addEventListener("dblclick", onDbl, { passive: true });

  return {
    scrollEl,
    dispose() {
      if (state.frame) cancelFrame(state.frame);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerdown", onDown);
      card.removeEventListener("pointerup", endDrag);
      card.removeEventListener("pointercancel", endDrag);
      card.removeEventListener("pointerleave", onLeave);
      card.removeEventListener("dblclick", onDbl);
      card.classList.remove(OWN.hot, OWN.dragging);
      setHandlePos(null);
      scrollEl.style.height = "";
      probe.dispose();
    },
  };
}

/**
 * 安装输入框拖拽增强。
 * @returns {() => void} 卸载函数：解绑全部 binding、断开观察器、还原现场。
 */
export function installComposerResize() {
  const canRun = typeof document !== "undefined" && typeof document.querySelector === "function";
  if (!canRun) return function () {};

  /** @type {Map<Element, { scrollEl: HTMLElement, dispose: () => void }>} */
  const bindings = new Map();
  let scanQueued = false;
  // 卸载门闩（2026-11-26 会诊 CR-1）：queueMicrotask(scan) 可能先于宿主
  // 禁用动作排队——若无此闩，dispose 后排队的 scan 会重新 bind 并永久泄漏
  // 监听器，违反「插件禁用即完整回滚」。scan 首行即查、卸载先置位。
  let disposed = false;

  const scan = () => {
    scanQueued = false;
    if (disposed) return;
    // 清理失效绑定：卡片或滚动盒任一脱离文档即解绑
    //（上游可能只重建滚动盒而保留卡片，不能只看卡片）。
    for (const [card, binding] of [...bindings]) {
      if (!card.isConnected || !binding.scrollEl.isConnected) {
        binding.dispose();
        bindings.delete(card);
      }
    }
    // 绑定新出现的 composer（多分屏各自可拖）。
    // 槽位取本次文档序快照（`<slot>` 决定高度键，CR-5：各卡互不覆盖）；
    // 已绑卡片不重排——键只在 bind 时定一次，避免重扫把高度搬到别卡。
    const scrolls = /** @type {HTMLElement[]} */ ([...document.querySelectorAll(COMPOSER.scroll)]);
    for (let i = 0; i < scrolls.length; i++) {
      const el = scrolls[i];
      const card = el.closest(COMPOSER.card);
      if (card && !bindings.has(card)) bindings.set(card, bindComposer(card, el, i + 1));
    }
  };

  const scheduleScan = () => {
    if (scanQueued) return;
    scanQueued = true;
    queueMicrotask(scan);
  };

  scan();

  // 全树 childList 观察（composer 挂载点无稳定容器），但回调按形态预筛：
  // 只有新增子树确含 [data-composer-card] 时才扫描；流式输出的高频 DOM
  // 追加不触发任何查询。已绑卡片脱离文档时同样收敛为一次扫描。
  let observer = null;
  if (typeof MutationObserver !== "undefined") {
    observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "childList") {
          for (const node of record.addedNodes) {
            const el = /** @type {Element} */ (node);
            if (
              el.nodeType === 1 &&
              (el.matches(COMPOSER.card) || el.querySelector(COMPOSER.card))
            ) {
              scheduleScan();
              return;
            }
          }
        }
      }
      for (const [card, binding] of bindings) {
        if (!card.isConnected || !binding.scrollEl.isConnected) {
          scheduleScan();
          return;
        }
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  return function () {
    disposed = true;
    if (observer) observer.disconnect();
    for (const binding of bindings.values()) binding.dispose();
    bindings.clear();
  };
}
