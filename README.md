# dsh-codex-style

给 **DeepSeek Harness**（DSH）Web 界面换上 Codex 风格外观的插件：暖色主题层 + 图标轨道（icon rail）+ 分页式外观设置页。

## 特性

**主题层（暖色，亮暗双套）**
- 米纸画布 / 白卡片 / 暖色发丝边框 / 墨色标签 / 珊瑚强调色，深浅色主题各自独立取值
- 配色引擎：5 套调色板（纸张 / 石墨 / 青灰 / 苔绿 / 靛蓝）+ 4 种强调色（珊瑚 / 靛蓝 / 青绿 / 琥珀），外加「原生」模式一键关闭配色层回宿主外观
- 对比度可调（标准 / 柔和 / 高对比）

**布局**
- Codex 风格左侧图标轨道：折叠 / 展开动画连续，收起态与展开态共用同一底色
- 两级侧栏：面板区与区域区共享滚动列，滚动正文时最近会话浮层不被抽走
- 右侧栏协同布局，窗口尺寸变化时保持最小宽度、避免图标闪烁

**交互**
- 图标轨道「新会话」悬停弹出最近会话快速切换浮层（按目录分组、带运行态指示点）
- 输入框抓手跟随指针拖动，64px 加长、两端渐细
- 最近会话浮层 / 会话切换 / 面板切换的重绘节流

**外观设置页**
- 主页粘性 tab 栏（配色 / 排版 / 界面 / 数据），选完一页标签栏仍在原地
- 外观三页顶部带实时迷你预览卡：配色、密度、强调色、字体改动立刻可见
- 自定义侧栏 Logo、界面字体 / 等宽字体 / 字号
- 数据区支持外观配置导出 / 导入 JSON，每个分区可单独恢复默认

## 安装

本插件以「本地包」方式挂进 DSH 的 profile：

```bash
cd ~/.dsh/profiles/<你的 profile>     # 例如 desktop
pnpm add link:/绝对路径/dsh-codex-style
```

然后把 `@local/codex-style` 加进该 profile 的插件启用列表，重启 DSH 生效。

> 插件声明在 `package.json` 的 `dsh` 字段里：`bundle.patch` 指向 `cordis.patch.yml`（宿主侧空实现），`client` 段声明它是 Web 客户端插件并依赖 `@deepseek-ai/dsh-client-ui-theme`。

## 开发

```bash
pnpm install
pnpm build          # esbuild 打包 src/ → client.js
pnpm check          # 只校验产物是否与源码同步（CI 用）
pnpm typecheck      # tsc -p jsconfig.json（checkJs，无 emit）
pnpm test           # typecheck + smoke + 单测 + 嵌套等价性校验
pnpm audit:host     # 体检上游 DOM 契约（宿主要素/变量是否仍存在）
```

### 目录结构

```
src/
  entry.js               客户端入口
  dom-contract.js        与宿主 DOM 的契约（选择器 / 结构签名）
  stylesheet.js          样式装配
  styles/                各域样式：rail / sidebar-levels / composer / session-flyout /
                         panel-switch / conversation-card / appearance-panel / fonts / preferences
  theme/                 调色板与色彩引擎（palette.js / color.js）
  settings/              外观设置页（模型 / 落盘 / 应用 / tab / UI）
  features/              交互特性：panel-switch / session-flyout / composer-resize
scripts/
  build.mjs              esbuild 打包
  audit-host-contract.mjs 上游契约体检
  check-nesting-equivalence.mjs  嵌套结构签名等价性校验
test/
  smoke.mjs              产物与契约冒烟
  unit/                  单测（composer-resize / panel-switch / session-flyout /
                         appearance-settings / settings-tabs / palette）
  nesting-baseline.json  嵌套基线
bench/                   卡顿基准（HTML + 结果记录）
```

## 维护须知

DSH 升级会重构侧栏 DOM：类名哈希按文件路径稳定，但嵌套结构可能变化。因此**布局规则整体挂在 `:has()` 结构签名下** —— 结构一旦失配，全部规则失效、完整回退到宿主原生布局，避免「半生效」的错乱。改动布局时请同步更新 `test/nesting-baseline.json` 并跑 `pnpm test`。

文件 / 文档预览的 `--dsw-font` / `--dsw-font-mono` 在宿主侧可能未定义，`src/styles/fonts.js` 会补齐定义；官方修复后该块可整块删除。

## 许可

[MIT](./LICENSE)
