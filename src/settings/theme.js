/* ==========================================================================
 * 配色层安装器：把「调色板 / 强调色 / 对比度」设置映射为宿主 theme 服务的
 * overrideTokens 层，并在设置变化时热替换。
 *
 * 为什么走 overrideTokens 而不是自己写 CSS 变量：宿主 theme 服务负责在
 * 浅/深切换时按 {light,dark} 对写入对应的值；自己写 body.style 会在宿主
 * 切主题时被覆盖或错位。
 *
 * 热替换策略：宿主对同一 source 的 override 是「层替换」语义（新层顶上、
 * 旧 disposer 变 no-op），因此直接再次调用 overrideTokens 即可，不需要
 * 先卸载——避免出现「卸载后、重装前」的闪白帧。
 * ========================================================================== */
import { SOURCE } from "../dom-contract.js";
import { buildTokenLayer } from "../theme/palette.js";

/**
 * 安装配色层。
 * @param {any} ctx 插件上下文（需 ctx.theme.overrideTokens）。
 * @param {{getSnapshot: () => {values: any}, subscribe: (listener: () => void) => () => void}} store 设置 store。
 * @returns {() => void} 销毁函数（卸载当前 token 层并取消订阅）。
 */
export function installThemeTokens(ctx, store) {
  const theme = ctx !== null && typeof ctx === "object" ? ctx.theme : undefined;
  if (!theme || typeof theme.overrideTokens !== "function") return () => {};

  /** @type {(() => void) | null} */
  let disposeLayer = null;
  let lastKey = null;
  /** 首次应用走「严格」：宿主拒绝就抛出，交给注册链整批回滚（装配期契约）。 */
  let strict = true;

  const apply = () => {
    const values = store.getSnapshot().values;
    /* 缓存键必须覆盖全部真正影响 token 的字段：漏一个就会「改了设置不生效」。
     * accentCustom 只在 custom 档参与计算，但纳入键是无害的（多算一次层替换）。 */
    const key = [
      values.palette,
      values.accent,
      values.accentCustom,
      values.contrast,
      values.temp,
      values.layered,
    ].join("|");
    if (key === lastKey) return;
    lastKey = key;
    const layer = buildTokenLayer({
      palette: values.palette,
      accent: values.accent,
      accentCustom: values.accentCustom,
      contrast: values.contrast,
      temp: values.temp,
      layered: values.layered,
    });
    const count = Object.keys(layer).length;
    let next = null;
    if (count > 0) {
      if (strict) {
        const released = theme.overrideTokens(SOURCE, layer);
        next = typeof released === "function" ? released : null;
      } else {
        try {
          const released = theme.overrideTokens(SOURCE, layer);
          next = typeof released === "function" ? released : null;
        } catch (_error) {
          /* 运行期宿主拒绝该层（版本差异/校验失败）：保持现状，不阻断其余功能 */
          lastKey = null;
          return;
        }
      }
    }
    if (disposeLayer) {
      try {
        disposeLayer();
      } catch (_error) {
        /* 已被宿主清理时忽略 */
      }
    }
    disposeLayer = next;
  };

  apply();
  strict = false;
  const unsubscribe = typeof store.subscribe === "function" ? store.subscribe(apply) : () => {};
  return () => {
    try {
      unsubscribe();
    } catch (_error) {
      /* 忽略 */
    }
    if (disposeLayer) {
      const layer = disposeLayer;
      disposeLayer = null;
      layer();
    }
  };
}
