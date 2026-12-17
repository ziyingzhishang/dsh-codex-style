/**
 * 文档门禁（F-09）：README 默认语言 / 双语切换 / 截图归属 / 版本一致 / 术语真值。
 *
 * 用法：
 *   node scripts/check-docs.mjs [root]     # 缺省检查本仓库根
 *
 * 可编程 API：
 *   validateDocs(root)  -> { ok, errors, assertions, stats }
 *   formatReport(result) -> string
 *
 * 契约（2026-12-17 文档改版后）：
 *   - README.md = 英文默认；README.zh-CN.md = 中文；README.en.md = ≤3 行的兼容 stub；
 *   - 两份 README 各引用 4 张本地截图，分属 docs/assets/en|zh-CN（两目录同名同集合）；
 *   - 版本以 package.json.version 为准，徽章与「current/当前」必须一致，CHANGELOG 有同版本段；
 *   - 英文 README 必须出现 palette.js 的 8 个 label.en 真值，且不含 F-04 旧术语；
 *   - 英文 README 的 Docs 表里，中文文档链接要标 (Chinese)，或表下声明维护者文档为中文。
 *
 * 反假绿：图片 / palette / 语言切换 / Docs 链接的解析结果必须非零；解析不到按失败处理，
 * 而不是「0 处不达标」。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** README 的 4 张截图（两套语言目录同名）。 */
export const EXPECTED_ASSETS = [
  "screenshot-light.png",
  "settings.png",
  "palette-demo.gif",
  "screenshot-dark.png",
];

/**
 * 英文 README 不得再出现的 F-04 旧术语（F-04 验收 grep 的显式清单）。
 * 匹配前会剔除围栏代码块、行内代码与 HTML 注释；`\b` 边界避免误伤 `undefined` / `mossy`。
 * 大小写不敏感：`Crisp` / `Roomy` 这类首字母大写的回潮同样要拦下。
 */
export const DEPRECATED_EN_TERMS = [
  { term: "Amber Paper", pattern: /Amber\s+Paper/gi },
  { term: "Moss", pattern: /\bMoss\b/gi },
  { term: "Palette tab", pattern: /\bPalette\s+tab\b/gi },
  { term: "Palette page", pattern: /\bPalette\s+page\b/gi },
  { term: "roomy", pattern: /\broomy\b/gi },
  { term: "crisp", pattern: /\bcrisp\b/gi },
  { term: "defined", pattern: /\bdefined\b/gi },
  { term: "background temperature", pattern: /\bbackground\s+temperature\b/gi },
];

/** README 顶部允许的外链图片 host（shields.io 徽章）；截图必须走本地相对路径。 */
const BADGE_HOSTS = new Set(["img.shields.io", "shields.io", "badgen.net", "flat.badgen.net"]);

/** 语种阈值：CJK / 拉丁字母计数基于剔除代码块、行内代码、注释后的正文。 */
export const LANGUAGE_LIMITS = {
  en: { minLatin: 300, maxCjk: 20, maxCjkRatio: 0.02, maxIntroCjk: 2 },
  zh: { minCjk: 200, minCjkRatio: 0.3, minIntroCjk: 10 },
};

/** 判定一篇被 Docs 表链接的文档「是中文文档」的 CJK 字数门槛（docs/verify 的 HTML 约 149）。 */
const CHINESE_DOC_MIN_CJK = 100;

/** 文档/文本类扩展名；目录型 Docs 链接只汇总这些文件里的 CJK，避免把 PNG 二进制当文本。 */
const TEXT_EXTENSIONS = new Set([".md", ".markdown", ".html", ".htm", ".txt"]);

const CJK_GLOBAL = /[\u3400-\u4dbf\u4e00-\u9fff]/g;

// ---------- 文本工具 ----------

function countCjk(text) {
  return (text.match(CJK_GLOBAL) || []).length;
}

function countLatin(text) {
  return (text.match(/[A-Za-z]/g) || []).length;
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function lineAt(text, index) {
  let line = 1;
  for (let i = 0; i < index && i < text.length; i++) if (text[i] === "\n") line++;
  return line;
}

function blankNonNewlines(text) {
  return text.replace(/[^\n]/g, " ");
}

/** 把围栏代码块（``` / ~~~）整段抹成空白，保留换行以维持行号。 */
function maskFencedCode(text) {
  const lines = text.split("\n");
  let fence = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (fence) {
      lines[i] = " ".repeat(line.length);
      const close = line.match(/^[ \t]{0,3}(`{3,}|~{3,})[ \t]*$/);
      if (close && close[1][0] === fence.char && close[1].length >= fence.len) fence = null;
    } else {
      const open = line.match(/^[ \t]{0,3}(`{3,}|~{3,})/);
      if (open) {
        fence = { char: open[1][0], len: open[1].length };
        lines[i] = " ".repeat(line.length);
      }
    }
  }
  return lines.join("\n");
}

/**
 * 把非正文内容抹成等长空白：HTML 注释、围栏代码块、行内代码。
 * 返回值与原文逐字符对齐（同长度、换行位置一致），所以 match.index 可直接换算行号。
 */
function maskProse(text) {
  let out = text.replace(/<!--[\s\S]*?-->/g, blankNonNewlines);
  out = maskFencedCode(out);
  out = out.replace(/(`+)([^`\n]*?)\1/g, blankNonNewlines);
  return out;
}

/** 解析 Markdown 链接（图片语法里的内层链接除外），返回 { text, url, line }。 */
function parseLinks(masked) {
  const links = [];
  const re = /\[([^\]\n]*)\]\(\s*(<[^>\n]*>|[^)\s]+)(?:\s+["'][^"']*["'])?\s*\)/g;
  let m;
  while ((m = re.exec(masked))) {
    const raw = m[2];
    links.push({
      text: m[1],
      url: raw.startsWith("<") ? raw.slice(1, -1) : raw,
      line: lineAt(masked, m.index),
    });
  }
  return links;
}

function readAttr(tag, name) {
  const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return m ? (m[1] ?? m[2] ?? m[3] ?? "") : null;
}

/** 解析 Markdown 图片与 HTML <img>，返回 { alt, url, line }（按行号排序）。 */
function parseImages(masked) {
  const images = [];
  const mdRe =
    /!\[((?:[^\]\\\n]|\\.)*)\]\(\s*(<[^>\n]*>|[^\s)]+)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/g;
  let m;
  while ((m = mdRe.exec(masked))) {
    const raw = m[2];
    images.push({
      alt: m[1].replace(/\\([\\[\]])/g, "$1"),
      url: raw.startsWith("<") ? raw.slice(1, -1) : raw,
      line: lineAt(masked, m.index),
    });
  }
  const htmlRe = /<img\b[^>]*>/gi;
  while ((m = htmlRe.exec(masked))) {
    images.push({
      alt: readAttr(m[0], "alt") ?? "",
      url: readAttr(m[0], "src") ?? "",
      line: lineAt(masked, m.index),
    });
  }
  images.sort((a, b) => a.line - b.line);
  return images;
}

/** 从 Markdown 链接/图片地址归一成仓库内 POSIX 相对路径；外链、锚点返回 null。 */
function localTarget(fromRel, url) {
  if (!url || url.startsWith("#")) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("//")) return null;
  const clean = url.split("#")[0].split("?")[0];
  if (!clean) return null;
  let decoded = clean;
  try {
    decoded = decodeURIComponent(clean);
  } catch {
    /* 保留原样，按原文继续判断 */
  }
  const rel = path.posix
    .normalize(path.posix.join(path.posix.dirname(fromRel), decoded))
    .replace(/\/+$/, "");
  return rel;
}

/** 目录/文件里文本资源的 CJK 总量（目录递归、只数文本扩展名）。 */
function resourceCjk(abs) {
  let stat;
  try {
    stat = fs.statSync(abs);
  } catch {
    return 0;
  }
  if (stat.isDirectory()) {
    let total = 0;
    let entries = [];
    try {
      entries = fs.readdirSync(abs, { withFileTypes: true });
    } catch {
      return 0;
    }
    for (const entry of entries) {
      total += resourceCjk(path.join(abs, entry.name));
    }
    return total;
  }
  if (!stat.isFile() || !TEXT_EXTENSIONS.has(path.extname(abs).toLowerCase())) return 0;
  try {
    return countCjk(fs.readFileSync(abs, "utf8"));
  } catch {
    return 0;
  }
}

/** 第一处 H1 标题及其行号。 */
function firstHeading(text) {
  const m = text.match(/^#\s+(.+)$/m);
  if (!m) return null;
  return { text: m[1].trim(), line: lineAt(text, m.index) };
}

/** 标题后第一段正文（跳过徽章、图片、表格、引用与分隔线）。 */
function firstParagraph(text) {
  const lines = text.split("\n");
  let i = 0;
  for (; i < lines.length; i++) {
    if (/^#\s/.test(lines[i])) {
      i++;
      break;
    }
  }
  for (; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t) continue;
    if (/^\[?!\[/.test(t)) continue;
    if (/^[|>#<[]/.test(t)) continue;
    if (/^[-*_]{3,}\s*$/.test(t)) continue;
    const start = i;
    const block = [];
    for (; i < lines.length && lines[i].trim() !== ""; i++) block.push(lines[i].trim());
    return { text: block.join(" "), line: start + 1 };
  }
  return null;
}

/** 语言切换行所在区域：第一个 H2 之前（最多前 40 行）。 */
function switcherRegion(text) {
  const lines = text.split("\n");
  let end = lines.length;
  for (let i = 0; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i])) {
      end = i;
      break;
    }
  }
  end = Math.min(end, 40);
  return lines.slice(0, end).join("\n");
}

/** 英文 README 的 Docs 小节（到下一个同级/更高级标题为止）。 */
function findDocsSection(text) {
  const lines = text.split("\n");
  let start = -1;
  let level = 0;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(#{2,4})\s+Docs\b/i);
    if (m) {
      start = i;
      level = m[1].length;
      break;
    }
  }
  if (start === -1) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    const m = lines[i].match(/^(#{1,6})\s+/);
    if (m && m[1].length <= level) {
      end = i;
      break;
    }
  }
  return {
    headingLine: start + 1,
    lines: lines.slice(start + 1, end).map((textLine, i) => ({
      text: textLine,
      line: start + 2 + i,
    })),
  };
}

/**
 * 从 src/theme/palette.js 的 `export const PALETTES = {...}` 块里，按序取出 label.en。
 * 静态解析（不 import 模块），这样门禁在 fixture / 无依赖环境里也能跑。
 */
export function parsePaletteLabels(source) {
  const lines = source.split("\n");
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^export\s+const\s+PALETTES\s*=\s*\{/.test(lines[i])) {
      start = i;
      break;
    }
  }
  if (start === -1) return [];
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^\};/.test(lines[i])) {
      end = i;
      break;
    }
  }
  const block = lines.slice(start + 1, end).join("\n");
  const out = [];
  const labelRe = /\blabel:\s*\{([^}]*)\}/g;
  let m;
  while ((m = labelRe.exec(block))) {
    const en = m[1].match(
      /\ben:\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`)/
    );
    if (en) out.push(en[1] ?? en[2] ?? en[3]);
  }
  return out;
}

// ---------- 检查器 ----------

function createChecker() {
  const errors = [];
  let assertions = 0;
  return {
    errors,
    get assertions() {
      return assertions;
    },
    fail(file, line, code, reason) {
      assertions++;
      errors.push({ file, line: Math.max(1, line || 1), code, reason });
    },
    check(cond, file, line, code, reason) {
      assertions++;
      if (!cond) errors.push({ file, line: Math.max(1, line || 1), code, reason });
      return !!cond;
    },
  };
}

function loadText(root, rel) {
  try {
    return fs.readFileSync(path.join(root, rel), "utf8").replace(/\r\n?/g, "\n");
  } catch {
    return null;
  }
}

function checkRequired(ctx) {
  for (const rel of [
    "README.md",
    "README.zh-CN.md",
    "README.en.md",
    "CHANGELOG.md",
    "package.json",
    "src/theme/palette.js",
  ]) {
    ctx.c.check(
      ctx.texts[rel] !== null,
      rel,
      1,
      "MISSING_FILE",
      "required file is missing (docs gate)"
    );
  }
}

function checkLanguage(ctx) {
  const { c, stats, texts, masked } = ctx;
  const limits = LANGUAGE_LIMITS;

  const english = texts["README.md"];
  if (english !== null) {
    const prose = masked["README.md"];
    const cjk = countCjk(prose);
    const latin = countLatin(prose);
    stats.language.en = { cjk, latin };

    const heading = firstHeading(english);
    if (c.check(heading !== null, "README.md", 1, "TITLE_MISSING", "missing level-1 heading")) {
      c.check(
        countCjk(heading.text) === 0,
        "README.md",
        heading.line,
        "TITLE_LANGUAGE",
        `English README title must be English (found CJK in: ${heading.text.slice(0, 80)})`
      );
    }

    const intro = firstParagraph(english);
    if (c.check(intro !== null, "README.md", 1, "INTRO_MISSING", "missing intro paragraph")) {
      c.check(
        countCjk(intro.text) <= limits.en.maxIntroCjk,
        "README.md",
        intro.line,
        "INTRO_LANGUAGE",
        `English README intro must be English (found ${countCjk(intro.text)} CJK characters)`
      );
    }

    c.check(
      latin >= limits.en.minLatin,
      "README.md",
      1,
      "DEFAULT_LANGUAGE_EN",
      `README.md is not predominantly English (only ${latin} Latin letters, need >= ${limits.en.minLatin})`
    );
    c.check(
      cjk <= limits.en.maxCjk,
      "README.md",
      1,
      "DEFAULT_LANGUAGE_EN",
      `README.md must be English (found ${cjk} CJK characters, allowed <= ${limits.en.maxCjk})`
    );
    c.check(
      cjk / (cjk + latin || 1) <= limits.en.maxCjkRatio,
      "README.md",
      1,
      "DEFAULT_LANGUAGE_EN",
      `README.md CJK ratio ${(cjk / (cjk + latin || 1)).toFixed(4)} exceeds ${limits.en.maxCjkRatio} (Chinese text leaked into the English default?)`
    );
  }

  const chinese = texts["README.zh-CN.md"];
  if (chinese !== null) {
    const prose = masked["README.zh-CN.md"];
    const cjk = countCjk(prose);
    const latin = countLatin(prose);
    stats.language.zhCN = { cjk, latin };

    const heading = firstHeading(chinese);
    if (
      c.check(heading !== null, "README.zh-CN.md", 1, "TITLE_MISSING", "missing level-1 heading")
    ) {
      c.check(
        countCjk(heading.text) > 0,
        "README.zh-CN.md",
        heading.line,
        "TITLE_LANGUAGE",
        "Chinese README title must contain Chinese characters"
      );
    }

    const intro = firstParagraph(chinese);
    if (c.check(intro !== null, "README.zh-CN.md", 1, "INTRO_MISSING", "missing intro paragraph")) {
      c.check(
        countCjk(intro.text) >= limits.zh.minIntroCjk,
        "README.zh-CN.md",
        intro.line,
        "INTRO_LANGUAGE",
        `Chinese README intro must be Chinese (found only ${countCjk(intro.text)} CJK characters)`
      );
    }

    c.check(
      cjk >= limits.zh.minCjk,
      "README.zh-CN.md",
      1,
      "DEFAULT_LANGUAGE_ZH",
      `README.zh-CN.md is not predominantly Chinese (only ${cjk} CJK characters, need >= ${limits.zh.minCjk})`
    );
    c.check(
      cjk / (cjk + latin || 1) >= limits.zh.minCjkRatio,
      "README.zh-CN.md",
      1,
      "DEFAULT_LANGUAGE_ZH",
      `README.zh-CN.md CJK ratio ${(cjk / (cjk + latin || 1)).toFixed(4)} is below ${limits.zh.minCjkRatio} (English text leaked into the Chinese README?)`
    );
  }
}

const SWITCH_VARIANTS = ["README.md", "README.zh-CN.md", "README.en.md"];

function checkSwitchers(ctx) {
  const { c, stats, texts } = ctx;
  const specs = [
    {
      file: "README.md",
      stat: "en",
      want: "README.zh-CN.md",
      foreign: "README.zh-CN.md",
      label: /[\u3400-\u4dbf\u4e00-\u9fff]|chinese/i,
      labelName: "Chinese",
    },
    {
      file: "README.zh-CN.md",
      stat: "zhCN",
      want: "README.md",
      foreign: "README.md",
      label: /english|英文/i,
      labelName: "English",
    },
  ];

  for (const spec of specs) {
    const text = texts[spec.file];
    if (text === null) continue;
    const region = maskProse(switcherRegion(text));
    const links = parseLinks(region).map((link) => ({
      ...link,
      target: localTarget(spec.file, link.url),
    }));
    const variantLinks = links.filter(
      (link) => link.target && SWITCH_VARIANTS.includes(link.target)
    );
    let good = 0;

    for (const link of variantLinks) {
      if (link.target === spec.file) {
        c.fail(
          spec.file,
          link.line,
          "SWITCH_SELF_LINK",
          `language switch links to itself (${spec.file})`
        );
        continue;
      }
      c.check(
        fs.existsSync(path.join(ctx.root, link.target)),
        spec.file,
        link.line,
        "SWITCH_TARGET_MISSING",
        `language switch target does not exist: ${link.target}`
      );
      const looksWanted = spec.label.test(link.text);
      if (looksWanted && link.target !== spec.want) {
        c.fail(
          spec.file,
          link.line,
          "SWITCH_WRONG_TARGET",
          `"${link.text}" link must point to ${spec.want}, found ${link.target}`
        );
        continue;
      }
      if (link.target === spec.want) {
        if (!looksWanted && spec.label.test(link.text) === false) {
          c.fail(
            spec.file,
            link.line,
            "SWITCH_LABEL",
            `language switch to ${spec.want} should be labelled "${spec.labelName}" (found "${link.text}")`
          );
          continue;
        }
        if (looksWanted) good++;
      }
      if (link.target === "README.en.md") {
        c.fail(
          spec.file,
          link.line,
          "SWITCH_LEGACY_STUB",
          `language switch should target the canonical README, not the README.en.md compatibility stub`
        );
      }
    }

    if (good === 0) {
      c.fail(
        spec.file,
        1,
        "SWITCH_MISSING",
        `missing language switch to ${spec.want} (link labelled "${spec.labelName}")`
      );
    }
    stats.languageLinks[spec.stat] = good;
  }
}

function checkStub(ctx) {
  const { c, texts } = ctx;
  const text = texts["README.en.md"];
  if (text === null) return;
  const nonEmpty = text.split("\n").filter((line) => line.trim() !== "");
  c.check(
    nonEmpty.length <= 3,
    "README.en.md",
    1,
    "STUB_LINES",
    `README.en.md compatibility stub must stay <= 3 non-empty lines (found ${nonEmpty.length})`
  );
  const links = parseLinks(maskProse(text)).map((link) => ({
    ...link,
    target: localTarget("README.en.md", link.url),
  }));
  const toReadme = links.filter((link) => link.target === "README.md");
  c.check(
    toReadme.length > 0,
    "README.en.md",
    1,
    "STUB_TARGET_MISSING",
    "README.en.md compatibility stub must link to README.md"
  );
  for (const link of toReadme) {
    c.check(
      fs.existsSync(path.join(ctx.root, "README.md")),
      "README.en.md",
      link.line,
      "STUB_TARGET_MISSING",
      "README.en.md stub target README.md does not exist"
    );
    c.check(
      link.target !== "README.en.md",
      "README.en.md",
      link.line,
      "STUB_SELF_LINK",
      "README.en.md stub links to itself"
    );
  }
}

function checkImages(ctx) {
  const { c, stats, texts, masked } = ctx;
  const specs = [
    { file: "README.md", lang: "en", dir: "docs/assets/en", stat: "en" },
    { file: "README.zh-CN.md", lang: "zh", dir: "docs/assets/zh-CN", stat: "zhCN" },
  ];

  for (const spec of specs) {
    const text = texts[spec.file];
    if (text === null) continue;
    const images = parseImages(masked[spec.file]);
    const local = [];

    for (const img of images) {
      const url = (img.url || "").trim();
      const external = /^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("//");
      if (external) {
        let host = "";
        try {
          host = new URL(url.startsWith("//") ? `https:${url}` : url).hostname.toLowerCase();
        } catch {
          /* 解析不了 host 就按非徽章外链处理 */
        }
        if (BADGE_HOSTS.has(host)) continue;
        c.fail(
          spec.file,
          img.line,
          "EXTERNAL_IMAGE",
          `image must be a local relative path under ${spec.dir}/ (external URL not a known badge host: ${url.slice(0, 90)})`
        );
        continue;
      }
      local.push(img);
    }

    stats.images[spec.stat] = local.length;
    c.check(
      local.length === 4,
      spec.file,
      1,
      "IMAGE_COUNT",
      `expected exactly 4 local README images, found ${local.length}`
    );

    const basenames = [];
    for (const img of local) {
      const url = img.url.trim();
      let decoded = url.split("#")[0].split("?")[0];
      try {
        decoded = decodeURIComponent(decoded);
      } catch {
        /* 解码失败按原样判断 */
      }
      const alt = img.alt.trim();
      c.check(
        alt.length > 0,
        spec.file,
        img.line,
        "IMAGE_ALT_EMPTY",
        `image alt text must be non-empty: ${url}`
      );
      if (spec.lang === "en") {
        c.check(
          countCjk(alt) === 0,
          spec.file,
          img.line,
          "IMAGE_ALT_LANGUAGE",
          `English README image alt must not contain CJK: ${url}`
        );
      } else {
        c.check(
          countCjk(alt) > 0,
          spec.file,
          img.line,
          "IMAGE_ALT_LANGUAGE",
          `Chinese README image alt must contain Chinese: ${url}`
        );
      }

      if (decoded.startsWith("/") || /^[a-z][a-z0-9+.-]*:/i.test(decoded)) {
        c.fail(
          spec.file,
          img.line,
          "IMAGE_PATH",
          `image must use a relative path under ${spec.dir}/: ${url}`
        );
        continue;
      }
      const rel = path.posix.normalize(decoded).replace(/\/+$/, "");
      if (!rel.startsWith(`${spec.dir}/`)) {
        c.fail(
          spec.file,
          img.line,
          "IMAGE_WRONG_DIR",
          `image must live under ${spec.dir}/ (found ${rel || url})`
        );
        continue;
      }
      basenames.push(path.posix.basename(rel));
      let isFile = false;
      try {
        isFile = fs.statSync(path.join(ctx.root, rel)).isFile();
      } catch {
        isFile = false;
      }
      if (!isFile) {
        c.fail(spec.file, img.line, "IMAGE_MISSING", `referenced image does not exist: ${rel}`);
        continue;
      }
      if (!EXPECTED_ASSETS.includes(path.posix.basename(rel))) {
        c.fail(
          spec.file,
          img.line,
          "IMAGE_UNEXPECTED",
          `referenced image is not one of the 4 contract assets: ${rel}`
        );
      }
    }

    const missingRefs = EXPECTED_ASSETS.filter((name) => !basenames.includes(name));
    const extraRefs = [...new Set(basenames)].filter((name) => !EXPECTED_ASSETS.includes(name));
    const distinct = new Set(basenames).size;
    c.check(
      missingRefs.length === 0 && extraRefs.length === 0 && distinct === 4,
      spec.file,
      1,
      "IMAGE_SET",
      `${spec.file} must reference all 4 contract images exactly (distinct: ${distinct}; missing: ${missingRefs.join(", ") || "-"}; unexpected: ${extraRefs.join(", ") || "-"})`
    );
  }

  // 两个资源目录：各恰好 4 个同名文件，且集合相等。
  const expectedDirs = [
    { dir: "docs/assets/en", stat: "en" },
    { dir: "docs/assets/zh-CN", stat: "zhCN" },
  ];
  const sets = {};
  for (const item of expectedDirs) {
    let entries;
    try {
      entries = fs.readdirSync(path.join(ctx.root, item.dir), { withFileTypes: true });
    } catch {
      c.fail(item.dir, 1, "ASSET_DIR_MISSING", `asset directory is missing: ${item.dir}`);
      continue;
    }
    const files = entries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .sort();
    const nonFiles = entries.filter((entry) => !entry.isFile()).map((entry) => entry.name);
    sets[item.dir] = files;
    stats.assetFiles[item.stat] = files.length;
    c.check(
      nonFiles.length === 0,
      item.dir,
      1,
      "ASSET_DIR_ENTRIES",
      `asset directory must contain only files (unexpected entries: ${nonFiles.join(", ")})`
    );
    c.check(
      files.length === 4,
      item.dir,
      1,
      "ASSET_DIR_COUNT",
      `${item.dir} must contain exactly 4 files (found ${files.length}: ${files.join(", ") || "-"})`
    );
    const missing = EXPECTED_ASSETS.filter((name) => !files.includes(name));
    const extra = files.filter((name) => !EXPECTED_ASSETS.includes(name));
    c.check(
      missing.length === 0 && extra.length === 0,
      item.dir,
      1,
      "ASSET_SET",
      `${item.dir} must be exactly [${EXPECTED_ASSETS.join(", ")}] (missing: ${missing.join(", ") || "-"}; extra: ${extra.join(", ") || "-"})`
    );
  }
  if (sets["docs/assets/en"] && sets["docs/assets/zh-CN"]) {
    c.check(
      sets["docs/assets/en"].join("|") === sets["docs/assets/zh-CN"].join("|"),
      "docs/assets/zh-CN",
      1,
      "ASSET_SET_MISMATCH",
      `docs/assets/en and docs/assets/zh-CN must contain the same file names (en: ${sets["docs/assets/en"].join(", ")}; zh-CN: ${sets["docs/assets/zh-CN"].join(", ")})`
    );
  }
}

function checkVersions(ctx) {
  const { c, stats, texts, masked, version } = ctx;
  if (!version) return;

  const specs = [
    {
      file: "README.md",
      stat: "en",
      current:
        /\bcurrent(?:\s+version)?\s*[:：]?\s*\*\*\s*v?([0-9]+\.[0-9]+\.[0-9]+(?:[-+][0-9A-Za-z.-]+)?)\s*\*\*/gi,
    },
    {
      file: "README.zh-CN.md",
      stat: "zhCN",
      current:
        /当前(?:版本)?\s*[:：]?\s*\*\*\s*v?([0-9]+\.[0-9]+\.[0-9]+(?:[-+][0-9A-Za-z.-]+)?)\s*\*\*/g,
    },
  ];

  for (const spec of specs) {
    const prose = masked[spec.file];
    if (prose == null) continue;

    const badgeRe = /changelog-([0-9]+\.[0-9]+\.[0-9]+(?:[-+][0-9A-Za-z.-]+)?)-informational/g;
    const badges = [...prose.matchAll(badgeRe)];
    c.check(
      badges.length > 0,
      spec.file,
      1,
      "VERSION_BADGE_MISSING",
      `missing changelog badge "changelog-${version}-informational"`
    );
    for (const m of badges) {
      c.check(
        m[1] === version,
        spec.file,
        lineAt(prose, m.index),
        "VERSION_BADGE_MISMATCH",
        `changelog badge says ${m[1]} but package.json.version is ${version}`
      );
    }
    stats.versionBadges[spec.stat] = badges.length;

    const currents = [...prose.matchAll(spec.current)];
    c.check(
      currents.length > 0,
      spec.file,
      1,
      "CURRENT_VERSION_MISSING",
      `missing "current **${version}**"${spec.stat === "zhCN" ? ' / "当前 **' + version + '**"' : ""} version statement`
    );
    for (const m of currents) {
      c.check(
        m[1] === version,
        spec.file,
        lineAt(prose, m.index),
        "CURRENT_VERSION_MISMATCH",
        `${spec.stat === "zhCN" ? "当前" : "current"} version says ${m[1]} but package.json.version is ${version}`
      );
    }
    stats.versionCurrents[spec.stat] = currents.length;
  }

  const changelog = texts["CHANGELOG.md"];
  if (changelog !== null) {
    const headingRe = new RegExp(`^##\\s+\\[${escapeRegExp(version)}\\]`, "m");
    c.check(
      headingRe.test(changelog),
      "CHANGELOG.md",
      1,
      "CHANGELOG_SECTION_MISSING",
      `CHANGELOG.md has no "## [${version}]" section`
    );
  }
}

function checkPaletteAndTerms(ctx) {
  const { c, stats, texts, masked } = ctx;
  const source = texts["src/theme/palette.js"];
  if (source !== null) {
    const names = parsePaletteLabels(source);
    stats.palettes = { expected: names.length, found: 0, names };
    c.check(
      names.length === 8,
      "src/theme/palette.js",
      1,
      "PALETTE_SOURCE_COUNT",
      `expected 8 palette label.en values in PALETTES, parsed ${names.length}`
    );
    c.check(
      new Set(names).size === names.length,
      "src/theme/palette.js",
      1,
      "PALETTE_SOURCE_DUPLICATE",
      "palette label.en values must be unique"
    );

    const prose = masked["README.md"];
    if (prose != null) {
      const missing = names.filter(
        (name) => !new RegExp(`\\b${escapeRegExp(name)}\\b`).test(prose)
      );
      stats.palettes.found = names.length - missing.length;
      for (const name of missing) {
        c.fail(
          "README.md",
          1,
          "PALETTE_NAME_MISSING",
          `palette label "${name}" (from src/theme/palette.js label.en) is missing from English README`
        );
      }
    }
  }

  const prose = masked["README.md"];
  if (prose != null) {
    let hits = 0;
    for (const { term, pattern } of DEPRECATED_EN_TERMS) {
      const re = new RegExp(
        pattern.source,
        pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`
      );
      let m;
      while ((m = re.exec(prose))) {
        hits++;
        c.fail(
          "README.md",
          lineAt(prose, m.index),
          "DEPRECATED_TERM",
          `deprecated English UI term "${term}" found ("${m[0]}") — use the current copy.js / palette.js truth`
        );
        if (m[0].length === 0) re.lastIndex++;
      }
    }
    stats.deprecatedHits = hits;
  }
}

function checkDocsTable(ctx) {
  const { c, stats, texts, masked } = ctx;
  if (texts["README.md"] === null) return;
  const section = findDocsSection(masked["README.md"]);
  c.check(
    section !== null,
    "README.md",
    1,
    "DOCS_SECTION_MISSING",
    'README.md has no "## Docs" section with a local-doc table'
  );
  if (!section) return;

  const rows = section.lines.filter((row) => row.text.trim().startsWith("|"));
  const noteHasChinese = section.lines.some(
    (row) => !row.text.trim().startsWith("|") && /chinese/i.test(maskProse(row.text))
  );
  let tableLinks = 0;
  let chineseLinks = 0;
  let marked = 0;

  for (const row of rows) {
    const rowProse = maskProse(row.text);
    for (const link of parseLinks(rowProse)) {
      const target = localTarget("README.md", link.url);
      if (!target) continue;
      tableLinks++;
      const line = row.line + link.line - 1;
      const abs = path.join(ctx.root, target);
      let exists = false;
      try {
        exists = fs.existsSync(abs);
      } catch {
        exists = false;
      }
      if (!exists) {
        c.fail(
          "README.md",
          line,
          "DOCS_LINK_MISSING",
          `Docs table link target does not exist: ${link.url}`
        );
        continue;
      }
      if (resourceCjk(abs) < CHINESE_DOC_MIN_CJK) continue;
      chineseLinks++;
      if (/\(\s*Chinese\s*\)/i.test(rowProse) || noteHasChinese) {
        marked++;
        continue;
      }
      c.fail(
        "README.md",
        line,
        "DOCS_CHINESE_UNMARKED",
        `Chinese doc link "${target}" must be marked (Chinese) in its table row, or covered by a note under the table saying the docs are written in Chinese`
      );
    }
  }

  c.check(
    tableLinks > 0,
    "README.md",
    section.headingLine,
    "DOCS_TABLE_EMPTY",
    "Docs table has no local links (parser found none — anti-false-green)"
  );
  c.check(
    chineseLinks > 0,
    "README.md",
    section.headingLine,
    "DOCS_CHINESE_NOT_DETECTED",
    "Docs table has no Chinese docs detected — expected at least CHANGELOG.md (anti-false-green)"
  );
  stats.docs = { tableLinks, chineseLinks, marked, note: noteHasChinese };
}

// ---------- 入口 ----------

/**
 * 校验一个仓库根的文档契约。
 * @param {string} [root] 仓库根目录，缺省为本仓库。
 * @returns {{ok: boolean, errors: Array<{file: string, line: number, code: string, reason: string}>, assertions: number, stats: object}}
 */
export function validateDocs(root = ROOT) {
  const c = createChecker();
  const texts = {};
  for (const rel of [
    "README.md",
    "README.zh-CN.md",
    "README.en.md",
    "CHANGELOG.md",
    "package.json",
    "src/theme/palette.js",
  ]) {
    texts[rel] = loadText(root, rel);
  }
  const masked = {};
  for (const rel of ["README.md", "README.zh-CN.md", "README.en.md"]) {
    masked[rel] = texts[rel] === null ? null : maskProse(texts[rel]);
  }

  let version = null;
  if (texts["package.json"] !== null) {
    try {
      const pkg = JSON.parse(texts["package.json"]);
      if (
        typeof pkg.version === "string" &&
        /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(pkg.version)
      ) {
        version = pkg.version;
      } else {
        c.fail(
          "package.json",
          1,
          "VERSION_INVALID",
          `package.json version is missing or not semver-like: ${JSON.stringify(pkg.version)}`
        );
      }
    } catch (error) {
      c.fail(
        "package.json",
        1,
        "PACKAGE_JSON_INVALID",
        `cannot parse package.json: ${error.message}`
      );
    }
  }

  const stats = {
    version,
    language: {
      en: { cjk: 0, latin: 0 },
      zhCN: { cjk: 0, latin: 0 },
    },
    images: { en: 0, zhCN: 0 },
    assetFiles: { en: 0, zhCN: 0 },
    languageLinks: { en: 0, zhCN: 0 },
    versionBadges: { en: 0, zhCN: 0 },
    versionCurrents: { en: 0, zhCN: 0 },
    palettes: { expected: 0, found: 0, names: [] },
    deprecatedHits: 0,
    docs: { tableLinks: 0, chineseLinks: 0, marked: 0, note: false },
  };

  const ctx = { root, c, stats, texts, masked, version };

  checkRequired(ctx);
  checkLanguage(ctx);
  checkSwitchers(ctx);
  checkStub(ctx);
  checkImages(ctx);
  checkVersions(ctx);
  checkPaletteAndTerms(ctx);
  checkDocsTable(ctx);

  return {
    ok: c.errors.length === 0,
    errors: c.errors,
    assertions: c.assertions,
    stats,
  };
}

/** 把 validateDocs 的结果排版成人读摘要（CLI 与测试共用）。 */
export function formatReport(result) {
  const s = result.stats;
  if (!result.ok) {
    const files = new Set(result.errors.map((e) => e.file));
    const lines = [
      `check-docs: FAILED — ${result.errors.length} error(s) across ${files.size} file(s) (${result.assertions} assertions)`,
    ];
    for (const e of result.errors) lines.push(`  ${e.file}:${e.line}: ${e.reason} [${e.code}]`);
    return lines.join("\n");
  }
  return [
    `check-docs: ok — ${result.assertions} assertions passed`,
    `  images: README.md ${s.images.en}/4, README.zh-CN.md ${s.images.zhCN}/4; asset dirs en ${s.assetFiles.en}/4, zh-CN ${s.assetFiles.zhCN}/4`,
    `  palette: ${s.palettes.found}/${s.palettes.expected} label.en names present; deprecated terms: ${s.deprecatedHits} hit(s)`,
    `  language switches: en→zh-CN ${s.languageLinks.en}, zh-CN→en ${s.languageLinks.zhCN}`,
    `  version: ${s.version} (badges en ${s.versionBadges.en} / zh ${s.versionBadges.zhCN}${s.versionCurrents.en + s.versionCurrents.zhCN > 0 ? `; current mentions ${s.versionCurrents.en + s.versionCurrents.zhCN}` : ""})`,
    `  docs table: ${s.docs.tableLinks} local link(s), ${s.docs.chineseLinks} Chinese doc link(s), ${s.docs.marked} marked${s.docs.note ? " (table note present)" : ""}`,
  ].join("\n");
}

function main() {
  const arg = process.argv[2];
  const root = arg ? path.resolve(process.cwd(), arg) : ROOT;
  const result = validateDocs(root);
  const report = formatReport(result);
  if (result.ok) console.log(report);
  else console.error(report);
  process.exitCode = result.ok ? 0 : 1;
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : "";
if (invokedPath === fileURLToPath(import.meta.url)) main();
