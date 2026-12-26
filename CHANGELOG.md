# 更新日志

本文件记录 `@ziyingzhishang/dsh-codex-style` 的所有**面向用户**的变更。

格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)：
修复 → `patch`，新特性 → `minor`，破坏性变更（包名 / DSH 最低版本 / 行为大改）→ `major`。

> 1.14.0 之前的版本是本地迭代，未发布到 npm；此处补记主要节点，便于对照 git 历史。
> 每个版本的用户侧升级方式都一样：在 DSH 插件页点「更新」（见 README「更新」一节）。

## [1.15.12] — 2026-12-26

### Changed

- **兼容策略改为默认向前兼容**：`engines.dsh` 从
  `>=0.3.0-rc.3 <0.4.0-0 || =0.4.0-alpha.1` 调整为
  `>=0.3.0-rc.3`，不再设置上界或逐一枚举 0.4 预发布版。DSH
  `0.4.0-alpha.2` 及后续 0.4 预发布 / 正式版和更高版本不会再被宿主静态版本门禁
  误报为不兼容；仍明确拒绝已知不支持的 0.2.x。版本清单只表达最低兼容基线，
  不代表对每个未来版本的功能认证；真实宿主契约破坏时由现有 DOM 签名门控降级，
  保留自检与契约审计用于定位。
- 对本机 DSH `0.4.0-alpha.2` 桌面构建做只读契约审计：57/57 上游类名、17/17
  属性锚点命中。该版本未新增运行时逻辑或兼容性提示，仅放开版本门禁并补回归断言。

## [1.15.11] — 2026-12-24

### Fixed

- **DSH `0.4.0-alpha.1` 被版本门禁拦在加载之前**：`engines.dsh` 从
  `>=0.3.0-rc.3 <0.4.0-0` 精确扩展为
  `>=0.3.0-rc.3 <0.4.0-0 || =0.4.0-alpha.1`。双前缀 DOM 契约在官方 npm
  0.4.0-alpha.1 与本机桌面 alpha.1 上为 57/57 类名命中；只放行实测过的 alpha.1，不提前声明
  后续 0.4 预发布或 0.4 正式版。
- **「显示时间戳」会压掉宿主原生常显按钮**：旧规则对所有操作图标无条件设
  `opacity: 0`，连 `data-actions-reveal="always"` 的最新回复复制/分支按钮、
  最新用户消息复制按钮也变成 hover 才显。现在只在宿主本来就会隐藏的两类
  上下文压暗图标（`data-actions-reveal="hover"` 的回复尾部、被 `:has(~ user)`
  规则隐藏的较早用户消息）；`always` 行、最新用户行、进行中操作与触屏环境
  保持宿主原生显隐，只把时间戳提升为常显。
- **0.4.0-alpha.1 回复尾部的赞/踩按钮在 ts 开启后仍常亮**：该版本把消息反馈按钮
  放到独立的 `dsh-client-ui-message-feedback` 模块渲染，复制/分支属于
  `dsh-client-ui-chat`。ts 只压暗通用图标会让同一操作栏显隐不一致。DOM 契约
  现同时登记 `ui-message-feedback` 的桌面旧前缀 `_5JWOia_action` 与官方新前缀
  `_8_XoUG_action`，hover / focus-within / 进行中规则对两族图标统一生效；进行中
  分支用 `!important` 压过收窄后的 hover 行上下文优先级，避免静止态仍被压暗。
- **「过程摘要常显」是误导性的死开关，移至 CHANGELOG 记录并退场**：DSH
  0.3.0-rc.3 / rc.4 / 0.4.0-alpha.1 默认视图都会用 React 状态折叠已完成轮次，
  摘要被多层 `hidden` 祖先挡住，单纯覆写 `.summary` 的 `display` 无法穿透；
  宿主原生已有「已完成 · 用时 / Completed in」分组。1.15.11 从设置页、数据
  模型、属性写入与样张中移除 `digest`，旧导出数据中的该字段按未知字段忽略。
  这修掉的是「开关存在但完全不生效」的错误承诺，不是把摘要强行展开。

### Changed

- DOM 契约移除仅被旧 digest 使用的 3 个 ReasoningRow 类名，并补入消息反馈
  按钮的上游类名，现有 57 个上游类名全部有实际消费方；新增
  `test/unit/message-extras.test.mjs` 锁定 digest
  彻底退场与 ts 的上下文作用域。
- README 中英文同步精确支持范围、0.4.0-alpha.1 实测结论与 digest 退场说明。

## [1.15.10] — 2026-12-20

### Fixed

- **DSH 0.3.0-rc.4 官方 npm Web 宿主下，图标侧栏、两级侧栏、最近会话浮层、
  输入框拖拽、消息常显、会话卡与面板切换整体静默失效**：rc.4 的 10 个 UI 模块
  换了 CSS Modules 哈希前缀（例如 `.kB3qhq_root` → `.hHd-Xa_root`），而本机
  0.3.0-rc.3 桌面构建仍用旧前缀；1.15.9 只认旧前缀，59 个宿主类名在 rc.4 实测
  0/59 命中。DOM 契约现在把 10 组前缀同时展开为 `:is(.旧前缀_*, .新前缀_*)`，
  官方 npm 0.3.0-rc.3 / 0.3.0-rc.4 与本机桌面构建均为 59/59 命中。折叠态门控
  改用 `Element.matches(双前缀选择器)`，同时修掉 `classList.contains(':is(...)')`
  这一在旧版上凑巧正常的单类假设。
- **README 的兼容性/回退说明与实际能力不符**：删除“主题层与图标轨道互不影响”的
  说法，写明图标轨与布局共用同一套宿主哈希类名契约，未来哈希变化仍可能一起静默
  失效；签名门控的 fail-closed 回退也改成分开、如实的描述。同步补上同一时间只
  启用一个主题插件的互斥提示。
- **审计工具属性锚点误报**：CSS 的 `[data-*]` 写法没被旧正则识别，导致
  `data-windows-titlebar` 和 `data-sidebar-right-open` 被误报缺失。现两侧边界
  都接受方括号，并提示输入需包含 `dsh-client-ui-sidebar-right`；双端属性锚点
  实测 17/17。

### Changed

- 补上 top-level `engines.dsh: ">=0.3.0-rc.3 <0.4.0-0"`，与宿主的
  `semver.satisfies(..., { includePrerelease: true })` 判定口径对齐，并把旧的
  0.2.x 兼容声明收窄到实测支持线；0.2.x 不再声明支持。移除对普通 UI 插件不必要
  的 `dsh.client.immediately`；`dsh.client.inject` 按实际消费的服务补为其提供包
  （uiSession / sessionStatus / slots / locale / layout / shortcuts / sessions /
  workspaces / uiWorkspace / pluginNavigation）。
- 用双前缀契约重建 `client.js` 与嵌套等价基线；市场文案同步新版本与限制披露。

## [1.15.9] — 2026-12-16

### Fixed

- **「动效：减弱」把运行中的 loading 图标压成静态圆环**：减弱档的全局压平规则
  （`animation-duration: 0.001ms !important; animation-iteration-count: 1 !important`）
  不区分装饰动效与功能指示，宿主 `StateDot` 的 `ongoing` 转圈（`spinnerRotor` 1.5s
  无限旋转 + 两段弧的呼吸）被一起按停——侧栏「进行中」会话行等处的 loading 图标
  只剩一张静止的圆环（状态仍是运行中，只是动画被压成 1 帧）。现在压平规则显式豁免
  loading / 进度指示及其子树：`[data-state="ongoing"]`、`[class*="spinner" i]`、
  `[role="progressbar"]`、`[aria-busy="true"]`（手动减弱档与 `prefers-reduced-motion`
  媒体查询两路同步）；其余 transition / 动画仍照旧减弱。系统级「减少动态效果」下
  宿主自己仍会停止转圈，那是宿主的无障碍行为，不受本插件开关影响。附 smoke 回归锁：
  三处选择器必须带豁免链、两路压平都生效，且其余元素仍需被压平。
- **英文设置页调色板标签被截断**：`Paper` / `Graphite` 的标签原来与右侧提示挤在同一行，
  在四列卡片里被省略成 `Pap…` / `Gra…`。色板 meta 现在允许提示换到第二行，8 个标签
  均完整显示，4×2 卡片仍等高对齐；英文 `settings.png` 同时重拍为 1920×1200（16:10）。

### Changed（文档）

- **文档默认改为英文，中英双语并列**：`README.md` 为英文默认入口，`README.zh-CN.md` 为中文版，
  `README.en.md` 保留兼容跳转页；两份 README 的四张截图分别改用 `docs/assets/en/` 与
  `docs/assets/zh-CN/`；英文 README 的界面术语对齐实际英文 UI（`Color / Type` 页签、
  `Sepia` / `Sage` 调色板、`Surface temperature` 等），Docs 表对中文维护者文档逐项标注
  `(Chinese)`。
- 版本徽章与 `docs/architecture-overview.html` 同步到 1.15.9；`locale/en.json` /
  `locale/zh.json` 的包描述补全 8 套调色板；`docs/releasing.md` 的 tarball 清单更新为
  12 个文件，并补记 i18n 与文档门禁。
- 仓库根新增 `screenshots.json`、`assets/icon-512.png` 与 `assets/icon-180.png`，并更新
  npm description / author / keywords；新增 `marketplace-assets` 单测锁住截图清单的路径、
  16:10 首图与重拍后的 `settings.png`、RGBA 图标及市场检索词。

## [1.15.8] — 2026-12-15

### Fixed

- **「最近会话」浮层点击不切换会话**（1.15.7 引入的回归）：宿主 `uiWorkspace.openSession` 与 `layout.toggleSidebar` 都是**依赖 `this` 的方法**（`openSession(){ this.replaceMain(...) }`），而 1.15.7 为补 inject 守卫把调用重构成 `const open = prop(uiWorkspace, "openSession")` + `open(id)`——方法被抽出后 `this === undefined`，抛 `TypeError`，又被 `activate()` 的 `try/catch` 降级成 `return false`。于是表现成「浮层正常弹出、点一下浮层关了但会话没切」：`typeof fn === "function"` 的可用性检查照样通过，界面上没有任何报错线索。现新增 `invokeOn(owner, key, ...args)` 以 `fn.call(owner, ...)` **保留接收者**调用，两处导航（行点击、「全部会话」按钮）统一收敛到它；导航异常改为记入 `FLYOUT_DIAG.activateError`（selfcheck 报告同步暴露），同类故障今后不再静默。附回归锁：单测用「原型方法 + 读 `this`」的假服务，裸调用必然失败；smoke 断言禁止重新出现 `prop(uiWorkspace, "openSession")` 式的方法抽取。

## [1.15.7] — 2026-12-14

### Fixed

- **0.3.0 折叠态图标轨纵向节奏**：轨内芯片统一「36 高 + 4 间距」⇒ 相邻中心恒差 40px。此前行容器带 `margin: 4px auto 8px`、面板列表又有 8px `padding-top`，实测中心落在 72/116/168/208…（间隙 8/16/4/4）——这就是「图标纵向没对齐」的量化来源。现清零 margin、`padding-top` 收 4，节奏回到 40 步进；两态位移常量 `--cx-rail-delta` 由推算值 42 改为**探针实测** 30（收起 `firstRowY` 134 − 宽态 104）。
- **折叠开关水平居中**：收起态开关原写死 `right: 8px`，只在 56px 轨宽时与居中芯片同列；轨宽收到 48px 后鲸鱼被顶到 `x=0`（其余芯片 `x=4`）。改为 `calc((var(--cx-rail-w) - 40px) / 2)`，56→8、48→4 自动跟随。
- **底盘芯片在 0.3.0 下失配**：宿主把设置按钮挪进独立的 `settingsArea`（slot `sidebar.settings`）且不再复用 `.iconButton`，原 `.footArea .iconButton` 整条规则失配。改为按实测签名选中 `footerActions > .cx-appearance-entry` 与 `settingsArea > .hjANda_trigger` 两枚按钮，统一 40×36 居中（泛匹配会误伤将来新增的别类按钮，故收窄）。
- **「最近会话」悬浮浮层不显示**：DSH 0.3.0 把 `uiSession.sessionStatus` 登记为 Cordis Context 的「点号属性」，插件未在 `inject` 声明就读取会直接抛 `cannot get property "uiSession.sessionStatus" without inject`；而 `open()` 里 `paint()` 排在 `appendChild` **之前**，异常冒泡后浮层永远停在未挂载态（探针实测 `opens=3 / mounted=0`）。现 `inject` 补 `'uiSession'` 与 `'uiSession.sessionStatus'`（与宿主内置 `dsh-client-ui-subagent` 同款），成员读取统一走 `prop()` 兜底，`open()` 改为**先挂载再绘制**并把异常记进 `FLYOUT_DIAG.lastError`——同类故障今后只降级、不再静默白屏。

### Added

- **升级现场自检探针**（`src/features/selfcheck.js`，**默认关闭**）：写 `html[data-cx-selfcheck]`（JSON）并在控制台 `console.info` 打印。内容含两态几何台账（`firstRowY` / `topStripH` / `deltaShouldBe`）、底部区域类清单、悬浮浮层全链路计数（`pointerEvents → pointerHits → scheduled → opens → blocked/mounted/lastError`）与服务成员可用性（`openSession` / `list.getSnapshot` / `toggleSidebar`）。本次浮层定因即由它一次取数完成。因它会自驱动一次合成悬停（浮层短暂弹出），所以不默认开启：需要时在 DevTools 里 `localStorage.setItem("dsh-codex-style:selfcheck","1")` 后刷新，关闭用 `removeItem`（也可用一次性 `#cx-selfcheck`）。
- `src/dom-contract.js` 的 `OWN_ATTRS` 收录 `data-cx-selfcheck`。

## [1.15.6] — 2026-12-13

### Fixed

- **DSH 0.3.0 下侧栏图标轨错位**：0.3.0 在 `panelRow` 内恒渲染 flow 内尾槽 `panelTrailing`（宿主 CSS `margin-left:auto` + `flex:none`），auto margin 在 `justify-content:center` 生效前先吃掉全部自由空间，把图标推到行左缘——轨内 4 个入口 3 个贴左、more 启动器与鲸鱼居中，中心线参差。轨样式现对该槽显式 `display:none`（两态纯图标芯片契约），居中链恢复。
- 契约表 `src/dom-contract.js` 收录 `panelTrailing`（单一变更面纪律：宿主结构升级只改一处）。

### Added

- `scripts/audit-host-contract.mjs` 增加**反向清单**：输出「宿主有、契约表无」的新增类名。升级 DSH 后逐项过目；`panelList`/`panelRow`/`panelEntry` 结构内的 flow 内新节点（如 0.3.0 的 `panelTrailing`）为高危类——本次错位正是单向体检失明漏掉的。
- 回归锁 `test/unit/rail-trailing.test.mjs`：锁住 panelTrailing 中和规则在位，且芯片几何 / 行居中 / 标题隐藏规则未被「修错位」弄丢。

## [1.15.5] — 2026-12-09

### Changed（文档与素材）

- README 效果图全部换成**真机截图**：浅色纸张对话、深色石墨对话（新增第三张）、外观设置页配色面板、调色板切换动图（设置页与主界面同时变色）。截图取自独立 mock 工作区，不含任何真实会话内容。
- README 与 v1.15.x 实际 UI 对齐：设置入口更正为「设置 → Codex 风格」；排版页说明改为「阅读预设 + 高级微调」；删除「底部当前效果预览条」「四个摘要胶囊」「左设置右预览双栏 / 收起预览 / 样张 8 项联动」等**在当前宿主面板宽度下用户看不到**的描述。
- `docs/architecture.md` 补记样张的**可见性边界**（容器 ≥720px 才渲染），`docs/releasing.md` 的发布验证改为核对「主界面即时生效」。

此版本无代码改动，仅文档与截图素材更新。

## [1.15.4] — 2026-12-09

### Added

- 设置页右侧**样张与真机同刻度联动**：字号、代码字号、行距、列宽、圆角、图标轨宽度、时间戳、摘要共 **8 项**改动即刻反映到样张上，不再「改了设置样张不动」。
  - 映射逻辑下沉为纯函数 `previewStyle()`（`src/settings/model.js`），输出 `--cx-pv-*` 内联变量；默认档零变量，**像素基线不变**。
  - 新增 `test/unit/preview-binding.test.mjs` 双向契约测试：既校验刻度换算，也校验样式层/组件层真的消费了这些变量（防「只算不用」的假绑定）。

### Changed

- 数据页「过程摘要常显」由死开关改为真实渲染行；「显示时间戳」常显档提高到次级色并放大半号（8.5px → 9.5px），悬停不再跳变。
- 窄容器（≤720px）自动收起预览卡，并把主列 `min-height` 归零 —— 修复宽窗/窄窗两套布局互斥导致的空白与挤压。

### Fixed

- 设置页样张在宽窗下「实时预览不渲染」的观感问题：样张原先把几何值写死成 px，宿主变量一个都不消费。

## [1.15.3] — 2026-12-09

### Fixed

- 图标轨悬停提示（tip）被「最近会话」浮层整块盖住：收起态侧栏列形成层叠上下文，把 tip 与宿主 Tooltip 压到层 2，而浮层挂在 body 上（z-index 120）。
- 层叠契约确立并加断言：**图标轨列 / tip（130）> 最近会话浮层（120）> 会话正文**，仍低于宿主模态（1000+）。
- `test/nesting-baseline.json` 随声明变更重新生成。

## [1.15.2] — 2026-12-09

### Changed

- 配色页与原型像素级对齐：8 档调色板改为**固定 4×2 排布**（窄面板 2 列），消除真机 694px 栏内切出 5 列、第二行只剩 3 张的参差。
- 色卡结构与原型一致：`label + hint` 文案块、控件右对齐、窄屏换行；卡片页头改为「未改动 / 本区恢复默认」。
- 调色板键序调整为 暖系 2 → 绿系 2 → 冷蓝/中性 → 原生。

### Fixed

- 窄面板覆盖规则被基础 `repeat(4)` 规则反压，导致 `@container` 不生效。

## [1.15.1] — 2026-12-09

### Fixed

- 插件页里设置页塌成 0 宽竖排窄条：`.cx-settings` 自带 `container-type: inline-size`，作为 flex item 时被 `margin: 0 auto` 吃掉拉伸，退化成 shrink-to-fit，宽度算成 0。
  - 根节点改 `width: 100%` 且移除 `container-type`，尺寸包含下沉到内层 `.cx-settings-container`。
- 窄屏卡片页头错位：`≤520px` 页头换行、`≤360px` 收紧内边距。
- 新增 `test/unit/settings-layout-contain.test.mjs` 锁三条不变量（根规则宽度、禁止根节点 container-type、容器只挂内层）。

### Changed

- 包含 v1.15.0 的设置页统一设计：外观页四 Tab 卡片外壳、排版 tab「方向 B」、配色/界面双栏实时预览、页脚归位。

## [1.15.0] — 2026-12-09

### Changed

- 设置页整体重构为**粘性 tab 栏 + 每页独立预览卡**：配色 / 排版 / 界面 / 数据四页，标签栏切页时原地不动。
- 配色 / 界面两页改成左设置右预览双栏，预览 sticky 常驻，可「收起预览」回单列。

## [1.14.1] — 2026-12-07

### Changed

- README 面向用户重写：SEO 标题与描述、真实效果图（浅色对话 / 设置页 / 切换动图）、安装 / 更新 / 卸载 / FAQ 全套。

## [1.14.0] — 2026-12-07

首个 npm 正式发布版本。

### Changed

- 包名改为 **`@ziyingzhishang/dsh-codex-style`**（原 `dsh-codex-style` 已被他人占用）。
- 按 DSH 插件发布规则补齐：`dsh.bundle.patch`、`dsh.client{platform, immediately, inject}`、`./client` 与 `./icon` 导出、`locale` 的 `meta.title/description`、`files` 打包清单与 `publishConfig.access=public`。

### Added

- 配色引擎：5 套调色板 + 4 强调色 + 原生模式（OKLCH 派生、浅深双模式）。
- 六项界面偏好与分区式外观设置页。

## 早期迭代（未发布到 npm）

| 版本   | 要点                                                   |
| ------ | ------------------------------------------------------ |
| 1.13.0 | 设置页改为粘性 tab 栏 + 每页独立预览卡                 |
| 1.12.0 | 配色引擎（5 套调色板 + 4 强调色 + 原生）+ 六项界面偏好 |
| 1.11.6 | 输入框抓手跟随指针、64px 加长、两端 20% 渐细           |
| 1.11.5 | 折叠开关动画起点对齐收起芯片位置                       |
| 1.11.4 | 最近会话浮层按目录分组、行距收紧                       |
| 1.11.3 | 会话正文滚动不再抽走最近会话浮层                       |
| 1.11.2 | 左下入口改为纯图标，与 sidebar 图标交互对齐            |

[1.15.6]: https://www.npmjs.com/package/@ziyingzhishang/dsh-codex-style/v/1.15.6
[1.15.5]: https://github.com/ziyingzhishang/dsh-codex-style/releases/tag/v1.15.5
[1.15.4]: https://www.npmjs.com/package/@ziyingzhishang/dsh-codex-style/v/1.15.4
[1.15.3]: https://www.npmjs.com/package/@ziyingzhishang/dsh-codex-style/v/1.15.3
[1.15.2]: https://www.npmjs.com/package/@ziyingzhishang/dsh-codex-style/v/1.15.2
[1.15.1]: https://www.npmjs.com/package/@ziyingzhishang/dsh-codex-style/v/1.15.1
[1.15.0]: https://www.npmjs.com/package/@ziyingzhishang/dsh-codex-style/v/1.15.0
[1.14.1]: https://www.npmjs.com/package/@ziyingzhishang/dsh-codex-style/v/1.14.1
[1.14.0]: https://www.npmjs.com/package/@ziyingzhishang/dsh-codex-style/v/1.14.0
