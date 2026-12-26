# dsh-codex-style 仓库作业说明

## 发布强制流程（强制遵守）

任何对外发布（包括 patch）都必须严格按以下顺序执行；任何一步失败就停在当前步骤并如实报告，不能跳步、倒序或提前宣称发布完成：

1. **提交代码**：完成版本号、lockfile、`client.js` 构建产物、CHANGELOG、双语 README、相关文档与测试；通过全部门禁后，将最终状态提交到 `main`，并确认工作树干净。
2. **打 tag**：在最终发布提交上创建 annotated tag `vX.Y.Z`，确认 `git rev-parse vX.Y.Z^{commit}` 等于该提交。
3. **发布 npm**：用同一提交和 tag 的版本执行 `npm publish`；发布后确认 `latest`、tarball 可下载、`gitHead` 与 tag 提交完全一致。
4. **提交 PR**：仅在 npm 发布并校验成功后，提交或更新社区 / 市场 PR，使其版本、`engines.dsh`、验证结论、tarball 信息与已发布版本一致。

多处信息必须一致：`package.json`、lockfile、tag、npm 元数据、GitHub Release、社区索引 / PR、README、CHANGELOG 与 GitHub 仓库中的版本号和兼容范围不得漂移。任一处不一致时停止后续发布动作，先修正并重新验证。

完整维护者清单见 [docs/releasing.md](./docs/releasing.md)。
