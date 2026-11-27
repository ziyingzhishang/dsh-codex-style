/* ==========================================================================
 * 面板 ⇄ 会话 切换守卫（极小 JS，配合 styles/panel-switch.js）。
 *
 * 职责单一：盯住 mainPanel 的 `data-global-panel` 翻转（面板打开 / 返回
 * 会话），在那一瞬给 AppFrame 打上 `cx-panel-switch` 约 SETTLE_MS，让轨道
 * 过渡被关掉（详见样式表头注释）。
 *
 * 时序依据：宿主在一次 React 提交里同时完成「属性翻转 + grid-template-
 * columns 改写 + [data-animating] 挂载」；MutationObserver 回调是同一任务
 * 之后的微任务，早于下一次样式重算/过渡起算 ⇒ 打标必定赶在缓动开始之前。
 * （实测：不打标时中列宽度 1576→1099→917→880 缓动 300ms；打标后首帧即
 * 880，零中间值。）
 *
 * 性能约定：
 *  1. 只 observe 单个节点的单个属性（attributeFilter），零子树扫描；
 *  2. 回调命中即 return，不读布局（无 getBoundingClientRect / 无样式读取）；
 *  3. 打标用一次 classList.add + 一个 setTimeout 收回（重复翻转时重置计时），
 *     不做逐帧调度。
 *
 * 生命周期：install 返回 disposer —— 断开观察器、清计时器、撤回临时类，
 * 卸载后宿主行为原样恢复（fail-open：本模块失效最多退回宿主的缓动）。
 * ========================================================================== */
import { APPFRAME as F, MAIN_PANEL, OWN } from "../dom-contract.js";

/** 打标保持时长（ms）：只需覆盖宿主 data-animating 的起算帧；重复翻转会重置。 */
const SETTLE_MS = 450;
/** mainPanel 尚未挂载时的重试间隔（ms）与上限（≈ 6s 后安静放弃）。 */
const RESCAN_MS = 150;
const MAX_RESCANS = 40;

/**
 * 安装面板切换守卫。
 * @param {{ settleMs?: number }} [options] 供测试注入更短的保持时长。
 * @returns {() => void} 销毁函数（幂等安全）。
 */
export function installPanelSwitchGuard(options) {
  const settleMs =
    options && typeof options.settleMs === "number" && options.settleMs >= 0
      ? options.settleMs
      : SETTLE_MS;
  if (typeof document === "undefined" || typeof MutationObserver !== "function") {
    return function () {};
  }

  let observer = null;
  let settleTimer = null;
  let rescanTimer = null;
  let disposed = false;
  let rescans = 0;

  /** 给当前 frame 打上临时类（重复调用即延长窗口）。 */
  function mark() {
    if (disposed) return;
    const frame = document.querySelector(F.frame);
    if (!frame) return;
    if (settleTimer !== null) clearTimeout(settleTimer);
    frame.classList.add(OWN.panelSwitch);
    settleTimer = setTimeout(function () {
      settleTimer = null;
      const live = document.querySelector(F.frame) || frame;
      live.classList.remove(OWN.panelSwitch);
    }, settleMs);
  }

  /** 观察 mainPanel 的面板态属性；未挂载时按固定间隔重试（有界）。 */
  function attach() {
    rescanTimer = null;
    if (disposed || observer !== null) return;
    const panel = document.querySelector(F.mainPanel);
    if (!panel) {
      if (rescans++ >= MAX_RESCANS) return;
      rescanTimer = setTimeout(attach, RESCAN_MS);
      return;
    }
    observer = new MutationObserver(function (records) {
      if (disposed) return;
      for (let i = 0; i < records.length; i++) {
        if (records[i].attributeName === MAIN_PANEL.globalPanel) {
          mark();
          return;
        }
      }
    });
    observer.observe(panel, {
      attributes: true,
      attributeFilter: [MAIN_PANEL.globalPanel],
    });
  }

  attach();

  return function () {
    if (disposed) return;
    disposed = true;
    if (rescanTimer !== null) clearTimeout(rescanTimer);
    if (settleTimer !== null) clearTimeout(settleTimer);
    rescanTimer = null;
    settleTimer = null;
    if (observer !== null) {
      observer.disconnect();
      observer = null;
    }
    const frame = document.querySelector(F.frame);
    if (frame) frame.classList.remove(OWN.panelSwitch);
  };
}
