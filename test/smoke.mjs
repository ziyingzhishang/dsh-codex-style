import { readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import {
  SIDEBAR as S,
  SIDEBAR_CURRENT_ROOT,
  ACCOUNT as A,
  INDICATOR as I,
  CORDIS as C,
  COMPOSER as P,
  APPFRAME as F,
  FRAME_ATTRS as FA,
  LEADING as L,
  OWN,
  OWN_ATTRS,
  STORAGE_KEYS,
  OWN_VARS,
  VARS,
  SOURCE,
} from "../src/dom-contract.js";
import * as CONTRACT from "../src/dom-contract.js";
import { FLYOUT } from "../src/styles/session-flyout.js";
import { HANDLE } from "../src/styles/composer.js";
import { railGate } from "../src/styles/rail.js";
import { ACCENTS, CONTRAST_CONTRACT, PALETTES, buildTokenLayer } from "../src/theme/palette.js";
import { contrastRatio } from "../src/theme/color.js";
import { TOKENS } from "../src/theme-tokens.js";
/** Self-contained smoke test: node packages/codex-style/test/smoke.mjs (no deps).
 *
 * 2026-11-26 会诊后改造（arch-3/arch-4）：
 *  - 全部上游类名/变量名从 dom-contract.js 导入生成断言，消灭 ~30 处字面量
 *    二次硬编码（升级改契约表即可，测试随之更新）；
 *  - 样式表按内容标记识别（font/rail/composer/card 各恰 1），不再按下标绑定；
 *  - 新增：WCAG 对比度契约、fail-closed 与异常隔离契约、OWN_VARS 登记契约、
 *    强制布局 API 计数契约扩展、会话卡单门控契约。 */
const PKG_DIR = new URL("..", import.meta.url).pathname.replace(/\/$/, "");
const pkg = JSON.parse(readFileSync(`${PKG_DIR}/package.json`, "utf8"));
let failures = 0;
const fail = (msg) => {
  failures++;
  console.log("FAIL:", msg);
};
const ok = (msg) => console.log("ok:", msg);
/** 把完整选择器安全拼进 RegExp（:is(...) 的括号必须转义）。 */
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** 兼容旧断言：裸类选择器去掉前导点；:is()/属性选择器保持原样。 */
const selectorMarker = (selector) => (selector.startsWith(".") ? selector.slice(1) : selector);

// ---------- WCAG 对比度工具（2.x 相对亮度公式） ----------
const lum = (hex) => {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
  const f = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a, b) => {
  const [L1, L2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (L1 + 0.05) / (L2 + 0.05);
};

// 1. JSON + YAML validity
for (const f of ["package.json", "locale/en.json", "locale/zh.json"]) {
  try {
    JSON.parse(readFileSync(`${PKG_DIR}/${f}`, "utf8"));
    ok(`JSON ${f}`);
  } catch (e) {
    fail(`JSON ${f}: ${e.message}`);
  }
}
const patchText = readFileSync(`${PKG_DIR}/cordis.patch.yml`, "utf8");
// 行 name 必须与 package.json 的 name 一致（安装后组合包按它解析模块），此处由包名派生断言。
const pkgNamePattern = pkg.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
if (
  new RegExp(
    `- insert:\\s*\\n\\s*- id: codex-style\\s*\\n\\s*name: ['"]?${pkgNamePattern}['"]?`
  ).test(patchText)
)
  ok("cordis.patch.yml row id/name");
else fail("cordis.patch.yml shape: " + patchText);

// 2. manifest checks
if (pkg.dsh?.bundle?.patch === "./cordis.patch.yml") ok("dsh.bundle.patch");
if (pkg.dsh?.client?.platform === "web") ok("dsh.client.platform");
if (pkg.engines?.dsh === ">=0.3.0-rc.3 <0.4.0-0 || =0.4.0-alpha.1")
  ok("engines.dsh 如实声明支持范围（0.4 仅精确放行 alpha.1）");
else fail("engines.dsh must be >=0.3.0-rc.3 <0.4.0-0 || =0.4.0-alpha.1");
if (Object.hasOwn(pkg.dsh?.client || {}, "immediately")) fail("dsh.client.immediately 应移除");
else ok("dsh.client.immediately 未设置");
const clientInject = Array.isArray(pkg.dsh?.client?.inject) ? pkg.dsh.client.inject : [];
const requiredInject = [
  "@deepseek-ai/dsh-client-ui-theme",
  "@deepseek-ai/dsh-client-ui-session",
  "@deepseek-ai/dsh-client-ui-session-status",
  "@deepseek-ai/dsh-client-ui-slots",
  "@deepseek-ai/dsh-client-locale",
  "@deepseek-ai/dsh-client-ui-layout",
  "@deepseek-ai/dsh-client-shortcuts",
  "@deepseek-ai/dsh-api-session-controller",
  "@deepseek-ai/dsh-api-workspace-controller",
  "@deepseek-ai/dsh-client-ui-workspace",
  "@deepseek-ai/dsh-client-ui-plugin-manager",
];
for (const dep of requiredInject) {
  if (clientInject.includes(dep)) ok(`dsh.client.inject includes ${dep}`);
  else fail(`dsh.client.inject missing ${dep}`);
}
const extraInject = clientInject.filter((dep) => !requiredInject.includes(dep));
if (extraInject.length === 0) ok("dsh.client.inject 无多余依赖");
else fail(`dsh.client.inject has unexpected: ${extraInject.join(", ")}`);
const filesListed = pkg.files || [];
for (const f of [
  "index.js",
  "client.js",
  "cordis.patch.yml",
  "locale/en.json",
  "locale/zh.json",
  "icon.svg",
]) {
  const covered = filesListed.some(
    (p) => p === f || (p.includes("*") && f.startsWith(p.split("*")[0]))
  );
  if (covered) ok(`files covers ${f}`);
  else fail(`files missing ${f}`);
}

// 2b. 构建工件新鲜度：client.js 必须与 src/ 同步（防"改了源码忘了构建"）。
const clientSrc = readFileSync(`${PKG_DIR}/client.js`, "utf8");
const manifestMatch = clientSrc.match(/src-manifest: (\{[^}]*\})/);
if (!manifestMatch) fail("client.js missing src-manifest stamp (rebuild required)");
else {
  try {
    const manifest = JSON.parse(manifestMatch[1]);
    let stale = 0;
    for (const [rel, digest] of Object.entries(manifest)) {
      const actual = createHash("sha256")
        .update(readFileSync(join(PKG_DIR, rel)))
        .digest("hex");
      if (actual !== digest) {
        stale++;
        fail(`stale artifact: ${rel} changed after build (npm run build)`);
      }
    }
    const srcCount = readdirSync(`${PKG_DIR}/src`, { recursive: true, withFileTypes: true }).filter(
      (e) => e.isFile() && e.name.endsWith(".js")
    ).length;
    if (Object.keys(manifest).length !== srcCount)
      fail(
        `src-manifest covers ${Object.keys(manifest).length} files but src/ has ${srcCount} (npm run build)`
      );
    if (stale === 0 && Object.keys(manifest).length === srcCount)
      ok(`client.js in sync with src/ (${srcCount} modules)`);
  } catch (e) {
    fail("src-manifest unparseable: " + e.message);
  }
}
// arch-7：banner 版本精确匹配（`${name}@${version}` 整体出现，杜绝 1.0 误过 1.0.0）
if (clientSrc.includes(` * ${pkg.name}@${pkg.version} —`))
  ok(`artifact banner carries exact version ${pkg.version}`);
else fail(`artifact banner missing exact ${pkg.name}@${pkg.version} (npm run build)`);

// 3. load client.js with loader stub
let captured = null;
globalThis.window = {
  __ModuleLoader__: {
    load(spec) {
      captured = spec;
    },
  },
};
await import(`${PKG_DIR}/client.js`);
if (!captured) {
  fail("client.js did not call window.__ModuleLoader__.load");
  process.exit(1);
}
if (captured.id === pkg.name) ok(`module id == package name (${captured.id})`);
else fail(`module id ${captured.id} != ${pkg.name}`);
// 平台模块表（staticModules）里的 React 由 loader 注入；这里用最小桩验证
// factory(require) 形态与顶层 require 解析，组件本身在 node 里不渲染。
const reactStub = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useState: (initial) => [typeof initial === "function" ? initial() : initial, () => {}],
  useRef: (initial) => ({ current: initial }),
  useCallback: (fn) => fn,
  useEffect: () => {},
  useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
};
const exportsObj = captured.factory((spec) => {
  if (spec === "react") return reactStub;
  throw new Error("unexpected require: " + spec);
});
if (Array.isArray(exportsObj.inject) && exportsObj.inject.includes("theme"))
  ok("exports.inject includes theme");
else fail("exports.inject: " + JSON.stringify(exportsObj.inject));
// 回归锁（2026-12-14）：uiSession.sessionStatus 是宿主登记的「点号属性」，
// 不写进 inject 就会在读那一刻抛 `cannot get property ... without inject`，
// 而浮层 open() 的绘画排在挂载之后被异常打断 ⇒「最近会话」静默不弹。
if (
  Array.isArray(exportsObj.inject) &&
  exportsObj.inject.includes("uiSession") &&
  exportsObj.inject.includes("uiSession.sessionStatus")
)
  ok(
    "exports.inject declares uiSession + uiSession.sessionStatus (dotted member must be injected)"
  );
else
  fail(
    "exports.inject missing dotted uiSession.sessionStatus (flyout opens would throw without inject): " +
      JSON.stringify(exportsObj.inject)
  );
if (typeof exportsObj.apply === "function") ok("exports.apply is function");
else fail("exports.apply missing");

// 3b. Mock document to capture the injected stylesheets lifecycle.
const createdStyles = [];
globalThis.document = {
  createElement(tag) {
    return {
      tag,
      attrs: {},
      textContent: "",
      setAttribute(k, v) {
        this.attrs[k] = v;
      },
      remove() {
        this.removed = true;
      },
    };
  },
  head: {
    appendChild(el) {
      createdStyles.push(el);
    },
  },
};

// 4. TOKENS validation via a spy on ctx.theme.overrideTokens.
let capturedTokens = null,
  capturedSource = null;
let layerLive = false,
  effectCleanup = null;
const ctx = {
  theme: {
    overrideTokens(source, tokens) {
      capturedSource = source;
      capturedTokens = tokens;
      layerLive = true;
      return () => {
        layerLive = false;
      };
    },
  },
  effect(fn, label) {
    const returned = fn(); // executed immediately
    effectCleanup = { returned, label };
    if (typeof returned !== "function") fail("effect executor must return a disposer function");
  },
};
exportsObj.apply(ctx);
if (capturedSource === SOURCE && capturedSource === pkg.name)
  ok("overrideTokens source == package name (dom-contract SOURCE)");
else fail("source: " + capturedSource);
if (layerLive === true) ok("token layer stays registered after apply (no premature disposal)");
else fail("layer was disposed during apply — effect semantics wrong");
if (effectCleanup && effectCleanup.label && effectCleanup.label.startsWith("codex-style:"))
  ok("effect label derived from installables registry: " + effectCleanup.label);
else fail("effect label missing/undriven: " + JSON.stringify(effectCleanup && effectCleanup.label));

if (!capturedTokens) fail("overrideTokens not called");
else {
  const names = Object.keys(capturedTokens);
  console.log("token count:", names.length);
  let bad = 0;
  for (const [name, value] of Object.entries(capturedTokens)) {
    if (!name.startsWith("--")) {
      bad++;
      console.log("  bad name:", name);
      continue;
    }
    if (
      typeof value !== "object" ||
      value === null ||
      typeof value.light !== "string" ||
      typeof value.dark !== "string" ||
      !value.light.trim() ||
      !value.dark.trim()
    ) {
      bad++;
      console.log("  bad value:", name, JSON.stringify(value));
    }
    for (const mode of ["light", "dark"]) {
      const v = value[mode];
      const cssOk =
        /^#[0-9a-fA-F]{3,8}$/.test(v) ||
        /^(rgb|hsl|color-mix|var)\(/.test(v) ||
        v === "transparent";
      if (!cssOk) {
        bad++;
        console.log("  suspicious css value:", name, mode, v);
      }
    }
  }
  if (bad === 0) ok("all token entries are {light,dark} string pairs with concrete colors");
  else fail(`${bad} malformed token entries`);

  // 4b. WCAG 对比度契约（2026-11-26 会诊 F5/typography-contrast）：
  // 文字层级与状态文字在 bg-base / sidebar-fill / bg-layer-1 三面上 ≥ AA 4.5:1。
  // 契约随 TOKENS 自动取值——改色后不达标即红。
  const T = capturedTokens;
  const surfaces = ["--dsw-alias-bg-base", "--dsw-specific-sidebar-fill", "--dsw-alias-bg-layer-1"];
  const textTokens = [
    "--dsw-alias-label-secondary",
    "--dsw-alias-label-tertiary",
    "--dsw-alias-label-caption",
    "--dsw-alias-state-warn-label",
    "--dsw-alias-state-error-primary",
    "--dsw-alias-state-success-primary",
    "--dsw-alias-link",
  ];
  let contrastFail = 0;
  for (const mode of ["light", "dark"]) {
    for (const tok of textTokens) {
      for (const bgTok of surfaces) {
        const ratio = contrast(T[tok][mode], T[bgTok][mode]);
        if (ratio < 4.5) {
          contrastFail++;
          console.log(`  contrast ${mode}: ${tok} on ${bgTok} = ${ratio.toFixed(2)}:1 (< 4.5)`);
        }
      }
    }
    // 信息按钮（info-fill / info-hover）——2026-11-27 修正：旧契约只测了 fill 态，
    // hover 态（light #D24A2E + 白字 = 4.23:1）漏网。
    // 真实渲染事实（宿主源码实测）：InputBar 发送键=图标按钮，字形色是
    // `--dsw-alias-label-on-color`（纯白，两种主题都白），**不是** label-primary-inverted。
    // 故分层设底线：
    //  · 非文本底线 3:1（WCAG 1.4.11）——两模式、fill+hover 全覆盖；
    //  · 浅色侧额外按 4.5:1 要求（token 可被下游作文本色使用，留 AA 余量）。
    // 同时保留 label-primary-inverted 对 fill 的 4.5:1（插件自有墨色也要安全）。
    for (const fill of ["--dsw-alias-button-info-fill", "--dsw-alias-button-info-hover"]) {
      const white = contrast("#FFFFFF", T[fill][mode]);
      const floor = mode === "light" ? 4.5 : 3.0;
      if (white < floor) {
        contrastFail++;
        console.log(`  contrast ${mode}: white on ${fill} = ${white.toFixed(2)}:1 (< ${floor})`);
      }
    }
    const btn = contrast(
      T["--dsw-alias-label-primary-inverted"][mode],
      T["--dsw-alias-button-info-fill"][mode]
    );
    if (btn < 4.5) {
      contrastFail++;
      console.log(
        `  contrast ${mode}: button-info fill vs inverted label = ${btn.toFixed(2)}:1 (< 4.5)`
      );
    }
  }
  if (contrastFail === 0)
    ok(
      "WCAG contrast contract: label/state/link tokens ≥ 4.5:1 on base/sidebar/layer-1 (light+dark)"
    );
  else fail(`${contrastFail} WCAG contrast pairs below AA 4.5:1`);
}

// 4b-2. F6 契约（2026-11-27）：darwin 菜单面必须暖化。
// 宿主在 `html[data-platform='darwin'] body` 硬编码冷白 rgba(248,249,250,.94)
// / rgba(48,49,54,.94)；插件必须显式覆盖 --dsw-specific-menu 为暖色，且保留
// 宿主 0.94 透明度约定（alpha ≈ 0xF0/0xFF）。缺失即回归「菜单冷白」。
{
  const menu = (capturedTokens || {})["--dsw-specific-menu"];
  const alphaOk = (hex) =>
    /^#[0-9a-fA-F]{6,8}$/.test(hex) && (hex.length === 6 || parseInt(hex.slice(7), 16) >= 0xec);
  if (menu && alphaOk(menu.light) && alphaOk(menu.dark)) {
    ok(
      `F6: menu surface warmed on darwin while keeping the 0.94 alpha convention (${menu.light} / ${menu.dark})`
    );
  } else fail("--dsw-specific-menu missing or lost its near-opaque alpha: " + JSON.stringify(menu));
  // 冷白回归锁：不得再出现宿主那两个冷色值
  const cold = Object.values(capturedTokens || {}).some(
    (v) => v.light === "#F8F9FA" || v.light === "#F8F9FAF0"
  );
  if (!cold) ok("F6: no cold near-white menu token left (warm palette only)");
  else fail("cold host menu color leaked into the warm palette");
}

// 4b-3. 调色板派生契约（2026-12-04 配色改版）：
//  ① 每套 palette × accent × contrast × 明暗都满足 CONTRAST_CONTRACT；
//  ② 默认组合走 identity，逐字节等于原 TOKENS（既有外观零回归）；
//  ③ native 模式只下发插件自有 --cx-* token（不覆盖宿主 alias）。
{
  const modes = ["light", "dark"];
  let paletteFail = 0;
  let pairs = 0;
  const palettes = Object.keys(PALETTES).filter((id) => id !== "native");
  for (const palette of palettes) {
    for (const accent of Object.keys(ACCENTS)) {
      for (const contrastMode of ["standard", "enhanced"]) {
        const layer = buildTokenLayer({ palette, accent, contrast: contrastMode });
        for (const [fg, bg, min, role] of CONTRAST_CONTRACT) {
          for (const mode of modes) {
            const need = role === "text" && contrastMode === "enhanced" ? min + 0.5 : min;
            const ratio = contrastRatio(layer[fg][mode], layer[bg][mode]);
            pairs++;
            if (ratio < need - 1e-9) {
              paletteFail++;
              console.log(
                `  palette ${palette}/${accent}/${contrastMode} ${mode}: ${fg} on ${bg} = ${ratio.toFixed(2)} (< ${need})`
              );
            }
          }
        }
      }
    }
  }
  if (paletteFail === 0)
    ok(
      `palette contrast contract: ${pairs} pairs across ${palettes.length} palettes × ${Object.keys(ACCENTS).length} accents × 2 contrast modes × 2 themes stay above their floors`
    );
  else fail(`${paletteFail} palette contrast pairs below contract`);

  const identity = buildTokenLayer({ palette: "paper", accent: "coral", contrast: "standard" });
  const identical = Object.keys(TOKENS).every(
    (name) =>
      identity[name] &&
      identity[name].light === TOKENS[name].light &&
      identity[name].dark === TOKENS[name].dark
  );
  if (identical && Object.keys(identity).length === Object.keys(TOKENS).length)
    ok("default theme is byte-identical to the verified token set (zero visual regression)");
  else fail("default theme drifted from TOKENS (identity fast path broken)");

  const native = buildTokenLayer({ palette: "native" });
  const nativeKeys = Object.keys(native);
  if (
    nativeKeys.length > 0 &&
    nativeKeys.every((name) => name.startsWith("--cx-")) &&
    nativeKeys.length === 7
  ) {
    ok("native mode ships plugin-only --cx-* tokens (7) and leaves every host alias untouched");
  } else
    fail(
      "native layer must contain exactly the 7 plugin --cx-* tokens, got: " + nativeKeys.join(", ")
    );

  /* 语义色不得随调色板变化（错误红/成功绿/警告黄是跨主题稳定的含义）。 */
  const semanticNames = [
    "--dsw-alias-state-error-primary",
    "--dsw-alias-state-success-primary",
    "--dsw-alias-state-warn-secondary",
  ];
  const shifted = semanticNames.filter((name) => {
    const layer = buildTokenLayer({ palette: "slate", accent: "indigo", contrast: "standard" });
    return layer[name].light !== TOKENS[name].light || layer[name].dark !== TOKENS[name].dark;
  });
  if (shifted.length === 0)
    ok("semantic colors (error/success/warning) stay fixed across palettes");
  else fail("semantic tokens were recolored by the palette transform: " + shifted.join(", "));
}

// 4c. OWN_VARS 登记契约（**双向**）：
//  正向 src 内出现的全部 --cx-* 字面量必须在 OWN_VARS 登记（防命名漂移）；
//  反向 OWN_VARS 每条都必须在 src 里真的被使用（防死条目——v1.10.6 移除
//  账户悬停浮层后 --cx-account-hover 成了纯登记项，即此类）。
{
  const registered = new Set(Object.values(OWN_VARS));
  const unregistered = new Set();
  const srcDir = join(PKG_DIR, "src");
  let srcText = "";
  for (const entry of readdirSync(srcDir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".js")) continue;
    const text = readFileSync(join(entry.parentPath ?? entry.path, entry.name), "utf8");
    srcText += text;
    for (const m of text.matchAll(/--cx-[a-z-]+/g)) {
      if (!registered.has(m[0])) unregistered.add(m[0] + " @ " + entry.name);
    }
  }
  if (unregistered.size === 0)
    ok(`OWN_VARS registry complete (all --cx-* literals registered, ${registered.size} vars)`);
  else fail("unregistered --cx-* literal(s): " + [...unregistered].join(", "));
  const dead = [...registered].filter((v) => !srcText.includes(v));
  if (dead.length === 0)
    ok(`OWN_VARS has no dead entries (every registered --cx-* var is used in src)`);
  else fail("dead OWN_VARS entries (registered but never used): " + dead.join(", "));
}

// 4d. DOM 契约单点性（机械守卫）——文件头写的「任何选择器都不得在其它模块
// 手写字符串」此前只是约定，2026-12-10 会诊发现 message-extras.js 里
// .ZITbJG_* / .ijfCxa_* 五个上游类名硬编码在契约表之外，故补机械校验：
//   a) 上游编译类名（形如 `.<hash>_<part>`）只允许出现在 dom-contract.js；
//   b) 自有 body 属性 data-cx-* 必须在 OWN_ATTRS 登记（元素级自有属性登记在
//      特性自己的冻结表里，目前是会话浮层的 FLYOUT）。
// 注释里的选择器不参与判定（文档本就该写出真实类名）。
{
  const upstreamShape = /\.[A-Za-z][A-Za-z0-9]{1,12}_[A-Za-z0-9]+/g;
  const strip = (t) => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  const contractPath = join(PKG_DIR, "src/dom-contract.js");
  const attrRegistry = new Set([...Object.values(CONTRACT.OWN_ATTRS), ...Object.values(FLYOUT)]);
  const strayUpstream = new Set();
  const strayAttrs = new Set();
  for (const entry of readdirSync(join(PKG_DIR, "src"), { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".js")) continue;
    const full = join(entry.parentPath ?? entry.path, entry.name);
    if (full === contractPath) continue;
    const code = strip(readFileSync(full, "utf8"));
    for (const m of code.matchAll(upstreamShape)) strayUpstream.add(m[0] + " @ " + entry.name);
    for (const m of code.matchAll(/data-cx-[a-z-]+/g)) {
      if (!attrRegistry.has(m[0])) strayAttrs.add(m[0] + " @ " + entry.name);
    }
  }
  if (strayUpstream.size === 0)
    ok("DOM contract single-source: no upstream hash class outside dom-contract.js");
  else
    fail("upstream selector hardcoded outside dom-contract.js: " + [...strayUpstream].join(", "));
  if (strayAttrs.size === 0)
    ok(
      `own attribute registry complete (all data-cx-* literals registered, ${attrRegistry.size} attrs)`
    );
  else fail("unregistered data-cx-* literal(s): " + [...strayAttrs].join(", "));
}

// 4e. 契约表冻结 + 形状：15 张表都是 Object.freeze 的纯数据（防运行期被改写），
// 值一律为非空字符串（选择器 / 变量名 / 属性名 / 类名）。
{
  // dom-contract 的 18 张表 + 会话浮层自有的元素级表（FLYOUT）一并冻结校验
  const tables = [...Object.entries(CONTRACT), ["FLYOUT", FLYOUT]].filter(
    ([, v]) => v !== null && typeof v === "object"
  );
  const mutable = tables.filter(([, v]) => !Object.isFrozen(v)).map(([k]) => k);
  if (mutable.length === 0) ok(`contract tables frozen (${tables.length} tables incl. FLYOUT)`);
  else fail("unfrozen contract table(s): " + mutable.join(", "));
  const badShape = [];
  for (const [name, table] of tables) {
    for (const [key, value] of Object.entries(table)) {
      if (typeof value !== "string" || value.trim() === "") badShape.push(name + "." + key);
    }
  }
  if (badShape.length === 0)
    ok("contract table values are non-empty strings (selector / var / attr / class names)");
  else fail("non-string contract entries: " + badShape.join(", "));
}

// 5. 按内容标记识别样式表（arch-3：不再按下标绑定），font/rail/composer/card 各恰 1
if (effectCleanup && typeof effectCleanup.returned === "function") {
  effectCleanup.returned();
  if (layerLive === false) ok("effect teardown disposes the override layer");
  else fail("teardown did not remove the layer");

  const byMarker = (marker) => createdStyles.filter((s) => (s.textContent || "").includes(marker));
  const fontSheets = byMarker("--dsw-font:");
  const railSheets = byMarker("--cx-icon: 24px");
  const composerSheets = byMarker(P.card + ":has(");
  const cardSheets = byMarker(F.centerCol + " { background: var(--dsw-specific-sidebar-fill)");
  const levelsSheets = byMarker(F.sidebarCol + " " + S.root);
  const panelSheets = byMarker("." + OWN.panelSwitch + " { transition: none");
  const flyoutSheets = byMarker(FLYOUT.root + " {");
  const appearanceSheets = byMarker("cx-settings-card {");
  const appearanceLayerSheets = byMarker("codex-style appearance layer");
  const preferencesSheets = byMarker("codex-style preferences: reduced motion");
  const messageExtrasSheets = byMarker("body[data-cx-ts=on]");
  if (createdStyles.length === 11)
    ok(
      "eleven stylesheets registered (font-fix + preferences + rail + composer + conversation-card + sidebar-levels + panel-switch + session-flyout + appearance-panel + appearance layer + message extras)"
    );
  else fail("expected 11 stylesheets, got " + createdStyles.length);
  for (const [name, list] of [
    ["font", fontSheets],
    ["rail", railSheets],
    ["composer", composerSheets],
    ["card", cardSheets],
    ["levels", levelsSheets],
    ["panel-switch", panelSheets],
    ["session-flyout", flyoutSheets],
    ["appearance", appearanceSheets],
    ["appearance-layer", appearanceLayerSheets],
    ["preferences", preferencesSheets],
    ["message-extras", messageExtrasSheets],
  ]) {
    if (list.length === 1) ok(`stylesheet '${name}' present exactly once`);
    else fail(`stylesheet '${name}' count = ${list.length} (expected 1)`);
  }
  for (const st of createdStyles) {
    if (st && st.attrs["data-plugin"] === pkg.name)
      ok("stylesheet tagged data-plugin with package id");
    else fail("stylesheet missing or untagged");
  }
  // 外观入口形态契约（2026-12-02 用户反馈）：纯图标、无文字；命中 rail 结构
  // 签名时与其它图标芯片同规格（40×36 / 24px 图标），门控失配回退 28×28。
  {
    const appearanceCss = (appearanceSheets[0] || {}).textContent || "";
    const entryClass = String(OWN.settingsEntry);
    if (
      appearanceCss.includes("." + entryClass + " {") &&
      !appearanceCss.includes("cx-appearance-entry-label")
    ) {
      ok("appearance entry CSS is icon-only (no text label rules)");
    } else fail("appearance entry CSS still carries label rules or is missing the button rule");
    if (appearanceCss.includes(railGate() + " ." + entryClass))
      ok(
        "appearance entry chip styling is structure-gated by the rail signature (fail-closed fallback)"
      );
    else fail("appearance entry chip styling is not gated by the rail signature");
    const gateSelector = railGate() + " ." + entryClass;
    const gateRule = appearanceCss.includes(
      gateSelector + " {\n      width: 40px;\n      height: 36px;"
    );
    const iconRule = appearanceCss.includes(
      gateSelector + " svg {\n      width: 24px;\n      height: 24px;"
    );
    if (gateRule && iconRule)
      ok("appearance entry chip is 40×36 with a 24px icon inside the rail layout");
    else fail("appearance entry chip metrics missing (40×36 / 24px icon)");
    if (
      appearanceCss.includes("." + entryClass + " {") &&
      appearanceCss.includes("width: 28px") &&
      appearanceCss.includes("height: 28px")
    ) {
      ok("appearance entry falls back to a 28×28 icon button outside the rail layout");
    } else fail("appearance entry native-layout fallback size missing");
  }

  const allRemoved = createdStyles.every((s) => s.removed === true);
  if (allRemoved) ok("effect teardown removes all stylesheets");
  else fail("stylesheet not removed at teardown");

  // ---- 减弱档 loading 豁免（2026-12-16：减弱档曾把 ongoing 转圈压成静态圆环） ----
  {
    const prefCss = (preferencesSheets[0] || {}).textContent || "";
    const keepChain = [
      '[data-state="ongoing"]',
      '[class*="spinner" i]',
      '[role="progressbar"]',
      '[aria-busy="true"]',
    ]
      .map((selector) => ":not(" + selector + "):not(" + selector + " *)")
      .join("");
    const manualPrefix = "body[" + OWN_ATTRS.motion + '="reduced"]';
    const expectedLines = [
      manualPrefix + " *" + keepChain + ",",
      manualPrefix + " *" + keepChain + "::before,",
      manualPrefix + " *" + keepChain + "::after {",
    ];
    if (expectedLines.every((line) => prefCss.includes(line)))
      ok(
        "reduced motion: loading indicators (ongoing/spinner/progress/aria-busy) are exempt from flattening"
      );
    else fail("reduced motion flatten must exempt loading indicators and their subtrees");

    // 两路压平（手动属性 + 系统媒体查询）都要豁免；且其余元素仍被压平。
    const keepHits = prefCss.split(keepChain).length - 1;
    if (keepHits === 6)
      ok("reduced motion: both manual and media-query flatten blocks carry the loading exemption");
    else
      fail(
        "loading exemption should appear on all 3 selectors of both flatten blocks, got " + keepHits
      );
    if (
      prefCss.includes("animation-duration: 0.001ms !important;") &&
      prefCss.includes("animation-iteration-count: 1 !important;") &&
      prefCss.includes("transition-duration: 0.001ms !important;")
    )
      ok("reduced motion: non-loading motion is still flattened");
    else fail("reduced motion flatten declarations missing after loading exemption");
  }

  // 字体契约（原断言保留）
  const fontCss = (fontSheets[0] || {}).textContent || "";
  for (const marker of [
    "--dsw-font:",
    "--dsw-font-mono:",
    VARS.fontFamilyText,
    VARS.fontFamilyCode,
  ]) {
    if (!fontCss.includes(marker)) fail("font-fix CSS missing marker: " + marker);
  }
  ok("font-fix CSS defines --dsw-font / --dsw-font-mono on user font stacks");
  const textPairLine = fontCss.split("\n").find((l) => l.includes("--cx-font-text:"));
  const codePairLine = fontCss.split("\n").find((l) => l.includes("--cx-font-code:"));
  if (
    textPairLine &&
    textPairLine.includes("'Segoe UI'") &&
    textPairLine.indexOf("'PingFang SC'") > textPairLine.indexOf("'Segoe UI'")
  ) {
    ok("text default stack pairs Western before Chinese (per-script fallback)");
  } else fail("text pairing stack missing or wrong order: " + String(textPairLine).slice(0, 120));
  if (
    codePairLine &&
    codePairLine.includes("'SF Mono'") &&
    codePairLine.indexOf("'PingFang SC'") > codePairLine.indexOf("'SF Mono'")
  ) {
    ok("code default stack pairs Western before Chinese");
  } else fail("code pairing stack missing or wrong order: " + String(codePairLine).slice(0, 120));
  const dswFontLine = fontCss.split("\n").find((l) => l.includes("--dsw-font:"));
  if (dswFontLine && dswFontLine.includes(`var(${VARS.fontFamilyText},`))
    ok("--dsw-font defers to user settings first");
  else fail("--dsw-font does not defer to settings: " + String(dswFontLine).slice(0, 120));

  // ---- rail CSS（契约化 marker） ----
  const st = railSheets[0];
  if (st) {
    const css = st.textContent;
    let depth = 0,
      balanced = true;
    for (const ch of css) {
      if (ch === "{") depth++;
      else if (ch === "}") {
        depth--;
        if (depth < 0) balanced = false;
      }
    }
    if (balanced && depth === 0) ok("rail CSS braces balanced");
    else fail("rail CSS braces unbalanced");
    for (const marker of [
      selectorMarker(S.root),
      selectorMarker(S.scrollArea),
      selectorMarker(S.scrollRegion),
      selectorMarker(S.panelEntry),
      selectorMarker(S.panelUnpin),
      selectorMarker(S.panelRow),
      "56px",
      "anchor-name",
      "aria-label",
      S.shortcutModal,
      S.windowsTitlebar,
      "min-width: 768px",
      selectorMarker(S.panelRow) + ":hover::after",
      A.trigger,
      A.label,
      ":has(> " + S.scrollRegion,
      selectorMarker(S.footerActions),
      selectorMarker(C.badge),
      selectorMarker(C.badgeLabel),
      C.hoverBadge,
      A.triggerRow,
      I.updateRoot,
      I.connectionRoot,
      selectorMarker(I.connectionLabel),
    ]) {
      if (!css.includes(marker)) fail("rail CSS missing marker: " + marker);
    }
    const footLine = css
      .split("\n")
      .find((l) => l.includes("> " + S.footArea) && l.includes("grid-column"));
    if (
      footLine &&
      footLine.includes("grid-column: 1") &&
      footLine.includes("grid-row: 4") &&
      footLine.includes("flex-direction: column")
    ) {
      ok("foot block pinned to rail column (col 1 row 4, vertical stack)");
    } else fail("footArea placement missing or not vertical: " + String(footLine).slice(0, 140));
    const rootLine = css.split("\n").find((l) => l.includes("--cx-icon: 24px"));
    if (rootLine && rootLine.includes("--cx-icon-dense: 20px"))
      ok("icon size tokens: nav 24px / dense 20px");
    else fail("icon size tokens missing on root: " + String(rootLine).slice(0, 140));
    const iconLine = css
      .split("\n")
      .find((l) => l.includes(S.panelList + " svg") && l.includes("width: var(--cx-icon)"));
    if (
      iconLine &&
      iconLine.includes(S.footArea + " svg") &&
      iconLine.includes(S.logoRow + " svg") &&
      !iconLine.includes(S.newSession + " svg")
    ) {
      ok(
        "rail icons unified at --cx-icon (logo/entries/foot; new-session chip icon scoped to collapsed below)"
      );
    } else fail("icon uniformity rule missing or wrong: " + String(iconLine).slice(0, 140));
    const chipIconLine = css
      .split("\n")
      .find((l) => l.includes(S.newSession + " svg") && l.includes("var(--cx-icon)"));
    if (chipIconLine && chipIconLine.includes(S.collapsed))
      ok(
        "new-session chip icon at --cx-icon in the collapsed rail (chip icon rule is no longer a dead selector)"
      );
    else
      fail("collapsed new-session chip icon rule missing: " + String(chipIconLine).slice(0, 140));
    const denseLine = css
      .split("\n")
      .find((l) => l.includes(S.topStrip + " svg") && l.includes("--cx-icon-dense"));
    if (denseLine) ok("titlebar buttons use dense 20px variant (28px button, 4px inset)");
    else fail("dense titlebar icon rule missing");
    const unpinLine = css.split("\n").find((l) => l.includes(S.panelUnpin + " svg"));
    if (unpinLine && unpinLine.includes("calc(var(--cx-icon) / 2)"))
      ok("unpin glyph is half-grid 12px");
    else fail("unpin glyph override missing");
    // unpin 命中盒 ≥24px（WCAG 2.5.8，2026-11-26 会诊 target-size）
    const unpinBox = css.split("\n").find((l) => l.includes(S.panelUnpin) && l.includes("width:"));
    const boxW = unpinBox && unpinBox.match(/width: (\d+)px/);
    if (boxW && Number(boxW[1]) >= 24) ok(`unpin hit box ≥ 24px (WCAG 2.5.8), got ${boxW[1]}px`);
    else fail("unpin hit box below 24px: " + String(unpinBox).slice(0, 140));
    const avatarLine = css
      .split("\n")
      .find((l) => l.includes(A.avatar) && l.includes("var(--cx-icon)"));
    if (avatarLine && avatarLine.includes("50%")) ok("account avatar unified at 24px round");
    else fail("avatar sizing rule missing");
    const triggerLine = css.split("\n").find((l) => l.includes(A.trigger) && l.includes("margin"));
    if (
      triggerLine &&
      triggerLine.includes("margin: 0 auto") &&
      triggerLine.includes("width: 40px")
    )
      ok("account trigger horizontally centered in rail column (auto margins)");
    else fail("account trigger centering missing: " + String(triggerLine).slice(0, 140));
    const rowLine = css
      .split("\n")
      .find((l) => l.includes(A.triggerRow) && l.includes("column-reverse"));
    if (rowLine)
      ok(
        "account row stacked vertically (status chips above avatar; WCAG 1.3.2 trade-off documented in rail.js)"
      );
    else fail("account row column-reverse rule missing");
    const updLine = css
      .split("\n")
      .find((l) => l.includes(I.updateRoot) && l.includes("width: 40px"));
    const updTextHide = css
      .split("\n")
      .find((l) => l.includes(I.updateLabel) && l.includes("display: none"));
    const connTextHide = css
      .split("\n")
      .find((l) => l.includes(I.connectionLabel) && l.includes("display: none"));
    if (updLine && updTextHide && connTextHide)
      ok("update/connection indicators icon-only by default (labels hidden)");
    else
      fail(
        "indicator icon-only rules missing: " +
          [!updLine && "chip", !updTextHide && "update-label", !connTextHide && "conn-label"]
            .filter(Boolean)
            .join(",")
      );
    // 悬停浮层覆盖完整性（2026-11-27 双浮层修正后的分组契约）：
    //  · 自绘组：panelRow / moreAnchor（宿主 Tooltip 收起稳态启用，展开态禁用）
    //    + hoverBadge / 连接指示器（宿主无 Tooltip，自绘是唯一浮层）；
    //  · 让位组：升级指示器 / 账户触发器（宿主 Tooltip 常开）——插件若再自绘
    //    就是双浮层，故断言「不得出现」。
    const connTipScope = A.triggerRow + " > " + I.connectionRoot;
    for (const sel of [
      S.panelRow + ":hover::after",
      S.moreAnchor + ":hover::after",
      C.hoverBadge + ":hover::after",
      connTipScope + ":hover::after",
    ]) {
      if (!css.includes(sel)) fail("hover label rule missing for " + sel);
    }
    ok("hover label rules cover panel rows + more anchor + badges + connection chip");
    if (css.includes(I.updateRoot + ":hover::after"))
      fail("update chip must NOT self-draw a tooltip (host Tooltip{side:top} is always on)");
    else ok("update chip delegates tooltip to host (no double floating layer)");
    if (css.includes(A.trigger + ":hover " + A.label + " { display: block"))
      fail(
        "account trigger must NOT self-draw a label pill (host settings-trigger Tooltip is always on)"
      );
    else ok("account trigger delegates tooltip to host (no double floating layer)");
    // 收起稳态：宿主 Tooltip 启用，插件自绘必须让位（.fading 过渡期不撤）
    const suppressLine = css
      .split("\n")
      .find(
        (l) => l.includes(S.collapsed + ":not(" + S.fading + ")") && l.includes("content: none")
      );
    if (suppressLine && suppressLine.includes(S.panelRow))
      ok(
        "steady-collapsed state yields hover labels to host Tooltip (single layer in every state)"
      );
    else
      fail(
        "steady-collapsed hover-label suppression missing (would double with host 500ms Tooltip)"
      );
    // 连接指示器锚定契约（v1.10.6 死选择器回归锁）：必须锚状态属性、不得锚构建哈希
    if (I.connectionRoot.includes("[data-phase]") && I.connectionRoot.includes("[role='status']"))
      ok(
        "connection indicator anchored on state attributes (button[data-phase] + div[role=status])"
      );
    else fail("connection indicator anchor lost state attributes: " + I.connectionRoot);
    if (
      /_16cyo_|_indicator_[a-z0-9]+_|_icon_[a-z0-9]+_|_label_[a-z0-9]+_/.test(
        I.connectionRoot + I.connectionIcon + I.connectionLabel
      )
    )
      fail(
        "connection indicator contract reintroduced build-hash class names (silently dead after rebuild)"
      );
    else ok("connection indicator contract free of build-hash class names");
    // 浮层排版契约：12px/18px 整数行盒（16.8px 非整数行盒回退即红）
    if (css.includes("font-size: 12px; line-height: 18px"))
      ok("tooltip typography on integer line box (12/18, host rhythm)");
    else fail("tooltip line-height regression (expected 12px/18px integer line box)");
    const dpiLine = css.split("\n").some((l) => l.includes("max-resolution: 1.5dppx"));
    const rasterLine = css
      .split("\n")
      .some((l) => l.includes("image-rendering: -webkit-optimize-contrast"));
    if (dpiLine && rasterLine) ok("low-DPI raster sharpening block present");
    else fail("low-DPI adaptation missing");
    ok(
      "rail CSS markers present (structure-gated grid, hover labels, account avatar-only, edge scopes)"
    );
    // 结构自检：全部布局规则挂在 :has() 门控下
    const scoped = css
      .split("\n")
      .filter((l) => l.includes(S.root) && !l.includes("@supports") && !l.trim().startsWith("/*"));
    const unscoped = scoped.filter((l) => !l.includes(":has(> " + S.scrollRegion));
    if (unscoped.length === 0) ok("every root rule is structure-gated via :has() signature");
    else fail("ungated root rule found: " + unscoped[0].slice(0, 120));
    // 单门控契约：签名只声明一次，子规则 & 继承
    const gateCount = (css.match(new RegExp(":has\\(> " + escapeRegExp(S.scrollRegion), "g")) || [])
      .length;
    if (gateCount === 1)
      ok("structure gate declared exactly once (nested rules inherit fail-closed signature)");
    else fail(`structure gate must appear exactly once, found ${gateCount}`);
    // 两级收起契约（2026-11-27）：收起态在门控内（轨常驻），regionArea 塌陷、
    // 新会话转图标芯片、root 钉回 56px
    const gateLine = css.split("\n").find((l) => l.includes(":has(> " + S.scrollRegion));
    if (
      gateLine &&
      !gateLine.includes(":not(" + S.collapsed + ")") &&
      !gateLine.includes(":not(" + S.fading + ")")
    )
      ok(
        "collapsed + fading states stay inside the gate (two-level sidebar, no transition self-eviction)"
      );
    else
      fail(
        "gate still excludes collapsed/fading (two-level sidebar broken): " +
          String(gateLine).slice(0, 160)
      );
    for (const marker of [
      "width: var(--cx-rail-w, 56px) !important",
      ":is(" + S.collapsed + ", " + S.fading + ")",
      "display: flex; flex-direction: column",
      S.regionArea + " { display: none; }",
      S.scrollArea + " { grid-template-columns: var(--cx-rail-w, 56px) 0; }",
      S.newSessionRow + " { margin: 0 auto",
      S.panelList + " { padding-top: 4px; padding-bottom: 4px; }",
      S.newSession + " { width: 40px; height: 36px",
      S.newSessionLabel,
      S.footArea +
        " button:is(." +
        OWN.settingsEntry +
        ", " +
        A.trigger +
        ") { width: 40px; height: 36px",
    ]) {
      if (!css.includes(marker)) fail("rail collapsed variant missing marker: " + marker);
    }
    ok(
      "rail collapsed variant: rail width pinned via var(--cx-rail-w, 56px) (transition-proof, user-resizable), workspace collapses, new-session chip lands in the rail (row container targeting)"
    );
    // 顶带契约（2026-11-28）：轨内容让出窗体顶带（红绿灯 y18..30 之下），
    // 开关/Logo 修复回归锁
    if (css.includes("var(" + VARS.frameTopClearance + ", 48px)"))
      ok("rail top consumes --dsh-frame-top-clearance (window chrome band spacer, host constant)");
    else fail("window top-strip clearance not consumed in the rail");
    // 折叠开关运动学契约（2026-12-02 用户反馈"展开时开关先穿到 chrome 线最左、
    // 再跟随宽度动画回到展开位"）：开关必须脱离 topStrip 常规流、两态几何显式
    // 声明且可过渡；展开方向起点 = 收起芯片几何（top 6+clearance / right 8 /
    // 40×36），终点 = 宿主右上角（top 11 / right 12 / 28×28）。
    const baseToggleLine = css
      .split("\n")
      .find(
        (l) => l.includes("> " + S.topStrip + " > " + S.toggle) && l.includes("position: absolute")
      );
    if (
      baseToggleLine &&
      /top: 11px/.test(baseToggleLine) &&
      /right: 12px/.test(baseToggleLine) &&
      /width: 28px/.test(baseToggleLine) &&
      /height: 28px/.test(baseToggleLine)
    ) {
      ok(
        "collapse toggle: absolutely positioned in the expanded state at host chrome geometry (top 11 / right 12 / 28×28)"
      );
    } else
      fail(
        "expanded toggle geometry not declared on an absolute rule: " +
          String(baseToggleLine).slice(0, 160)
      );
    if (
      baseToggleLine &&
      /transition:.*top .*right .*width .*height .*transform/.test(baseToggleLine)
    ) {
      ok(
        "collapse toggle: transition covers top/right/width/height/transform (motion is its own, not only the sidebar width)"
      );
    } else
      fail("collapse toggle transition list incomplete: " + String(baseToggleLine).slice(0, 200));
    const chipLine = css
      .split("\n")
      .find((l) =>
        l.includes(":is(" + S.collapsed + ", " + S.fading + ") > " + S.topStrip + " > " + S.toggle)
      );
    if (
      chipLine &&
      chipLine.includes("top: calc(6px + var(" + VARS.frameTopClearance + ", 48px))") &&
      chipLine.includes("right: calc((var(--cx-rail-w, 56px) - 40px) / 2)") &&
      chipLine.includes("width: 40px") &&
      chipLine.includes("height: 36px")
    ) {
      // 几何自检：芯片顶 6+48=54、中心 54+18=72（鲸鱼 24px 居中 → y60..84，换手不可见）
      const chipTop = 6 + 48,
        chipCenter = chipTop + 36 / 2;
      // 水平自检（2026-12-14 修复）：right 必须按轨宽公式居中。轨宽 56 → 右缩 8、
      // 芯片 x8..48（中心 28 = 56/2）；轨宽 48 → 右缩 4、芯片 x4..44（中心 24 =
      // 48/2），与 margin:auto 的 40 宽对话行芯片同列。此前写死 right: 8px 在
      // 48px 轨下把鲸鱼顶到 x=0，比整列左偏 4px。
      const centered = (railW) => {
        const inset = (railW - 40) / 2;
        return inset + 20 === railW / 2;
      };
      if (chipCenter === 72 && centered(56) && centered(48))
        ok(
          "collapsed chip geometry: top 54 / y-center 72 (whale band) + x centered on rail width (56→x8, 48→x4)"
        );
      else fail("collapsed chip y-center drift: " + chipCenter);
    } else
      fail(
        "collapsed chip geometry missing (top 6+clearance / rail-centered right / 40×36): " +
          String(chipLine).slice(0, 200)
      );
    if (chipLine && chipLine.includes("transform: none"))
      ok("collapsed chip neutralises the host translate(4px) (no 4px jump at settle)");
    else fail("collapsed chip does not reset transform");
    const stripReserveLine = css
      .split("\n")
      .find((l) => l.includes("> " + S.topStrip + " {") && l.includes("height:"));
    if (
      stripReserveLine &&
      stripReserveLine.includes("height: calc(var(" + VARS.frameTopClearance + ", 48px) + 40px)")
    ) {
      ok(
        "collapsed top strip reserves clearance+40px by height (absolute chip left the flow; strip must not collapse)"
      );
    } else
      fail(
        "collapsed top strip height reservation missing: " + String(stripReserveLine).slice(0, 160)
      );
    const rootRelLine = css.split("\n").find((l) => l.includes("--cx-rail-delta:"));
    if (rootRelLine && rootRelLine.includes("position: relative"))
      ok(
        "rail root is the toggle containing block (topStrip box differs between states, so it must not anchor the chip)"
      );
    else fail("rail root is not position:relative");
    const rmBlock = css.slice(css.indexOf("prefers-reduced-motion: reduce"));
    if (rmBlock.includes("> " + S.topStrip + " > " + S.toggle))
      ok("reduced motion: toggle transitions disabled");
    else fail("reduced motion does not disable the toggle transition");
    // 收起动画连续化契约（2026-11-28 用户反馈"图标先消失又滑入、跃变严重"）：
    // 过渡期保持宽态布局、轨永久元素不淡出、工作区溶解；settle 用 δ 纵向接力
    // 替代宿主的 translateX(49px) 滑入；收起态底色过渡到会话窗体色
    if (
      css.includes("> " + S.scrollRegion + ", ") &&
      css.includes("opacity: 1; transition: none;")
    ) {
      ok(
        "collapse transition keeps rail chrome opaque (overrides host .fading>* whole-content fade)"
      );
    } else fail("fading-phase opacity override for rail chrome missing");
    if (css.includes(S.regionArea + " { opacity: 0; transition: opacity 150ms"))
      ok("workspace dissolves 150ms during collapse (no instant pop)");
    else fail("workspace fade-out during collapse missing");
    if (css.includes(S.railIn + " " + S.panelList) && css.includes("{ animation: none; }"))
      ok("host .railIn translateX(49px) slide-in neutralised (stationary rail must not fly in)");
    else fail("host railIn slide-in not neutralised");
    // δ 不是魔数，必须等于两态首行起排差（2026-12-14 节奏归正后 42→30）：
    //   收起 6(padding) + 88(顶带) + 36(新会话行) + 4(面板 padding) = 134
    //   宽态 104（探针 states.wide.firstRowY 实测；顶带 52 + 行 2 起排 52）
    //   旧前缀桌面构建：以上实测 => 30。
    //   官方 npm 新前缀 Web 构建（rc.3/rc.4）：无 topStrip，宽态 82、收起 94
    //   => 12（真宿主 rc.4 自检 states.deltaShouldBe 实测）。
    const deltaMatch = css.match(/--cx-rail-delta:\s*(\d+)px/);
    const deltaPx = deltaMatch ? Number(deltaMatch[1]) : Number.NaN;
    const collapsedStart = 6 + 88 + 36 + 4;
    const wideStart = 104;
    if (
      css.includes("cx-rail-settle") &&
      css.includes("cx-rail-rise") &&
      css.includes("translateY(var(--cx-rail-delta") &&
      deltaPx === collapsedStart - wideStart
    ) {
      ok(
        "rail longitudinal hand-off: δ=" +
          deltaPx +
          "px == collapsed " +
          collapsedStart +
          " − wide " +
          wideStart +
          " (settle/rise keyframes read the var, no magic number)"
      );
    } else
      fail(
        "rail settle/rise hand-off δ mismatch: css δ=" +
          deltaPx +
          " expected " +
          (collapsedStart - wideStart) +
          " (= " +
          collapsedStart +
          " − " +
          wideStart +
          ")"
      );
    if (
      css.includes("background: var(--dsw-alias-bg-base)") &&
      css.includes("background-color var(--ds-transition-duration-slow)")
    ) {
      ok(
        "collapsed rail ground transitions to conversation surface (bg-base; expanded restores host tint)"
      );
    } else fail("collapsed rail background hand-off missing");
    const currentDeltaRule = css
      .split("\n")
      .find((l) => l.includes(SIDEBAR_CURRENT_ROOT) && l.includes("--cx-rail-delta:"));
    if (
      currentDeltaRule &&
      new RegExp("--cx-rail-delta:\\s*" + (6 + 48 + 36 + 4 - 82) + "px").test(currentDeltaRule) &&
      currentDeltaRule.includes(SIDEBAR_CURRENT_ROOT)
    ) {
      ok(
        "new-prefix npm host overrides rail δ=12px (measured wide 82 → collapsed 94) without dropping legacy δ=30px"
      );
    } else
      fail(
        "new-prefix rail δ override missing or wrong: " + String(currentDeltaRule).slice(0, 240)
      );
    if (
      css.includes("@media (prefers-reduced-motion: reduce)") &&
      css.includes("transition: none !important; animation: none !important;")
    )
      ok("reduced-motion: rail settle/rise disabled (host parity)");
    else fail("reduced-motion handling missing for rail animations");
    // 组合陷阱回归锁（2026-11-28）：rail 门控以 html 开头，任何 `html[...] &`
    // 前缀都会展开成 html… html… 永不匹配；平台范围只允许结构等价锁定
    const badComp = css
      .split("\n")
      .find((l) => l.includes("html[data-platform") && l.includes("&"));
    if (!badComp)
      ok(
        "rail sheet has no html-prefixed composition (html-rooted gate trap, v1.10.1 regression lock)"
      );
    else
      fail("html-prefixed composition inside rail sheet (never matches): " + badComp.slice(0, 120));
    if (
      css.includes(S.railMark + " { display: inline-flex; }") &&
      css.includes(S.panelIcon + " { display: none; }")
    ) {
      ok(
        "rail-top whale keeps logo semantics (no hover morph; expand icon lives in the chrome band)"
      );
    } else fail("whale/logo face rules missing");
    const nestedBare = css
      .split("\n")
      .filter(
        (l) =>
          new RegExp(escapeRegExp(selectorMarker(S.root))).test(l) &&
          !l.includes("&") &&
          !l.includes(":has(> " + S.scrollRegion) &&
          !l.trim().startsWith("/*")
      );
    if (nestedBare.length === 0)
      ok("no duplicated scope selector outside the single gate (nesting contract)");
    else fail("scope selector duplicated outside gate: " + nestedBare[0].slice(0, 120));
    // 悬停限定：::after 内容只能悬停出现
    const afterRules = css
      .split("\n")
      .filter((l) => l.includes("::after") && l.includes("content"));
    const unscopedAfter = afterRules.filter((l) => !l.includes(":hover"));
    if (unscopedAfter.length === 0)
      ok("chip labels are hover-scoped (no always-on ::after content)");
    else fail("always-on ::after content found: " + unscopedAfter[0]);
    const labelHide = css
      .split("\n")
      .some((l) => l.includes(A.label) && l.includes("display: none") && !l.includes("hover"));
    if (labelHide) ok("account name hidden by default (hover reveals)");
    else fail("account label default-hide rule missing");
    // F2 回归锁：轨不得另铺底色（统一地表）
    if (!css.includes("color-mix(in srgb, var(--dsw-specific-sidebar-fill), #000"))
      ok("rail band keeps unified surface (no opaque color-mix band)");
    else
      fail("rail band color-mix background regressed (F2: must stay unified with window surface)");
  } else fail("rail stylesheet missing");

  // ---- composer CSS ----
  const compCss = (composerSheets[0] || {}).textContent || "";
  for (const marker of [
    "ns-resize",
    "background-image: linear-gradient(90deg",
    "background-size: " + HANDLE.width + "px 4px",
    "background-position: var(--cx-handle-pos, center) 4px",
    "transparent 0",
    "20%",
    "80%",
    "transparent 100%",
    "--cx-handle-color",
    "color-mix(in srgb, var(--dsw-alias-label-tertiary) 40%, transparent)",
    OWN.hot,
    OWN.dragging,
    "min(40vh, 480px)",
    selectorMarker(P.scroll),
    selectorMarker(P.input),
    P.card + ":has(",
    "3 * (24px",
  ]) {
    if (!compCss.includes(marker)) fail("composer CSS missing marker: " + marker);
  }
  // 渐变把手回归锁（2026-12-03）：旧 padding + background-clip 布点会实渲直角，
  // 且拖动品牌色曾走 background-color——两者都不得回归。
  if (!compCss.includes("background-clip: content-box"))
    ok(
      "composer grabber: no padding/background-clip layout (taper gradient replaces it, no hard-edge regression)"
    );
  else fail("composer grabber regressed to padding + background-clip layout (hard-edge pill)");
  if (!compCss.includes('dragging"::before { background-color'))
    ok("composer grabber drag highlight switches --cx-handle-color only (geometry untouched)");
  else fail("grabber drag highlight writes background-color again (paints whole strip)");
  if (compCss.includes("resize: vertical"))
    fail("native corner grip must be removed (top-edge drag replaces it)");
  ok(
    "composer CSS: 3-line default, " +
      HANDLE.width +
      "x4 tapered grabber (" +
      HANDLE.taper +
      " ramps) hidden until hover, min(40vh,480px) cap"
  );
  // 同源契约（2026-12-03）：CSS 几何必须由 HANDLE 常量生成，行为 JS 用同一
  // 常量做跟随钳制——两处各自硬编码宽度就会漂移（旧的 56/64 之争）。
  const resizeSrc = readFileSync(`${PKG_DIR}/src/features/composer-resize.js`, "utf8");
  if (
    resizeSrc.includes('from "../styles/composer.js"') &&
    resizeSrc.includes("HANDLE.inset") &&
    resizeSrc.includes("OWN_VARS.handlePos")
  ) {
    ok("grabber follows the pointer: feature consumes HANDLE geometry + writes --cx-handle-pos");
  } else
    fail("grabber follow-pointer wiring missing (HANDLE import / inset clamp / handlePos write)");
  if (resizeSrc.includes("removeProperty(OWN_VARS.handlePos)"))
    ok("grabber position var cleared on leave/dispose (falls back to centered)");
  else fail("handle position var never cleared (stale offset after pointerleave)");
  // CR-2 回归锁：拖拽锁光标不得回到 html + * 全树失效形态
  if (!compCss.includes("html." + OWN.dragging))
    ok("drag cursor lock scoped to card subtree (no html-level whole-tree invalidation)");
  else fail("html-level dragging rule regressed (CR-2: whole-document invalidation)");
  const compGateCount = (
    compCss.match(new RegExp(P.card.replace(/[[\]]/g, "\\$&") + ":has\\(", "g")) || []
  ).length;
  const compLines = compCss
    .split("\n")
    .filter((l) => l.includes(selectorMarker(P.scroll)) || l.includes(selectorMarker(P.input)));
  const bareComp = compLines.filter(
    (l) => !l.includes("&") && !l.includes(P.card + ":has(") && !l.trim().startsWith("/*")
  );
  if (compGateCount === 1 && bareComp.length === 0)
    ok("composer gate declared exactly once (nested rules inherit fail-closed signature)");
  else
    fail(
      `composer gating broken: gateCount=${compGateCount}, bare: ${String(bareComp[0] || "none").slice(0, 120)}`
    );

  // ---- conversation card CSS（v2 柔和边界模型） ----
  const cardCssText = (cardSheets[0] || {}).textContent || "";
  if (cardCssText.includes(F.frame + ":has(> " + F.centerCol + " > " + F.mainPanel + ")"))
    ok(
      "conversation-card gate matches AppFrame structure signature (frame > centerCol > mainPanel)"
    );
  else fail("conversation-card gate missing or wrong: " + cardCssText.slice(0, 160));
  const cardGateCount = (cardCssText.match(new RegExp(escapeRegExp(F.frame), "g")) || []).length;
  const cardBare = cardCssText
    .split("\n")
    .filter(
      (l) =>
        l.includes(selectorMarker(F.frame)) &&
        !l.includes("&") &&
        !l.includes(":has(") &&
        !l.trim().startsWith("/*")
    );
  if (cardGateCount === 1 && cardBare.length === 0)
    ok("conversation-card single-gate nesting contract holds");
  else
    fail(
      `conversation-card gating broken: frame mentions=${cardGateCount}, bare: ${String(cardBare[0] || "none").slice(0, 120)}`
    );
  const padRule = cardCssText
    .split("\n")
    .find((l) => l.includes(F.centerCol) && l.includes("background"));
  if (padRule && !padRule.includes("margin") && !padRule.includes("padding")) {
    ok("card ground: zero outer gutters (flush bleed; 2026-11-27 margin-removal contract)");
  } else fail("card ground gained margin/padding: " + String(padRule).slice(0, 160));
  const bodyRule = cardCssText
    .split("\n")
    .find((l) => l.includes(F.mainPanel) && l.includes("background"));
  if (
    bodyRule &&
    bodyRule.includes("var(--dsw-alias-bg-base)") &&
    bodyRule.includes("border-radius: 16px 0 0 16px")
  ) {
    ok(
      "card body: bg-base fill locked (F4 sticky-mask coupling), sidebar-side corners rounded, rest flush (OS window corners close the outer edges)"
    );
  } else fail("card body rule wrong: " + String(bodyRule).slice(0, 160));
  // 柔和边界契约（2026-11-27 反馈）：卡不得有描边/投影/外边距
  if (
    !cardCssText.includes("border: ") &&
    !cardCssText.includes("box-shadow") &&
    !cardCssText.includes("margin:")
  )
    ok("soft boundaries: no stroke / no shadow / no outer margin on the card");
  else fail("card gained stroke, shadow or margin (soft-boundary + flush contract)");
  if (
    cardCssText.includes("html[data-platform=darwin] & > " + F.centerCol) &&
    cardCssText.includes("--dsw-specific-sidebar-tint")
  )
    ok("darwin corner-arc ground uses sidebar tint glass (ground-material unity)");
  else fail("darwin gutter tint rule missing");
  // 收起态地表统一（2026-11-28 用户反馈"折叠后 sidebar 与会话区有明显色差"）：
  // centerCol 地表收为 bg-base（= 会话卡填充），与侧栏 root 的同一个 token 对齐
  if (
    cardCssText.includes(F.centerCol + " { background: var(--dsw-alias-bg-base); }") &&
    cardCssText.includes(FA.sidebarCollapsed)
  ) {
    ok("collapsed ground unifies to conversation fill (bg-base, same token as the card)");
  } else fail("collapsed ground unification rule missing");
  if (cardCssText.includes("transition: background-color var(--ds-transition-duration-slow)"))
    ok("ground color hand-off is transitioned (no hard cut on collapse/expand)");
  else fail("ground background-color transition missing");
  if (cardCssText.includes("@supports selector(:has(*)) and selector(&)"))
    ok("conversation-card gated on :has() AND CSS-nesting support (arch-6 fail-closed)");
  else fail("conversation-card missing combined @supports gate");

  // ---- sidebar-levels CSS（两级侧栏：图标轨常驻，只收工作区） ----
  const levelsCss = (levelsSheets[0] || {}).textContent || "";
  if (
    levelsCss.includes(
      F.frame + ":not(" + FA.sidebarDrawer + "):has(> " + F.sidebarCol + " " + S.root + ")"
    )
  )
    ok(
      "sidebar-levels gate matches frame > sidebarCol ⊃ sidebar root (drawer excluded, root level relaxed for slot wrappers)"
    );
  else fail("sidebar-levels gate missing or wrong: " + levelsCss.slice(0, 160));
  const levelsGateCount = (levelsCss.match(new RegExp(escapeRegExp(F.frame), "g")) || []).length;
  const levelsBare = levelsCss
    .split("\n")
    .filter(
      (l) =>
        l.includes(selectorMarker(F.frame)) &&
        !l.includes("&") &&
        !l.includes(":has(") &&
        !l.trim().startsWith("/*")
    );
  if (levelsGateCount === 1 && levelsBare.length === 0)
    ok("sidebar-levels single-gate nesting contract holds");
  else
    fail(
      `sidebar-levels gating broken: frame mentions=${levelsGateCount}, bare: ${String(levelsBare[0] || "none").slice(0, 120)}`
    );
  // 组合合法性（2026-11-27 回归锁）：平台条件必须以 `html[...] &` 前缀挂在
  // 不含 html 的门控上——门控自身不得以 html 开头（html… html… 永不匹配）
  const levelsGateLine = levelsCss.split("\n").find((l) => l.includes(":has(> " + F.sidebarCol));
  if (levelsGateLine && !levelsGateLine.trim().startsWith("html"))
    ok("levels gate is frame-rooted (html platform conditions compose via `html[...] &` prefix)");
  else
    fail(
      "levels gate must not start with html (composition trap): " +
        String(levelsGateLine).slice(0, 120)
    );
  const railStayRule = levelsCss
    .split("\n")
    .find((l) => l.includes(F.sidebarCol) && l.includes("visibility: visible"));
  // 层叠契约（2026-08 用户反馈「悬停侧栏图标 tip 被会话列表浮层遮挡」）：
  // 收起态本列任何 z-index 都会成为轨内 tip / 宿主 Tooltip 的层叠上下文，
  // 必须高于 body 级会话浮层（z-index 120）、低于宿主模态（1000+）⇒ 断言 130。
  const railStayZ = Number((railStayRule || "").match(/z-index:\s*(\d+)/)?.[1] || 0);
  if (railStayRule && railStayRule.includes("transform: none") && railStayZ === 130) {
    ok(
      "collapsed reinterpretation: icon rail stays mounted over the canvas (host whole-column hide overridden)"
    );
  } else fail("collapsed rail-stay rule wrong: " + String(railStayRule).slice(0, 160));
  // 闪烁回归锁（2026-11-29 用户反馈「展开时图标先消失再出现」）：列宽不得
  // 只钉在收起态——展开瞬间规则失效 + 轨道过渡从 0 起算 ⇒ 列宽经 0 再涨回
  // 56px，图标被 overflow:hidden 裁掉。必须用全态 min-width ≥ 56px 表达。
  /* 2026-12-09：轨道宽度变量化后基线是 var(--cx-rail-w, 56px)，回退值仍是 56px；
     断言同时接受字面值与变量形式，但严格禁止「按状态钉死 width」的写法。 */
  const RAIL_W = "var(--cx-rail-w, 56px)";
  const railMinRule = levelsCss
    .split("\n")
    .find(
      (l) =>
        l.includes(F.sidebarCol) &&
        (l.includes("min-width: " + RAIL_W) || l.includes("min-width: 56px"))
    );
  const pinnedWidth = levelsCss
    .split("\n")
    .filter((l) => /(?<!min-)width: (?:56px|var\(--cx-rail-w, 56px\))/.test(l));
  if (railMinRule && !railMinRule.includes(FA.sidebarCollapsed) && pinnedWidth.length === 0) {
    ok(
      "rail column keeps min-width 56px in every state (expand no longer squeezes it through 0 → no icon blink)"
    );
  } else {
    fail(
      "rail column width still state-pinned (expand squeeze / icon blink regression): " +
        String(pinnedWidth[0] || railMinRule || "min-width rule missing").slice(0, 160)
    );
  }
  if (
    (levelsCss.includes("padding-left: " + RAIL_W) || levelsCss.includes("padding-left: 56px")) &&
    levelsCss.includes("html[data-platform=darwin] &")
  )
    ok(
      "darwin collapsed: conversation clears the rail width via var(--cx-rail-w, 56px) (flush, no gutter)"
    );
  else fail("darwin collapsed rail-clearance padding missing");
  // 动画连续性契约（2026-11-28）：让位 padding 过渡必须同时声明在展开态基准规则
  // 里（展开方向 after 状态才有过渡可跑），root 宽度/底色过渡镜像宿主拖拽豁免
  if (
    levelsCss.includes(
      "html[data-platform=darwin] & > " +
        F.centerCol +
        " { transition: padding-left var(--ds-transition-duration-slow)"
    )
  ) {
    ok(
      "rail clearance padding is transitioned in the expanded baseline rule (expand direction has an after-state transition)"
    );
  } else fail("expanded-state padding transition missing (expand would snap)");
  if (
    levelsCss.includes(
      F.sidebarCol + " " + S.root + " { transition: width var(--ds-transition-duration-slow)"
    ) &&
    levelsCss.includes(":not([data-dragging])")
  ) {
    ok("rail root width + ground transitions mirror host animating gate (drag stays instant)");
  } else fail("rail root width/ground transition missing on the animating path");
  if (
    levelsCss.includes("@media (prefers-reduced-motion: reduce)") &&
    levelsCss.includes("transition: none !important")
  )
    ok("reduced-motion: rail clearance/ground transitions disabled");
  else fail("reduced-motion handling missing for rail clearance/ground transitions");
  // 窗口 chrome 档契约（2026-11-28）：折叠开关=宿主原生座（放大图标右侧、
  // 灯心中线 y24 对齐），座内 New Session 隐藏、全屏隐藏座、让位带保留
  if (levelsCss.includes(F.leadingSeat + " { top: 10px; }"))
    ok(
      "band opener midline-aligned with traffic lights (28px control top:10px = centre y24, lights y18..30)"
    );
  else fail("band opener midline override missing");
  if (levelsCss.includes(L.iconButton + ":not(" + L.opener + ") { display: none; }"))
    ok("chrome band keeps only the reopen control (new-session lives in the rail chip)");
  else fail("seat new-session hide missing");
  if (
    levelsCss.includes("[data-fullscreen]") &&
    levelsCss.includes(F.leadingSeat + " { display: none; }")
  )
    ok("fullscreen: band seat hidden (no lights; the rail whale-toggle owns expand)");
  else fail("fullscreen seat hide missing");
  if (levelsCss.includes("--dsh-frame-leading-clearance: 80px"))
    ok("leading clearance override kept (80px: conversation title x136 clears band x124)");
  else fail("leading-clearance override missing");
  if (levelsCss.includes("@supports selector(:has(*)) and selector(&)"))
    ok("sidebar-levels gated on :has() AND CSS-nesting support");
  else fail("sidebar-levels missing combined @supports gate");

  // ---- panel-switch CSS（面板 ⇄ 会话 轨道瞬移，2026-11-30 用户反馈） ----
  const panelCss = (panelSheets[0] || {}).textContent || "";
  if (panelCss.includes(F.frame + ":has(> " + F.centerCol + " > " + F.mainPanel + ")"))
    ok("panel-switch gate matches AppFrame structure signature (frame > centerCol > mainPanel)");
  else fail("panel-switch gate missing or wrong: " + panelCss.slice(0, 160));
  const panelGateCount = (panelCss.match(new RegExp(escapeRegExp(F.frame), "g")) || []).length;
  const panelBare = panelCss
    .split("\n")
    .filter(
      (l) =>
        l.includes(selectorMarker(F.frame)) &&
        !l.includes("&") &&
        !l.includes(":has(") &&
        !l.trim().startsWith("/*")
    );
  if (panelGateCount === 1 && panelBare.length === 0)
    ok("panel-switch single-gate nesting contract holds");
  else
    fail(
      `panel-switch gating broken: frame mentions=${panelGateCount}, bare: ${String(panelBare[0] || "none").slice(0, 120)}`
    );
  const settleRule = panelCss.split("\n").find((l) => l.includes("." + OWN.panelSwitch));
  if (settleRule && settleRule.includes("transition: none !important"))
    ok(
      "panel-switch rule kills the track transition (overrides host .frame[data-animating] easing)"
    );
  else
    fail(
      "panel-switch rule missing transition:none !important: " + String(settleRule).slice(0, 160)
    );
  if (panelCss.includes("@supports selector(:has(*)) and selector(&)"))
    ok("panel-switch gated on :has() AND CSS-nesting support (fail-closed)");
  else fail("panel-switch missing combined @supports gate");
  // 回归锁：瞬移窗口必须由面板态属性驱动（不得用常驻 !important 关掉侧栏动画）
  const moduleText = readFileSync(`${PKG_DIR}/src/features/panel-switch.js`, "utf8");
  if (
    moduleText.includes("MAIN_PANEL.globalPanel") &&
    moduleText.includes("attributeFilter") &&
    moduleText.includes("MutationObserver")
  ) {
    ok("panel-switch guard watches the panel-state attribute only (single node, single attribute)");
  } else fail("panel-switch guard is not driven by the panel-state attribute");
  if (!/transition\s*:\s*none/.test(moduleText) && !/style\.transition/.test(moduleText))
    ok("panel-switch writes no global inline transition override (class-scoped only)");
  else fail("panel-switch must not write inline transition overrides");

  // ---- 最近会话浮层 CSS（rail 悬停新会话 → 最近 10 条快速切换，2026-11-30）----
  const flyoutCss = (flyoutSheets[0] || {}).textContent || "";
  // 层叠契约（2026-08 用户反馈「悬停侧栏图标 tip 被会话列表浮层遮挡」）：
  // 浮层挂 body、z-index 120；插件自绘 tip 与收起态侧栏列必须高于它
  // （rail tip 130 / sidebarCol 130），否则 tip 被浮层整块盖住。
  {
    const railCssText = (railSheets[0] || {}).textContent || "";
    const zOf = (text, re) => {
      const m = text.match(re);
      return m ? Number(m[1]) : 0;
    };
    const flyoutZ = zOf(flyoutCss, /\n\s*position: fixed; z-index: (\d+);/);
    const tipZ = zOf(railCssText, /pointer-events: none; z-index: (\d+);/);
    const levelsText = (levelsSheets[0] || {}).textContent || "";
    const colZ = zOf(
      levelsText,
      /visibility: visible; transform: none; overflow: visible; z-index: (\d+);/
    );
    if (flyoutZ === 120 && tipZ > flyoutZ && colZ > flyoutZ) {
      ok(
        "layer contract: rail tips (" +
          tipZ +
          ") and collapsed sidebar column (" +
          colZ +
          ") paint above the session flyout (" +
          flyoutZ +
          ")"
      );
    } else {
      fail("layer contract broken: flyout=" + flyoutZ + " tip=" + tipZ + " collapsedCol=" + colZ);
    }
  }
  for (const marker of [
    FLYOUT.root,
    FLYOUT.row,
    FLYOUT.title,
    FLYOUT.meta,
    FLYOUT.dot,
    FLYOUT.all,
    FLYOUT.empty,
    OWN.flyoutOpen,
    "--cx-flyout-surface",
    "--cx-flyout-border",
    "--cx-flyout-row-hover",
    "--cx-flyout-text",
    "--cx-flyout-dot",
    "min-height: 32px",
    "prefers-reduced-motion",
    FLYOUT.group,
    FLYOUT.groupHead,
    FLYOUT.groupName,
    FLYOUT.groupCount,
  ]) {
    if (!flyoutCss.includes(marker)) fail("session-flyout CSS missing marker: " + marker);
  }
  ok(
    "session-flyout CSS: warm floating card, 32px rows (M3 dense menu item, > WCAG 2.5.8 24px), directory group headers, reduced-motion guard"
  );
  // 目录分组：组间一条发丝分隔（第一组不加），组头 11px 暖灰 + 右对齐计数。
  if (
    flyoutCss.includes(FLYOUT.group + " + " + FLYOUT.group) &&
    flyoutCss.includes("border-top: 1px solid var(--cx-flyout-border)")
  )
    ok(
      "session-flyout separates directory groups with a hairline (first group not preceded by one)"
    );
  else fail("session-flyout must draw a hairline between directory groups");
  // 从「选择器 {」截到对应规则体的第一个 "}"：组名/计数的规则体各 1~2 行。
  const ruleOf = (selector) => {
    const at = flyoutCss.indexOf(selector + " {");
    if (at < 0) return "";
    const end = flyoutCss.indexOf("}", at);
    return end < 0 ? flyoutCss.slice(at) : flyoutCss.slice(at, end);
  };
  const groupNameRule = ruleOf(FLYOUT.groupName);
  const groupCountRule = ruleOf(FLYOUT.groupCount);
  if (
    groupNameRule.includes("font-size: 11px") &&
    groupNameRule.includes("text-overflow: ellipsis")
  )
    ok(
      "session-flyout group label is 11px, single line, ellipsised (long workspace names truncate)"
    );
  else fail("session-flyout group label rule wrong: " + String(groupNameRule).slice(0, 200));
  if (groupCountRule.includes("tabular-nums"))
    ok("session-flyout group count uses tabular-nums (no header jitter as counts change)");
  else
    fail(
      "session-flyout group count must use tabular-nums: " + String(groupCountRule).slice(0, 200)
    );
  // v1.10.9 用户反馈（2026-12-02）：滚动条更细、默认隐藏、指针进入才显；行距收紧。
  // 只走 Chromium 标准属性（Electron 152 ⊃ Chromium 121+），不维护 ::-webkit-scrollbar 死代码。
  // 规则体可能折行（属性分组），把 list 规则起始行起的 3 行拼成一块再断言。
  const flyoutLines = flyoutCss.split("\n");
  const listAt = flyoutLines.findIndex((l) => l.startsWith(FLYOUT.list + " {"));
  const listRule = listAt < 0 ? "" : flyoutLines.slice(listAt, listAt + 3).join(" ");
  if (listRule.includes("scrollbar-width: thin"))
    ok("session-flyout scrollbar is thin (scrollbar-width: thin)");
  else
    fail(
      "session-flyout list must declare scrollbar-width: thin: " + String(listRule).slice(0, 160)
    );
  if (listRule.includes("scrollbar-color: transparent transparent"))
    ok("session-flyout scrollbar is invisible by default (transparent thumb + track)");
  else
    fail(
      "session-flyout scrollbar must be hidden by default (scrollbar-color: transparent transparent)"
    );
  // 槽位：transparent 只改漆色不删占位 ⇒ 溢出时槽位常驻，显隐不抖行宽；
  // 但不得加 scrollbar-gutter: stable（短列表不溢出时白占一条，右缩进偏斜）。
  if (!listRule.includes("scrollbar-gutter: stable"))
    ok(
      "session-flyout does not reserve a gutter on short lists (rows stay symmetric; the transparent thumb already holds its slot while overflowing)"
    );
  else
    fail(
      "session-flyout must not set scrollbar-gutter: stable (short lists get an off-centre right inset)"
    );
  if (listRule.includes("gap: 0"))
    ok("session-flyout rows sit flush (32px pitch, tightened from 40px in v1.11.4)");
  else
    fail(
      "session-flyout row gap must be 0 (tightened row rhythm): " + String(listRule).slice(0, 160)
    );
  // 贴右：负右边距吃掉 root 内边距，+等量右内边距补回行位（v1.10.10 用户要求滑块贴边）。
  if (
    listRule.includes("margin-right: calc(var(--cx-flyout-inset) * -1)") &&
    listRule.includes("padding-right: var(--cx-flyout-inset)")
  )
    ok(
      "session-flyout thumb hugs the panel edge (list eats the root inset, rows keep their place)"
    );
  else
    fail(
      "session-flyout list must hug the right edge (negative margin-right + equal padding-right): " +
        String(listRule).slice(0, 200)
    );
  if (
    flyoutCss.includes("--cx-flyout-inset: 6px") &&
    flyoutCss.includes("padding: var(--cx-flyout-inset)")
  )
    ok(
      "session-flyout inset is declared once (root padding + list offset share --cx-flyout-inset)"
    );
  else fail("session-flyout must declare --cx-flyout-inset once and use it for its own padding");
  const revealLine = flyoutLines.find(
    (l) => l.includes(FLYOUT.list + ":hover") && l.includes("scrollbar-color:")
  );
  if (revealLine && revealLine.includes("var(--dsw-alias-scrollbar-bg-l1)"))
    ok("session-flyout scrollbar reveals on list hover/focus with the warm grey thumb token");
  else
    fail(
      "session-flyout must reveal the scrollbar on list hover/focus: " +
        String(revealLine).slice(0, 160)
    );
  if (!flyoutCss.includes("::-webkit-scrollbar"))
    ok("session-flyout keeps a single scrollbar contract (no shadowed ::-webkit-* rules)");
  else
    fail(
      "session-flyout must not mix ::-webkit-scrollbar with standard scrollbar props (dead code in Chromium 121+)"
    );
  // 运行态指示器（v1.10.11 用户需求）：运行中＝brand 蓝脉冲，结束未打开＝成功绿常亮。
  // 颜色直接复用宿主语义 token（随主题/暗色自动走），尺寸 6px 与宿主 status dots 同档。
  for (const marker of [
    FLYOUT.status,
    FLYOUT.statusDot,
    FLYOUT.statusStateAttr,
    "cx-flyout-pulse",
    "--dsw-alias-state-business-primary",
    "--dsw-alias-state-success-primary",
  ]) {
    if (!flyoutCss.includes(marker)) fail("session-flyout status CSS missing marker: " + marker);
  }
  const runningDot = flyoutCss
    .split("\n")
    .find(
      (l) => l.includes(FLYOUT.statusDot) && l.includes("running") && l.includes("background:")
    );
  if (
    runningDot &&
    runningDot.includes("--dsw-alias-state-business-primary") &&
    runningDot.includes("animation: cx-flyout-pulse")
  )
    ok("session-flyout running session shows a pulsing brand dot (6px, animation cx-flyout-pulse)");
  else fail("session-flyout running dot rule wrong: " + String(runningDot).slice(0, 180));
  const doneDot = flyoutCss
    .split("\n")
    .find((l) => l.includes(FLYOUT.statusDot) && l.includes("done") && l.includes("background:"));
  if (
    doneDot &&
    doneDot.includes("--dsw-alias-state-success-primary") &&
    !doneDot.includes("animation")
  )
    ok("session-flyout finished-but-unopened session shows a static success dot (no animation)");
  else fail("session-flyout done dot rule wrong: " + String(doneDot).slice(0, 180));
  const statusSlot = flyoutCss.split("\n").find((l) => l.startsWith(FLYOUT.status + " {"));
  if (statusSlot && statusSlot.includes("width: 10px"))
    ok("session-flyout reserves a fixed status slot (time/title never shift when a state appears)");
  else
    fail(
      "session-flyout status slot must be a fixed 10px box: " + String(statusSlot).slice(0, 140)
    );
  const dotBase = flyoutCss.split("\n").find((l) => l.startsWith(FLYOUT.statusDot + " {"));
  if (dotBase && dotBase.includes("visibility: hidden") && dotBase.includes("width: 6px"))
    ok("session-flyout status dot is 6px and hidden until it has a state");
  else fail("session-flyout status dot base rule wrong: " + String(dotBase).slice(0, 140));
  const reduceBlock = flyoutCss.slice(flyoutCss.indexOf("@media (prefers-reduced-motion: reduce)"));
  if (reduceBlock.includes(FLYOUT.statusDot + " { animation: none !important; }"))
    ok("session-flyout status pulse honours prefers-reduced-motion");
  else fail("session-flyout status pulse must be disabled under prefers-reduced-motion");
  // 单层浮层契约：打开期间撤掉宿主 Tooltip（宿主对新会话按钮带 500ms Tooltip）
  const layerLine = flyoutCss
    .split("\n")
    .find((l) => l.includes("body." + OWN.flyoutOpen) && l.includes('[role="tooltip"]'));
  if (layerLine && layerLine.includes("display: none !important"))
    ok(
      "session-flyout suppresses the host Tooltip while open (single floating layer, host 500ms tooltip)"
    );
  else
    fail(
      "session-flyout must hide host [role=tooltip] while open: " + String(layerLine).slice(0, 140)
    );
  // 定位契约：fixed 浮层（不受侧栏滚动/裁剪影响）
  if (flyoutCss.includes("position: fixed") && flyoutCss.includes("z-index: 120"))
    ok("session-flyout is viewport-fixed above rail chrome (z-index 120)");
  else fail("session-flyout must be position: fixed with a z-index above the rail");

  // ---- 最近会话浮层行为（源码断言：只读服务 + 只用一个 rect + 无全局 class churn） ----
  const flyoutModule = readFileSync(`${PKG_DIR}/src/features/session-flyout.js`, "utf8");
  for (const marker of [
    "sessions",
    "workspaces",
    "uiWorkspace",
    "layout",
    "openSession",
    "archivedSessionIds",
    "CONVERSATION as C",
    "C.root",
    "C.sessionAttr",
    "formatRelativeTime",
    "pickRecentSessions",
    "MAX_ROWS = 10",
    "Escape",
    "ArrowDown",
    "uiSession",
    "sessionStatus",
    "completionUnread",
    "lookupStatus",
    "statusesBound",
    "statusStateAttr",
  ]) {
    if (!flyoutModule.includes(marker)) fail("session-flyout JS missing marker: " + marker);
  }
  ok(
    "session-flyout JS: reads host services only (sessions/workspaces/uiWorkspace/layout/uiSession), 10-row cap, keyboard nav"
  );
  // 运行态订阅：uiSession.sessionStatus 订阅必须和 sessions.list 一样在关闭时释放
  if (
    flyoutModule.includes("source.subscribe(paint)") &&
    flyoutModule.includes("state.stops.push(stop)")
  )
    ok(
      "session-flyout subscribes to uiSession.sessionStatus and releases it through the same stop list"
    );
  else fail("session-flyout must subscribe to uiSession.sessionStatus on the shared stop list");
  if (
    flyoutModule.includes("entry.running === true") &&
    flyoutModule.includes("entry.completed === true")
  )
    ok("session-flyout rows render the running/completed indicator (running wins, host parity)");
  else fail("session-flyout rows must render running/completed states");
  if (flyoutModule.includes("document.documentElement.classList"))
    fail("session-flyout must not churn documentElement classes");
  else ok("session-flyout keeps body-level class only (no documentElement churn)");
  // 无资源泄漏契约：订阅/观察器在 close/dispose 中释放
  if (flyoutModule.includes("disconnect()") && flyoutModule.includes("removeEventListener"))
    ok("session-flyout releases observer + listeners on dispose");
  else fail("session-flyout teardown incomplete (observer/listener release)");
  // 滚动归因契约（2026-12 用户裁定）：会话正文滚动不得关闭浮层；只有能移动
  // 锚点的滚动才收起（fixed 浮层锚点没动就无需重排，故不引入第二次布局读）。
  const scrollBody = flyoutModule.slice(
    flyoutModule.indexOf("const onScroll ="),
    flyoutModule.indexOf('doc.addEventListener("scroll"')
  );
  if (
    scrollBody.includes("scrollMovesAnchor(target, state.button)") &&
    scrollBody.includes("close()") &&
    !scrollBody.includes("scheduleReposition")
  )
    ok(
      "session-flyout scroll handler gates on the scroll source: unrelated (content-area) scroll keeps the flyout open"
    );
  else
    fail(
      "session-flyout onScroll must gate on scrollMovesAnchor before closing (content-area scroll must not close it): " +
        scrollBody.slice(0, 240)
    );
  for (const marker of [
    "groupRecentSessions",
    "directoryNameOf",
    "buildGroup",
    "copy.ungrouped",
    "workspaceSnapshot",
  ]) {
    if (!flyoutModule.includes(marker))
      fail("session-flyout JS missing directory-grouping marker: " + marker);
  }
  ok(
    "session-flyout JS: groups rows by session directory (workspace snapshot authoritative, cwd fallback)"
  );
  if (flyoutModule.includes("for (const group of groups) fragment.appendChild(buildGroup(group))"))
    ok(
      "session-flyout renders one DOM group per directory (MAX_ROWS still counts session rows only)"
    );
  else fail("session-flyout must render grouped rows through buildGroup");
  if (flyoutModule.includes("export function scrollMovesAnchor"))
    ok("session-flyout exports the pure scroll-attribution predicate (unit-tested)");
  else fail("session-flyout must export scrollMovesAnchor for unit testing");
  // 导航调用契约（1.15.7 回归锁）：宿主 openSession / toggleSidebar 依赖 this，
  // 抽成局部常量再裸调用会抛 TypeError，被外层 catch 降级成「浮层关了、会话没切」。
  // 只允许经 invokeOn 以「保留接收者」的方式调用。
  {
    const navCalls = [
      'invokeOn(service("uiWorkspace"), "openSession", id)',
      'invokeOn(layout, "toggleSidebar")',
    ];
    const missing = navCalls.filter((call) => !flyoutModule.includes(call));
    // 只禁「抽成局部常量再裸调用」这一种写法；`typeof prop(x, "m") === "function"`
    // 的可用性门控不持有方法引用，允许存在。
    const detached = [
      'const open = prop(uiWorkspace, "openSession")',
      'const toggle = prop(layout, "toggleSidebar")',
    ].filter((pattern) => flyoutModule.includes(pattern));
    if (missing.length === 0 && detached.length === 0)
      ok(
        "session-flyout navigates through invokeOn (receiver preserved: openSession / toggleSidebar are this-dependent)"
      );
    else
      fail(
        "session-flyout navigation must go through invokeOn" +
          (missing.length ? " — missing: " + missing.join(", ") : "") +
          (detached.length ? " — detached method extraction: " + detached.join(", ") : "")
      );
    if (flyoutModule.includes("export function invokeOn"))
      ok("session-flyout exports invokeOn for unit testing (receiver-preserving invocation)");
    else fail("session-flyout must export invokeOn");
    if (flyoutModule.includes("FLYOUT_DIAG.activateError"))
      ok(
        "session-flyout records navigation failures in FLYOUT_DIAG.activateError (no silent death)"
      );
    else fail("session-flyout must record navigation errors in FLYOUT_DIAG.activateError");
  }

  // ---- 浮层 token 契约（v1.10.8 用户反馈"悬浮 tips 白字白底不可见"）----
  {
    const T = capturedTokens || {};
    const label = T["--dsw-alias-tooltip-label"];
    // 宿主两种主题都把 tooltip label 定为冷白（neutral-bluish-00），靠深底读出；
    // 插件把 dark 的 tooltip 底暖化成近白（#F5F1E8），必须同时接管 label，
    // 否则深色主题下白字白底 = 完全不可见。
    const labelOk =
      label !== undefined &&
      typeof label.light === "string" &&
      typeof label.dark === "string" &&
      label.dark !== "#FFFFFF";
    if (labelOk)
      ok(
        `tooltip label overridden for the warm near-white ground (light ${label.light} / dark ${label.dark})`
      );
    else
      fail(
        "--dsw-alias-tooltip-label missing (host cold-white label on warm near-white tooltip = invisible)"
      );
    if (labelOk) {
      for (const mode of ["light", "dark"]) {
        const ground = T["--dsw-alias-tooltip-bg"];
        const ratio = ground === undefined ? 0 : contrast(label[mode], ground[mode]);
        if (ratio < 4.5) fail(`tooltip label contrast ${mode} = ${ratio.toFixed(2)}:1 (< 4.5)`);
      }
    }
    let flyoutTokenBad = 0;
    for (const key of [
      "--cx-flyout-surface",
      "--cx-flyout-border",
      "--cx-flyout-row-hover",
      "--cx-flyout-text",
      "--cx-flyout-text-dim",
      "--cx-flyout-accent",
      "--cx-flyout-dot",
    ]) {
      const value = T[key];
      if (
        value === undefined ||
        typeof value.light !== "string" ||
        typeof value.dark !== "string"
      ) {
        flyoutTokenBad++;
        console.log("  missing flyout token:", key);
      }
    }
    if (flyoutTokenBad === 0)
      ok("flyout surface/text/hover/accent/dot tokens defined for both palettes");
    else fail(`${flyoutTokenBad} flyout token(s) missing`);
  }

  for (const sheet of [railSheets[0], composerSheets[0]]) {
    const t = (sheet || {}).textContent || "";
    if (t.includes("@supports selector(:has(*)) and selector(&)"))
      ok("gated stylesheet probes both :has() and nesting support");
    else fail("gated stylesheet missing combined @supports probe (arch-6)");
  }

  // ---- B 档 JS：拖拽记忆 + 双击复位（源码行为断言） ----
  const src = clientSrc;
  for (const marker of [
    STORAGE_KEYS.composerHeight,
    "pointerdown",
    "setPointerCapture",
    "dblclick",
    "localStorage",
    "MutationObserver",
    "requestAnimationFrame",
  ]) {
    if (!src.includes(marker)) fail("composer resize JS missing marker: " + marker);
  }
  ok("composer drag-memory JS present (top-edge drag, persist + double-click reset)");
  // CR-5 / 动态下限契约（2026-11-27）：
  //  ① 高度键按槽位实例化（多分屏互不覆盖），槽位键前缀必须在契约表登记；
  //  ② 下限读宿主 --dsh-content-font-size 派生（与 CSS calc 同源），
  //     且**不得**用 getComputedStyle 换取（下方面板预算仍为 0）。
  for (const marker of [
    STORAGE_KEYS.composerHeightSlot,
    VARS.contentFontSize,
    "heightKeyFor",
    "contentFontDelta",
    "minHeight",
  ]) {
    if (!src.includes(marker)) fail("composer CR-5 / dynamic-floor marker missing: " + marker);
  }
  ok(
    "composer JS: per-slot height key + dynamic floor from --dsh-content-font-size (no computed-style read)"
  );
  // 性能契约（2026-11 卡顿走查定稿 + 2026-11-26 会诊 CR-3 扩展）：
  // 强制布局 API 全部计数封顶——rect 只允许探针 1 处；clientHeight 仅起手/
  // 收尾 2 处；getComputedStyle / offset* / scrollHeight 一律为 0（新增布局
  // 读必须先过性能走查再放行计数）。
  const count = (re) => (src.match(re) || []).length;
  // 例外：自检探针（features/selfcheck.js）是**一次性测量工具**——挂载后 /
  // 收起切态 / resize 去抖 180ms 各读一遍，不是逐帧路径；它的布局读按模块
  // banner 从计数中剔除（下方另有「探针自身必须去抖、不挂 scroll」的正面断言）。
  const srcHotPath = (() => {
    const start = src.indexOf("// src/features/selfcheck.js");
    if (start === -1) return src;
    const next = src.indexOf("\n// src/", start + 10);
    return src.slice(0, start) + (next === -1 ? "" : src.slice(next));
  })();
  const countHot = (re) => (srcHotPath.match(re) || []).length;
  const layoutCounts = {
    getBoundingClientRect: countHot(/getBoundingClientRect/g),
    clientHeight: countHot(/clientHeight/g),
    getComputedStyle: countHot(/getComputedStyle/g),
    offsetTop: countHot(/offsetTop/g),
    offsetHeight: countHot(/offsetHeight/g),
    scrollHeight: countHot(/scrollHeight/g),
  };
  // getBoundingClientRect 预算 2：① composer 探针 1 处；②最近会话浮层打开时
  // 锚点定位 1 处（仅用户悬停/焦点手势时触发，非逐帧）。
  const layoutBudget = {
    getBoundingClientRect: 2,
    clientHeight: 2,
    getComputedStyle: 0,
    offsetTop: 0,
    offsetHeight: 0,
    scrollHeight: 0,
  };
  let layoutBad = 0;
  for (const [api, budget] of Object.entries(layoutBudget)) {
    if (layoutCounts[api] > budget) {
      layoutBad++;
      console.log(`  layout read over budget: ${api}=${layoutCounts[api]} > ${budget}`);
    }
  }
  if (layoutBad === 0) ok("forced-layout API budgets held: " + JSON.stringify(layoutCounts));
  else fail(`${layoutBad} forced-layout API(s) over budget (per-event reflow risk)`);
  // 探针被剔除出热路径预算的前提必须成立：去抖、不挂 scroll、结果落已登记属性。
  {
    const start = src.indexOf("// src/features/selfcheck.js");
    const end = start === -1 ? -1 : src.indexOf("\n// src/", start + 10);
    const probe = start === -1 ? "" : src.slice(start, end === -1 ? undefined : end);
    const problems = [];
    if (probe === "") problems.push("probe module missing from bundle");
    if (probe !== "" && !probe.includes("DEBOUNCE_MS")) problems.push("not debounced");
    if (probe.includes('addEventListener("scroll"')) problems.push("listens to scroll");
    if (probe !== "" && !probe.includes("OWN_ATTRS.selfcheck"))
      problems.push("result not written to the registered attribute");
    if (problems.length === 0)
      ok("selfcheck probe stays off the hot path (debounced, no scroll listener, registered attr)");
    else fail("selfcheck probe contract broken: " + problems.join("; "));
  }
  if (src.includes("ResizeObserver") && src.includes('addEventListener("scroll"'))
    ok("probe invalidation sources present (ResizeObserver + capture scroll)");
  else fail("probe invalidation sources missing (ResizeObserver / scroll)");
  if (src.includes("addedNodes") && src.includes("scheduleScan"))
    ok(
      "mutation observer prefilters addedNodes before scanning (bounded subtree query, no full-tree scan)"
    );
  else fail("mutation observer prefilter missing");
  // CR-1 回归锁：卸载门闩必须存在
  if (src.includes("disposed = true") && /if \(disposed\) return/.test(src))
    ok("teardown latch present (queued microtask cannot re-bind after dispose)");
  else fail("disposed latch missing (CR-1: post-dispose re-bind leak possible)");
  // CR-2 回归锁：拖拽态类不得挂回 documentElement
  if (!src.includes("document.documentElement.classList"))
    ok("dragging class stays on card (no documentElement class churn)");
  else fail("documentElement.classList usage regressed (CR-2)");
  // ---- 发布卫生：调试输出白名单（2026-12-15 用户要求：排障期日志不得进发布版）----
  // 全仓 src/ 只允许两处 console：① selfcheck 探针（默认关闭，见其门控测试）
  // ② appearance slot 注入失败（真实错误上报，非调试）。其余一律判定为残留。
  {
    const CONSOLE_ALLOWED = new Set(["src/features/selfcheck.js", "src/settings/register.js"]);
    const walk = (dir) => {
      const out = [];
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) out.push(...walk(path));
        else if (entry.name.endsWith(".js")) out.push(path);
      }
      return out.sort();
    };
    const offenders = [];
    const chatter = [];
    for (const file of walk(join(PKG_DIR, "src"))) {
      const rel = file.slice(PKG_DIR.length + 1);
      const lines = readFileSync(file, "utf8").split("\n");
      lines.forEach((line, index) => {
        const trimmed = line.trim();
        if (trimmed.startsWith("*") || trimmed.startsWith("//") || trimmed.startsWith("/*")) return; // 注释里的提及不算输出
        if (/console\.(log|info|warn|error|debug|table|trace|dir)\s*\(/.test(line)) {
          if (!CONSOLE_ALLOWED.has(rel)) offenders.push(`${rel}:${index + 1}`);
          if (/console\.(log|debug|trace|dir)\s*\(/.test(line)) chatter.push(`${rel}:${index + 1}`);
        }
      });
    }
    if (offenders.length === 0)
      ok("no debug console output outside the allowlist (2 files: gated probe + real error path)");
    else fail("debug console output must not ship: " + offenders.join(", "));
    if (chatter.length === 0)
      ok("no console.log/debug/trace/dir anywhere in src (pure debug chatter)");
    else fail("console.log/debug/trace/dir must not ship: " + chatter.join(", "));
    // 发布包里不得出现源码/测试/产物目录（files 白名单反向核对）
    const shippedFiles =
      JSON.parse(readFileSync(join(PKG_DIR, "package.json"), "utf8")).files || [];
    const leaked = shippedFiles.filter((entry) =>
      /^(src|test|scripts|bench|artifacts|docs|node_modules)\b/.test(entry)
    );
    if (leaked.length === 0) ok("package files whitelist ships no src/test/scripts/artifacts");
    else fail("package files must not include development directories: " + leaked.join(", "));
    // 调试语句黑名单
    const debugStatements = [];
    for (const rel of ["index.js", "client.js"]) {
      const body = readFileSync(join(PKG_DIR, rel), "utf8");
      for (const pattern of [/\bdebugger\b/, /window\.alert\s*\(/, /globalThis\.__cx_debug/]) {
        if (pattern.test(body)) debugStatements.push(`${rel}: ${pattern}`);
      }
    }
    if (debugStatements.length === 0) ok("shipped JS carries no debugger / alert / debug globals");
    else fail("debug statements found in shipped JS: " + debugStatements.join(", "));
  }
  const passiveCount = count(/passive: true/g);
  const downLine = src.split("\n").find((l) => l.includes('addEventListener("pointerdown"'));
  if (passiveCount >= 5 && downLine && !downLine.includes("passive"))
    ok("passive listeners enforced (pointerdown stays non-passive for preventDefault)");
  else
    fail(
      `passive contract broken: count=${passiveCount}, pointerdown line: ${String(downLine).trim().slice(0, 100)}`
    );
  // 取证工具入仓
  try {
    const bench = readFileSync(`${PKG_DIR}/bench/jank-benchmark.html`, "utf8");
    if (
      bench.includes("getBoundingClientRect") &&
      bench.includes("performance.now") &&
      bench.includes("consoleSnippet")
    )
      ok("bench/jank-benchmark.html present with A/B harness + console variant");
    else fail("bench/jank-benchmark.html missing core benchmark markers");
  } catch (e) {
    fail("bench/jank-benchmark.html missing (evidence tooling must ship with the plugin)");
  }
} else fail("ctx.effect not used correctly");

// 6. fail-closed 契约（arch-1/CR-6）：缺 ctx.effect ⇒ 不安装任何资源
{
  const before = createdStyles.length;
  let themeTouched = false;
  const bareCtx = {
    theme: {
      overrideTokens() {
        themeTouched = true;
        return () => {};
      },
    },
    // 无 effect
  };
  try {
    exportsObj.apply(bareCtx);
    if (createdStyles.length === before && !themeTouched)
      ok("fail-closed: no ctx.effect ⇒ nothing installed (no orphan resources)");
    else
      fail(
        `fail-closed broken: styles +${createdStyles.length - before}, themeTouched=${themeTouched}`
      );
  } catch (e) {
    fail("apply without effect must not throw: " + e.message);
  }
}

// 7. 注册链异常隔离（arch-1）：overrideTokens 抛错 ⇒ 已注册样式表全部回滚
{
  const before = createdStyles.length;
  const boomCtx = {
    theme: {
      overrideTokens() {
        throw new Error("boom");
      },
    },
    effect(fn) {
      return fn();
    },
  };
  let threw = false;
  try {
    exportsObj.apply(boomCtx);
  } catch (e) {
    threw = true;
  }
  const newOnes = createdStyles.slice(before);
  const rolledBack = newOnes.length > 0 && newOnes.every((s) => s.removed === true);
  if (threw && rolledBack)
    ok("registration failure rolls back all registered stylesheets (no partial orphan)");
  else
    fail(
      `registration isolation broken: threw=${threw}, styles=${newOnes.length}, rolledBack=${rolledBack}`
    );
}

// 8. 销毁链异常隔离（arch-1）：一个 disposer 抛错不得中断其余释放
{
  const before = createdStyles.length;
  let effectDisposer = null;
  const ctx2 = {
    theme: {
      overrideTokens() {
        return () => {
          throw new Error("dispose boom");
        }; // 故意抛错的 disposer
      },
    },
    effect(fn) {
      effectDisposer = fn();
    },
  };
  exportsObj.apply(ctx2);
  const newOnes = createdStyles.slice(before);
  let threw = false;
  try {
    effectDisposer();
  } catch (e) {
    threw = true;
  }
  const allStylesRemoved = newOnes.every((s) => s.removed === true);
  if (threw && allStylesRemoved)
    ok("dispose chain isolated: throwing disposer collected, all stylesheets still removed");
  else fail(`dispose isolation broken: threw=${threw}, stylesRemoved=${allStylesRemoved}`);
}

// 10. 外观设置注册契约（2026-12-02 需求：插件设置页 + 左下入口 + 自定义 logo）
//  全部走宿主公开 Slot；logo 只在用户设置后占用 brand.mark（清空即释放）。
{
  const before = createdStyles.length;
  const registrations = [];
  const injectedKeys = [];
  const invocations = [];
  const slotsStub = {
    inject(key, callback) {
      injectedKeys.push(key);
      const disposer = callback();
      return typeof disposer === "function" ? disposer : () => {};
    },
    register(options, component) {
      registrations.push({ options, component });
      return () => {};
    },
  };
  // 真实门面：ShortcutsService 不暴露 invoke，命令执行器在其公开字段 registry 上
  const shortcutsStub = {
    registry: {
      commands: new Map([["settings.open", {}]]),
      invoke(id, context) {
        invocations.push({ id, context });
      },
    },
  };
  const fallbacks = [];
  const makeCtx = (overrides = {}) => {
    let cleanup = null;
    const ctx = {
      theme: {
        overrideTokens() {
          return () => {};
        },
      },
      effect(fn) {
        cleanup = fn();
      },
      get(name) {
        if (name === "slots") return slotsStub;
        if (name === "shortcuts")
          return overrides.shortcuts !== undefined ? overrides.shortcuts : shortcutsStub;
        if (name === "pluginNavigation") return overrides.pluginNavigation;
        return undefined;
      },
    };
    return { ctx, run: () => cleanup };
  };

  // (a) 未设置 logo：四个固定注册面存在，brand.mark 不被占用（宿主默认标保留）
  const first = makeCtx();
  exportsObj.apply(first.ctx);
  const ids = registrations.map(
    (entry) => entry.options.name + ":" + (entry.options.id ?? entry.options.key ?? "")
  );
  for (const expected of [
    "settings.section:codex-style",
    "settings.section.icon:codex-style",
    "plugins.bundle.config:@ziyingzhishang/dsh-codex-style",
    "sidebar.footer.action:codex-appearance",
  ]) {
    if (ids.includes(expected)) ok("appearance slot registered: " + expected);
    else fail("missing appearance slot: " + expected + " (got " + ids.join(", ") + ")");
  }
  if (ids.some((id) => id.startsWith("sidebar.brand.mark")))
    fail("brand mark occupied without a logo (host default would be shadowed)");
  else ok("brand mark stays unoccupied until a logo is set");

  const entryRegistration = registrations.find(
    (entry) => entry.options.name === "sidebar.footer.action"
  );
  const entryProps =
    entryRegistration && typeof entryRegistration.options.inject === "function"
      ? entryRegistration.options.inject()
      : {};
  if (typeof entryProps.openSettings === "function") {
    entryProps.openSettings();
    const invocation = invocations.find((item) => item.id === "settings.open");
    if (invocation && invocation.context && invocation.context.modal === null)
      ok(
        "appearance entry executes settings.open through the shortcut registry (command table, modal: null)"
      );
    else fail("appearance entry did not execute settings.open through the shortcut registry");
    if (fallbacks.length === 0) ok("settings command path wins over the plugin-page fallback");
    else fail("fallback ran even though settings.open was available: " + JSON.stringify(fallbacks));
  } else fail("appearance entry inject face missing openSettings");

  const sectionRegistration = registrations.find(
    (entry) => entry.options.name === "settings.section"
  );
  const sectionLabel =
    sectionRegistration && typeof sectionRegistration.options.label === "function"
      ? sectionRegistration.options.label()
      : "";
  if (sectionLabel === "Codex 风格") ok("settings section label resolves localized nav text");
  else fail("settings section label missing/unexpected: " + String(sectionLabel));

  const firstCleanup = first.run();
  if (typeof firstCleanup === "function") firstCleanup();

  // (a2) 命令表不可用（极旧宿主）→ 才回退到插件详情页，且 openBundle 用包名作 key
  {
    const before = registrations.length;
    const fallbackCtx = makeCtx({
      shortcuts: { registry: undefined },
      pluginNavigation: {
        openBundle(name) {
          fallbacks.push(name);
        },
      },
    });
    exportsObj.apply(fallbackCtx.ctx);
    const fallbackEntry = registrations
      .slice(before)
      .find((entry) => entry.options.name === "sidebar.footer.action");
    const fallbackProps =
      fallbackEntry && typeof fallbackEntry.options.inject === "function"
        ? fallbackEntry.options.inject()
        : {};
    if (typeof fallbackProps.openSettings === "function") {
      fallbackProps.openSettings();
      if (fallbacks.length === 1 && fallbacks[0] === "@ziyingzhishang/dsh-codex-style")
        ok("missing settings command falls back to the plugin page with the bundle key");
      else fail("fallback did not open the plugin page: " + JSON.stringify(fallbacks));
    } else fail("fallback entry missing openSettings");
    const fallbackCleanup = fallbackCtx.run();
    if (typeof fallbackCleanup === "function") fallbackCleanup();
    fallbacks.length = 0;
  }

  // (b) 已保存 logo：占用 brand.mark，且字体覆盖写进 appearance layer
  const previousStorage = globalThis.localStorage;
  globalThis.localStorage = {
    getItem(key) {
      if (key !== STORAGE_KEYS.appearance) return null;
      return JSON.stringify({
        v: 1,
        value: {
          logo: { dataUrl: "data:image/png;base64,iVBORw0KGgo=", name: "brand.png" },
          textFont: "Inter, sans-serif",
          codeFont: "",
          textSize: 16,
          codeSize: null,
        },
      });
    },
    setItem() {},
    removeItem() {},
  };
  try {
    const second = makeCtx();
    exportsObj.apply(second.ctx);
    const brandRegistrations = registrations.filter(
      (entry) => entry.options.name === "sidebar.brand.mark"
    );
    const brandPriority = brandRegistrations[0]
      ? brandRegistrations[0].options.priority
      : undefined;
    if (
      brandRegistrations.length === 1 &&
      typeof brandRegistrations[0].component === "function" &&
      typeof brandPriority === "number" &&
      brandPriority < 0
    ) {
      ok(
        "brand mark occupies the single slot exactly once at a shadowing priority (" +
          brandPriority +
          "; official brand is 0)"
      );
    } else {
      fail(
        "brand mark registration count = " +
          brandRegistrations.length +
          ", priority = " +
          String(brandPriority) +
          " (expected 1 at priority < 0)"
      );
    }
    const layerSheet = createdStyles
      .slice(before)
      .filter((sheet) => (sheet.textContent || "").includes("codex-style appearance layer"))
      .pop();
    const layerText = layerSheet ? layerSheet.textContent : "";
    if (
      layerText.includes("--dsh-font-family-text: Inter, sans-serif !important;") &&
      layerText.includes("--dsh-content-font-size: 16px !important;") &&
      !layerText.includes("--dsh-code-font-size")
    ) {
      ok("appearance layer writes only the overridden font/size declarations");
    } else fail("appearance layer declarations unexpected: " + layerText.slice(0, 200));
    const secondCleanup = second.run();
    if (typeof secondCleanup === "function") {
      secondCleanup();
      if (createdStyles.slice(before).every((sheet) => sheet.removed === true))
        ok("appearance resources removed at teardown");
      else fail("appearance teardown left a stylesheet behind");
    } else fail("appearance install returned no cleanup function");
  } finally {
    globalThis.localStorage = previousStorage;
  }
}

// 9. icon.svg basic sanity
const svg = readFileSync(`${PKG_DIR}/icon.svg`, "utf8");
if (svg.includes("<svg") && svg.includes("</svg>") && Buffer.byteLength(svg) < 256 * 1024)
  ok("icon.svg present, well-formed shell, <256KiB");
else fail("icon.svg problem");

console.log(failures === 0 ? "\nALL CHECKS PASSED" : `\n${failures} CHECKS FAILED`);
process.exit(failures === 0 ? 0 : 1);
