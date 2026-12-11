/**
 * i18n 核心单测（纯逻辑，node 直跑，不依赖真实 DOM）。
 * 覆盖：localeKey 归一 / detectLocale 检测链 / makeTranslate 插值与回落 /
 * 各词典 zh/en 键集与 FONT_PRESETS 双语形态一致性。
 */
import { detectLocale, localeKey, makeTranslate } from "../../src/i18n.js";
import { COPY } from "../../src/settings/copy.js";
import { FLYOUT_COPY } from "../../src/features/session-flyout.js";
import { FONT_PRESETS } from "../../src/settings/model.js";

let failures = 0;
const ok = (msg) => console.log("ok:", msg);
const eq = (actual, expected, msg) => {
  const a = JSON.stringify(actual);
  const b = JSON.stringify(expected);
  if (a === b) ok(msg);
  else {
    failures++;
    console.log("FAIL:", msg, "\n  actual:  ", a, "\n  expected:", b);
  }
};
const check = (msg, cond) => {
  if (cond) ok(msg);
  else {
    failures++;
    console.log("FAIL:", msg);
  }
};

// ---------- 1. localeKey 归一 ----------
eq(localeKey("en"), "en", "localeKey en");
eq(localeKey("en-US"), "en", "localeKey en-US");
eq(localeKey("en-GB"), "en", "localeKey en-GB");
eq(localeKey("zh"), "zh", "localeKey zh");
eq(localeKey("zh-TW"), "zh", "localeKey zh-TW");
eq(localeKey(undefined), "zh", "localeKey undefined falls back to zh");
eq(localeKey(42), "zh", "localeKey non-string falls back to zh");

// ---------- 2. detectLocale 检测链 ----------
eq(
  detectLocale({ getSnapshot: () => ({ active: "en-US" }) }),
  "en-US",
  "locale service snapshot wins"
);
eq(detectLocale({ getLocale: () => ({ active: "zh-CN" }) }), "zh-CN", "getLocale fallback shape");
const savedDoc = globalThis.document;
globalThis.document = { documentElement: { lang: "zh-CN" } };
eq(
  detectLocale({
    getSnapshot: () => {
      throw new Error("boom");
    },
  }),
  "zh-CN",
  "throwing locale service falls back to document lang"
);
eq(detectLocale(undefined), "zh-CN", "no service reads document lang");
globalThis.document = { documentElement: {} };
eq(detectLocale(undefined), "zh-CN", "missing document lang falls back to zh-CN");
delete globalThis.document;
if (savedDoc !== undefined) globalThis.document = savedDoc;
eq(detectLocale(undefined), "zh-CN", "bare environment falls back to zh-CN");

// ---------- 3. makeTranslate 插值与回落 ----------
const DICT = { zh: { a: "中文{v}", b: "仅中文" }, en: { a: "EN {v}" } };
globalThis.document = { documentElement: { lang: "en" } };
const tEn = makeTranslate(undefined, DICT);
eq(tEn("a", { v: 1 }), "EN 1", "en interpolation");
eq(tEn("b"), "仅中文", "missing en key falls back to zh");
eq(tEn("zzz"), "zzz", "unknown key returns the key itself");
eq(tEn("a", {}), "EN {v}", "missing param keeps placeholder");
globalThis.document = { documentElement: { lang: "zh-CN" } };
const tZh = makeTranslate(undefined, DICT);
eq(tZh("a", { v: "X" }), "中文X", "zh interpolation");
eq(tZh("b"), "仅中文", "zh direct lookup");
const tSvc = makeTranslate({ getSnapshot: () => ({ active: "en-US" }) }, DICT);
eq(tSvc("a", { v: 2 }), "EN 2", "locale service overrides document lang");
delete globalThis.document;
if (savedDoc !== undefined) globalThis.document = savedDoc;
eq(makeTranslate(undefined, DICT)("b"), "仅中文", "bare environment uses zh dictionary");

// ---------- 4. 词典一致性 ----------
const sameKeys = (x, y) => Object.keys(x).sort().join(",") === Object.keys(y).sort().join(",");
check("COPY zh/en key sets match", sameKeys(COPY.zh, COPY.en));
check("FLYOUT_COPY zh/en key sets match", sameKeys(FLYOUT_COPY.zh, FLYOUT_COPY.en));
const presets = [...FONT_PRESETS.text, ...FONT_PRESETS.code];
check(
  "FONT_PRESETS labels carry {zh,en} bilingual shape",
  presets.every(
    (p) =>
      p.label &&
      typeof p.label === "object" &&
      typeof p.label.zh === "string" &&
      p.label.zh.length > 0 &&
      typeof p.label.en === "string" &&
      p.label.en.length > 0
  )
);
check(
  "FONT_PRESETS have no leftover top-level en field",
  presets.every((p) => p.en === undefined)
);

if (failures > 0) {
  console.error(`\n${failures} I18N CHECKS FAILED`);
  process.exit(1);
}
console.log("\nALL I18N CHECKS PASSED");
