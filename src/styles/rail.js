/* ==========================================================================
 * Codex 式图标轨布局（纯 CSS 重排，仅展开桌面态）。
 *
 * 结构自检（fail-closed 门控）：整套规则挂在唯一的 :has() 结构签名下
 * （root > scrollRegion > scrollArea > panelList，0.2.2 的嵌套形态），签名
 * 以 CSS 嵌套父选择器声明一次，全部子规则自动继承——上游改结构或类名时
 * 签名失配 → 整套规则不生效 → 完整回退原生布局，杜绝"类名还在、结构变了"
 * 的半生效错乱。门控文本全文件只出现一次，升级适配只改父选择器一行。
 *
 * 性能说明：嵌套在解析时展开为扁平选择器（展开器 + 展开基线已入仓：
 * scripts/check-nesting-equivalence.mjs 挂 npm test，& 作用域漂移会被
 * 基线 diff 显式拦截），匹配成本不变；确定收益 = 样式表体积 ~61%↓
 * （旧版 scope 串 ~130 字符 × 55 条规则的重复蒸发）+ 选择器解析一次化。
 * :has() 失效求值是否被 Blink 跨规则去重取决于引擎内部，标注为次要收益。
 *
 * 落位：root 改两列 grid（56px 轨 | 内容栏）；scrollArea 改写为"轨 | 内容"
 * 两列并取消共享滚动，入口列纵向自滚，工作区列独立滚动。
 * 悬停名称浮层用真实 aria-label 文本；优先 CSS 锚定定位（fixed，不受滚动
 * 裁剪），不支持锚定时退回行内绝对定位。折叠导轨 / 窄屏抽屉 / Windows
 * 标题栏态 / <768px 不重排。
 *
 * 纯函数：无副作用，选择器类名全部来自 dom-contract.js。
 * ========================================================================== */
import {
  SIDEBAR as S,
  SIDEBAR_CURRENT_ROOT,
  ACCOUNT as A,
  INDICATOR as I,
  CORDIS as C,
  OWN,
  VARS,
} from "../dom-contract.js";

/**
 * 图标轨结构门控选择器（纯函数）。
 *
 * 门控文本全插件只声明一次：rail 布局与外观入口等兄弟样式共用同一签名，
 * 上游结构性升级时只需改这一处；签名失配 ⇒ 相关规则整体失效 ⇒ 回退原生布局。
 * @returns {string} 完整门控选择器（不含后续后代组合）。
 */
export function railGate() {
  return (
    "html:not(" +
    S.windowsTitlebar +
    ") " +
    S.root +
    ":not(" +
    S.shortcutModal +
    ")" +
    ":has(> " +
    S.scrollRegion +
    " > " +
    S.scrollArea +
    " > " +
    S.panelList +
    ")"
  );
}

/** @returns {string} 图标轨样式表全文（单门控嵌套结构）。 */
export function railCss() {
  // 唯一门控：结构签名失配 ⇒ 整块规则失效 ⇒ 完整回退原生布局。
  // 注意：收起态（collapsed）与收起过渡态（fading，宿主状态机
  // `wide = !collapsed || !settled` 实测：过渡期只挂 .fading 不挂 .collapsed）
  // 都**在**门控内（2026-11-27 两级侧栏）——旧 :not(.fading) 恰在收起瞬间
  // 把整套规则踢出门控，是「收起连轨一起消失」的根因之一。
  const gate = railGate();
  // 连接指示器作用域：契约选择器是通用状态属性（[data-phase]/[role=status]），
  // 必须收窄到账户行直接子级，否则会在别处误命中（见 dom-contract INDICATOR）。
  const conn = A.triggerRow + " > " + I.connectionRoot;
  // 悬停浮层分组（双浮层修正，说明见下方 @supports 块）：
  //  hostGated = 宿主 Tooltip 仅收起态启用（展开态禁用）→ 收起稳态让位宿主；
  //  ownOnly   = 宿主无 Tooltip（连接指示器 / Cordis 徽章）→ 始终自绘。
  /** @type {string[]} */ // 契约表经 Object.freeze，属性保留字面量类型；此处需拓宽
  const tipHostGated = [S.panelRow, S.moreAnchor];
  // 外观入口（自有按钮，宿主无 Tooltip）与 Cordis 徽章同组：自绘是唯一浮层。
  const tipAll = tipHostGated.concat([C.hoverBadge, conn, "." + OWN.settingsEntry]);
  const tipAnchorSel = tipAll.map((s) => "& " + s + ":hover").join(", ");
  const tipAfterSel = tipAll.map((s) => "& " + s + ":hover::after").join(", ");
  const tipSuppressSel = tipHostGated
    .map((s) => "&" + S.collapsed + ":not(" + S.fading + ") " + s + ":hover::after")
    .join(", ");
  return [
    "/* ===== @ziyingzhishang/dsh-codex-style \u00b7 Codex \u5f0f\u56fe\u6807\u8f68\uff08\u5355\u95e8\u63a7\u7ed3\u6784\u7b7e\u540d\u81ea\u68c0\uff0c\u5931\u914d\u81ea\u52a8\u6574\u4f53\u56de\u9000\uff09 ===== */",
    // 轨内容纵向接力关键帧（单行形式：嵌套展开器按整行跳过 @keyframes）
    "@keyframes cx-rail-settle { to { transform: translateY(var(--cx-rail-delta, 30px)); } }",
    "@keyframes cx-rail-rise { from { transform: translateY(var(--cx-rail-delta, 30px)); } }",
    "@keyframes cx-rail-chip-in { from { opacity: 0; } }",
    "@keyframes cx-rail-chip-out { from { opacity: 0; transform: translateY(var(--cx-rail-delta, 30px)); } }",
    "@supports selector(:has(*)) and selector(&) {",
    "@media (min-width: 768px) {",
    gate + " {",
    // ---- root 两列网格 ----
    // --cx-rail-delta：宽态↔收起态图标轨的纵向位移（30px，推导见下方收起块）
    // position: relative：折叠开关（absolute）的包含块。用 root 而不是 topStrip，
    // 因为 topStrip 的盒子在两态不同（宽态 margin-top -6px / margin-right -8px，
    // 收齐态 margin 0）——挂在 topStrip 上会让芯片几何随盒子跳 6~8px。
    "  display: grid; grid-template-columns: var(--cx-rail-w, 56px) minmax(0, 1fr); grid-template-rows: auto auto minmax(0, 1fr) auto; padding: 6px 8px 6px 0; position: relative; --cx-icon: 24px; --cx-icon-dense: 20px; --cx-rail-delta: 30px;",
    // 官方 npm 0.3.0-rc.3/rc.4 的 Web 侧栏没有 Darwin topStrip；实测
    // 宽态首行 y=82、收起态 y=94，纵向接力应为 12px。旧前缀桌面构建
    // 保留上面的 30px 实测值。仅按哈希世代覆盖布局常量，不按版本号选边。
    "  &:is(" + SIDEBAR_CURRENT_ROOT + ") { --cx-rail-delta: 12px; }",
    "  & > * { grid-column: 2; }",
    "  & > " + S.topStrip + " { grid-column: 1 / -1; grid-row: 1; }",
    // ---- 折叠开关运动学（2026-12-02 用户反馈：展开时开关先"穿"到 chrome 线
    // 最左、再跟着宽度动画滑回展开位）------------------------------------------
    // 根因（实机几何取证，非猜测）：开关在 darwin 挂在 topStrip 里，宿主用
    // 常规流排版——宽态 `justify-content:flex-end`（右上角），收起态靠本插件
    // 的 padding-top 让位（轨顶 chrome 带下方）。两态的**位置来源完全不同**
    // （一个是 flex 右对齐、一个由 padding 撑出），而 topStrip 自身没有过渡：
    // 展开瞬间 topStrip 换回宽态布局 ⇒ 开关在一帧内被搬到「56px 宽条带的右端
    // = 窗口 chrome 线的最左」（x≈28、y≈11、28×28），随后只有 sidebar 宽度在
    // 动画，右对齐的开关被"带着"滑到 x≈244 —— 读起来就是「先穿出限制回到最
    // 左侧，再跟随动画回到展开位」。收起方向对称：过渡期 .fading 仍是宽态几何，
    // settle 换轨布局时开关再跳一次（该方向被 .fading>* 的淡出掩住，故用户只
    // 报展开方向）。
    //
    // 修法：开关脱离 topStrip 的常规流（absolute），两态几何**由本插件显式
    // 声明**并对同一组属性（top / right / width / height / transform）声明过渡。
    // 于是：
    //   · 展开方向的起点 = 收起态芯片的真实几何（轨顶 x8、y54、40×36），
    //     终点 = 宿主右上角（x244、y11、28×28）——首帧不再跳；
    //   · 横向仍随 sidebar 宽度动画滑动（right 锚在条带右缘），纵向与尺寸走
    //     同一条 300ms 曲线，开关沿"右下→左上"的对角收敛，不经过红绿灯带
    //     （轨迹自检：t=0.1 时 y≈46 > 灯带下沿 30）；
    //   · 收起方向把 .fading 也钉成芯片几何 ⇒ settle 换轨时零位移（终点连续）。
    // 两态稳态几何与改动前逐像素一致（244,11,28×28 / 8,54,40×36，smoke 锁）。
    // 平台签名用结构等价 `:has(> topStrip)`（topStrip 仅 darwin 桌面挂载）。
    "  & > " +
      S.topStrip +
      " > " +
      S.toggle +
      " { position: absolute; top: 11px; right: 12px; width: 28px; height: 28px; transition: top var(--ds-transition-duration-slow) var(--ds-ease-in-out), right var(--ds-transition-duration-slow) var(--ds-ease-in-out), width var(--ds-transition-duration-slow) var(--ds-ease-in-out), height var(--ds-transition-duration-slow) var(--ds-ease-in-out), transform var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
    // 轨顶：logo（仅图标）+ 折叠按钮竖排
    "  & > " +
      S.logoRow +
      " { grid-column: 1; grid-row: 2; flex-direction: column; justify-content: flex-start; align-items: center; height: auto; gap: 4px; margin: 0; padding: 8px 0 4px; overflow: visible; }",
    "  & " + S.brandName + " { display: none; }",
    "  & " + S.brand + " { padding: 0; margin: 0; }",
    // 新会话按钮包在 newSessionRow 行容器内（按钮不是 root 的直接子项），
    // 网格定位必须挂行容器——此前挂在按钮上是死选择器（2026-11-28 修正）
    "  & > " + S.newSessionRow + " { grid-column: 2; grid-row: 2; }",
    "  & > " +
      S.scrollRegion +
      " { grid-column: 1 / -1; grid-row: 3; min-height: 0; margin-top: 0; }",
    "  & " + S.scrollFade + " { display: none; }",
    // ---- scrollArea 改写为“轨 | 内容”两列，取消共享滚动 ----
    "  & " +
      S.scrollArea +
      " { grid-template-columns: var(--cx-rail-w, 56px) minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); overflow: visible; margin: 0; align-content: stretch; }",
    "  & " + S.scrollArea + "::before, & " + S.scrollArea + "::after { display: none; }",
    // 轨身：入口芯片列，纵向自滚
    "  & " +
      S.scrollArea +
      " > " +
      S.panelList +
      " { grid-area: 1 / 1 / 2 / 2; min-height: 0; align-items: center; gap: 4px; margin: 0; padding: 8px 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }",
    "  & " + S.scrollArea + " > " + S.panelList + "::-webkit-scrollbar { width: 0; }",
    // 内容栏：工作区独立滚动
    "  & " +
      S.scrollArea +
      " > " +
      S.regionArea +
      " { grid-area: 1 / 2 / 2 / 3; min-height: 0; overflow-y: auto; overflow-x: hidden; padding-left: 8px; }",
    // ---- 两级收起（2026-11-27）：收起=只收工作区，图标轨常驻（仿 Codex）----
    // 收起动画连续化（2026-11-28 用户反馈"图标先消失又滑入、跃变严重"）：
    // 宿主原生收起是两段式——0..150ms 冻结宽态布局整体淡出（.fading>* 的
    // opacity 0），settle 时换轨布局、再从 translateX(49px) 滑入 150ms（.railIn
    // 动画）。本插件双层布局里图标轨在宽态/收起态**同在 56px 左列**（芯片恒在
    // x8..48），只有纵向节奏因「鲸鱼芯片 + 新会话芯片」叠入轨顶而整体下移 42px
    // ——照搬宿主两段式就会被读成"图标先消失、又滑进侧栏"。此处改为单段连续：
    //   1) 过渡期（.fading）保持宽态 grid 布局：工作区溶解、轨图标/鲸鱼全程不透明；
    //   2) 图标轨在过渡期内 translateY(+42px) 滑到轨位（150ms，与淡出同窗），
    //      settle 换布局时图标已在轨位 → 布局切换天然不可见；新会话芯片在
    //      settle 淡入（120ms），此时图标已让出它的位置，不会互相穿越；
    //   3) 中和宿主 .railIn 的 translateX(49px) 滑入（没动过的东西不该再飞一次）；
    //   4) 展开方向对称（宽态 cx-rail-rise：+30px → 0，从收起位滑回）。
    // 30px 推导（两态布局常量，--cx-rail-delta，**两态均取探针实测**）：
    //   收起 firstRowY = 134（6 padding + 88 顶带 + 36 新会话行 + 4 面板 padding）
    //   宽态 firstRowY = 104（探针 states.wide 实测；顶带 52 + 行 2 起排 52）
    //   ⇒ δ = 134 − 104 = 30px，与探针 states.deltaShouldBe 逐 px 一致。
    // 2026-12-14 节奏归正后由 42 改为 30：旧 142 起排含 newSessionRow 的 4+8
    // margin 与 panelList 的 8px padding-top（36+4+8+8），现在 margin 清零、
    // padding-top 收 4 ⇒ 起点提前 8px；宽态实测 104 而非按 0.2.x 推算的 100
    // （顶带 52 而非 46），两者相抵后为 30 而非 34——这正是「照旧公式推算」
    // 会偏 4px 的地方，改用探针实测值锚定。
    //
    // 2026-11-28 顶带让位修正（用户反馈：折叠开关与 Logo 穿透红绿灯档）。
    // 窗体顶带事实（lib/main.js trafficLightPosition {x:16,y:18} + AppFrame
    // 自述 "traffic lights to x 68"）：三灯 12px 圆、8px 间距占 x16..68、
    // y18..30（灯心 y=24），OS 绘制永远压在网页之上——轨内容必须让到
    // --dsh-frame-top-clearance（AppFrame 常驻发布 48px）之下。
    // 折叠开关不在轨内：窗口 chrome 档 shell.leading 原生座承担（x88、灯心
    // 中线）；轨顶只留品牌鲸鱼（宿主「logo 即开关」惯例，悬停不换面）。
    // 收起态 root 改 flex 纵排：单列 56px 轨，DOM 序即视觉序，不再硬绑行号。
    //
    // 底色过渡（2026-11-28 用户反馈"折叠后 sidebar 与会话区有明显色差"）：
    // 收起态 root 铺 --dsw-alias-bg-base（= 会话卡填充），与侧栏默认
    // --dsw-specific-sidebar-fill 之间做 background-color 过渡；展开即回落到
    // 宿主 darwin 透明地表（tint 叠 vibrancy），恢复原底色。
    "  &:is(" +
      S.collapsed +
      ", " +
      S.fading +
      ") { width: var(--cx-rail-w, 56px) !important; background: var(--dsw-alias-bg-base); transition: width var(--ds-transition-duration-slow) var(--ds-ease-in-out), background-color var(--ds-transition-duration-slow) var(--ds-ease-in-out); }",
    // 过渡期：轨永久元素不淡出（覆盖宿主 .fading > * 的整体淡出——它把"本该
    // 留在原地"的图标和鲸鱼一起抹掉）；工作区（regionArea）自行溶解 150ms
    "  &:is(" +
      S.collapsed +
      ", " +
      S.fading +
      ") > " +
      S.logoRow +
      ", &:is(" +
      S.collapsed +
      ", " +
      S.fading +
      ") > " +
      S.scrollRegion +
      ", &:is(" +
      S.collapsed +
      ", " +
      S.fading +
      ") > " +
      S.footArea +
      " { opacity: 1; transition: none; }",
    "  &:is(" +
      S.collapsed +
      ", " +
      S.fading +
      ") " +
      S.regionArea +
      " { opacity: 0; transition: opacity 150ms var(--ds-ease-in-out); }",
    // 终态：轨道布局（flex 纵排 + 56px 钉宽，宽度过渡 280→56 期间轨内容不横移）
    "  &" + S.collapsed + " { display: flex; flex-direction: column; padding: 6px 0; }",
    "  &" + S.collapsed + " > * { width: var(--cx-rail-w, 56px); }",
    // darwin 窗体顶带让位。平台范围用结构等价锁定：topStrip 仅 darwin 桌面
    // 挂载（SidebarRoot: darwinDesktop && topStrip）⇒ :has(> topStrip) 即
    // 平台签名。注意：html[...] & 前缀不能用在这里——本门控以 html 开头，
    // 组合会成 html… html… 永不匹配（v1.10.1 陷阱同款；smoke 有回归锁）。
    // 终态：顶带 48px 让位 + 开关鲸鱼芯片（40×36；24px 鲸居中 → 恒在 y60..84）。
    // 鲸面钉死（悬停不换面）：展开图标在窗口 chrome 档，轨顶恒为 logo。
    // 收起态顶带：高度 = 窗口 chrome 让位 + 芯片高 + 4px 呼吸（原为
    // padding-top 撑高，芯片是常规流子项；改成 absolute 后必须显式声明高度，
    // 否则顶带塌成 0 会把轨顶后续行顶上来）。全屏（clearance→0）自动退化为 40px。
    "  &:has(> " +
      S.topStrip +
      ")" +
      S.collapsed +
      " > " +
      S.topStrip +
      " { margin: 0; height: calc(var(" +
      VARS.frameTopClearance +
      ", 48px) + 40px); padding: 0; }",
    // 芯片几何（收起稳态 + 收起过渡期共用：settle 换轨时零位移，见上方运动学注释）
    // 水平居中（2026-12-14，0.3.0 实测纠偏）：此前写死 right: 8px，只在轨宽 56
    // 时与 margin:auto 的 40 宽芯片同列（8 = (56-40)/2）；轨宽收到 48 后芯片被
    // 顶到 x=0，其余芯片在 x=4 ⇒ 鲸鱼比整列左偏 4px。改按轨宽公式居中，
    // 56→8、48→4 自动跟随。
    "  &:has(> " +
      S.topStrip +
      "):is(" +
      S.collapsed +
      ", " +
      S.fading +
      ") > " +
      S.topStrip +
      " > " +
      S.toggle +
      " { top: calc(6px + var(" +
      VARS.frameTopClearance +
      ", 48px)); right: calc((var(--cx-rail-w, 56px) - 40px) / 2); width: 40px; height: 36px; transform: none; border-radius: var(--dsw-radius-md, 12px); }",
    "  &:has(> " +
      S.topStrip +
      ")" +
      S.collapsed +
      " > " +
      S.topStrip +
      " " +
      S.panelIcon +
      " { display: none; }",
    "  &:has(> " +
      S.topStrip +
      ")" +
      S.collapsed +
      " > " +
      S.topStrip +
      " " +
      S.railMark +
      " { display: inline-flex; }",
    // 鲸鱼像素接力：宽态鲸在 logoRow（y60..84），终态顶带芯片同像素 → 换手不可见
    "  &:has(> " + S.topStrip + ")" + S.collapsed + " > " + S.logoRow + " { display: none; }",
    // 新会话芯片：行容器入轨（按钮不是 root 直接子项，定位挂行容器），
    // 按钮收 40×36 图标芯片（此前规则挂按钮上是死选择器，芯片溢出到会话区）
    //
    // 纵向节奏（2026-12-14，0.3.0 实测纠偏）：轨内芯片统一「36 高 + 4 间距」
    // ⇒ 相邻芯片中心恒差 40px。此前行容器带 4/8 margin、panelList 又有 8px
    // padding-top，实测节奏成了 8/16/4/4（中心 72/116/168/208…），第 2 个间
    // 隙翻倍、其余 44/52 参差——这就是「图标纵向没对齐」的量化来源。
    // 现在 margin 全清、面板列表 padding-top 收 4，节奏回到 40 步进。
    "  &" +
      S.collapsed +
      " > " +
      S.newSessionRow +
      " { margin: 0 auto; justify-content: center; align-items: center; gap: 4px; }",
    "  &" + S.collapsed + " " + S.panelList + " { padding-top: 4px; padding-bottom: 4px; }",
    "  &" +
      S.collapsed +
      " " +
      S.newSession +
      " { width: 40px; height: 36px; margin: 0; padding: 0; gap: 0; border-radius: var(--dsw-radius-md, 12px); }",
    "  &" +
      S.collapsed +
      " " +
      S.newSession +
      " svg { width: var(--cx-icon); height: var(--cx-icon); flex: none; }",
    "  &" +
      S.collapsed +
      " " +
      S.newSessionLabel +
      ", &" +
      S.collapsed +
      " " +
      S.newSessionShortcut +
      " { display: none; }",
    "  &" +
      S.collapsed +
      " " +
      S.scrollArea +
      " { grid-template-columns: var(--cx-rail-w, 56px) 0; }",
    "  &" + S.collapsed + " " + S.regionArea + " { display: none; }",
    // ---- 轨内容纵向接力（替代宿主淡出+滑入，2026-11-28）----
    // 收起过渡期：图标轨从宽态位滑到轨位（+42px，150ms 与工作区溶解同窗）；
    // settle 时新会话芯片淡入（.railIn 仅实时收起挂载，冷启动收起态不播）；
    // 宿主 railIn 的 translateX(49px) 滑入全部中和
    "  &" +
      S.railIn +
      " " +
      S.panelList +
      ", &" +
      S.railIn +
      " " +
      S.regionArea +
      ", &" +
      S.railIn +
      " " +
      S.footArea +
      ", &" +
      S.railIn +
      " " +
      S.iconButton +
      ", &" +
      S.railIn +
      " " +
      S.newSession +
      " { animation: none; }",
    "  &.fading " +
      S.panelList +
      " { animation: cx-rail-settle 150ms var(--ds-ease-in-out) both; }",
    "  &" +
      S.railIn +
      " > " +
      S.newSessionRow +
      " { animation: cx-rail-chip-in 120ms var(--ds-ease-in-out) both; }",
    // 展开方向（宽态）：图标从收起位（+42px）滑回宽态位；新会话按钮淡入并上滑归位
    "  &:not(" +
      S.collapsed +
      "):not(" +
      S.fading +
      ") " +
      S.panelList +
      " { animation: cx-rail-rise 150ms var(--ds-ease-in-out) both; }",
    "  &:not(" +
      S.collapsed +
      "):not(" +
      S.fading +
      ") > " +
      S.newSessionRow +
      " { animation: cx-rail-chip-out 150ms var(--ds-ease-in-out) both; }",
    // 减动效偏好：过渡与接力动画全部关掉（宿主 prefers-reduced-motion 同款处理）
    "  @media (prefers-reduced-motion: reduce) {",
    "    &, & > " +
      S.scrollRegion +
      ", & > " +
      S.newSessionRow +
      ", & > " +
      S.logoRow +
      ", & > " +
      S.footArea +
      ", & " +
      S.panelList +
      ", & " +
      S.regionArea +
      ", & > " +
      S.topStrip +
      " > " +
      S.toggle +
      " { transition: none !important; animation: none !important; }",
    "  }",
    // 轨不另铺「第三种底色」：展开态沿用宿主透明地表（tint 叠 vibrancy），
    // 收起态与内容列统一为 bg-base（见上方收起块）——层级表达交给交互态
    // token 与悬停浮层（2026-11-26 会诊 F2 的"统一地表"契约仍成立）。
    // ---- 入口：panelEntry 即 40\u00d736 图标芯片 ----
    "  & " +
      S.panelEntry +
      " { width: 40px; height: 36px; flex: none; margin: 0 auto; padding: 0; border: none; border-radius: var(--dsw-radius-md, 12px); display: flex; align-items: center; justify-content: center; position: relative; background-clip: initial; }",
    "  & " + S.panelEntryWide + " > :first-child { flex: none; }",
    "  & " +
      S.panelRow +
      " { width: 100%; height: 100%; min-height: 0; margin: 0; padding: 0; border: none; border-radius: var(--dsw-radius-md, 12px); justify-content: center; background: transparent; }",
    // ---- 选中态：与「工作区 · 被选中会话行」同一套视觉语言（2026-12-05 用户反馈）----
    // 宿主两处的选中态本来就是同一个 token、同一种画法：
    //   rail 入口   .panelEntryActive      → background-color: --dsw-alias-interactive-bg-hover
    //   工作区会话行 .sessionRow.selected   → background-color: --dsw-alias-interactive-bg-hover
    //                                        + border-radius: --dsw-radius-md（12px）
    // 分裂是插件自己造的：此前把芯片圆角硬写成 10px，于是同一种"选中"在轨里是
    // 40×36/10px 的小方片、在列表里是 12px 的胶囊；插件又全局 border: none 抹掉了
    // 宿主的 padding-box 画法，选中填充因此糊满整块芯片。现在两半对齐：
    //   ① 圆角走 --dsw-radius-md（本轮 rail 内 8 处芯片一并 token 化，见上方各条）；
    //   ② 选中填充显式钉回同一 token，不依赖宿主 .panelEntryActive 的类名哈希；
    //   ③ 结构信号兜底：宿主 panelRow 按钮选中即带 aria-current="page"，类名若在
    //      升级中改名，选中态仍然成立（签名门控不变，仍是整块 fail-closed）。
    "  & " +
      S.panelEntry +
      ":is(" +
      S.panelEntryActive +
      ", :has(" +
      S.panelRow +
      '[aria-current="page"])) { background-color: var(--dsw-alias-interactive-bg-hover); }',
    "  & " + S.panelTitle + " { display: none; }",
    // 0.3.0 新增：panelRow 恒带 flow 内第三子项 panelTrailing（宿主 CSS
    // margin-left:auto + flex:none）。auto margin 在 justify-content:center
    // 生效前先吃掉全部自由空间 → 图标被推到行左缘；无 trailing 的入口
    // （more 启动器）不受影响，于是同一轨内中心线参差（2026-12-13 真机截图
    // 取证：4 入口 3 个贴 x=0，more 启动器与鲸鱼居中）。轨契约 = 纯图标芯片，
    // trailing 槽两态一律不渲染，居中链恢复 justify-content:center。
    "  & " + S.panelTrailing + " { display: none; }",
    // unpin 命中盒 24×24（WCAG 2.5.8 最小指针目标），图标仍 12px
    "  & " + S.panelUnpin + " { top: -4px; right: -4px; width: 24px; height: 24px; }",
    "  & " +
      S.moreAnchor +
      " { width: 40px; height: 36px; margin: 0 auto; display: flex; align-items: center; justify-content: center; }",
    // 入口较多时自动加密（32px 高 = 24px 图标 + 上下各 4px，M3 密集比例）
    "  & " +
      S.panelList +
      ":has(> :nth-child(9)) " +
      S.panelEntry +
      ", & " +
      S.panelList +
      ":has(> :nth-child(9)) " +
      S.moreAnchor +
      " { height: 32px; }",
    // ---- 图标尺寸分级（UI 行业规范取值，见 smoke 断言）----
    // 主导航轨 = 24px：Material 系统图标标准 24dp（20dp 仅密集桌面变体）、
    // Lucide/Feather 原生 24×24 画布、Fluent 主导航 24px；
    // 标题栏 28×28 小按钮 = 20px（Material 密集桌面变体，四边 4px）；
    // 取消固定角标 = 12px（24 网格半格）。
    // 高分/低分屏适配：全部取整数尺寸且 24 网格 1:1——2px 描边在 1×/1.5×/2×
    // 屏上的设备像素均为整数（24→24/36/48，描边 2→2/3/4），低分屏不发虚、
    // 高分屏矢量天然清晰；另对低分屏位图做锐化补偿。
    "  & > " +
      S.logoRow +
      " svg, & > " +
      S.logoRow +
      " img, & " +
      S.panelList +
      " svg, & " +
      S.panelList +
      " img, & > " +
      S.footArea +
      " svg, & > " +
      S.footArea +
      " img { width: var(--cx-icon); height: var(--cx-icon); flex: none; }",
    "  & > " +
      S.topStrip +
      " svg { width: var(--cx-icon-dense); height: var(--cx-icon-dense); flex: none; }",
    // 鲸鱼品牌标识恒 24px（品牌画布规范），不随密集按钮图标 20px 缩
    "  & > " +
      S.topStrip +
      " " +
      S.railMark +
      " svg, & > " +
      S.topStrip +
      " " +
      S.railMark +
      " img { width: var(--cx-icon); height: var(--cx-icon); flex: none; }",
    "  & " +
      S.panelGlyph +
      " { width: var(--cx-icon); height: var(--cx-icon); display: inline-flex; align-items: center; justify-content: center; flex: none; }",
    "  & " +
      S.panelEntry +
      " " +
      S.panelUnpin +
      " svg { width: calc(var(--cx-icon) / 2); height: calc(var(--cx-icon) / 2); }",
    "  & " +
      A.avatar +
      " { width: var(--cx-icon); height: var(--cx-icon); border-radius: 50%; overflow: hidden; flex: none; }",
    // 低分屏（≤1.5×）位图补偿：缩放位图按对比度优化渲染，避免软糊
    "  @media (max-resolution: 1.5dppx) {",
    "    & > " +
      S.logoRow +
      " img, & " +
      S.panelList +
      " img, & > " +
      S.footArea +
      " img { image-rendering: -webkit-optimize-contrast; }",
    "  }",
    // ---- 悬停名称浮层（文本取真实 aria-label）----
    // 排版对齐宿主 12px/18px 行盒节奏（此前 1.4→16.8px 非整数行盒），
    // padding/margin 对齐 4dp 网格（2026-11-26 会诊）。
    //
    // 【双浮层修正 2026-11-27】宿主对轨内按钮自带 Tooltip（已安装 asar 实测）：
    //  · panelEntry 内 panelRow / moreAnchor：Tooltip{delayMs:500, disabled:wide}
    //    → 展开态（宿主 wide=true，本布局 = 未收起）禁用、收起稳态启用；
    //  · 升级指示器与账户触发器：Tooltip 常开（side:top）→ 插件不再自绘；
    //  · 连接指示器与 Cordis 徽章：宿主无 Tooltip → 插件自绘是唯一浮层。
    // 于是浮层分两组；收起稳态另补一条 content:none 撤掉 hostGated 那组，
    // 做到「任何状态下同一元素只有一层浮层」。
    //
    // 【层叠契约 · tip 恒在最近会话浮层之上】浮层挂在 body 上 z-index 120；
    // 插件自绘 tip 取 z-index 130（低于宿主模态 1000+）⇒ 展开态（本列无层叠
    // 上下文）tip 直接压过浮层；收起态由 sidebar-levels 把本列抬到 130，tip 与
    // 宿主 Tooltip 随列一起抬起来。历史上 tip 取 80 ⇒ 悬停轨道图标时 tip 被
    // 会话列表浮层整块盖住（2026-08 用户反馈），故两侧统一到 130。
    "  @supports (anchor-name: --cx-panel-hover) {",
    "    " + tipAnchorSel + " { anchor-name: --cx-panel-hover; }",
    "    " +
      tipAfterSel +
      " { content: attr(aria-label); position: fixed; position-anchor: --cx-panel-hover; position-area: right; margin-left: 8px; white-space: nowrap; pointer-events: none; z-index: 130; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-tooltip-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
    "  }",
    "  @supports not (anchor-name: --cx-panel-hover) {",
    "    " +
      tipAfterSel +
      " { content: attr(aria-label); position: absolute; left: calc(100% + 8px); top: 50%; transform: translateY(-50%); white-space: nowrap; pointer-events: none; z-index: 130; background: var(--dsw-alias-tooltip-bg); color: var(--dsw-alias-tooltip-label); font-size: 12px; line-height: 18px; padding: 4px 12px; border-radius: 8px; }",
    "  }",
    // 收起稳态：宿主 Tooltip 启用 → 撤掉插件自绘（transition 期 .fading 不撤，
    // 那一段宿主 wide 仍为 true，插件浮层仍是唯一来源，避免闪断）
    "  " + tipSuppressSel + " { content: none; }",
    // ---- 轨底：全部按钮收进左轨 56px 列并竖排（操作按钮在上、账户头像在最底）----
    "  & > " +
      S.footArea +
      " { grid-column: 1; grid-row: 4; width: var(--cx-rail-w, 56px); flex-direction: column; align-items: center; gap: 4px; }",
    "  & > " +
      S.footArea +
      " > " +
      S.footerActions +
      " { flex-direction: column; align-items: center; gap: 4px; width: 100%; min-width: 0; padding: 0; display: flex; }",
    "  & > " +
      S.footArea +
      " > " +
      S.settingsArea +
      " { width: var(--cx-rail-w, 56px); flex: none; display: flex; align-items: center; justify-content: center; overflow: visible; }",
    // 底盘芯片（2026-12-14，0.3.0 结构变更 + 探针实测签名）：宿主把设置按钮
    // 挪进独立 settingsArea（slot sidebar.settings），不再复用 SidebarRoot 的
    // .iconButton ⇒「.footArea .iconButton」整条规则失配。底座实测只有两枚
    // button，类名即签名，不再用泛匹配（泛匹配会误伤将来新增的别类按钮）：
    //   footerActions > button.cx-appearance-entry（插件注入的外观入口）
    //   settingsArea  > button.hjANda_trigger     （宿主账户/设置触发器）
    // 图标尺寸仍由上方 `footArea svg` 统一 24px。
    "  & > " +
      S.footArea +
      " button:is(." +
      OWN.settingsEntry +
      ", " +
      A.trigger +
      // 不写 margin：账户触发器由下方 `& .hjANda_trigger { margin: 0 auto }`
      // 负责轨内水平居中（本规则若写 margin: 0 会以更高特异性压掉居中）。
      ") { width: 40px; height: 36px; padding: 0; gap: 0; border: none; border-radius: var(--dsw-radius-md, 12px); display: flex; align-items: center; justify-content: center; flex: none; }",
    // Cordis 插件面板按钮（sidebar.footer.action 占位）：仿其折叠导轨形态，收为图标芯片
    "  & " + C.layer + " { width: 100%; display: flex; justify-content: center; }",
    "  & " + C.footerButtons + " { flex-direction: column; align-items: center; gap: 4px; }",
    "  & " +
      C.badge +
      " { width: 40px; height: 36px; margin: 0; padding: 0; gap: 0; border-radius: var(--dsw-radius-md, 12px); display: flex; align-items: center; justify-content: center; position: relative; }",
    "  & " + C.badgeLabel + " { display: none; }",
    "  & " +
      C.badgeCount +
      " { position: absolute; top: 2px; right: 4px; margin: 0; font-size: 11px; line-height: 15px; }",
    // 触发器定宽 40px 后在 56px 轨内需自动边距居中（否则块级默认左贴 = 头像偏左）
    "  & " +
      A.trigger +
      " { width: 40px; height: 36px; margin: 0 auto; padding: 0; display: flex; align-items: center; justify-content: center; border-radius: var(--dsw-radius-md, 12px); position: relative; }",
    "  & " + A.label + " { display: none; }",
    // ---- 账户行竖排：升级/连接指示器叠在头像上方（不再与头像挤在同一行）----
    // 上游账户行是横向 flex（头像+连接指示器+升级指示器同排），56px 轨内必挤爆；
    // column-reverse 将 DOM 序 [头像,连接,升级] 反排为视觉序 [升级,连接,头像]，
    // 头像恒在轨底、状态芯片依次叠在其上方。
    // 【已知取舍·WCAG 1.3.2/2.4.3】视觉序与 DOM/焦点序相反（键盘 Tab 自头像
    // 向上走）。换取「头像恒在轨底」的设计硬需求；状态芯片为纯展示指示器、
    // 文案由 aria-label 承载，视觉信息不依赖阅读顺序，可感影响有限（2026-11-26
    // 会诊记录在案；若后续要合规，需推动上游调整 DOM 序）。
    "  & " +
      A.triggerRow +
      " { flex-direction: column-reverse; align-items: center; gap: 4px; width: 100%; margin: 0; }",
    // 升级指示器收为 40×36 图标芯片：默认只显图标、不显文字（悬停 Tooltip 显示详情）
    "  & " +
      I.updateRoot +
      " { width: 40px; height: 36px; padding: 0; margin: 0; border-radius: var(--dsw-radius-md, 12px); display: flex; align-items: center; justify-content: center; grid-template-columns: none; }",
    "  & " +
      I.updateIcon +
      " { width: var(--cx-icon); height: var(--cx-icon); display: flex; align-items: center; justify-content: center; }",
    "  & " + I.updateLabel + " { display: none; }",
    // 连接指示器同规处理。锚点是通用状态属性，作用域必须收窄到账户行直接
    // 子级（conn）——否则会误伤页面别处的 [data-phase]/[role=status] 元素。
    // 修正前（v1.10.5）这里挂的是上游构建哈希类名，在已安装 asar 中 0 命中，
    // 三条规则静默失效 ⇒ 宿主 ~110px 文案 pill 塞进 56px 轨列被裁。
    // 实机 A/B（真 Chromium + 真宿主 CSS，2026-11-27）：
    //   修前：pill 156×28、x=-50（左溢出轨外）、文案可见、账户行 scrollWidth 106>56；
    //   修后：40×36、x=8（轨内居中）、文案 display:none、scrollWidth 56==56。
    "  & " +
      conn +
      " { width: 40px; height: 36px; padding: 0; margin: 0; border-radius: var(--dsw-radius-md, 12px); display: flex; align-items: center; justify-content: center; }",
    "  & " +
      conn +
      " > " +
      I.connectionIcon +
      " { width: var(--cx-icon); height: var(--cx-icon); display: flex; align-items: center; justify-content: center; }",
    "  & " + conn + " > " + I.connectionLabel + " { display: none; }",
    // 账户触发器悬停浮层交给宿主：宿主 settings trigger 的 Tooltip 常开
    // （label=trigger），插件自绘一层就会出现双浮层（2026-11-27 修正）。
    // 账户名在设置面板内可见；轨内只保留头像（A.label 仍隐藏）。
    "}",
    "}",
    "}",
  ].join("\n");
}
