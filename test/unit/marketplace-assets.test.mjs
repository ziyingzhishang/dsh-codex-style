/**
 * 市场资产门禁：
 *   node test/unit/marketplace-assets.test.mjs
 *
 * 锁住 dsh-market / awesome-dsh-plugin 收录所依赖的仓库资产：
 *   - screenshots.json 是根目录可解析的 1–8 条相对路径列表，不能跳出仓库；
 *   - 每条路径都真实存在、文件头可读出尺寸，首图为 16:10 主题封面；
 *   - settings.png 不作为首图；
 *   - assets/icon-512.png 与 assets/icon-180.png 是真实可读的 RGBA PNG。
 *
 * 同时锁住本次 P0 更新的市场 metadata（description / author / keywords），
 * 防止后续重构 package.json 时又退回缺少检索词的旧描述。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

let failures = 0;
const check = (label, cond) => {
  if (cond) console.log("ok:", label);
  else {
    failures++;
    console.error("FAIL:", label);
  }
};

/** 从真实文件头读取格式与像素尺寸；拒绝只凭扩展名或文件存在就放行。 */
function readImageInfo(file) {
  let bytes;
  try {
    bytes = fs.readFileSync(file);
  } catch {
    return null;
  }
  if (bytes.length >= 26 && bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return {
      format: "png",
      width: bytes.readUInt32BE(16),
      height: bytes.readUInt32BE(20),
      colorType: bytes[25],
    };
  }
  const signature = bytes.toString("ascii", 0, 6);
  if (bytes.length >= 10 && (signature === "GIF87a" || signature === "GIF89a")) {
    return { format: "gif", width: bytes.readUInt16LE(6), height: bytes.readUInt16LE(8) };
  }
  return null;
}

// ---------- 1. screenshots.json 的路径与顺序契约 ----------

let entries = null;
try {
  entries = JSON.parse(fs.readFileSync(path.join(ROOT, "screenshots.json"), "utf8"));
} catch (error) {
  console.error("FAIL: screenshots.json is missing or invalid JSON:", error.message);
  failures++;
}

if (entries !== null) {
  check("screenshots.json is an array", Array.isArray(entries));
}

if (Array.isArray(entries)) {
  check("screenshots.json has 1–8 entries", entries.length >= 1 && entries.length <= 8);
  check("screenshots.json currently ships the four curated screenshots", entries.length === 4);
  check(
    "all screenshot entries are strings",
    entries.every((entry) => typeof entry === "string" && entry.trim().length > 0)
  );
  check(
    "all screenshot paths are relative (no leading slash)",
    entries.every((entry) => !entry.startsWith("/") && !/^[a-z]+:/i.test(entry))
  );
  check(
    "no screenshot path traverses outside the repository",
    entries.every((entry) => !entry.split(/[\\/]+/).includes(".."))
  );
  check(
    "all screenshot paths stay under docs/assets/en/",
    entries.every((entry) => entry.startsWith("docs/assets/en/"))
  );
  check("screenshot paths are unique", new Set(entries).size === entries.length);
  check(
    "settings.png is not the first (cover) screenshot",
    entries[0] !== "docs/assets/en/settings.png"
  );

  const allowedExtensions = new Set([".png", ".gif"]);
  for (const entry of entries) {
    const file = path.join(ROOT, entry);
    const info = readImageInfo(file);
    check(`${entry} exists and has a readable PNG/GIF header`, info !== null);
    check(
      `${entry} uses a marketplace-supported image extension`,
      allowedExtensions.has(path.extname(entry).toLowerCase())
    );
    if (info) {
      check(`${entry} has positive pixel dimensions`, info.width > 0 && info.height > 0);
    }
  }

  const first = readImageInfo(path.join(ROOT, String(entries[0])));
  check("first screenshot is readable", first !== null);
  if (first) {
    const ratio = first.width / first.height;
    check(
      `first screenshot is 16:10 within 1% (got ${first.width}×${first.height})`,
      Math.abs(ratio - 1.6) <= 0.016
    );
  }

  const settings = readImageInfo(path.join(ROOT, "docs/assets/en/settings.png"));
  check("settings.png is readable", settings !== null);
  if (settings) {
    check(
      `settings.png is the retaken 1920×1200 16:10 screenshot (got ${settings.width}×${settings.height})`,
      settings.width === 1920 &&
        settings.height === 1200 &&
        Math.abs(settings.width / settings.height - 1.6) <= 0.016
    );
  }
}

// ---------- 2. raster 图标：格式、尺寸、透明通道 ----------

const iconSpecs = [
  { rel: "assets/icon-512.png", width: 512, height: 512 },
  { rel: "assets/icon-180.png", width: 180, height: 180 },
];
for (const spec of iconSpecs) {
  const info = readImageInfo(path.join(ROOT, spec.rel));
  check(
    `${spec.rel} is a ${spec.width}×${spec.height} PNG`,
    info !== null &&
      info.format === "png" &&
      info.width === spec.width &&
      info.height === spec.height
  );
  check(`${spec.rel} is RGBA with an alpha channel`, info !== null && info.colorType === 6);
}

// ---------- 3. 市场 metadata（description / author / keywords） ----------

let pkg = null;
try {
  pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
} catch (error) {
  console.error("FAIL: package.json is unreadable:", error.message);
  failures++;
}

if (pkg) {
  check("package.json has author ziyingzhishang", pkg.author === "ziyingzhishang");
  check(
    "description leads with what the plugin is and fits the 240-char market budget",
    typeof pkg.description === "string" &&
      pkg.description.startsWith("Codex-style theme and appearance settings") &&
      pkg.description.length <= 240
  );
  const requiredKeywords = [
    "dsh-plugin",
    "dsh-theme",
    "deepseek-harness",
    "theme",
    "codex-style",
    "appearance",
    "icon-rail",
    "customization",
  ];
  const keywords = new Set(Array.isArray(pkg.keywords) ? pkg.keywords : []);
  for (const keyword of requiredKeywords) {
    check(`keywords include "${keyword}"`, keywords.has(keyword));
  }
}

if (failures > 0) {
  console.error(`\n${failures} MARKETPLACE ASSET CHECK(S) FAILED`);
  process.exit(1);
}
console.log("\nALL MARKETPLACE ASSET CHECKS PASSED");
