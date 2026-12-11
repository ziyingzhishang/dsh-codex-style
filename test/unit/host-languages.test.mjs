/**
 * 宿主语言目录注册单测（纯逻辑，node 直跑，不依赖真实 DOM）。
 * 覆盖：注册参数 / 已存在跳过 / 服务缺失 fail-open / addLanguage 抛错逐项跳过 /
 * 合并注销（含单项 throw 隔离）。stub 语义对齐宿主 dsh-client-locale rc.5 产物。
 */
import { installHostLanguages } from "../../src/host-languages.js";

let failures = 0;
const check = (cond, msg) => {
  if (cond) console.log("ok:", msg);
  else {
    failures++;
    console.error("FAIL:", msg);
  }
};

/**
 * 宿主 locale 服务 stub：目录 + addLanguage（重复注册 throw，成功返回 undo）。
 * state.throwFirstUndo 让首个 undo 抛错（验证合并注销的异常隔离）。
 */
function makeLocaleStub(initialIds = ["zh", "en"]) {
  const catalog = new Map(
    initialIds.map((id) => [id, Object.freeze({ id, label: id, fallback: "en" })])
  );
  const state = { throwFirstUndo: false, firstUndoThrew: false };
  return {
    catalog,
    state,
    getSnapshot: () => ({ active: "zh", locales: [...catalog.values()], revision: 0 }),
    addLanguage(input) {
      if (catalog.has(input.id)) throw new Error(`locale "${input.id}" is already registered`);
      const entry = Object.freeze({ ...input });
      catalog.set(entry.id, entry);
      return () => {
        if (state.throwFirstUndo && !state.firstUndoThrew) {
          state.firstUndoThrew = true;
          throw new Error("undo boom");
        }
        if (catalog.get(entry.id) !== entry) return;
        catalog.delete(entry.id);
      };
    },
  };
}

// ---------- 1. 正常注册：两项繁中进目录，参数正确 ----------
{
  const locale = makeLocaleStub();
  const dispose = installHostLanguages({ get: () => locale });
  check(
    locale.catalog.has("zh-HK") && locale.catalog.has("zh-TW"),
    "both zh-HK and zh-TW registered"
  );
  const zhHk = locale.catalog.get("zh-HK");
  const zhTw = locale.catalog.get("zh-TW");
  check(zhHk.fallback === "zh" && zhHk.label.length > 0, "zh-HK fallback zh, non-empty label");
  check(zhTw.fallback === "zh" && zhTw.label.length > 0, "zh-TW fallback zh, non-empty label");
  check(typeof dispose === "function", "combined disposer returned");
  dispose();
  check(!locale.catalog.has("zh-HK") && !locale.catalog.has("zh-TW"), "dispose unregisters both");
  check(locale.catalog.has("zh") && locale.catalog.has("en"), "dispose keeps builtin locales");
}

// ---------- 2. 幂等防御：目录已含 zh-HK 时只注册缺失项 ----------
{
  const locale = makeLocaleStub(["zh", "en", "zh-HK"]);
  const dispose = installHostLanguages({ get: () => locale });
  check(locale.catalog.has("zh-TW"), "missing id still registered");
  check(locale.state.firstUndoThrew === false, "no undo ran yet");
  dispose();
  check(locale.catalog.has("zh-HK"), "pre-existing entry untouched by dispose");
}

// ---------- 3. 服务缺失 / 形状不符：fail-open，绝不抛错 ----------
{
  let threw = false;
  try {
    check(installHostLanguages(undefined) === undefined, "undefined ctx → no-op");
    check(installHostLanguages({}) === undefined, "ctx without get → no-op");
    check(
      installHostLanguages({ get: () => undefined }) === undefined,
      "missing locale service → no-op"
    );
    check(
      installHostLanguages({ get: () => ({ getSnapshot: () => ({}) }) }) === undefined,
      "service without addLanguage → no-op"
    );
    check(
      installHostLanguages({
        get: () => {
          throw new Error("boom");
        },
      }) === undefined,
      "ctx.get throwing → no-op"
    );
  } catch (_error) {
    threw = true;
  }
  check(!threw, "fail-open: no throw on missing/malformed service");
}

// ---------- 4. addLanguage 抛错：逐项跳过，成功项的注销仍可用 ----------
{
  const locale = makeLocaleStub();
  const original = locale.addLanguage.bind(locale);
  const attempts = [];
  locale.addLanguage = (input) => {
    attempts.push(input.id);
    if (input.id === "zh-TW") throw new Error("simulated host rejection");
    return original(input);
  };
  const dispose = installHostLanguages({ get: () => locale });
  check(
    attempts.length === 2 && attempts[0] === "zh-HK" && attempts[1] === "zh-TW",
    "both attempted despite rejection"
  );
  check(locale.catalog.has("zh-HK") && !locale.catalog.has("zh-TW"), "only success kept");
  check(typeof dispose === "function", "disposer returned for partial success");
  dispose();
  check(!locale.catalog.has("zh-HK"), "partial success unregisters");
}

// ---------- 5. 重复注册 throw（快照不可查时的兜底路径）：不抛、不误注销 ----------
{
  const locale = makeLocaleStub(["zh", "en", "zh-HK", "zh-TW"]);
  // 快照查不到目录（registeredIds 得空集）→ addLanguage 对两项都 throw
  locale.getSnapshot = () => ({ active: "zh", revision: 0 });
  let threw = false;
  let dispose;
  try {
    dispose = installHostLanguages({ get: () => locale });
  } catch (_error) {
    threw = true;
  }
  check(!threw, "already-registered throws are swallowed");
  check(dispose === undefined, "nothing to undo when all registrations skipped");
  check(locale.catalog.has("zh-HK") && locale.catalog.has("zh-TW"), "existing entries intact");
}

// ---------- 6. 注销链异常隔离：单项 undo throw 不中断其余，最终统一抛出 ----------
{
  const locale = makeLocaleStub();
  const dispose = installHostLanguages({ get: () => locale });
  locale.state.throwFirstUndo = true;
  let threw = false;
  let causeCount = 0;
  try {
    dispose();
  } catch (error) {
    threw = true;
    causeCount = error.cause?.length ?? 0;
  }
  check(threw, "combined disposer rethrows after isolating");
  check(causeCount === 1, "cause carries the isolated error");
  check(!locale.catalog.has("zh-TW"), "second undo still released despite first throwing");
  check(locale.catalog.has("zh-HK"), "failed undo leaves its entry in place");
}

if (failures > 0) {
  console.error(`\n${failures} HOST-LANGUAGE CHECKS FAILED`);
  process.exit(1);
}
console.log("\nALL HOST-LANGUAGE CHECKS PASSED");
