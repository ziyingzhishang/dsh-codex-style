/* ==========================================================================
 * 最近会话浮层（rail 图标轨悬停「新会话」图标 → 弹出最近会话，一键切换）。
 *
 * 为什么是浮层而不是侧栏内嵌列表：收起态宿主把工作区/会话区整块卸载
 * （SidebarRoot `wide = drawer || !collapsed || !settled`；settle 后
 * regionArea 显示 none），DOM 里已没有会话行可点。故本插件用宿主公开
 * 客户端服务（sessions / workspaces / uiWorkspace / layout）取数据与导航，
 * 自绘一层 body 级浮层（features/session-flyout.js 负责行为）。
 *
 * 视觉契约（与菜单同料，暖色主题延续）：
 *  - 面 = menu 同级暖白/暖墨（--cx-flyout-surface，0.98 alpha）+ 毛玻璃；
 *  - 边 = 发丝描边 1px（--cx-flyout-border），投影双层（近实远散）；
 *  - 圆角 14px / 行圆角 9px（4dp 网格）；
 *  - 行高 32px（Material 3 dense menu item = 32dp；≥ WCAG 2.5.8 的 24px
 *    指针目标），行距 32px（行间 0 间隙）——v1.11.4 用户第二次反馈"间距再小
 *    一点"后从 40px 收到 32px；
 *  - 目录分组（v1.11.4 用户需求）：按会话所在工作区/目录分组，组头 11px 暖灰
 *    标签 + 同组会话数，组与组之间一条发丝分隔线（第一组不加）；
 *  - 当前会话用珊瑚点标记（--cx-flyout-dot），不换文字色（保 AA 对比）；
 *  - 运行态指示器（v1.10.11）：行尾 6px 状态点——运行中＝brand 蓝点脉冲，
 *    运行结束但还没打开＝绿点（宿主 SessionStatusDots 的 ongoing/done 同构，
 *    颜色直接取宿主 --dsw-alias-state-* 语义 token，随主题走）；
 *  - 滚动条：细（thin）+ 默认全透明隐藏，指针进入列表才显形，颜色取暖灰
 *    滚动条 token（--dsw-alias-scrollbar-bg-l1），显隐不引起行宽抖动；
 *  - 滚动条贴右：列表用负外边距吃掉浮层内边距（--cx-flyout-inset），再用
 *    等量右内边距把行补回来 ⇒ 滑块贴浮层右框，行盒位置不变（v1.10.10）；
 *  - 12/18 行盒对齐宿主节奏；prefers-reduced-motion 关入场动画。
 *
 * 单层浮层契约：浮层打开期间 body 带 OWN.flyoutOpen，撤掉宿主 Tooltip
 * （宿主对新会话按钮自带 500ms Tooltip，否则与本浮层同位置重叠）。
 * ========================================================================== */
import { OWN, OWN_ATTRS } from "../dom-contract.js";

/**
 * 浮层类名/属性（样式与行为两侧唯一出处）。
 * 自有命名空间：一律 cx- 前缀，绝不与宿主编译哈希类名冲突。
 * 冻结：表是纯数据契约，运行期任何改写都会让样式与行为两侧悄悄分叉。
 */
/** 偏好门控前缀（属性名见 dom-contract 的 OWN_ATTRS）。 */
const DENSITY_COMPACT = "body[" + OWN_ATTRS.density + '="compact"] ';
const DOTS_OFF = "body[" + OWN_ATTRS.flyoutDots + '="off"] ';

export const FLYOUT = Object.freeze({
  root: ".cx-flyout",
  rootClass: "cx-flyout",
  head: ".cx-flyout-head",
  headClass: "cx-flyout-head",
  list: ".cx-flyout-list",
  listClass: "cx-flyout-list",
  row: ".cx-flyout-row",
  rowClass: "cx-flyout-row",
  title: ".cx-flyout-title",
  titleClass: "cx-flyout-title",
  meta: ".cx-flyout-meta",
  metaClass: "cx-flyout-meta",
  dot: ".cx-flyout-dot",
  dotClass: "cx-flyout-dot",
  /** 行尾运行态指示器容器（运行中 / 已结束未打开 的 6px 状态点）。 */
  status: ".cx-flyout-status",
  statusClass: "cx-flyout-status",
  statusDot: ".cx-flyout-status-dot",
  statusDotClass: "cx-flyout-status-dot",
  /** 状态点取值属性：running（运行中）/ done（结束未打开）。 */
  statusStateAttr: "data-cx-status",
  empty: ".cx-flyout-empty",
  emptyClass: "cx-flyout-empty",
  all: ".cx-flyout-all",
  allClass: "cx-flyout-all",
  /** 行上的会话 id 属性（点击/键盘处理时读回）。 */
  rowIdAttr: "data-cx-session-id",
  /** 目录分组容器（一个工作区/目录一组，role=group）。 */
  group: ".cx-flyout-group",
  groupClass: "cx-flyout-group",
  /** 分组标识行（目录名 + 会话数）。 */
  groupHead: ".cx-flyout-group-head",
  groupHeadClass: "cx-flyout-group-head",
  groupName: ".cx-flyout-group-name",
  groupNameClass: "cx-flyout-group-name",
  groupCount: ".cx-flyout-group-count",
  groupCountClass: "cx-flyout-group-count",
});

/** @returns {string} 最近会话浮层样式表全文。 */
export function sessionFlyoutCss() {
  const F = FLYOUT;
  return [
    "/* ===== @ziyingzhishang/dsh-codex-style \u00b7 \u6700\u8fd1\u4f1a\u8bdd\u6d6e\u5c42\uff08rail \u56fe\u6807\u60ac\u505c\u5feb\u901f\u5207\u6362\uff09 ===== */",
    // 浮层打开期间让位宿主 Tooltip：宿主「新会话」按钮自带 500ms Tooltip，
    // 与本浮层同一位置（轨右），不撤就会双层叠字（2026-11-27 双浮层修正在
    // 轨内浮层的同名约定，此处沿用到 body 级浮层）。
    "body." + OWN.flyoutOpen + ' [role="tooltip"] { display: none !important; }',
    F.root + " {",
    // 内容内边距只在这里定义一次：列表要用等量负外边距把滚动条推到右框上。
    "  position: fixed; z-index: 120; box-sizing: border-box; width: 296px; max-height: min(62vh, 464px); --cx-flyout-inset: 6px; padding: var(--cx-flyout-inset); display: flex; flex-direction: column; gap: 2px;",
    "  border: 1px solid var(--cx-flyout-border); border-radius: 14px;",
    "  background: var(--cx-flyout-surface);",
    "  box-shadow: 0 18px 44px rgba(28, 22, 12, 0.18), 0 2px 8px rgba(28, 22, 12, 0.10);",
    "  backdrop-filter: blur(24px) saturate(1.08); -webkit-backdrop-filter: blur(24px) saturate(1.08);",
    "  color: var(--cx-flyout-text); font-size: 12px; line-height: 18px; font-family: inherit;",
    "  overscroll-behavior: contain;",
    "  animation: cx-flyout-in 120ms var(--ds-ease-in-out, ease-out) both;",
    "}",
    "@keyframes cx-flyout-in { from { opacity: 0; transform: translateX(-4px); } }",
    F.head +
      " { padding: 6px 10px 4px; font-size: 12px; line-height: 18px; letter-spacing: 0.02em; color: var(--cx-flyout-text-dim); user-select: none; }",
    // 行距：32px 行高 + 0 间隙 ⇒ 行距 32px（40 → 32，v1.11.4）；指针目标由
    // 行高 32px 兜底（≥ 24px，WCAG 2.5.8；M3 dense menu item 即 32dp）。
    // 滚动条：细（thin）+ 默认 transparent 全透明，指针进入列表才显形。
    // 不用 scrollbar-gutter: stable——transparent 只改漆色不删占位，溢出时槽位
    // 本来就一直占着，悬停显形不会挤行宽；加了 stable 反而在**不溢出**的短列表
    // 上也白占一条（实测 4 行时右缩进 17px vs 左 6px，明显偏斜），故去掉。
    // 贴右：负右边距吃掉 root 内边距 → 列表盒贴到浮层右框（滑块随之贴边）；
    // 等量右内边距补回行盒位置 ⇒ 行、滑块、文字基线都不动，只挪滑块。
    // 只走 Chromium 121+ 标准属性：本应用 Electron 为 Chromium 152，标准属性一旦
    // 设置即忽略 ::-webkit-scrollbar，故不维护第二套伪元素样式（避免死代码）。
    F.list +
      " { display: flex; flex-direction: column; gap: 0; min-height: 0; overflow-y: auto; overflow-x: hidden;",
    "  margin-right: calc(var(--cx-flyout-inset) * -1); padding-right: var(--cx-flyout-inset);",
    "  scrollbar-width: thin; scrollbar-color: transparent transparent; }",
    F.list +
      ":hover, " +
      F.list +
      ":focus-within { scrollbar-color: var(--dsw-alias-scrollbar-bg-l1) transparent; }",
    // 目录分组：组离上一组一条发丝线（第一组不加），组头一行 11px 暖灰标签；
    // 行数右对齐并走 tabular-nums，组头高度不随数字位数跳动。
    F.group +
      " + " +
      F.group +
      " { border-top: 1px solid var(--cx-flyout-border); margin-top: 2px; }",
    F.groupHead +
      " { display: flex; align-items: center; gap: 6px; padding: 5px 10px 2px; color: var(--cx-flyout-text-dim); user-select: none; }",
    F.groupName +
      " { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; line-height: 16px; letter-spacing: 0.03em; }",
    F.groupCount +
      " { flex: none; font-size: 11px; line-height: 16px; color: var(--cx-flyout-text-dim); font-variant-numeric: tabular-nums; opacity: 0.75; }",
    F.row + " {",
    "  display: flex; align-items: center; gap: 8px; width: 100%; min-height: 32px; box-sizing: border-box;",
    "  margin: 0; padding: 3px 10px; border: 0; border-radius: 8px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer;",
    "}",
    F.row + ":hover, " + F.row + ":focus-visible { background: var(--cx-flyout-row-hover); }",
    F.row +
      ":focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: -2px; }",
    F.dot +
      " { flex: none; width: 5px; height: 5px; border-radius: 50%; background: var(--cx-flyout-dot); visibility: hidden; }",
    F.row + '[aria-current="true"] ' + F.dot + " { visibility: visible; }",
    F.title +
      " { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; line-height: 18px; }",
    F.meta +
      " { flex: none; font-size: 11px; line-height: 16px; color: var(--cx-flyout-text-dim); font-variant-numeric: tabular-nums; }",
    // 运行态指示器：6px 点（与宿主 status dots 同尺寸）钉在行尾固定 10px 槽里
    // ——槽位常驻（无状态时点 visibility:hidden），状态切换不会让时间/标题左右跳。
    // 运行中＝brand 蓝 + 1.6s 脉冲（呼吸式，不抢标题）；结束未打开＝成功绿常亮。
    F.status +
      " { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 10px; }",
    F.statusDot +
      " { display: block; width: 6px; height: 6px; border-radius: 50%; visibility: hidden; }",
    F.statusDot + "[" + FLYOUT.statusStateAttr + "] { visibility: visible; }",
    F.statusDot +
      "[" +
      FLYOUT.statusStateAttr +
      '="running"] { background: var(--dsw-alias-state-business-primary); animation: cx-flyout-pulse 1.6s ease-in-out infinite; }',
    F.statusDot +
      "[" +
      FLYOUT.statusStateAttr +
      '="done"] { background: var(--dsw-alias-state-success-primary); }',
    "@keyframes cx-flyout-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.35; transform: scale(0.72); } }",
    F.empty +
      " { padding: 14px 10px 16px; font-size: 12px; line-height: 18px; color: var(--cx-flyout-text-dim); }",
    F.all + " {",
    "  display: flex; align-items: center; justify-content: center; width: 100%; min-height: 34px; box-sizing: border-box;",
    "  margin: 2px 0 0; padding: 6px 10px; border: 0; border-top: 1px solid var(--cx-flyout-border); border-radius: 0 0 9px 9px;",
    "  background: transparent; color: var(--cx-flyout-accent); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer;",
    "}",
    F.all + ":hover, " + F.all + ":focus-visible { background: var(--cx-flyout-row-hover); }",
    F.all +
      ":focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: -2px; }",
    "@media (prefers-reduced-motion: reduce) {",
    "  " + F.root + " { animation: none !important; }",
    "  " + F.statusDot + " { animation: none !important; }",
    "}",
    // ---- 偏好：状态指示点开关（默认开；关闭时整槽隐藏，标题槽宽不变） ----
    DOTS_OFF + F.status + " { display: none; }",
    // ---- 偏好：紧凑密度（行高 32→28、上下内边距 3→2、组间距收紧） ----
    DENSITY_COMPACT + F.row + " { min-height: 28px; padding: 2px 10px; }",
    DENSITY_COMPACT + F.head + " { padding: 4px 10px 3px; }",
    DENSITY_COMPACT + F.groupHead + " { padding: 3px 10px 1px; }",
    DENSITY_COMPACT + F.group + " + " + F.group + " { margin-top: 1px; }",
  ].join("\n");
}
