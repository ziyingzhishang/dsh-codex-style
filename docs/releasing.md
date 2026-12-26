# 发版清单（维护者）

包：`@ziyingzhishang/dsh-codex-style` · registry = `https://registry.npmjs.org/`

目标：用户装一次之后，**每次发版只需在 DSH 插件页点「更新」**。这要求每次发布都满足：

- 版本号是**稳定版**（不带 `-rc` / `-beta` 等预发布后缀；DSH 检查更新时默认跳过预发布）；
- 已发布到 npm 注册表，`dist-tags.latest` 指向它，且未被弃用；
- 包内容完整（`index.js / client.js / cordis.patch.yml / locale / icon / README.md / README.zh-CN.md / README.en.md / LICENSE`）；
- 安装来源是**注册表**（`file:` / `link:` / git / tgz 安装的版本不会出现「版本」区块）。

> **强制流程：提交代码 → 打 tag → 发布 npm → 提交 PR。** 任何一步失败都要停下并如实报告，不能跳步或倒序。`package.json`、lockfile、tag、npm、GitHub Release、社区索引 / PR、README 与 CHANGELOG 的版本号、兼容范围和包元数据必须一致。

## 0. 改了什么就记什么

发版前先更新 [CHANGELOG.md](../CHANGELOG.md) 与（必要时）[README.md](../README.md) / [README.zh-CN.md](../README.zh-CN.md)（英文默认，中文并列；`README.en.md` 只是兼容跳转页）：

- 用户能感知的改动写进 CHANGELOG 对应版本段；
- 新增设置项 / 改了默认行为，两份 README（英文 `README.md`、中文 `README.zh-CN.md`）的「特性」与「维护须知」要同步；
- 新增宿主契约（选择器、`--cx-*` 变量）要同时更新 `src/dom-contract.js`。

> 文档跟着版本走，是判断仓库「还活着」的第一证据。宁可一句话，也不要空着。

## 1. 发布前自检

```bash
npm run build          # 确保 client.js 与 src/ 同步（产物随仓库提交）
npm run check          # 只校验产物是否与源码同步
npm test               # typecheck + smoke + 单测 + i18n 门禁 + 嵌套等价性 + 文档门禁（check-docs）
npm run audit:host     # 上游 DOM 契约是否仍对齐当前安装的 DSH
npm pack --dry-run     # 核对 tarball 清单：不应出现源码 / 测试 / bench / artifacts
```

`npm run audit:host` 现在还会输出**宿主新增类名清单**（宿主有、契约表无）：DSH 升级后逐项过目——`panelList` / `panelRow` / `panelEntry` 结构内新增的 flow 内节点（如 0.3.0 的 `panelTrailing`）会把图标轨顶错位；发现后先补中和规则与契约条目，再发布。

`npm publish` 会自动执行 `prepublishOnly`（= build + test），但仍建议先手动跑一遍 —— 失败能省掉一次「版本号已被占用」的返工。

tarball 里应当只有 12 个文件：

```
package.json  index.js  client.js  cordis.patch.yml  CHANGELOG.md
locale/zh.json  locale/en.json  icon.svg  README.md  README.zh-CN.md  README.en.md  LICENSE
```

## 2. 准备版本并提交代码

```bash
npm version patch --no-git-tag-version   # 或 minor / major；只升版本，不自动提交/打 tag
```

- 修复 / 小改 → `patch`（如 1.15.3 → 1.15.4）；
- 新特性 → `minor`；
- 破坏性变更（包名、DSH 最低版本、行为大改）→ `major`。

同时把 CHANGELOG 的 `[未发布]` 段落改成 `[x.y.z] — YYYY-MM-DD`，并补上版本链接。

完成版本号、lockfile、构建产物、CHANGELOG、双语 README、相关文档与测试后，运行第 1 节全部门禁，然后提交最终状态：

```bash
git status --short        # 必须为空；不能把未提交改动留给 tag 或 npm
```

## 3. 打 tag（必须在 npm 发布之前）

```bash
git tag -a vx.y.z -m "vx.y.z"
test "$(git rev-parse vx.y.z^{commit})" = "$(git rev-parse HEAD)"
```

tag 必须直接指向最终发布提交。tag 之后任何代码、构建产物或文档改动都要重新提交并重建 tag，不能在脏工作树上发布。

## 4. 发布 npm 并校验 tarball（npm 已强制 2FA）

```bash
npm login                              # 首次或 token 过期时
npm publish --otp=<6 位验证码>          # 交互式终端下不传 --otp 也会提示
```

注意事项：

- **不要手写 HTTP 请求去 PUT 包元数据**。2026-12-09 曾有过一次教训：手搓 PUT 返回 `202 {"success":true}`，注册表也登记了版本号，但 **tarball 附件没存进去**，用户 `npm pack` 直接 404。请始终用 `npm publish`。
- 自动化场景可用 granular Automation token（Read and write + bypass 2FA），写成 `~/.npmrc` 的 `//registry.npmjs.org/:_authToken=...`；**token 绝不能进仓库**，用完即撤销。
- `publishConfig.access=public` 已声明，scoped 包会以公开方式发布。

发布后校验（必做，别看 202 就以为成功）：

```bash
npm view @ziyingzhishang/dsh-codex-style@x.y.z version dist-tags dist.shasum dist.integrity gitHead --json
npm view @ziyingzhishang/dsh-codex-style@x.y.z dist.tarball # tarball 地址
curl -sI <上面那个 tarball 地址> | head -1                   # 必须是 200
```

确认 `latest` 指向 `x.y.z`、`gitHead` 等于第 3 节的 tag 提交；元数据、tarball 与 tag 不一致时停止，不能进入 PR 环节。

再在临时目录做一次**真实用户路径**验证：

```bash
mkdir /tmp/pkgcheck && cd /tmp/pkgcheck
npm pack @ziyingzhishang/dsh-codex-style@x.y.z
tar -tzf ziyingzhishang-dsh-codex-style-x.y.z.tgz | sort    # 对照上面的 12 个文件
```

> ⚠️ **元数据比 tarball 先到**：`npm view` 已经能看到新版本时，tarball 仍可能 404 数分钟。先等 1～3 分钟再重试，不要在第一时间宣布失败，更不要因此重复发版。
> ⚠️ 若确认 tarball 永久 404，说明这次发布的附件丢了：`npm unpublish @ziyingzhishang/dsh-codex-style@x.y.z --force` 后重新正常发布（同一版本号在 unpublish 后可复用）。

## 5. 推送代码 / tag 与 GitHub Release

```bash
git push origin main --tags
```

仅在 npm 发布与 tarball 校验成功后执行，确保 `main`、tag、npm 的 `gitHead` 指向同一提交。推送后按 tag 创建 / 更新 GitHub Release，正文使用同一版本的 CHANGELOG 内容与验证结论，安装命令中的版本必须是已发布版本。

## 6. 提交或更新社区 / 市场 PR（必须在 npm 发布校验之后）

在 npm 发布成功且元数据核对一致后，再提交或更新社区索引 PR（例如 `dsh-community-plugins` 的 `community.json`）；已有开放 PR 时追加提交，不要重复建 PR。

- 索引中的 `version` 必须是 npm 已发布版本，`engines.dsh` / 限制说明与 `package.json`、README 完全一致；
- PR 正文写明发布版本、tarball / integrity / `gitHead`、tag、GitHub Release 链接与验证结论；
- 在社区仓库运行其要求的索引校验、测试与构建，贴出真实命令和结果；
- 其他市场 / 索引也要同步到同一版本与兼容范围，不得只更新其中一个。

## 7. 发布后验证（真实环境，必做）

1. 在 DSH 里安装/更新到新版本（插件页「添加插件」或「版本」区块的「更新」）；
2. 刷新网页（⌘R）；桌面版**完全退出应用再打开**（插件在启动时加载，仅刷新不够）；
3. 确认：主题生效、插件卡片显示标题/描述/图标、组合包页「版本」区块显示新版本、开发者工具控制台无 `slot entry crashed` / JS 报错；
4. 设置页四个 tab 各点一遍，逐项改动确认**主界面即时生效**（对照 CHANGELOG 该版本条目）；样张仅在设置面板内容区 ≥720px 时出现，当前宿主面板较窄，看不到样张属预期。

## 8. 应急

| 情形                         | 处理                                                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 版本有严重问题               | `npm deprecate @ziyingzhishang/dsh-codex-style@x.y.z "原因"` 提醒用户，随后尽快发 patch                                  |
| 想在 72 小时内撤掉整个版本   | `npm unpublish @ziyingzhishang/dsh-codex-style@x.y.z --force`（慎用；同一版本号 unpublish 后可重用，但会被镜像缓存影响） |
| 已发布的 tarball 损坏 / 缺失 | 同上 unpublish 后重发                                                                                                    |
| 只发现文档过期               | 改文档随下一个 patch 一起发；npm 页面上的 README 只在发布时更新                                                          |

更稳妥的通用做法：**尽快发布修复版 `patch`**，用户点一次「更新」即可，避免折腾下架。
