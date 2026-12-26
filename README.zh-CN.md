[English](./README.md) | 简体中文

# dsh-codex-style · 给 DeepSeek Harness 换上 Codex 风格外观

[![npm](https://img.shields.io/npm/v/@ziyingzhishang/dsh-codex-style.svg)](https://www.npmjs.com/package/@ziyingzhishang/dsh-codex-style)
[![license](https://img.shields.io/npm/l/@ziyingzhishang/dsh-codex-style.svg)](./LICENSE)
[![DSH](https://img.shields.io/badge/DeepSeek%20Harness-0.3.x-1f6feb)](https://github.com/deepseek-ai)
[![changelog](https://img.shields.io/badge/changelog-1.15.12-informational)](./CHANGELOG.md)

一款 **DeepSeek Harness（DSH）界面主题插件**：把默认界面换成像 Codex 那样克制、干净的暖色外观 —— 米纸画布、白卡片、发丝级暖色边框、左侧图标轨道，配一套四页外观设置，改完当场生效。

装完只改外观，不改行为：**所有对话、工具、快捷键照旧**，随时一键「原生」回退。

![DSH 换上 Codex 风格后的对话界面：米纸背景、白色输入卡、珊瑚色发送按钮](docs/assets/zh-CN/screenshot-light.png)

## 为什么值得装

- **看久了不累**：整套颜色按 OKLCH 空间推导，深浅两套各自独立取值，不是简单换个背景色。
- **改外观不用改配置**：配色 / 排版 / 界面 / 数据四页全在 DSH 设置里点，不用翻配置文件；点完即时生效，不用刷新、不用重启。
- **不会把界面搞坏**：布局规则挂在宿主 DOM 的结构签名下，DSH 升级失配时**自动整体回退到原生布局**，不会出现「半新半旧」的错位。
- **可随时后悔**：每个分区能单独恢复默认，导出 JSON 备份，卸载也不丢设置（设置存在本机）。

## 看看效果

配色页：8 套调色板 + 4 种强调色（也可填十六进制自定义），背景色温、侧栏层次、对比度各自独立调。

![Codex 风格外观设置页：配色 tab、纸张/琥珀纸/苔绿/薄荷/青灰/石墨/靛蓝/原生八张配色卡（每张并列展示浅色与深色两组），下方是强调色、背景色温、侧栏层次与对比度](docs/assets/zh-CN/settings.png)

一键换调色板（纸张 → 青灰 → 苔绿 → 石墨 → 回纸张），设置页和主界面同时变色：

![切换调色板的动图演示](docs/assets/zh-CN/palette-demo.gif)

深色下换到「石墨」调色板：底色压到低对比，文字与代码块亮度重新算过，强调色不变。

![石墨调色板 + 深色主题的对话界面：深灰画布、深色输入卡、珊瑚色发送按钮](docs/assets/zh-CN/screenshot-dark.png)

## 安装

**在 DSH 里装（推荐，桌面版 / Web 版通用）**

1. 打开 DSH，进入左侧「**插件**」页；
2. 点「**添加插件**」，填包名 `@ziyingzhishang/dsh-codex-style`，点「**安装**」；
3. 安装完成后点「**立即启用**」（或到「组合包」页把本插件开关打开）；
4. 若提示需要重启，刷新网页（⌘R）或重启 DSH 桌面应用。

**命令行安装（等价，适合自动化）**

```bash
dsh plugin --profile desktop add @ziyingzhishang/dsh-codex-style@latest
```

> 「添加插件」里填的就是 `dsh plugin add` 后面那一段包名；`@latest` 表示装最新正式版。

安装后打开 **设置 → Codex 风格**（或侧栏底部的外观按钮），分「配色 / 排版 / 界面 / 数据」四页。

## 更新

之后本插件每次发版，**只需要在 DSH 里点一下「更新」**：

1. 打开「插件」页 → 点开 `@ziyingzhishang/dsh-codex-style`；
2. 底部「**版本**」区块显示当前版本与可更新版本，点「**更新到 x.y.z**」；
3. 若提示需要重启，刷新网页或重启应用即生效。

命令行更新（等价）：

```bash
dsh plugin --profile desktop update @ziyingzhishang/dsh-codex-style@latest
```

> 「版本」区块只对**从 npm 注册表安装**的版本出现。用本地路径（`file:` / `link:`）、Git 或压缩包装的开发版不会出现，改用安装命令重装一次即可。

## 卸载

- GUI：插件页 → 组合包详情 →「移除」；
- 命令行：`dsh plugin --profile desktop remove @ziyingzhishang/dsh-codex-style`。

随时可以按「安装」装回，**外观设置保存在本机，不会因卸载丢失**。

## 特性

### 主题层（暖色，亮暗双套）

- 米纸画布 / 白卡片 / 暖色发丝边框 / 墨色标签 / 珊瑚强调色，深浅色主题各自独立取值
- **8 套调色板**：纸张（低蓝光）/ 琥珀纸（最暖）/ 苔绿（护眼绿）/ 薄荷（清新）/ 青灰（舒压）/ 石墨（低对比）/ 靛蓝（深色友好）/ 原生（跟随 DSH）；每档并列展示浅色与深色两组
- **4 种强调色**：珊瑚 / 靛蓝 / 青绿 / 琥珀，另可填 `#RGB` / `#RRGGBB` 自定义
- **背景色温**（冷 / 中性 / 暖）微调中性表面；**对比度**（标准 AA / 增强）拉开文字与边线；**侧栏层次**（单层 / 微层 / 分明）控制侧栏相对主区的深浅
- 只动表面与中性文字，**语义色（错误 / 成功 / 警告）不动**；明暗始终跟随 DSH 外观

### 排版

- **四张阅读预设**：标准（完全跟随宿主）/ 舒适阅读（15px · 行高 1.7 · 窄 760）/ 紧凑（13px · 行高 1.45 · 宽 920）/ 大字号（17px · 行高 1.7 · 宽 920），一次调好字号、行距与列宽
- 先选预设，细节收进「高级微调」折叠区：折叠时只显示一行当前摘要（跟随宿主 · 14px · 适应 · 标准），点开才是完整控件
- 正文字体 / 代码字体 / 正文字号 / 代码字号 / **内容列宽** / **行距** / 信息密度，每一项都能单独微调，不选预设也能直接改
- 字体从下拉选常用栈（跟随宿主 / 系统 / 苹方 / 衬线 / 思源黑体 / Inter），选「自定义…」才展开自由输入；字号 ±1 步进 + 可勾「跟随宿主」

### 界面

- **界面语言**：覆盖插件界面语言（跟随宿主 / English / 简体中文 / 繁體中文（港澳）/ 繁體中文（台灣））；繁体中文同时原生注册进宿主语言目录——宿主 General 的语言选择器里也会出现，插件禁用时自动注销。覆盖项切完立即生效，不用刷新
- 自定义侧栏 Logo（PNG / JPG / SVG / WebP，≤2MB，可拖入）
- 侧栏宽度（紧凑 / 标准 / 宽松）、圆角档位（标准 / 硬朗 / 柔和）、动效（标准 / 减弱）
- 会话浮层状态点开关（运行中脉冲、结束未读变绿点）、输入框抓手开关

### 数据

- **显示时间戳**：每条消息旁常显发送时间（默认悬停才显）
- 外观配置导出 / 导入 JSON；「恢复全部默认」一键回到刚安装时的样子（二次确认）

### 布局与交互

- Codex 风格左侧图标轨道：折叠 / 展开动画连续，收起态与展开态共用同一底色
- 两级侧栏：面板区与区域区共享滚动列，滚动正文时最近会话浮层不被抽走
- 图标轨道「新会话」悬停弹出最近会话快速切换浮层（按目录分组、带运行态指示点）
- 输入框抓手跟随指针拖动，64px 加长、两端渐细
- 右侧栏协同布局，窗口尺寸变化时保持最小宽度、避免图标闪烁

### 外观设置页本身

- 主页**粘性 tab 栏**（配色 / 排版 / 界面 / 数据），切页时标签栏原地不动；窗口变窄时标签栏横向滚动，不换行、不挤压
- 改一项立即作用到主界面，不用刷新；配色卡点下去整窗底色当场换
- 每个分区可单独「本区恢复默认」，页头显示「已改 N 项 / 未改动」

## 兼容性与回退

- 支持 **DSH `>=0.3.0-rc.3`**（已在 `engines.dsh` 声明）：清单只设置最低兼容基线、不设上限，因此 `0.4.0-alpha.2`、后续 0.4 预发布 / 正式版及更高版本默认通过宿主静态版本门禁；已知不支持的 DSH 0.2.x 仍会被拒绝。在官方 npm 0.3.0-rc.4 / 0.4.0-alpha.1 Web 客户端、0.3.0-rc.3 客户端包，以及本机 0.3.0-rc.3 / 0.4.0-alpha.1 / 0.4.0-alpha.2 桌面构建上验证（alpha.2 为只读 DOM 契约审计：57/57 类名、17/17 属性锚点）。开放上界不代表对每个未来版本的功能认证：若未来宿主改变必需的 DOM 契约，仍由现有签名门控回退，并保留诊断工具用于定位。仅 macOS 验证，Windows / Linux 未验证。
- **「过程摘要常显」（`digest`）已在 1.15.11 移除。** DSH 0.3+ 会用 React 状态把已完成轮次整轮折叠，且宿主自身已经有「已完成 · 用时」摘要分组；旧 CSS 开关无法穿过宿主的 `hidden` 状态，在全部声明支持的宿主上都不能兑现承诺。请使用宿主的工作详情控件展开某一轮。旧导出 JSON 仍可能带有 `digest` 字段，导入时会被忽略。
- 官方 npm 客户端与本次验证的桌面构建使用两代不同的 CSS Modules 哈希。v1.15.11 同时匹配两代，不按宿主版本号选边。
- 布局依赖宿主 DOM 结构与哈希类名；结构签名不匹配时布局规则保持静默不生效，原生布局仍可用。**图标轨共用同一套哈希类名契约，因此未来宿主若再次更换哈希，图标轨与布局可能一起静默失效，且没有报错或提示。** 配色 token、设置页、Logo 与字体/字号控制仍可能正常。DSH 升级后若图标轨或布局消失，请先禁用插件或等待兼容版本。
- 同一时间只启用一个主题插件；两个插件覆盖同一套宿主主题 token 时会互相争抢。

## 常见问题

**装完没变化？**
确认插件的开关是打开的，然后刷新网页；桌面版需要完全退出应用再打开（插件在启动时加载，仅刷新页面不够）。

**能不能只要配色、不要侧栏改造？**
可以。配色与布局是两层独立规则，禁用布局层或把配色切到「原生」都能单独取舍。

**会不会影响我的会话数据？**
不会。插件只注入样式和外观设置，不读不写会话内容，设置存在本机。

**DSH 升级后界面变回原样了？**
结构签名失配时布局门控会整体失效，宿主类名哈希变化也可能让布局规则指向不存在的节点：两者都可能看起来像原生界面，但只有前者是设计内的回退。可先禁用插件确认原因，等插件发布兼容版本后，再在 DSH 里点一次「更新」。

**和我别的主题插件能一起用吗？**
同一个界面改同一批变量，建议只启用一个主题插件，避免互相覆盖。

**「版本」区块里没有「更新」按钮？**
说明当前装的是本地路径 / Git / 压缩包版本。改用 `dsh plugin --profile desktop add @ziyingzhishang/dsh-codex-style@latest` 重装一次即可切到注册表版本。

## 文档

| 文档                                           | 内容                                                       |
| ---------------------------------------------- | ---------------------------------------------------------- |
| [CHANGELOG.md](./CHANGELOG.md)                 | 每个版本改了什么、修了哪些坑                               |
| [docs/architecture.md](./docs/architecture.md) | 插件分层、宿主契约、回退机制、预览联动原理                 |
| [docs/releasing.md](./docs/releasing.md)       | 维护者发版清单（构建 / 测试 / 2FA 发布 / 产物校验 / 回滚） |
| [docs/verify/](./docs/verify)                  | 真机验证取证件（层叠修复、选中态对齐等）                   |

## 开发

```bash
npm install
npm run build       # esbuild 打包 src/ → client.js
npm run check       # 只校验产物是否与源码同步（CI 用）
npm run typecheck   # tsc -p jsconfig.json（checkJs，无 emit）
npm test            # typecheck + smoke + 单测 + i18n 门禁 + 嵌套等价性校验 + 文档门禁（check-docs）
npm run audit:host  # 体检上游 DOM 契约（宿主要素/变量是否仍存在）
```

本地调试可用 profile 的 link 安装方式（开发用，不是发布路径）：

```bash
cd ~/.dsh/profiles/<你的 profile>     # 例如 desktop
pnpm add link:/绝对路径/dsh-codex-style
```

然后把 `@ziyingzhishang/dsh-codex-style` 加进该 profile 的插件启用列表，重启 DSH 生效。**正式发版前请移除 link 安装，改用注册表版本，否则「版本」区块不会出现。**

### 目录结构

```
src/
  entry.js               客户端入口
  dom-contract.js        与宿主 DOM 的契约（选择器 / 结构签名 / 自绘变量注册）
  i18n.js                统一文案核心（检测链 / 词典键归一 / 用户语言覆盖 / 翻译工厂）
  stylesheet.js          样式装配
  styles/                各域样式：rail / sidebar-levels / composer / session-flyout /
                         panel-switch / conversation-card / appearance-panel / fonts / preferences
  theme/                 调色板与色彩引擎（palette.js / color.js）
  theme-tokens.js        --cx-* 派生 token 层
  settings/              外观设置页（model / files / apply / register / tabs / ui / copy）
  features/              交互特性：panel-switch / session-flyout / composer-resize
scripts/
  build.mjs              esbuild 打包
  audit-host-contract.mjs 上游契约体检
  check-nesting-equivalence.mjs  嵌套结构签名等价性校验
  check-i18n.mjs          词典外硬编码文案门禁（含自校验）
  check-docs.mjs          README 语言 / 截图 / 版本文档门禁（含自校验）
test/
  smoke.mjs              产物与契约冒烟（含层叠契约断言）
  unit/                  单测（composer-resize / panel-switch / session-flyout /
                         appearance-settings / settings-tabs / settings-layout-contain /
                         preview-binding / palette / i18n / docs）
  nesting-baseline.json  嵌套基线
bench/                   卡顿基准（HTML + 结果记录）
docs/                    架构说明、发布清单、效果图（assets/）与验证取证件（verify/）
```

### 发版

见 [docs/releasing.md](./docs/releasing.md)。摘要：`npm version patch|minor|major` → `npm publish`（`prepublishOnly` 会自动跑构建与全量测试）→ 确认注册表 tarball 可下载 → 推 tag → 用户在 DSH 插件页点「更新」。

## 维护须知

DSH 升级会重构侧栏 DOM：类名哈希按文件路径稳定，但嵌套结构可能变化。因此**布局规则整体挂在 `:has()` 结构签名下** —— 结构一旦失配，全部规则失效、完整回退到宿主原生布局，避免「半生效」的错乱。改动布局时请同步更新 `test/nesting-baseline.json` 并跑 `npm test`。

改动设置页样张时，新增的设置项要同时接进 `src/settings/model.js` 的 `previewStyle()` 与 `src/styles/appearance-panel.js` 的 `var(--cx-pv-*, 原型基线)` 消费端，并在 `src/dom-contract.js` 注册新变量，否则 `test/unit/preview-binding.test.mjs` 会拦下「只算不用」的假绑定。

文件 / 文档预览的 `--dsw-font` / `--dsw-font-mono` 在宿主侧可能未定义，`src/styles/fonts.js` 会补齐定义；官方修复后该块可整块删除。

## 版本与发布

- 包名 `@ziyingzhishang/dsh-codex-style`，自 **1.14.0** 起以 npm 正式包发布；当前 **1.15.12**；
- 发布为稳定版（不带 `-rc` 等预发布后缀），DSH 的「更新」只提供非预发布的最新版本；
- `cordis.patch.yml` 中的插件行 `name` 必须等于 `package.json` 的 `name`（安装后组合包按它解析模块），`npm test` 会校验两者一致；
- 每个版本的改动记录在 [CHANGELOG.md](./CHANGELOG.md)。

> 注意：npm 上另有一个**不同作者**的包 `dsh-codex-style`（与本插件无关）。请认准 `@ziyingzhishang/` 前缀。

## 许可

[MIT](./LICENSE)
