/* ==========================================================================
 * 样张（设置页实时预览卡）联动契约单测（无 DOM 依赖）。
 *
 * 背景：样张是真机设置的手工复刻，真机上生效的 --dsh-content-font-size /
 * --dsw-radius-* / body[data-cx-ts] 它一个都不消费，几何值写死 px，于是改字号、
 * 圆角、时间戳时样张不动 —— 用户看到的就是「宽窗下实时预览不渲染」。
 * 本测覆盖两层：
 *   1) model.previewStyle 的刻度映射（默认档必须零变量 = 像素基线不变）；
 *   2) 样式层/组件层真的消费了这些变量（防「只算不用」的假绑定）。
 * 运行：node test/unit/preview-binding.test.mjs
 * ========================================================================== */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  APPEARANCE_DEFAULTS,
  previewStyle,
  PREVIEW_MEASURE,
  RAIL_SPECS,
  RADIUS_SCALES,
} from "../../src/settings/model.js";

let failures = 0;
const check = (label, condition, detail = "") => {
  if (condition) console.log("ok:", label);
  else {
    failures++;
    console.log("FAIL:", label, detail ? "— " + detail : "");
  }
};
const at = (patch) => ({ ...APPEARANCE_DEFAULTS, ...patch });
const px = (value) => parseFloat(value);

// ---------- 1. 默认档：零变量（像素基线不放宽） ----------
{
  const vars = previewStyle(APPEARANCE_DEFAULTS);
  check("defaults emit no preview vars", Object.keys(vars).length === 0, JSON.stringify(vars));
  check(
    "explicit host-fallback sizes still emit nothing",
    Object.keys(previewStyle(at({ textSize: 14, codeSize: 11 }))).length === 0
  );
}

// ---------- 2. 字号 / 代码字号：按宿主 fallback 等比 ----------
{
  const vars = previewStyle(at({ textSize: 18 }));
  check(
    "textSize 18 → scale 1.286",
    vars["--cx-pv-text-scale"] === String(Math.round((18 / 14) * 1000) / 1000),
    vars["--cx-pv-text-scale"]
  );
  const code = previewStyle(at({ codeSize: 16 }));
  check(
    "codeSize 16 → scale 1.455",
    code["--cx-pv-code-scale"] === String(Math.round((16 / 11) * 1000) / 1000),
    code["--cx-pv-code-scale"]
  );
  check("textSize does not leak into code scale", code["--cx-pv-text-scale"] === undefined);
}

// ---------- 3. 行距 / 列宽 ----------
{
  check(
    "lineHeight relaxed → 1.7",
    previewStyle(at({ lineHeight: "relaxed" }))["--cx-pv-line-height"] === "1.7"
  );
  check(
    "lineHeight compact → 1.45",
    previewStyle(at({ lineHeight: "compact" }))["--cx-pv-line-height"] === "1.45"
  );
  check(
    "lineHeight standard → no var",
    previewStyle(at({ lineHeight: "standard" }))["--cx-pv-line-height"] === undefined
  );
  check("width narrow → 76%", previewStyle(at({ width: "narrow" }))["--cx-pv-measure"] === "76%");
  check("width wide → 96%", previewStyle(at({ width: "wide" }))["--cx-pv-measure"] === "96%");
  check(
    "width auto → no var",
    previewStyle(at({ width: "auto" }))["--cx-pv-measure"] === undefined
  );
  check(
    "PREVIEW_MEASURE covers every width id",
    PREVIEW_MEASURE.auto === null && PREVIEW_MEASURE.narrow && PREVIEW_MEASURE.wide
  );
}

// ---------- 4. 圆角：与宿主 md 刻度同比例 ----------
{
  const sharp = previewStyle(at({ radius: "sharp" }));
  check(
    "radius sharp scales by md 6/12",
    px(sharp["--cx-pv-radius-msg"]) === 4.5 && px(sharp["--cx-pv-radius-lg"]) === 5.5,
    JSON.stringify(sharp)
  );
  check(
    "radius sharp covers all four sample radii",
    ["--cx-pv-radius-lg", "--cx-pv-radius-msg", "--cx-pv-radius-md", "--cx-pv-radius-sm"].every(
      (k) => k in sharp
    )
  );
  const soft = previewStyle(at({ radius: "soft" }));
  const expect = (9 * RADIUS_SCALES.soft.md) / 12;
  check(
    "radius soft follows the same curve",
    Math.abs(px(soft["--cx-pv-radius-msg"]) - expect) < 1e-9,
    soft["--cx-pv-radius-msg"]
  );
  check(
    "radius standard → no vars",
    Object.keys(previewStyle(at({ radius: "standard" }))).length === 0
  );
}

// ---------- 5. 图标轨宽度（46px 基线等比） ----------
{
  const wide = previewStyle(at({ rail: "wide" }));
  check(
    "rail wide → 46 * 64/56",
    px(wide["--cx-pv-rail-w"]) ===
      Math.round(((46 * RAIL_SPECS.wide) / RAIL_SPECS.standard) * 10) / 10,
    wide["--cx-pv-rail-w"]
  );
  const compact = previewStyle(at({ rail: "compact" }));
  check(
    "rail compact → narrower than baseline",
    px(compact["--cx-pv-rail-w"]) < 46,
    compact["--cx-pv-rail-w"]
  );
  check(
    "rail standard → no var (46px baseline)",
    previewStyle(at({ rail: "standard" }))["--cx-pv-rail-w"] === undefined
  );
}

// ---------- 6. 数据页：时间戳 / 摘要 ----------
{
  const ts = previewStyle(at({ ts: true }));
  check(
    "ts on → secondary colour + half-step bigger",
    ts["--cx-pv-ts-color"].includes("label-secondary") && ts["--cx-pv-ts-size"] === "9.5px",
    JSON.stringify(ts)
  );
  check(
    "ts off → no vars (tertiary 8.5px baseline)",
    previewStyle(at({ ts: false }))["--cx-pv-ts-color"] === undefined
  );
  check(
    "digest is a render switch, not a CSS var",
    previewStyle(at({ digest: true }))["--cx-pv-digest"] === undefined
  );
}

// ---------- 7. 消费端真的接上了（防假绑定） ----------
{
  const css = readFileSync(
    join(import.meta.dirname, "../../src/styles/appearance-panel.js"),
    "utf8"
  );
  const ui = readFileSync(join(import.meta.dirname, "../../src/settings/ui.js"), "utf8");
  const consumed = [
    "--cx-pv-text-scale",
    "--cx-pv-code-scale",
    "--cx-pv-line-height",
    "--cx-pv-measure",
    "--cx-pv-radius-lg",
    "--cx-pv-radius-msg",
    "--cx-pv-radius-md",
    "--cx-pv-radius-sm",
    "--cx-pv-rail-w",
    "--cx-pv-ts-color",
    "--cx-pv-ts-size",
  ];
  check(
    "every preview var is consumed with a fallback",
    consumed.every((v) => css.includes("var(" + v + ",")),
    consumed.filter((v) => !css.includes("var(" + v + ",")).join(",")
  );
  check("preview window receives the mapping", ui.includes("style: previewStyle(values)"));
  check(
    "digest row is gated by the setting",
    ui.includes("values.digest") && ui.includes("cx-settings-preview-digest")
  );
  /* 窄容器断点块：从 @container(720px) 到下一个区块注释之间的源码片段 */
  const narrowStart = css.indexOf("@container (max-width: 720px)");
  const narrowEnd = css.indexOf("/* ---- 预览折叠按钮", narrowStart);
  const narrowBlock =
    narrowStart >= 0 && narrowEnd > narrowStart ? css.slice(narrowStart, narrowEnd) : "";
  check(
    "narrow container drops the 520px min-height",
    narrowBlock.includes(".cx-settings-split-main {") && narrowBlock.includes("min-height: 0;")
  );
  check(
    "narrow container hides the preview card",
    narrowBlock.includes(".cx-settings-split-preview {") && narrowBlock.includes("display: none;")
  );
}

console.log(failures === 0 ? "ALL PREVIEW BINDING CHECKS PASSED" : `${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
