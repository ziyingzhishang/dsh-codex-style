/* ==========================================================================
 * 构建脚本：把 src/ 下的 ESM 模块打包为单一浏览器工件 client.js。
 *
 * 产物格式与 DSH Client 模块契约一致：
 *   window.__ModuleLoader__.load({ id, factory() { …; return plugin; } })
 * 打包器选型：esbuild（业界标准 bundler，devDependency，无运行时依赖）。
 * 产物保持可读（不混淆），并盖 src-manifest 指纹注释——smoke 测试据此
 * 校验工件与 src/ 同步（防止改了源码忘了构建）。
 *
 * 用法：
 *   node scripts/build.mjs          # 构建 client.js
 *   node scripts/build.mjs --check  # 只校验工件是否与 src/ 同步（不写）
 * ========================================================================== */
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const PKG_DIR = dirname(dirname(fileURLToPath(import.meta.url)));
const SRC_DIR = join(PKG_DIR, "src");
const OUT_FILE = join(PKG_DIR, "client.js");
const PKG = JSON.parse(readFileSync(join(PKG_DIR, "package.json"), "utf8"));

/** 递归收集 src 下全部 .js 源文件（稳定排序，保证指纹确定性）。 */
function collectSources(dir) {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...collectSources(p));
    else if (name.endsWith(".js")) out.push(p);
  }
  return out;
}

/** 源文件指纹表：{ 相对路径: sha256 }。 */
function sourceManifest() {
  const manifest = {};
  for (const p of collectSources(SRC_DIR)) {
    manifest[relative(PKG_DIR, p)] = createHash("sha256")
      .update(readFileSync(p))
      .digest("hex");
  }
  return manifest;
}

const GLOBAL_NAME = "__codexStyle";

async function main() {
  const checkOnly = process.argv.includes("--check");
  const manifest = JSON.stringify(sourceManifest());

  const result = await build({
    entryPoints: [join(SRC_DIR, "entry.js")],
    bundle: true,
    format: "iife",
    globalName: GLOBAL_NAME,
    target: "es2020",
    minify: false,
    keepNames: true,
    write: false,
    legalComments: "none",
  });
  const bundled = result.outputFiles[0].text;

  const artifact = [
    "/* ==========================================================================",
    ` * ${PKG.name}@${PKG.version} — Client 工件（由 scripts/build.mjs 从 src/ 生成）`,
    " * 本文件是构建产物：请勿直接编辑。修改 src/ 后运行 `npm run build`。",
    ` * src-manifest: ${manifest}`,
    " * ========================================================================== */",
    `window.__ModuleLoader__.load({`,
    `  id: ${JSON.stringify(PKG.name)},`,
    "  factory() {",
    bundled
      .split("\n")
      .map((line) => (line ? "    " + line : line))
      .join("\n"),
    `    return ${GLOBAL_NAME}.plugin;`,
    "  },",
    "});",
    "",
  ].join("\n");

  if (checkOnly) {
    const current = readFileSync(OUT_FILE, "utf8");
    if (current === artifact) {
      console.log("client.js 与 src/ 同步");
      process.exit(0);
    }
    console.error("client.js 已过期（与 src/ 不一致），请运行 `npm run build`");
    process.exit(1);
  }

  writeFileSync(OUT_FILE, artifact);
  console.log(`built client.js (${artifact.length} bytes) ← src/ (${Object.keys(JSON.parse(manifest)).length} files)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
