# 发版清单（维护者）

包：`@ziyingzhishang/dsh-codex-style`（npm 正式包，registry = `https://registry.npmjs.org/`）

目标：用户装一次之后，**每次发版只需在 DSH 插件页点「更新」**。这要求每次发布都满足：

- 版本号是**稳定版**（不带 `-rc` / `-beta` 等预发布后缀；DSH 检查更新时默认跳过预发布）；
- 发布到 npm 注册表且 `latest` 指向它、未被弃用；
- 包内容完整（`index.js / client.js / cordis.patch.yml / locale / icon / README / LICENSE`）。

## 1. 发布前自检

```bash
npm run build          # 确保 client.js 与 src/ 同步（产物随仓库提交）
npm test               # typecheck + smoke + 单测 + 嵌套等价性
npm run audit:host     # 上游 DOM 契约是否仍对齐当前安装的 DSH
npm pack --dry-run     # 核对 tarball 文件清单，不应出现源码/测试/bench
```

`npm publish` 会自动先执行 `prepublishOnly`（= build + test），仍建议先手动跑一遍。

## 2. 升版本

```bash
npm version patch      # 或 minor / major；自动改 package.json 并打 git tag
```

- 修复 / 小改 → `patch`（如 1.14.0 → 1.14.1）；
- 新特性 → `minor`；
- 破坏性变更（包名、DSH 最低版本、行为大改）→ `major`。

## 3. 发布

```bash
npm login              # 首次或 token 过期时
npm publish            # publishConfig.access=public 已声明，scoped 包会以公开方式发布
```

发布后确认：

```bash
npm view @ziyingzhishang/dsh-codex-style version dist-tags
```

## 4. Git

```bash
git push origin main --tags
```

`npm version` 已生成 `v1.x.y` tag；推送后 GitHub Release 可按 tag 创建（可选）。

## 5. 发布后验证（真实环境，必做）

1. 在 DSH 里安装/更新到新版本（插件页「添加插件」或「版本」区块的「更新」）；
2. 刷新网页（⌘R）或重启应用；
3. 确认：主题生效、插件卡片显示标题/描述/图标、组合包页「版本」区块显示新版本、控制台无 `slot entry crashed`。

## 6. 应急

- 发现严重问题：`npm deprecate @ziyingzhishang/dsh-codex-style@x.y.z "原因"` 提醒用户；
- 24 小时内可 `npm unpublish @ziyingzhishang/dsh-codex-style@x.y.z`（慎用，且同一版本号不可复用）；
- 更稳妥：尽快发布修复版 `patch`，用户点「更新」即可。
