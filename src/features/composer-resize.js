/* ==========================================================================
 * 输入框上边沿拖拽（B 档，极小 JS）。
 * 底部停靠对话框惯例：整条上边沿是拖动热区，**上拖增高、下拖降低**；
 * 把手隐藏式——悬停上沿浮现（.cx-composer-hot），离开即隐，拖动中常显。
 * 拖动结束记住高度（localStorage），下次进入会话恢复；双击上边沿复位。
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
 *
 * 结构：每个 composer 卡片一个独立 binding（多分屏各自可拖）；
 * 发现（scan）/ 绑定（bind）/ 拖拽状态机三层职责分离，无共享可变态。
 * ========================================================================== */
import { COMPOSER, OWN, STORAGE_KEYS } from "../dom-contract.js";

/** 标准包下限：3 行（字号缩放时以 CSS min-height 为准，此处仅钳制）。 */
const MIN_HEIGHT = 84;
/** 上沿热区半高（px）：卡片外 6px + 卡片内 6px（WCAG 2.5.8 向 24px 目标靠拢）。 */
const STRIP = 6;
/** 布局读缓存兜底过期（ms）：覆盖无失效事件的 CSS 布局漂移。 */
const REVALIDATE_MS = 250;

/** 高度钳制：下限 3 行，上限 min(40vh, 480px)（与 CSS 封顶一致）。 */
function clampHeight(px) {
  const max = Math.max(MIN_HEIGHT, Math.round(Math.min(window.innerHeight * 0.4, 480)));
  return Math.min(Math.max(px, MIN_HEIGHT), max);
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
 * 卡片上沿命中探针：缓存顶边坐标，杜绝逐事件强制布局。
 * 失效源：自身尺寸（ResizeObserver）、窗口 resize、任意滚动（capture）、
 * 拖拽起手强制新读、250ms 兜底过期。
 */
function createTopEdgeProbe(card, strip) {
  let top = 0;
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
    top = card.getBoundingClientRect().top;
    valid = true;
    checkedAt = Date.now();
  };
  return {
    /** 命中判定；force=true 强制重读（拖拽起手必须用新坐标）。 */
    hit(e, force = false) {
      if (force || !valid || Date.now() - checkedAt > REVALIDATE_MS) read();
      return e.clientY >= top - strip && e.clientY <= top + strip;
    },
    dispose() {
      for (const fn of cleanups) fn();
    },
  };
}

/**
 * 单个 composer 卡片的拖拽绑定。
 * @returns {{ scrollEl: HTMLElement, dispose: () => void }} 解绑并还原现场。
 */
function bindComposer(card, scrollEl, store) {
  const probe = createTopEdgeProbe(card, STRIP);
  const state = {
    dragging: false,
    hot: false,
    startY: 0,
    startH: 0,
    pendingY: 0,
    frame: 0,
  };

  const saved = store.read();
  if (saved > 0) scrollEl.style.height = clampHeight(saved) + "px";

  const setHot = (on) => {
    if (state.hot === on) return;
    state.hot = on;
    card.classList.toggle(OWN.hot, on);
  };

  // 写合并：一帧最多落一次高度（用本帧最后一条 pointermove 的 Y）
  const applyDragFrame = () => {
    state.frame = 0;
    scrollEl.style.height = clampHeight(state.startH + (state.startY - state.pendingY)) + "px";
  };

  const onMove = (e) => {
    if (state.dragging) {
      state.pendingY = e.clientY;
      if (!state.frame) state.frame = /** @type {number} */ (nextFrame(applyDragFrame));
      return;
    }
    setHot(probe.hit(e));
  };

  const onDown = (e) => {
    if (e.button !== 0 || !probe.hit(e, true)) return;
    state.dragging = true;
    state.startY = e.clientY;
    state.pendingY = e.clientY;
    state.startH = scrollEl.clientHeight;
    setHot(true);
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
    const h = clampHeight(scrollEl.clientHeight);
    scrollEl.style.height = h + "px";
    store.write(h);
  };

  const onDbl = (e) => {
    if (!probe.hit(e)) return;
    scrollEl.style.height = "";
    store.clear();
  };

  const onLeave = () => {
    if (!state.dragging) setHot(false);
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
  const canRun =
    typeof document !== "undefined" && typeof document.querySelector === "function";
  if (!canRun) return function () {};

  const store = createHeightStore(STORAGE_KEYS.composerHeight);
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
    // 绑定新出现的 composer（多分屏各自可拖）
    for (const el of document.querySelectorAll(COMPOSER.scroll)) {
      const card = el.closest(COMPOSER.card);
      if (card && !bindings.has(card)) bindings.set(card, bindComposer(card, el, store));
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
