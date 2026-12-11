/* ==========================================================================
 * 外观设置数据层单测（无 DOM 依赖）。
 * 覆盖：归一（字体注入/字号越界/logo 伪造）、覆盖层 CSS 生成、存储读写与
 * 损坏回落、配额失败的 storageError 语义、文件类型/大小校验。
 * 运行：node test/unit/appearance-settings.test.mjs
 * ========================================================================== */
import {
  APPEARANCE_DEFAULTS,
  APPEARANCE_VERSION,
  SIZE_SPECS,
  FONT_PRESETS,
  LOGO_LIMITS,
  TYPOGRAPHY_PRESETS,
  WIDTH_IDS,
  normalizeFont,
  normalizeSize,
  normalizeLogo,
  normalizeAppearance,
  sameAppearance,
  appearanceLayerCss,
  createAppearanceStore,
  safeStorage,
  matchTypographyPreset,
  typographyPresetPatch,
} from "../../src/settings/model.js";
import { validateLogoFile, LOGO_ERRORS } from "../../src/settings/files.js";
import { COPY, makeTranslate } from "../../src/settings/copy.js";

let failures = 0;
const check = (label, condition, detail = "") => {
  if (condition) {
    console.log("ok:", label);
  } else {
    failures++;
    console.log("FAIL:", label, detail ? "— " + detail : "");
  }
};

/** 内存版 Storage。 */
const memoryStorage = (initial = {}) => {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => {
      map.set(key, String(value));
    },
    removeItem: (key) => {
      map.delete(key);
    },
    dump: () => Object.fromEntries(map),
  };
};

// ---------- 归一 ----------
check(
  "defaults are frozen and follow the host",
  Object.isFrozen(APPEARANCE_DEFAULTS) &&
    APPEARANCE_DEFAULTS.textFont === "" &&
    APPEARANCE_DEFAULTS.textSize === null
);
check("normalize(empty) == defaults", sameAppearance(normalizeAppearance({}), APPEARANCE_DEFAULTS));

check(
  "font value trims and collapses whitespace",
  normalizeFont("  Inter,   sans-serif  ") === "Inter, sans-serif"
);
check(
  "font value with declaration-breaking chars is rejected",
  normalizeFont("Inter; color: red") === "" &&
    normalizeFont("a{}b") === "" &&
    normalizeFont("a\\b") === ""
);
check("font value with url() is rejected", normalizeFont("url(https://evil)") === "");
check("font value is capped at 300 chars", normalizeFont("a".repeat(500)).length === 300);
check(
  "non-string font falls back to empty",
  normalizeFont(42) === "" && normalizeFont(null) === ""
);

check(
  "size accepts integers within the spec (number or numeric string)",
  normalizeSize(14, "text") === 14 && normalizeSize("16", "code") === 16
);
check(
  "size rejects fractions/out-of-range as host default",
  normalizeSize(14.5, "text") === null &&
    normalizeSize(9, "text") === null &&
    normalizeSize(23, "text") === null &&
    normalizeSize(17, "code") === null
);

const validLogo = { dataUrl: "data:image/png;base64,iVBORw0KGgo=", name: " brand.png " };
const normalizedLogo = normalizeLogo(validLogo);
check(
  "valid logo normalized + name trimmed",
  normalizedLogo !== null && normalizedLogo.name === "brand.png"
);
check(
  "non-image logo rejected",
  normalizeLogo({ dataUrl: "javascript:alert(1)", name: "x" }) === null &&
    normalizeLogo({ dataUrl: "data:text/html;base64,AA", name: "x" }) === null
);
check(
  "oversized logo rejected",
  normalizeLogo({
    dataUrl: "data:image/png;base64," + "A".repeat(LOGO_LIMITS.maxDataUrlLength),
    name: "x",
  }) === null
);
check(
  "logo name control chars stripped",
  normalizeLogo({ ...validLogo, name: "a\u0000b\nc" }).name === "abc"
);
check(
  "normalizeAppearance drops unknown fields and keeps valid ones",
  (() => {
    const value = normalizeAppearance({
      textFont: "Inter",
      unknown: 1,
      textSize: 16,
      codeSize: 99,
    });
    return (
      value.textFont === "Inter" &&
      value.textSize === 16 &&
      value.codeSize === null &&
      !("unknown" in value)
    );
  })()
);
check(
  "normalizeAppearance normalizes uiLang (valid kept, invalid/missing → follow-host)",
  normalizeAppearance({}).uiLang === "" &&
    normalizeAppearance({ uiLang: "zh-HK" }).uiLang === "zh-HK" &&
    normalizeAppearance({ uiLang: "zh-TW" }).uiLang === "zh-TW" &&
    normalizeAppearance({ uiLang: "fr-FR" }).uiLang === "" &&
    normalizeAppearance({ uiLang: 42 }).uiLang === ""
);

// ---------- 覆盖层 CSS ----------
const emptyCss = appearanceLayerCss(APPEARANCE_DEFAULTS);
check(
  "empty settings produce a no-op layer",
  emptyCss.includes("codex-style appearance layer") &&
    !emptyCss.includes("body {") &&
    !emptyCss.includes("--dsh-font-family-text") &&
    !emptyCss.includes("--dsh-content-font-size") &&
    !emptyCss.includes("--dsh-chat-user-width")
);
const fullCss = appearanceLayerCss(
  normalizeAppearance({
    textFont: "Inter, sans-serif",
    codeFont: "'SF Mono', monospace",
    textSize: 16,
    codeSize: 13,
  })
);
check(
  "layer writes one !important declaration per override",
  [
    "--dsh-font-family-text: Inter, sans-serif !important;",
    "--dsh-font-family-code: 'SF Mono', monospace !important;",
    "--dsh-content-font-size: 16px !important;",
    "--dsh-code-font-size: 13px !important;",
  ].every((line) => fullCss.includes(line))
);

// ---------- store ----------
const storage = memoryStorage();
const store = createAppearanceStore({ storage });
check(
  "fresh store starts at defaults without storageError",
  sameAppearance(store.getSnapshot().values, APPEARANCE_DEFAULTS) &&
    store.getSnapshot().storageError === false
);

let notified = 0;
const unsubscribe = store.subscribe(() => {
  notified++;
});
store.update({ textFont: "Inter", textSize: 16 });
check(
  "update publishes and persists one versioned JSON record",
  notified === 1 &&
    JSON.parse(storage.dump()["cx-appearance-settings"]).v === APPEARANCE_VERSION &&
    JSON.parse(storage.dump()["cx-appearance-settings"]).value.textFont === "Inter"
);
store.update({ textFont: "Inter", textSize: 16 });
check("identical update does not notify twice", notified === 1);
const adopted = createAppearanceStore({ storage });
check(
  "a new store adopts the persisted record",
  adopted.getSnapshot().values.textFont === "Inter" && adopted.getSnapshot().values.textSize === 16
);
store.update({ textSize: 99 });
check(
  "out-of-range size normalizes back to host default",
  store.getSnapshot().values.textSize === null
);
store.setLogo(validLogo);
check(
  "setLogo persists a normalized logo",
  store.getSnapshot().values.logo?.name === "brand.png" &&
    JSON.parse(storage.dump()["cx-appearance-settings"]).value.logo?.dataUrl === validLogo.dataUrl
);
store.clearLogo();
check("clearLogo drops the record", store.getSnapshot().values.logo === null);
store.reset();
check("reset restores defaults", sameAppearance(store.getSnapshot().values, APPEARANCE_DEFAULTS));
unsubscribe();

// 损坏 JSON / 旧结构回落
const corrupt = createAppearanceStore({
  storage: memoryStorage({ "cx-appearance-settings": "{oops" }),
});
check(
  "corrupt JSON falls back to defaults",
  sameAppearance(corrupt.getSnapshot().values, APPEARANCE_DEFAULTS)
);
const legacy = createAppearanceStore({
  storage: memoryStorage({ "cx-appearance-settings": JSON.stringify({ textFont: "Inter" }) }),
});
check(
  "legacy unversioned record still normalizes",
  legacy.getSnapshot().values.textFont === "Inter"
);

// 配额失败：内存态保留 + storageError 标记 + 后续写入可恢复
let full = true;
const flaky = {
  getItem: () => null,
  setItem: () => {
    if (full) throw new Error("quota");
  },
  removeItem: () => {},
};
const quotaStore = createAppearanceStore({ storage: flaky });
quotaStore.update({ textSize: 16 });
check(
  "quota failure keeps the in-memory value and flags storageError",
  quotaStore.getSnapshot().values.textSize === 16 && quotaStore.getSnapshot().storageError === true
);
full = false;
quotaStore.update({ textSize: 17 });
check(
  "a later successful write clears storageError",
  quotaStore.getSnapshot().storageError === false && quotaStore.getSnapshot().values.textSize === 17
);

check(
  "no storage available → undefined adapter, writes report storageError",
  (() => {
    const storeless = createAppearanceStore({ storage: undefined });
    storeless.update({ textSize: 16 });
    return (
      storeless.getSnapshot().storageError === true &&
      storeless.getSnapshot().values.textSize === 16
    );
  })()
);
check("safeStorage is undefined outside a browser", safeStorage() === undefined);

// ---------- 文件校验 ----------
const file = (name, type, size) => ({ name, type, size });
check(
  "png/jpeg/svg/webp accepted",
  validateLogoFile(file("a.png", "image/png", 1024)) === "image/png" &&
    validateLogoFile(file("a.jpg", "image/jpeg", 1024)) === "image/jpeg" &&
    validateLogoFile(file("a.svg", "image/svg+xml", 1024)) === "image/svg+xml" &&
    validateLogoFile(file("a.webp", "image/webp", 1024)) === "image/webp"
);
check(
  "mime missing but extension known → resolved",
  validateLogoFile(file("a.SVG", "", 10)) === "image/svg+xml"
);
check(
  "unknown type rejected with a code",
  (() => {
    try {
      validateLogoFile(file("a.gif", "image/gif", 10));
      return false;
    } catch (error) {
      return error.message === LOGO_ERRORS.type;
    }
  })()
);
check(
  "oversized file rejected with a code",
  (() => {
    try {
      validateLogoFile(file("a.png", "image/png", LOGO_LIMITS.maxBytes + 1));
      return false;
    } catch (error) {
      return error.message === LOGO_ERRORS.size;
    }
  })()
);

// ---------- 文案 ----------
check(
  "translate interpolates params",
  makeTranslate(undefined)("sizeValue", { px: 16 }) === "16px"
);
check(
  "translate falls back to zh copy for unknown locale",
  makeTranslate(undefined)("nav") === COPY.zh.nav
);
check(
  "zh/en dictionaries cover the same keys",
  (() => {
    const zhKeys = Object.keys(COPY.zh).sort().join(",");
    const enKeys = Object.keys(COPY.en).sort().join(",");
    return zhKeys === enKeys;
  })()
);

// font presets sanity
check(
  "font presets carry concrete stacks",
  FONT_PRESETS.text.every((preset) => preset.value.length > 0) &&
    FONT_PRESETS.code.every((preset) => /mono/i.test(preset.value))
);
check(
  "size specs mirror the host ranges",
  SIZE_SPECS.text.min === 10 &&
    SIZE_SPECS.text.max === 22 &&
    SIZE_SPECS.code.min === 10 &&
    SIZE_SPECS.code.max === 16
);

// ---------- 排版预设（方向 B） ----------

check(
  "typography presets are unique and stay inside the host size range",
  (() => {
    const ids = TYPOGRAPHY_PRESETS.map((preset) => preset.id);
    if (new Set(ids).size !== ids.length) return false;
    return (
      TYPOGRAPHY_PRESETS.every(
        (preset) =>
          preset.textSize === null ||
          (Number.isInteger(preset.textSize) &&
            preset.textSize >= SIZE_SPECS.text.min &&
            preset.textSize <= SIZE_SPECS.text.max)
      ) && TYPOGRAPHY_PRESETS.every((preset) => WIDTH_IDS.includes(preset.width))
    );
  })()
);
check(
  "standard preset clears both overrides",
  (() => {
    const patch = typographyPresetPatch("standard");
    return patch.textSize === null && patch.width === "auto";
  })()
);
check(
  "unknown preset id falls back to standard",
  (() => {
    const patch = typographyPresetPatch("nope");
    return patch.textSize === null && patch.width === "auto";
  })()
);
check(
  "preset patch round-trips through normalizeAppearance",
  (() => {
    return TYPOGRAPHY_PRESETS.every((preset) => {
      const normalized = normalizeAppearance(typographyPresetPatch(preset.id));
      return normalized.textSize === preset.textSize && normalized.width === preset.width;
    });
  })()
);
check(
  "matchTypographyPreset ignores fonts and code size, only size + width + lineHeight",
  (() => {
    const base = normalizeAppearance({ textSize: 15, width: "narrow", lineHeight: "relaxed" });
    const withFont = normalizeAppearance({
      textSize: 15,
      width: "narrow",
      lineHeight: "relaxed",
      textFont: "Inter",
      codeSize: 12,
    });
    return (
      matchTypographyPreset(base) === "comfort" && matchTypographyPreset(withFont) === "comfort"
    );
  })()
);
check(
  "matchTypographyPreset returns null for an off-preset pair",
  (() => {
    return (
      matchTypographyPreset(normalizeAppearance({ textSize: 16, width: "narrow" })) === null &&
      matchTypographyPreset(normalizeAppearance({ textSize: null, width: "wide" })) === null &&
      matchTypographyPreset(
        normalizeAppearance({ textSize: 15, width: "narrow", lineHeight: "standard" })
      ) === null
    );
  })()
);
check(
  "preview defaults open for a brand-new store",
  (() =>
    createAppearanceStore({ storage: memoryStorage() }).getSnapshot().values.previewOpen === true)()
);
check(
  "a legacy record without previewOpen migrates to collapsed",
  (() => {
    const store = createAppearanceStore({
      storage: memoryStorage({ "cx-appearance-settings": JSON.stringify({ textFont: "Inter" }) }),
    });
    return (
      store.getSnapshot().values.previewOpen === false &&
      store.getSnapshot().values.textFont === "Inter"
    );
  })()
);
check(
  "an explicit previewOpen survives reload untouched",
  (() => {
    const store = createAppearanceStore({
      storage: memoryStorage({
        "cx-appearance-settings": JSON.stringify({
          v: APPEARANCE_VERSION,
          value: { previewOpen: false },
        }),
      }),
    });
    return store.getSnapshot().values.previewOpen === false;
  })()
);
check(
  "toggling previewOpen persists and notifies once per change",
  (() => {
    const own = memoryStorage();
    const store = createAppearanceStore({ storage: own });
    let notified = 0;
    store.subscribe(() => {
      notified++;
    });
    store.update({ previewOpen: false });
    const reloaded = createAppearanceStore({ storage: own });
    return notified === 1 && reloaded.getSnapshot().values.previewOpen === false;
  })()
);
check(
  "reset restores previewOpen to the default",
  (() => {
    const store = createAppearanceStore({ storage: memoryStorage() });
    store.update({ previewOpen: false });
    store.reset();
    return store.getSnapshot().values.previewOpen === APPEARANCE_DEFAULTS.previewOpen;
  })()
);
check(
  "every preset is reachable from its own patch",
  (() => {
    return TYPOGRAPHY_PRESETS.every(
      (preset) =>
        matchTypographyPreset(normalizeAppearance(typographyPresetPatch(preset.id))) === preset.id
    );
  })()
);

console.log(
  failures === 0 ? "\nALL SETTINGS CHECKS PASSED" : `\n${failures} SETTINGS CHECKS FAILED`
);
process.exit(failures === 0 ? 0 : 1);
