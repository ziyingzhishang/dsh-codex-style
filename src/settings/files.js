/* ==========================================================================
 * 自定义标志（logo）文件读取：校验 → 缩放 → data URL。
 *
 * 为什么必须缩放：设置存在 localStorage（约 5MB 配额），原图 base64 很容易
 * 撑爆；统一缩到 ≤256px 的 PNG 既保证 24px 显示清晰，又让单条记录远小于配额。
 * SVG 不栅格化（矢量在任意 DPI 下都清晰），但同样受体积上限约束。
 * 浏览器 API 一律按「可能缺失」处理：缺失即抛可读错误码，由 UI 翻译成文案。
 * ========================================================================== */
import { LOGO_LIMITS } from "./model.js";

/** logo 处理错误码（UI 侧翻译成文案）。 */
export const LOGO_ERRORS = Object.freeze({
  type: "logo-error-type",
  size: "logo-error-size",
  read: "logo-error-read",
  large: "logo-error-large",
});

/** 允许的 MIME 类型。 */
const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/svg+xml", "image/webp"]);

/**
 * 判断 MIME（类型缺失时按扩展名兜底）。
 * @param {File} file 文件。
 * @returns {string} 归一后的 MIME。
 */
function mimeOf(file) {
  if (typeof file.type === "string" && ALLOWED_TYPES.has(file.type)) return file.type;
  const name = typeof file.name === "string" ? file.name.toLowerCase() : "";
  if (name.endsWith(".svg")) return "image/svg+xml";
  if (name.endsWith(".png")) return "image/png";
  if (name.endsWith(".jpg") || name.endsWith(".jpeg")) return "image/jpeg";
  if (name.endsWith(".webp")) return "image/webp";
  return typeof file.type === "string" ? file.type : "";
}

/**
 * 校验文件本体（类型/大小），未通过时抛出错误码。
 * @param {File} file 候选文件。
 * @returns {string} 通过后的 MIME。
 */
export function validateLogoFile(file) {
  if (file === null || typeof file !== "object") throw new Error(LOGO_ERRORS.read);
  const mime = mimeOf(file);
  if (!ALLOWED_TYPES.has(mime)) throw new Error(LOGO_ERRORS.type);
  if (typeof file.size === "number" && file.size > LOGO_LIMITS.maxBytes)
    throw new Error(LOGO_ERRORS.size);
  return mime;
}

/**
 * 读取 SVG：保持矢量，编码为 data URL。
 * @param {File} file 文件。
 * @returns {Promise<string>} SVG data URL。
 */
async function readSvg(file) {
  let text;
  try {
    text =
      typeof file.text === "function"
        ? await file.text()
        : await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result ?? ""));
            reader.onerror = () => reject(new Error(LOGO_ERRORS.read));
            reader.readAsText(file);
          });
  } catch (_error) {
    throw new Error(LOGO_ERRORS.read);
  }
  if (!/<svg[\s>]/i.test(text)) throw new Error(LOGO_ERRORS.type);
  const dataUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(text);
  if (dataUrl.length > LOGO_LIMITS.maxDataUrlLength) throw new Error(LOGO_ERRORS.large);
  return dataUrl;
}

/**
 * 读取位图：解码 → 等比缩放到 maxEdge → PNG data URL。
 * @param {File} file 文件。
 * @param {string} mime 归一 MIME。
 * @returns {Promise<string>} PNG data URL。
 */
async function readRaster(file, mime) {
  const view = typeof document !== "undefined" ? document.defaultView : null;
  const createObjectURL =
    view && typeof view.URL?.createObjectURL === "function"
      ? view.URL.createObjectURL.bind(view.URL)
      : undefined;
  const revokeObjectURL =
    view && typeof view.URL?.revokeObjectURL === "function"
      ? view.URL.revokeObjectURL.bind(view.URL)
      : undefined;
  if (createObjectURL === undefined || typeof Image === "undefined")
    throw new Error(LOGO_ERRORS.read);
  const url = createObjectURL(file);
  try {
    const image = await new Promise((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error(LOGO_ERRORS.read));
      element.src = url;
    });
    const width = image.naturalWidth || image.width;
    const height = image.naturalHeight || image.height;
    if (!width || !height) throw new Error(LOGO_ERRORS.read);
    const canvas = document.createElement("canvas");
    for (const maxEdge of [
      LOGO_LIMITS.maxEdge,
      Math.floor(LOGO_LIMITS.maxEdge * 0.75),
      Math.floor(LOGO_LIMITS.maxEdge / 2),
    ]) {
      const scale = Math.min(1, maxEdge / Math.max(width, height));
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      const context = canvas.getContext("2d");
      if (context === null) throw new Error(LOGO_ERRORS.read);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/png");
      if (dataUrl.length <= LOGO_LIMITS.maxDataUrlLength) return dataUrl;
    }
    throw new Error(LOGO_ERRORS.large);
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("logo-error-")) throw error;
    throw new Error(LOGO_ERRORS.read);
  } finally {
    if (revokeObjectURL !== undefined) revokeObjectURL(url);
  }
}

/**
 * 读取用户选择的标志文件。
 * @param {File} file 文件。
 * @returns {Promise<{dataUrl: string, name: string}>} logo 记录。
 */
export async function readLogoFile(file) {
  const mime = validateLogoFile(file);
  const dataUrl = mime === "image/svg+xml" ? await readSvg(file) : await readRaster(file, mime);
  const rawName = typeof file.name === "string" ? file.name : "";
  const name = rawName
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, LOGO_LIMITS.maxNameLength);
  return { dataUrl, name };
}
