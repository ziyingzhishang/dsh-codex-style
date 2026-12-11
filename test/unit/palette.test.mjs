/* ==========================================================================
 * 配色引擎 + 新增偏好字段单测（无 DOM 依赖）。
 * 覆盖：OKLCH 往返精度、WCAG 对比度、调色板派生契约（每套 × 明暗）、
 * 强调色色相落点、语义色不变、identity 零回归、native 仅自有 token、
 * 列宽/圆角 CSS 层、导入导出归一。
 * 运行：node test/unit/palette.test.mjs
 * ========================================================================== */
import { TOKENS } from "../../src/theme-tokens.js";
import { contrastRatio, formatHex, fromOklch, parseHex, toOklch } from "../../src/theme/color.js";
import {
  ACCENTS,
  ACCENT_TOKENS,
  CONTRAST_CONTRACT,
  PALETTES,
  buildTokenLayer,
  isDefaultTheme,
} from "../../src/theme/palette.js";
import { installThemeTokens } from "../../src/settings/theme.js";
import { createAppearanceStore } from "../../src/settings/model.js";
import {
  APPEARANCE_DEFAULTS,
  APPEARANCE_VERSION,
  PALETTE_IDS,
  normalizeAppearance,
  appearanceLayerCss,
  parseAppearanceImport,
  serializeAppearance,
} from "../../src/settings/model.js";

let failures = 0;
const check = (label, condition, detail = "") => {
  if (condition) console.log("ok:", label);
  else {
    failures++;
    console.log("FAIL:", label, detail ? "— " + detail : "");
  }
};

// ---------- 色彩数学 ----------
{
  let worst = 0;
  for (const pair of Object.values(TOKENS)) {
    for (const mode of ["light", "dark"]) {
      const lch = toOklch(pair[mode]);
      const back = fromOklch(lch, lch.a);
      const a = parseHex(pair[mode]);
      const b = parseHex(back);
      worst = Math.max(worst, Math.abs(a.r - b.r), Math.abs(a.g - b.g), Math.abs(a.b - b.b));
    }
  }
  check(
    "OKLCH round-trip is lossless for every token (≤1/255)",
    worst <= 1 / 255,
    "worst=" + worst
  );
}
check("contrast(black, white) = 21", Math.abs(contrastRatio("#000000", "#FFFFFF") - 21) < 0.01);
check(
  "contrast is symmetric",
  Math.abs(contrastRatio("#191712", "#F4F2EC") - contrastRatio("#F4F2EC", "#191712")) < 1e-9
);
{
  const half = formatHex({ r: 0, g: 0, b: 0, a: 0.5 });
  check("alpha survives hex round-trip", half === "#00000080", half);
  check(
    "contrast composites translucent colors over the background",
    contrastRatio(half, "#FFFFFF") < contrastRatio("#000000", "#FFFFFF")
  );
}

// ---------- 调色板派生 ----------
{
  const identity = buildTokenLayer({ palette: "paper", accent: "coral", contrast: "standard" });
  const identical = Object.keys(TOKENS).every(
    (name) =>
      identity[name] &&
      identity[name].light === TOKENS[name].light &&
      identity[name].dark === TOKENS[name].dark
  );
  check(
    "default theme equals the verified token set byte-for-byte",
    identical && Object.keys(identity).length === Object.keys(TOKENS).length
  );
  check(
    "isDefaultTheme detects the identity combination",
    isDefaultTheme({ palette: "paper", accent: "coral", contrast: "standard" }) &&
      !isDefaultTheme({ palette: "paper", accent: "coral", contrast: "enhanced" })
  );
}
{
  let pairs = 0;
  const problems = [];
  for (const palette of Object.keys(PALETTES).filter((id) => id !== "native")) {
    for (const accent of Object.keys(ACCENTS)) {
      for (const contrast of ["standard", "enhanced"]) {
        const layer = buildTokenLayer({ palette, accent, contrast });
        for (const [fg, bg, min, role] of CONTRAST_CONTRACT) {
          const need = role === "text" && contrast === "enhanced" ? min + 0.5 : min;
          for (const mode of ["light", "dark"]) {
            pairs++;
            const ratio = contrastRatio(layer[fg][mode], layer[bg][mode]);
            if (ratio < need - 1e-9)
              problems.push(
                `${palette}/${accent}/${contrast}/${mode}: ${fg} = ${ratio.toFixed(2)} < ${need}`
              );
          }
        }
      }
    }
  }
  check(
    `palette contrast contract holds (${pairs} pairs)`,
    problems.length === 0,
    problems.slice(0, 3).join(" | ")
  );
}
{
  /* 强调色色相落点：色相误差 ≤ 3°（OKLCH 旋转是精确的，误差只来自色域钳制）。 */
  const hueOf = (hex) => toOklch(hex).h;
  let worst = 0;
  for (const [id, accent] of Object.entries(ACCENTS)) {
    if (id === "coral") continue;
    const layer = buildTokenLayer({ palette: "paper", accent: id, contrast: "standard" });
    const hex = layer["--dsw-alias-state-business-primary"].light;
    let delta = Math.abs(hueOf(hex) - accent.h);
    if (delta > 180) delta = 360 - delta;
    worst = Math.max(worst, delta);
  }
  check("accent hue lands within 3° of its target", worst <= 3, "worst=" + worst.toFixed(2) + "°");
}
{
  const slate = buildTokenLayer({ palette: "slate", accent: "indigo", contrast: "standard" });
  const semantic = [
    "--dsw-alias-state-error-primary",
    "--dsw-alias-state-success-primary",
    "--dsw-alias-state-warn-secondary",
  ];
  check(
    "semantic colors stay fixed across palettes",
    semantic.every(
      (name) => slate[name].light === TOKENS[name].light && slate[name].dark === TOKENS[name].dark
    )
  );
  check(
    "accent tokens actually move with the accent",
    ACCENT_TOKENS.has("--dsw-alias-link") &&
      slate["--dsw-alias-link"].light !== TOKENS["--dsw-alias-link"].light
  );
}
{
  const native = buildTokenLayer({ palette: "native" });
  const names = Object.keys(native);
  check(
    "native layer contains only plugin --cx-* tokens",
    names.length === 7 && names.every((name) => name.startsWith("--cx-")),
    names.join(",")
  );
}
{
  /* 8 档护眼方案：档位集合、顺序与互异性都不能被静默改动。
     列数按容器宽度在 2/4 之间切，两路都被 8 整除，任一路都不落单卡；
     顺序决定卡片排布，按原型 settings-v4 的「按护眼程度排列」：
     暖纸 → 琥珀纸 → 苔绿 → 薄荷 → 雾蓝 → 石墨 → 靛蓝 → 原生。 */
  const expected = ["paper", "sepia", "sage", "mint", "slate", "graphite", "indigo", "native"];
  check(
    "palette roster is the 8-slot order (2 or 4 cols both close cleanly)",
    JSON.stringify(PALETTE_IDS) === JSON.stringify(expected),
    PALETTE_IDS.join(",")
  );
  check(
    "palette roster matches PALETTES keys exactly",
    JSON.stringify(Object.keys(PALETTES)) === JSON.stringify(expected),
    Object.keys(PALETTES).join(",")
  );
  check(
    "native stays last (it disables the layer, not a color)",
    PALETTE_IDS[PALETTE_IDS.length - 1] === "native"
  );
  /* 每个非 native 档位的浅色 bg 必须两两不同：曾经新增档位漏进 PALETTES 时
     会静默回落成 paper，外观一致但用户以为没生效。 */
  const bgs = new Set();
  for (const id of PALETTE_IDS.filter((x) => x !== "native")) {
    const light = buildTokenLayer({ palette: id, accent: "coral", contrast: "standard" })[
      "--dsw-alias-bg-base"
    ].light;
    bgs.add(light);
  }
  check(
    "every palette derives a distinct light background",
    bgs.size === PALETTE_IDS.length - 1,
    [...bgs].join(",")
  );
}
{
  /* 增强对比：文字 token 的对比度必须不低于标准档。 */
  let regressed = 0;
  for (const palette of ["paper", "graphite", "slate", "sage", "indigo"]) {
    const standard = buildTokenLayer({ palette, accent: "coral", contrast: "standard" });
    const enhanced = buildTokenLayer({ palette, accent: "coral", contrast: "enhanced" });
    for (const mode of ["light", "dark"]) {
      const ratio = (layer) =>
        contrastRatio(
          layer["--dsw-alias-label-tertiary"][mode],
          layer["--dsw-alias-bg-base"][mode]
        );
      if (ratio(enhanced) < ratio(standard) - 1e-9) regressed++;
    }
  }
  check("enhanced contrast never lowers body-text contrast", regressed === 0);
}

// ---------- 新增偏好的 CSS 层 ----------
{
  const css = appearanceLayerCss({
    ...APPEARANCE_DEFAULTS,
    width: "narrow",
    radius: "soft",
  });
  check(
    "narrow width writes --dsh-chat-user-width: 760px",
    css.includes("--dsh-chat-user-width: 760px !important;")
  );
  check(
    "soft radius rewrites all six host radius steps",
    ["xs: 6px", "sm: 10px", "md: 14px", "lg: 20px", "xl: 24px", "panel: 32px"].every((line) =>
      css.includes("--dsw-radius-" + line)
    )
  );
  const sharp = appearanceLayerCss({ ...APPEARANCE_DEFAULTS, radius: "sharp" });
  check(
    "sharp radius rewrites the panel step to 12px",
    sharp.includes("--dsw-radius-panel: 12px !important;")
  );
  const auto = appearanceLayerCss(APPEARANCE_DEFAULTS);
  check(
    "auto width + standard radius write nothing",
    !auto.includes("--dsh-chat-user-width") && !auto.includes("--dsw-radius-")
  );
}

// ---------- 导入 / 导出 ----------
{
  const custom = normalizeAppearance({
    palette: "slate",
    accent: "teal",
    density: "compact",
    width: "wide",
    radius: "sharp",
    motion: "reduced",
    contrast: "enhanced",
    flyoutDots: false,
    grabber: false,
    uiLang: "zh-HK",
  });
  const text = serializeAppearance(custom);
  const parsed = parseAppearanceImport(text);
  check(
    "export → import round-trips every preference",
    parsed.ok === true && JSON.stringify(parsed.values) === JSON.stringify(custom)
  );
  check(
    "export carries the structure version",
    JSON.parse(text).v === APPEARANCE_VERSION && JSON.parse(text).kind === "codex-style/appearance"
  );
  check("bare value object is accepted", parseAppearanceImport(JSON.stringify(custom)).ok === true);
  check(
    "broken JSON is rejected as parse error",
    parseAppearanceImport("{oops").ok === false && parseAppearanceImport("{oops").error === "parse"
  );
  check(
    "array / scalar payloads are rejected as shape errors",
    parseAppearanceImport("[]").ok === false && parseAppearanceImport('"x"').ok === false
  );
  const forged = parseAppearanceImport(
    JSON.stringify({
      palette: "__proto__",
      accent: 42,
      density: "ultra",
      width: "huge",
      radius: {},
      motion: null,
      contrast: "max",
      flyoutDots: "yes",
      grabber: 0,
      textSize: 999,
      textFont: "x".repeat(5000),
    })
  );
  check(
    "forged enums/booleans fall back to defaults",
    forged.ok === true &&
      forged.values.palette === "paper" &&
      forged.values.accent === "coral" &&
      forged.values.density === "comfortable" &&
      forged.values.width === "auto" &&
      forged.values.radius === "standard" &&
      forged.values.motion === "full" &&
      forged.values.contrast === "standard" &&
      forged.values.flyoutDots === true &&
      forged.values.grabber === true &&
      forged.values.textSize === null
  );
}
{
  const slim = normalizeAppearance({ palette: "graphite" });
  check(
    "v1 records adopt v2 defaults without copying host values",
    slim.textFont === "" &&
      slim.textSize === null &&
      slim.density === "comfortable" &&
      slim.flyoutDots === true &&
      slim.grabber === true
  );
}

// ---------- 配色层装配（installThemeTokens） ----------
{
  const memory = () => {
    const map = new Map();
    return {
      getItem: (k) => (map.has(k) ? map.get(k) : null),
      setItem: (k, v) => map.set(k, String(v)),
      removeItem: (k) => map.delete(k),
    };
  };
  const calls = [];
  let disposed = 0;
  const theme = {
    overrideTokens(source, layer) {
      calls.push({ source, layer });
      return () => {
        disposed++;
      };
    },
  };
  const store = createAppearanceStore({ storage: memory() });
  const dispose = installThemeTokens({ theme }, store);
  check(
    "initial install applies exactly one token layer",
    calls.length === 1 && Object.keys(calls[0].layer).length === Object.keys(TOKENS).length
  );
  check(
    "layer is registered under the plugin source id",
    calls[0].source === "@ziyingzhishang/dsh-codex-style",
    calls[0].source
  );

  store.update({ palette: "slate" });
  check(
    "palette change re-registers the layer (hot swap)",
    calls.length === 2 &&
      calls[1].layer["--dsw-alias-bg-base"].light !== TOKENS["--dsw-alias-bg-base"].light
  );
  store.update({ density: "compact" });
  check("non-color change does not re-register the layer", calls.length === 2);

  store.update({ palette: "native" });
  const nativeLayer = calls[2] ? calls[2].layer : {};
  check(
    "native mode swaps in a plugin-only layer (7 --cx-* tokens, no host alias)",
    calls.length === 3 &&
      Object.keys(nativeLayer).length === 7 &&
      Object.keys(nativeLayer).every((k) => k.startsWith("--cx-"))
  );
  check("每一层替换都会释放上一层（host disposer 被调用）", disposed === 2);
  store.update({ palette: "sage" });
  check(
    "switching back from native re-registers the full layer",
    calls.length === 4 && Object.keys(calls[3].layer).length === Object.keys(TOKENS).length
  );
  dispose();
  check("dispose releases the active token layer", disposed === 4);

  const strictCtx = {
    theme: {
      overrideTokens() {
        throw new Error("boom");
      },
    },
  };
  let threw = false;
  try {
    installThemeTokens(strictCtx, createAppearanceStore({ storage: memory() }));
  } catch (_error) {
    threw = true;
  }
  check("install-time rejection propagates (registration chain can roll back)", threw === true);
  const noTheme = installThemeTokens({}, createAppearanceStore({ storage: memory() }));
  check("missing theme service degrades to a no-op disposer", typeof noTheme === "function");
}

if (failures > 0) {
  console.log(`\n${failures} PALETTE CHECKS FAILED`);
  process.exit(1);
}
console.log("ALL PALETTE CHECKS PASSED");
