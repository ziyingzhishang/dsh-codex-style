# 架构说明

给维护者看的实现地图：这个插件**长什么样、靠什么活着、改哪里会崩**。

一句话：这是一个**只注入样式与外观设置**的 DSH Client 插件；所有布局改造都挂在宿主 DOM 的**结构签名**下，签名失配就整体退回原生布局。

## 1. 运行时生命周期

```
index.js → client.js（esbuild 产物）
  └─ createPlugin() → { inject: ["theme"], apply(ctx) }
       └─ ctx.effect(installAll, "codex-style: ...")   ← cordis fiber
            └─ 依次 install 各资源，收集 destrunctor
```

约定（`src/entry.js`）：

- **fail-closed**：宿主缺 `ctx.effect` 时不安装任何东西 —— 没有 disposer 的样式表会泄漏，破坏「禁用插件即完整回滚」。
- **注册异常隔离**：任一 `install` 抛错 → 已注册资源**逆序回滚**后再抛原始错误。
- **销毁异常隔离**：逐个 disposer 单独 `try/catch`，全部释放后再统一抛出收集到的异常。
- 样式表统一经 `insertStylesheet()` 挂载，带 `data-plugin="@ziyingzhishang/dsh-codex-style"` 标记，卸载时既可被销毁函数移除，也便于排查。

## 2. 分层

| 层         | 文件                                                                                                                     | 职责                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| 契约层     | `src/dom-contract.js`                                                                                                    | 宿主选择器、类名哈希前缀、结构签名、`--cx-*` 变量注册（`OWN_VARS`）、`localStorage` 键名 |
| Token 层   | `src/theme/palette.js`、`src/theme/color.js`、`src/theme-tokens.js`                                                      | 8 套调色板 × 强调色 × 对比度 → OKLCH 推导 → `--cx-*` 变量（纯数据 + 纯函数，不依赖 DOM） |
| 布局层     | `src/styles/rail.js`、`sidebar-levels.js`、`composer.js`、`conversation-card.js`、`panel-switch.js`、`session-flyout.js` | 各域 CSS，**全部结构签名门控**                                                           |
| 特性层     | `src/features/*.js`（panel-switch / session-flyout / composer-resize）                                                   | 少量 DOM 行为：切换守卫、浮层、输入框拖拽                                                |
| 设置层     | `src/settings/*.js`                                                                                                      | 设置模型 / 持久化 / 应用 / tab 注册 / UI（JSX 风格手写 h()）/ 文案                       |
| 设置页样式 | `src/styles/appearance-panel.js`、`preferences.js`、`fonts.js`                                                           | 面板视觉、动效减弱、字体兜底                                                             |

依赖方向单向：`settings → theme → dom-contract`，`styles` 只读变量与选择器，**不允许** 反向 import UI。

### 2.1 契约单一出处（机械守卫）

「选择器只在 `dom-contract.js` 写一次」不是注释约定，而是 `npm test` 的断言（`test/smoke.mjs` 4c/4d/4e）：

1. **上游类名收口**：`src/` 内任何文件（契约层自身除外）出现形如 `.ZITbJG_actions` 的「哈希前缀_部件」字面量即失败。2026-12-10 会诊发现 `message-extras.js` 把 5 个上游类名硬编码在契约表之外——这类字面量在宿主升级后会静默漂移，且没有任何测试会红；
2. **自有属性登记**：`src/` 内全部 `data-cx-*` 字面量必须在 `OWN_ATTRS`（body 级门控属性）或特性自有表里登记（元素级属性归特性自己，目前是会话浮层 `FLYOUT` 的 `data-cx-status` / `data-cx-session-id`）；
3. **表不可变**：契约表一律 `Object.freeze(...)`，值一律非空字符串（选择器 / 变量名 / 属性名 / 类名）。冻结不是洁癖：表被运行期改写会让样式侧与行为侧悄悄分叉。

`--cx-*` 变量另有**双向**校验（4c）：出现过的必须登记（防命名漂移），登记的必须真的被消费（防 `--cx-account-hover` 这类死条目）。

## 3. 结构签名门控（最重要的安全机制）

宿主侧栏 DOM 的类名是**按文件路径哈希**的（路径不变则类名不变），但**嵌套结构**可能随 DSH 升级变化。因此布局规则不写裸选择器，而是：

```js
const gate = panel + ":has(" + childA + " " + childB + ")"; // 唯一签名声明处
```

- 签名写在一个常量里，**只声明一次**，子规则用 CSS 嵌套继承；
- `:has()` 与 CSS 嵌套必须同时可用才生效（`@supports selector(:has(*)) and selector(&)`）—— 只探 `:has()` 会让「有 `:has` 无嵌套」的引擎半生效错乱；
- 结构一变 → 整个块失效 → 回退原生布局（fail-closed）。**不存在「一半新一半旧」**；
- 因此上游升级通常只需改 `dom-contract.js` 里的一处签名，再重生成 `test/nesting-baseline.json`。

`test/nesting-baseline.json` + `scripts/check-nesting-equivalence.mjs` 锁住这个映射：改动签名必须同步更新基线，否则 `npm test` 失败。

## 4. 层叠契约（z-index）

自绘元素与宿主浮层的上下顺序是明确的，改动前先看这张表：

| 元素                          | z-index | 说明                                         |
| ----------------------------- | ------- | -------------------------------------------- |
| 会话正文 / 普通内容           | 0–2     | 宿主原生                                     |
| 最近会话浮层（自绘，挂 body） | 120     | `--cx` 浮层                                  |
| 收起态侧栏列 / 图标轨 tip     | **130** | 必须压过浮层，否则悬停提示被会话列表整块盖住 |
| 宿主模态 / 对话框             | 1000+   | 永远最高                                     |

历史坑：收起态 `sidebarCol` 若带 `z-index: 2`，会**形成层叠上下文**，把内部 tip 与宿主 Tooltip 一起压到层 2 → 悬停图标时提示被 120 的浮层遮住。修复即把该列与 tip 都抬到 130，并在 `test/smoke.mjs` 加断言（flyout 120 < tip/col 130）。

## 5. 设置与持久化

- 单一状态源：`src/settings/model.js` 的 store；键 `cx-appearance-settings`（版本化 `{ v, value }`），损坏/缺失一律回默认值，不阻断插件；
- 侧栏 Logo 原图在写入前会缩放（localStorage 约 5MB 配额）；
- 导出 / 导入为 JSON；「恢复全部默认」清空整份设置；
- 设置只影响渲染：**不读不写会话内容**。插件禁用或清除后立即恢复宿主外观。

## 6. 样张实时联动（`--cx-pv-*`）

设置页右栏样张是真机的手工复刻，它不消费真实正文变量（几何写死 px），所以需要一个**映射层**：

```
设置值 → previewStyle(values)（纯函数，src/settings/model.js）
        → 内联 style 上的 --cx-pv-* 变量（11 个）
        → CSS 里 var(--cx-pv-xxx, 原型基线) 消费
```

三条铁律：

1. **默认档必须零变量**：不设置时输出空对象，像素基线与原型一致（几何审计 0 差异）；
2. **只算不用 = 假绑定**：新增变量必须同时在 `appearance-panel.js` 里用 `var(--cx-pv-*, fallback)` 消费，并在 `dom-contract.js` 的 `OWN_VARS` 注册；
3. 覆盖的 8 项：字号 / 代码字号 / 行距 / 列宽 / 圆角 / 图标轨宽度 / 时间戳 / 摘要（摘要走渲染开关，不是 CSS 变量）。

`test/unit/preview-binding.test.mjs` 双向校验上述契约，改样张前先跑它。

> **可见性边界**：样张只在设置面板内容宽度 ≥720px 时渲染（`@container` 断点）。宿主当前的设置对话框固定 800px 宽、内容区约 564px，因此**样张在现版本宿主里默认不显示**，属于「宽面板可用」的增强项，不是用户可见的唯一反馈通道。改动任何设置项时必须保证它**同时作用于真实界面**，不能只改样张。

**决定（2026-12-09）：保持现状。** 样张保留代码但不对用户承诺为可见功能：断点不降（564px 下双栏过挤），README 不再描述样张；宿主将来若放宽设置面板宽度，样张会自动出现在宽面板里。

## 7. 已知宿主依赖与临时兜底

- 文件 / 文档预览用到的 `--dsw-font` / `--dsw-font-mono` 在宿主侧可能未定义，`src/styles/fonts.js` 会补齐；宿主修复后可整块删除。
- 布局类规则强依赖宿主类名哈希前缀（`dom-contract.js` 顶部常量）。上游若改**文件路径**，前缀失效 → 布局层整体回退（安全），此时需更新前缀与嵌套基线。
- 目前只在 macOS 真机验证；Windows / Linux 未验证。

## 8. 扩展清单

**新增一个外观设置项**

1. `settings/model.js`：加默认值与校验（`APPEARANCE_DEFAULTS` / 归一化）；
2. `settings/copy.js`：四语文案（zh / en / zh-HK / zh-TW，键按分区命名）；取键统一走 `i18n.js` 的 `resolveKey` 合流点（用户「界面语言」覆盖优先于宿主 locale）；
3. `settings/ui.js`：控件（同时挂到对应 tab）；
4. `settings/apply.js`：写到 `<html>` / `body` 的数据属性或 CSS 变量；
5. `dom-contract.js`：`OWN_VARS` 注册新变量（若是自绘变量）；
6. `styles/*.js`：消费端写 `var(--cx-xxx, 原生值)`，**默认值必须等于未启用时**；
7. 若要影响样张：`model.js` 的 `previewStyle()` + `appearance-panel.js` 消费 + `preview-binding.test.mjs`；
8. `npm test`（490+ 项断言全绿）→ 更新 CHANGELOG / README。

**新增一个布局域**

1. 建 `styles/<domain>.js` 导出 `xxxCss()`；
2. 结构签名常量只声明一次，`@supports selector(:has(*)) and selector(&)` 包裹；
3. 在 `entry.js` 的 `INSTALLABLES` 注册（带 label，便于定位泄漏）；
4. 需要行为则放 `features/`，install 返回 disposer；
5. 更新 `test/nesting-baseline.json`，跑 `npm test`。

## 9. 测试地图

| 测试                                                               | 守什么                                                                      |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| `test/smoke.mjs`                                                   | 产物与契约冒烟：导出形状、样式标记、层叠契约、`cordis.patch.yml` 与包名一致 |
| `test/unit/preview-binding.test.mjs`                               | 样张联动刻度 + 消费端真接上                                                 |
| `test/unit/palette.test.mjs`                                       | 调色板 token 结构（`{light, dark}`）、对比度契约                            |
| `test/unit/settings-layout-contain.test.mjs`                       | 设置页容器不塌（`width:100%`、禁止根节点 `container-type`）                 |
| `test/unit/settings-tabs.test.mjs`                                 | tab 注册与顺序                                                              |
| `test/unit/appearance-settings.test.mjs`                           | 设置模型归一化 / 持久化                                                     |
| `test/unit/{composer-resize,panel-switch,session-flyout}.test.mjs` | 三个交互特性                                                                |
| `scripts/check-nesting-equivalence.mjs`                            | 结构签名 ↔ 嵌套基线                                                         |
| `scripts/audit-host-contract.mjs`                                  | 上游 DOM 契约体检（宿主要素 / 变量是否还在）                                |
