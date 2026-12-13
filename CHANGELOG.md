# 更新日志

本文件记录 `@ziyingzhishang/dsh-codex-style` 的所有**面向用户**的变更。

格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)：
修复 → `patch`，新特性 → `minor`，破坏性变更（包名 / DSH 最低版本 / 行为大改）→ `major`。

> 1.14.0 之前的版本是本地迭代，未发布到 npm；此处补记主要节点，便于对照 git 历史。
> 每个版本的用户侧升级方式都一样：在 DSH 插件页点「更新」（见 README「更新」一节）。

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
