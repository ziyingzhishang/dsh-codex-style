/* ==========================================================================
 * 设置页标签栏的纯逻辑（无 DOM / 无 React 依赖，便于单测）。
 *
 * 只做一件事：给定分区数量、当前下标与按键，算出下一个下标。
 * 键盘契约按 WAI-ARIA「tabs with automatic activation」：
 *  - Left / Up 上一格，Right / Down 下一格（首尾循环）；
 *  - Home 第一格，End 最后一格；
 *  - 其它键（含 Tab）返回 -1，交还浏览器默认行为。
 * ========================================================================== */

/** 移动方向的按键分组（只认方向键，避免抢走输入法/翻页键）。 */
const STEP_KEYS = Object.freeze({
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
});

/**
 * 计算标签栏键盘导航的目标下标。
 * @param {number} count 标签总数（<=0 视为无标签）。
 * @param {number} index 当前下标（越界按 0 处理）。
 * @param {string} key KeyboardEvent.key。
 * @returns {number} 目标下标；-1 表示「不处理，交还浏览器」。
 */
export function nextTabIndex(count, index, key) {
  if (!Number.isInteger(count) || count <= 0) return -1;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  const step = STEP_KEYS[key];
  if (!step) return -1;
  const base = Number.isInteger(index) && index >= 0 && index < count ? index : 0;
  return (base + step + count) % count;
}
