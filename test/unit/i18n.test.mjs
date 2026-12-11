/**
 * i18n 核心单测（纯逻辑，node 直跑，不依赖真实 DOM）。
 * 覆盖：localeKey 四键归一 / detectLocale 检测链 / 覆盖注册表与 resolveKey
 * 合流 / makeTranslate 插值与回落（含覆盖生效）/ 各词典四语键集一致性。
 */
import {
  detectLocale,
  localeKey,
  makeTranslate,
  resolveKey,
  setLocaleOverride,
  getLocaleOverride,
} from "../../src/i18n.js";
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

// ---------- 1. localeKey 四键归一 ----------
eq(localeKey("en"), "en", "localeKey en");
eq(localeKey("en-US"), "en", "localeKey en-US");
eq(localeKey("en-GB"), "en", "localeKey en-GB");
eq(localeKey("zh"), "zh", "localeKey zh");
eq(localeKey("zh-CN"), "zh", "localeKey zh-CN");
eq(localeKey("zh-HK"), "zh-HK", "localeKey zh-HK");
eq(localeKey("zh-Hant"), "zh-TW", "localeKey zh-Hant → zh-TW");
eq(localeKey("zh-TW"), "zh-TW", "localeKey zh-TW");
eq(localeKey("zh-MO"), "zh-TW", "localeKey zh-MO → zh-TW（繁体归 zh-TW）");
eq(localeKey("fr"), "en", "localeKey unknown locale falls back to en（宿主残余回落哲学）");
eq(localeKey("ja"), "en", "localeKey ja falls back to en");
eq(localeKey("de"), "en", "localeKey de falls back to en");
eq(localeKey(undefined), "en", "localeKey undefined falls back to en");
eq(localeKey(42), "en", "localeKey non-string falls back to en");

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

// ---------- 3. 覆盖注册表与 resolveKey 合流 ----------
eq(getLocaleOverride(), "", "override registry starts empty");
setLocaleOverride("zh-HK");
eq(getLocaleOverride(), "zh-HK", "setLocaleOverride stores the key");
setLocaleOverride(42);
eq(getLocaleOverride(), "", "non-string override clears to follow-host");
eq(resolveKey("en-US"), "en", "resolveKey without override follows host locale");
setLocaleOverride("zh-TW");
eq(resolveKey("en-US"), "zh-TW", "resolveKey override beats host locale");
eq(resolveKey("en-US", "en"), "en", "explicit override argument wins");
eq(resolveKey("en-US", ""), "en", "empty explicit override falls back to host");
setLocaleOverride("");

// ---------- 4. makeTranslate 插值、回落与覆盖 ----------
const DICT = {
  zh: { a: "中文{v}", b: "仅中文" },
  en: { a: "EN {v}" },
  "zh-HK": { a: "繁港{v}" },
  "zh-TW": { b: "僅中文" },
};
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

/* 覆盖生效：宿主是 zh-CN，覆盖 zh-HK 后走繁港词典；清除后回落宿主。 */
setLocaleOverride("zh-HK");
const tOver = makeTranslate(undefined, DICT);
eq(tOver("a", { v: 3 }), "繁港3", "override selects zh-HK dictionary");
eq(tOver("b"), "仅中文", "zh-HK missing key falls back to zh");
setLocaleOverride("");
eq(makeTranslate(undefined, DICT)("a", { v: 4 }), "中文4", "cleared override follows host again");

// ---------- 5. 词典四语一致性 ----------
const LANGS = ["zh", "en", "zh-HK", "zh-TW"];
const sameKeys = (x, y) => Object.keys(x).sort().join(",") === Object.keys(y).sort().join(",");
for (const lang of LANGS) {
  check(`COPY ${lang} key set matches zh`, sameKeys(COPY[lang], COPY.zh));
  check(`FLYOUT_COPY ${lang} key set matches zh`, sameKeys(FLYOUT_COPY[lang], FLYOUT_COPY.zh));
}
/* 词典值不得为空（函数型键跳过）——防止「补了键忘了填词」。 */
for (const lang of LANGS) {
  const empty = Object.entries(COPY[lang]).filter(
    ([, value]) => typeof value === "string" && value.length === 0
  );
  check(`COPY ${lang} has no empty string values`, empty.length === 0);
}
const presets = [...FONT_PRESETS.text, ...FONT_PRESETS.code];
check(
  "FONT_PRESETS labels carry all four language keys",
  presets.every(
    (p) =>
      p.label &&
      typeof p.label === "object" &&
      LANGS.every((lang) => typeof p.label[lang] === "string" && p.label[lang].length > 0)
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
