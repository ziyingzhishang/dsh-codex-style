/* ==========================================================================
 * 外观设置 UI（React 组件；宿主 Slot 负责渲染与卸载）。
 *
 * 状态来源单一：settings/model.js 的 store（localStorage 持久化），
 * 组件用 useSyncExternalStore 订阅（React <18 时退化为 useState+effect）。
 * 所有交互立即写 store → apply.js / theme.js 热更新 → 界面即时变化。
 *
 * 布局（2026-12-04 改版）：
 *  - 顶部粘性 tab 栏（配色 / 排版 / 界面 / 数据），一次只显示当前分区面板；
 *    选完一页标签栏仍在原地，不必先向上滑才能切下一格；
 *  - 外观三页顶部带实时预览卡：配色/密度/强调色/字体改动立刻可见；
 *  - 每个分区卡片头部带「已改 N 项」徽标与本区恢复默认；
 *  - 数据区提供导出 / 导入 JSON。
 *
 * 这里不做任何宿主 DOM 读取/改写：入口、标志、设置页都通过公开 Slot 挂载。
 * ========================================================================== */
import { OWN } from "../dom-contract.js";
import {
  ACCENT_IDS,
  APPEARANCE_DEFAULTS,
  CONTRAST_IDS,
  DENSITY_IDS,
  FONT_PRESETS,
  MOTION_IDS,
  PALETTE_IDS,
  RADIUS_IDS,
  SIZE_SPECS,
  WIDTH_IDS,
  normalizeSize,
  parseAppearanceImport,
  serializeAppearance,
} from "./model.js";
import { nextTabIndex } from "./tabs.js";
import { readLogoFile, LOGO_ERRORS } from "./files.js";
import { ACCENTS, PALETTES, buildTokenLayer } from "../theme/palette.js";

/** 错误码 → 文案键。 */
const LOGO_ERROR_COPY = {
  [LOGO_ERRORS.type]: "logoErrorType",
  [LOGO_ERRORS.size]: "logoErrorSize",
  [LOGO_ERRORS.read]: "logoErrorRead",
  [LOGO_ERRORS.large]: "logoErrorLarge",
};

/** 分区定义（id 同时用于 tab 面板与脏计数；preview = 该页顶部带迷你预览）。 */
const SECTIONS = [
  { id: "color", navKey: "navColor", titleKey: "sectionColorTitle", descKey: "sectionColorDesc", preview: true, fields: ["palette", "accent", "contrast"] },
  { id: "type", navKey: "navType", titleKey: "sectionTypeTitle", descKey: "sectionTypeDesc", preview: true, fields: ["textFont", "codeFont", "textSize", "codeSize", "width", "density"] },
  { id: "ui", navKey: "navInterface", titleKey: "sectionInterfaceTitle", descKey: "sectionInterfaceDesc", preview: true, fields: ["logo", "radius", "motion", "flyoutDots", "grabber"] },
  { id: "data", navKey: "navData", titleKey: "sectionDataTitle", descKey: "sectionDataDesc", preview: false, fields: [] },
];

/** 原生模式（关闭配色层）的色板展示色：跟宿主中性面 + 宿主蓝。 */
const NATIVE_SWATCH = {
  light: { bg: "#F4F4F3", card: "#FFFFFF", ink: "#1B1B1B", dim: "#6B6B6B", accent: "#4D6BFE" },
  dark: { bg: "#17181A", card: "#232426", ink: "#F2F2F2", dim: "#A0A0A0", accent: "#6E8BFF" },
};

/** 分区标签图标（16px 线性图标，与宿主设置页同语言）。 */
const NAV_ICONS = {
  color: [
    "M8 2.2c-2.6 3.2-4 5.2-4 7a4 4 0 0 0 8 0c0-1.8-1.4-3.8-4-7z",
  ],
  type: ["M3 4h10", "M8 4v9", "M6 13h4"],
  ui: ["M2.5 4.5h11v7h-11z", "M2.5 7.5h11", "M5.5 4.5v7"],
  data: ["M8 3v7", "M5 7.5L8 10.5l3-3", "M3 12.5h10"],
};

/**
 * 构造外观设置组件族。
 * @param {any} React React 运行时（宿主模块表注入）。
 * @param {{store: any, t: (key: string, params?: Record<string, string|number>) => string, locale?: any}} options 依赖。
 * @returns {{AppearanceSection: any, BrandMark: any, SettingsEntry: any, SectionIcon: any}} 组件族。
 */
export function createAppearanceUi(React, options) {
  const { store, t, locale } = options;
  const h = React.createElement;
  /** useSyncExternalStore 可用性在装配期一次确定（同一组件内分支恒定）。 */
  const useExternal = typeof React.useSyncExternalStore === "function" ? React.useSyncExternalStore : null;

  /**
   * 订阅 store 快照。
   * @returns {{values: any, storageError: boolean}} 快照。
   */
  function useAppearanceSnapshot() {
    const subscribe = React.useCallback((listener) => store.subscribe(listener), []);
    const getSnapshot = React.useCallback(() => store.getSnapshot(), []);
    if (useExternal !== null) return useExternal(subscribe, getSnapshot);
    return useFallback(subscribe, getSnapshot);
  }

  /**
   * React <18 的等价订阅（组件内分支恒定，不违反 hooks 顺序）。
   * @param {(listener: () => void) => () => void} subscribe 订阅。
   * @param {() => any} getSnapshot 读快照。
   * @returns {any} 当前快照。
   */
  function useFallback(subscribe, getSnapshot) {
    const [value, setValue] = React.useState(getSnapshot);
    React.useEffect(() => {
      const off = subscribe(() => setValue(getSnapshot()));
      setValue(getSnapshot());
      return off;
    }, [subscribe, getSnapshot]);
    return value;
  }

  /** 订阅 locale 版本，仅用于切换语言后重绘文案。 */
  function useLocaleRevision() {
    const subscribe = React.useCallback((listener) => {
      if (locale === undefined || locale === null || typeof locale.subscribe !== "function") return () => {};
      return locale.subscribe(listener);
    }, []);
    const getRevision = React.useCallback(() => {
      if (locale === undefined || locale === null || typeof locale.getSnapshot !== "function") return 0;
      const snapshot = locale.getSnapshot();
      if (typeof snapshot?.revision === "number") return snapshot.revision;
      return typeof snapshot?.active === "string" ? snapshot.active : 0;
    }, []);
    if (useExternal !== null) return useExternal(subscribe, getRevision);
    return 0;
  }

  /** 滑杆图标（外观设置语义）。 */
  function SlidersIcon({ size = 16 }) {
    return h("svg", {
      viewBox: "0 0 16 16",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.4,
      strokeLinecap: "round",
      "aria-hidden": true,
    },
      h("path", { d: "M2 4.5h7" }),
      h("path", { d: "M12.6 4.5H14" }),
      h("circle", { cx: 10.8, cy: 4.5, r: 1.6 }),
      h("path", { d: "M2 11.5h2.2" }),
      h("path", { d: "M7.8 11.5H14" }),
      h("circle", { cx: 5.6, cy: 11.5, r: 1.6 })
    );
  }

  /** 分区标签图标。 */
  function NavIcon({ id, size = 16 }) {
    return h("svg", {
      viewBox: "0 0 16 16",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.4,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
    }, ...(NAV_ICONS[id] || []).map((d, index) => h("path", { key: index, d })));
  }

  /**
   * 单行字体输入（带 datalist 建议；本地草稿避免归一过程打断输入）。
   * @param {{field: "textFont"|"codeFont", labelKey: string, listId: string}} props 参数。
   * @returns {any} 行节点。
   */
  function FontRow({ field, labelKey, listId }) {
    const snapshot = useAppearanceSnapshot();
    const stored = snapshot.values[field];
    const [draft, setDraft] = React.useState(null);
    const shown = draft === null ? stored : draft;
    return h("div", { className: "cx-settings-field" },
      h("div", { className: "cx-settings-field-head" },
        h("span", { className: "cx-settings-label" }, t(labelKey)),
        h("button", {
          type: "button",
          className: "cx-settings-btn cx-settings-btn-ghost",
          disabled: stored === "",
          onClick: () => {
            setDraft(null);
            store.update({ [field]: "" });
          },
        }, t("reset"))
      ),
      h("input", {
        className: "cx-settings-input",
        type: "text",
        list: listId,
        spellCheck: false,
        autoComplete: "off",
        placeholder: t("fontPlaceholder"),
        value: shown,
        onChange: (event) => {
          const raw = event.currentTarget.value;
          setDraft(raw);
          store.update({ [field]: raw });
        },
        onBlur: () => setDraft(null),
        "aria-label": t(labelKey),
      })
    );
  }

  /**
   * 单行字号滑杆（null = 跟随宿主）。
   * @param {{role: "text"|"code", field: "textSize"|"codeSize", labelKey: string}} props 参数。
   * @returns {any} 行节点。
   */
  function SizeRow({ role, field, labelKey }) {
    const snapshot = useAppearanceSnapshot();
    const spec = SIZE_SPECS[role];
    const value = snapshot.values[field];
    const sliderValue = value === null ? spec.fallback : value;
    return h("div", { className: "cx-settings-field" },
      h("div", { className: "cx-settings-field-head" },
        h("span", { className: "cx-settings-label" }, t(labelKey)),
        h("button", {
          type: "button",
          className: "cx-settings-btn cx-settings-btn-ghost",
          disabled: value === null,
          onClick: () => store.update({ [field]: null }),
        }, t("reset"))
      ),
      h("div", { className: "cx-settings-range" },
        h("input", {
          type: "range",
          min: spec.min,
          max: spec.max,
          step: 1,
          value: sliderValue,
          onChange: (event) => store.update({ [field]: normalizeSize(Number(event.currentTarget.value), role) }),
          "aria-label": t(labelKey),
          "aria-valuetext": value === null ? t("sizeDefault", { px: spec.fallback }) : t("sizeValue", { px: value }),
        }),
        h("span", { className: "cx-settings-value" },
          value === null ? t("sizeDefault", { px: spec.fallback }) : t("sizeValue", { px: value }))
      )
    );
  }

  /**
   * 分段选择（单选，role=radiogroup）。
   * @param {{label: string, hint?: string, value: string, options: Array<{value: string, label: string}>, onChange: (value: string) => void, wide?: boolean, disabled?: boolean}} props 参数。
   * @returns {any} 控件节点。
   */
  function Segmented({ label, hint, value, options, onChange, wide, disabled }) {
    return h("div", { className: "cx-settings-field" },
      h("div", { className: "cx-settings-field-head" },
        h("span", { className: "cx-settings-label" }, label),
        hint ? h("span", { className: "cx-settings-hint" }, hint) : null
      ),
      h("div", { className: "cx-settings-seg" + (wide ? " is-wide" : ""), role: "radiogroup", "aria-label": label },
        options.map((option) => h("button", {
          key: option.value,
          type: "button",
          role: "radio",
          "aria-checked": value === option.value ? "true" : "false",
          "aria-disabled": disabled ? "true" : undefined,
          disabled: disabled === true,
          className: "cx-settings-seg-item" + (value === option.value ? " is-on" : ""),
          onClick: () => onChange(option.value),
        }, option.label))
      )
    );
  }

  /**
   * 开关（role=switch）。
   * @param {{label: string, hint?: string, checked: boolean, onChange: (next: boolean) => void}} props 参数。
   * @returns {any} 控件节点。
   */
  function Switch({ label, hint, checked, onChange }) {
    return h("div", { className: "cx-settings-field cx-settings-field-inline" },
      h("div", { className: "cx-settings-field-copy" },
        h("span", { className: "cx-settings-label" }, label),
        hint ? h("span", { className: "cx-settings-hint" }, hint) : null
      ),
      h("button", {
        type: "button",
        role: "switch",
        "aria-checked": checked ? "true" : "false",
        "aria-label": label,
        className: "cx-settings-switch" + (checked ? " is-on" : ""),
        onClick: () => onChange(!checked),
      }, h("span", { className: "cx-settings-switch-knob", "aria-hidden": true }))
    );
  }

  /**
   * 色板选择：每张卡片用「表面 + 卡片 + 墨色 + 强调点」四色示意。
   * @returns {any} 控件节点。
   */
  function PalettePicker() {
    const snapshot = useAppearanceSnapshot();
    const values = snapshot.values;
    const accent = ACCENTS[values.accent] || ACCENTS.coral;
    const cards = PALETTE_IDS.map((id) => {
      const palette = PALETTES[id];
      let swatch;
      if (id === "native") {
        swatch = NATIVE_SWATCH;
      } else {
        const layer = buildTokenLayer({ palette: id, accent: values.accent, contrast: values.contrast });
        const pick = (name, mode) => {
          const pair = layer[name];
          return pair ? pair[mode] : "transparent";
        };
        swatch = {
          light: {
            bg: pick("--dsw-alias-bg-base", "light"),
            card: pick("--dsw-alias-bg-layer-1", "light"),
            ink: pick("--dsw-alias-label-primary", "light"),
            dim: pick("--dsw-alias-label-tertiary", "light"),
            accent: pick("--dsw-alias-state-business-primary", "light"),
          },
          dark: {
            bg: pick("--dsw-alias-bg-base", "dark"),
            card: pick("--dsw-alias-bg-layer-1", "dark"),
            ink: pick("--dsw-alias-label-primary", "dark"),
            dim: pick("--dsw-alias-label-tertiary", "dark"),
            accent: pick("--dsw-alias-state-business-primary", "dark"),
          },
        };
      }
      return h("button", {
        key: id,
        type: "button",
        role: "radio",
        "aria-checked": values.palette === id ? "true" : "false",
        "aria-label": palette.label[localeKey()] || palette.label.zh,
        className: "cx-settings-palette" + (values.palette === id ? " is-on" : ""),
        onClick: () => store.update({ palette: id }),
      },
        h("span", { className: "cx-settings-palette-face" },
          ["light", "dark"].map((mode) => h("span", {
            key: mode,
            className: "cx-settings-palette-half is-" + mode,
            style: { background: swatch[mode].bg },
          },
            h("span", { className: "cx-settings-palette-sheet", style: { background: swatch[mode].card } },
              h("i", { className: "cx-settings-palette-line", style: { background: swatch[mode].ink } }),
              h("i", { className: "cx-settings-palette-line is-dim", style: { background: swatch[mode].dim } })
            ),
            h("span", { className: "cx-settings-palette-dot", style: { background: swatch[mode].accent } })
          ))
        ),
        h("span", { className: "cx-settings-palette-label" }, palette.label[localeKey()] || palette.label.zh),
        h("span", { className: "cx-settings-palette-hint" }, palette.hint[localeKey()] || palette.hint.zh)
      );
    });
    return h("div", { className: "cx-settings-field" },
      h("div", { className: "cx-settings-field-head" },
        h("span", { className: "cx-settings-label" }, t("paletteLabel")),
        h("span", { className: "cx-settings-hint" }, t("paletteDesc"))
      ),
      h("div", { className: "cx-settings-palettes", role: "radiogroup", "aria-label": t("paletteLabel") }, ...cards)
    );
  }

  /** 当前 locale 的词典键（色板标签取中文/英文）。 */
  function localeKey() {
    try {
      const snapshot = typeof locale?.getSnapshot === "function" ? locale.getSnapshot() : null;
      const active = typeof snapshot?.active === "string" ? snapshot.active : "";
      return /^en\b/i.test(active) ? "en" : "zh";
    } catch (_error) {
      return "zh";
    }
  }

  /**
   * 强调色选择（色点 + 名称）。
   * @returns {any} 控件节点。
   */
  function AccentPicker() {
    const snapshot = useAppearanceSnapshot();
    const values = snapshot.values;
    /* 原生模式不覆盖宿主强调色：整组禁用并给出说明（避免「选了没反应」）。 */
    const disabled = values.palette === "native";
    const chips = ACCENT_IDS.map((id) => {
      const accent = ACCENTS[id];
      const layer = buildTokenLayer({ palette: values.palette === "native" ? "paper" : values.palette, accent: id, contrast: values.contrast });
      const dot = layer["--dsw-alias-state-business-primary"]?.light || "#E8583A";
      return h("button", {
        key: id,
        type: "button",
        role: "radio",
        "aria-checked": values.accent === id ? "true" : "false",
        disabled,
        className: "cx-settings-accent" + (values.accent === id && !disabled ? " is-on" : ""),
        onClick: () => store.update({ accent: id }),
      },
        h("span", { className: "cx-settings-accent-dot", style: { background: dot }, "aria-hidden": true }),
        h("span", null, accent.label[localeKey()] || accent.label.zh)
      );
    });
    return h("div", { className: "cx-settings-field" },
      h("div", { className: "cx-settings-field-head" },
        h("span", { className: "cx-settings-label" }, t("accentLabel")),
        h("span", { className: "cx-settings-hint" }, t("accentDesc"))
      ),
      h("div", { className: "cx-settings-accents", role: "radiogroup", "aria-label": t("accentLabel") }, ...chips)
    );
  }

  /**
   * 实时预览卡：迷你会话（侧栏轨 + 标题 + 用户/助手消息 + 代码 + 输入框）。
   * @returns {any} 预览节点。
   */
  function PreviewCard() {
    const snapshot = useAppearanceSnapshot();
    const logo = snapshot.values.logo;
    return h("section", { className: "cx-settings-card cx-settings-preview-card" },
      h("div", { className: "cx-settings-card-head" },
        h("div", null,
          h("h3", { className: "cx-settings-card-title" }, t("previewTitleLive")),
          h("p", { className: "cx-settings-card-desc" }, t("previewSubtitle"))
        )
      ),
      h("div", { className: "cx-settings-preview-window", "aria-hidden": true },
        h("div", { className: "cx-settings-preview-rail" },
          logo === null
            ? h("span", { className: "cx-settings-preview-logo" })
            : h("img", { className: "cx-settings-preview-logo", src: logo.dataUrl, alt: "" }),
          h("span", { className: "cx-settings-preview-chip is-accent" }),
          h("span", { className: "cx-settings-preview-chip" }),
          h("span", { className: "cx-settings-preview-chip" })
        ),
        h("div", { className: "cx-settings-preview-main" },
          h("div", { className: "cx-settings-preview-title" }, t("previewSidebar")),
          h("div", { className: "cx-settings-preview-msg is-user" }, t("previewUser")),
          h("div", { className: "cx-settings-preview-msg is-assistant" }, t("previewAssistant")),
          h("div", { className: "cx-settings-preview-code" }, t("previewCode")),
          h("div", { className: "cx-settings-preview-composer" },
            h("span", { className: "cx-settings-preview-placeholder" }, t("fontPlaceholder")),
            h("span", { className: "cx-settings-preview-send" })
          )
        )
      )
    );
  }

  /**
   * Logo 卡片：选择/拖入/恢复默认 + 预览。
   * @returns {any} 卡片节点。
   */
  function LogoCard() {
    const snapshot = useAppearanceSnapshot();
    const logo = snapshot.values.logo;
    const inputRef = React.useRef(null);
    const [busy, setBusy] = React.useState(false);
    const [dragging, setDragging] = React.useState(false);
    const [errorKey, setErrorKey] = React.useState("");

    const handleFile = React.useCallback(async (file) => {
      if (!file) return;
      setBusy(true);
      setErrorKey("");
      try {
        store.setLogo(await readLogoFile(file));
      } catch (error) {
        const key = LOGO_ERROR_COPY[/** @type {Error} */ (error)?.message] ?? "logoErrorRead";
        setErrorKey(key);
      } finally {
        setBusy(false);
      }
    }, []);

    const openPicker = () => {
      if (busy) return;
      inputRef.current?.click();
    };

    return h("div", { className: "cx-settings-block" },
      h("div", { className: "cx-settings-block-head" },
        h("h4", { className: "cx-settings-block-title" }, t("logoTitle")),
        h("p", { className: "cx-settings-block-desc" }, t("logoDesc"))
      ),
      h("div", { className: "cx-settings-logo-row" },
        h("div", { className: "cx-settings-logo-preview" },
          logo === null
            ? h("span", { className: "cx-settings-logo-empty", "aria-hidden": true }, "—")
            : h("img", { src: logo.dataUrl, alt: "", decoding: "async" })
        ),
        h("button", {
          type: "button",
          className: "cx-settings-drop",
          "data-dragging": dragging ? "true" : "false",
          "data-busy": busy ? "true" : "false",
          "aria-label": t("logoAria"),
          onClick: openPicker,
          onDragOver: (event) => {
            event.preventDefault();
            if (!dragging) setDragging(true);
          },
          onDragLeave: () => setDragging(false),
          onDrop: (event) => {
            event.preventDefault();
            setDragging(false);
            const file = event.dataTransfer?.files?.[0];
            void handleFile(file);
          },
        },
          h("span", { className: "cx-settings-drop-title" }, busy ? t("logoUploading") : t("logoDrop")),
          h("span", { className: "cx-settings-drop-hint" }, t("logoDropHint"))
        )
      ),
      h("div", { className: "cx-settings-tools" },
        h("span", { className: "cx-settings-status" },
          logo === null
            ? t("logoDefault")
            : t("logoCurrent", { name: logo.name || "image" })),
        h("div", { className: "cx-settings-actions" },
          h("button", {
            type: "button",
            className: "cx-settings-btn",
            disabled: busy,
            onClick: openPicker,
          }, t("logoChoose")),
          h("button", {
            type: "button",
            className: "cx-settings-btn cx-settings-btn-ghost",
            disabled: logo === null || busy,
            onClick: () => {
              setErrorKey("");
              store.clearLogo();
            },
          }, t("logoReset"))
        )
      ),
      errorKey
        ? h("p", { className: "cx-settings-note", role: "alert" }, t(errorKey))
        : null,
      h("input", {
        ref: inputRef,
        type: "file",
        accept: "image/png,image/jpeg,image/svg+xml,image/webp",
        style: { display: "none" },
        tabIndex: -1,
        "aria-hidden": true,
        onChange: (event) => {
          const input = event.currentTarget;
          const file = input.files?.[0];
          input.value = "";
          void handleFile(file);
        },
      })
    );
  }

  /**
   * 数据区：导出 / 导入 JSON。
   * @returns {any} 数据区节点。
   */
  function DataTools() {
    const inputRef = React.useRef(null);
    const [status, setStatus] = React.useState("");
    const [statusKind, setStatusKind] = React.useState("ok");

    const download = () => {
      try {
        const text = serializeAppearance(store.getSnapshot().values);
        const blob = new Blob([text], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "codex-style-appearance.json";
        anchor.rel = "noopener";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        setTimeout(() => URL.revokeObjectURL(url), 0);
        setStatusKind("ok");
        setStatus(t("exportDone"));
      } catch (_error) {
        setStatusKind("error");
        setStatus(t("importErrorShape"));
      }
    };

    const importFile = async (file) => {
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = parseAppearanceImport(text);
        if (parsed.ok === false) {
          setStatusKind("error");
          setStatus(t(parsed.error === "parse" ? "importErrorParse" : "importErrorShape"));
          return;
        }
        store.replace(parsed.values);
        setStatusKind("ok");
        setStatus(t("importOk"));
      } catch (_error) {
        setStatusKind("error");
        setStatus(t("importErrorShape"));
      }
    };

    return h("div", { className: "cx-settings-block" },
      h("div", { className: "cx-settings-block-head" },
        h("h4", { className: "cx-settings-block-title" }, t("navData")),
        h("p", { className: "cx-settings-block-desc" }, t("dataImportHint"))
      ),
      h("div", { className: "cx-settings-actions" },
        h("button", { type: "button", className: "cx-settings-btn", onClick: download }, t("dataExport")),
        h("button", { type: "button", className: "cx-settings-btn", onClick: () => inputRef.current?.click() }, t("dataImport"))
      ),
      status
        ? h("p", { className: "cx-settings-note" + (statusKind === "error" ? " is-error" : ""), role: "status" }, status)
        : null,
      h("input", {
        ref: inputRef,
        type: "file",
        accept: "application/json,.json",
        style: { display: "none" },
        tabIndex: -1,
        "aria-hidden": true,
        onChange: (event) => {
          const input = event.currentTarget;
          const file = input.files?.[0];
          input.value = "";
          void importFile(file);
        },
      })
    );
  }

  /**
   * 分区卡片外壳：标题 + 已改徽标 + 本区恢复默认。
   * @param {{section: any, dirty: number, children: any[]}} props 参数。
   * @returns {any} 分区节点。
   */
  function SectionCard({ section, dirty, children }) {
    const title = t(section.titleKey);
    /* React 的 props.children：0 个 = undefined，1 个 = 元素本身，多个 = 数组。
     * 统一成数组再展开（否则单子元素时展开会抛 not iterable）。 */
    const body = children === undefined ? [] : Array.isArray(children) ? children : [children];
    return h("section", { className: "cx-settings-card", id: "cx-settings-" + section.id, "data-section": section.id },
      h("div", { className: "cx-settings-card-head" },
        h("div", null,
          h("h3", { className: "cx-settings-card-title" }, title),
          h("p", { className: "cx-settings-card-desc" }, t(section.descKey))
        ),
        h("div", { className: "cx-settings-card-tools" },
          dirty > 0
            ? h("span", { className: "cx-settings-badge" }, t("modifiedCount", { count: dirty }))
            : null,
          dirty > 0
            ? h("button", {
              type: "button",
              className: "cx-settings-btn cx-settings-btn-ghost",
              onClick: () => {
                const patch = {};
                for (const field of section.fields) patch[field] = APPEARANCE_DEFAULTS[field];
                store.update(patch);
              },
            }, t("sectionReset"))
            : null
        )
      ),
      ...body
    );
  }

  /**
   * 设置页正文。
   * @returns {any} 页面节点。
   */
  function AppearancePage() {
    const snapshot = useAppearanceSnapshot();
    useLocaleRevision();
    const values = snapshot.values;
    const tabsRef = React.useRef(null);
    const panelRef = React.useRef(null);
    const switched = React.useRef(false);
    const [active, setActive] = React.useState(SECTIONS[0].id);

    // 切页后把新面板顶到视口顶部（配合 CSS 的 scroll-margin-top 让开 sticky 标签栏）：
    // 既保证标签栏始终在手边，也不会停在上一版面翻到一半的位置。
    React.useEffect(() => {
      if (!switched.current) {
        switched.current = true;
        return;
      }
      const panel = panelRef.current;
      if (panel && typeof panel.scrollIntoView === "function") panel.scrollIntoView({ block: "start" });
    }, [active]);

    /** 标签 / 面板的 DOM id（ARIA tabs 双向往来）。 */
    const tabId = (id) => "cx-settings-tab-" + id;
    const panelId = (id) => "cx-settings-panel-" + id;

    /**
     * 切换分区：只换面板内容，不再靠滚动定位。
     * @param {string} id 分区 id。
     */
    const activate = (id) => setActive(id);

    /**
     * 标签键盘导航（ARIA tabs：方向键换页并跟随焦点，Home/End 到两端）。
     * @param {any} event keydown 事件。
     */
    const onTabKeyDown = (event) => {
      const index = SECTIONS.findIndex((section) => section.id === active);
      const next = nextTabIndex(SECTIONS.length, index, event.key);
      if (next < 0 || next === index) return;
      event.preventDefault();
      activate(SECTIONS[next].id);
      const node = tabsRef.current?.querySelector?.("[data-tab='" + SECTIONS[next].id + "']");
      if (node && typeof node.focus === "function") node.focus();
    };

    /**
     * 脏计数：只比「用户覆盖」字段。
     * @param {any} section 分区。
     * @returns {number} 改动项数。
     */
    const dirtyOf = (section) => section.fields.reduce((count, field) => {
      const current = values[field];
      const base = APPEARANCE_DEFAULTS[field];
      if (Array.isArray(current) || Array.isArray(base) || (current && typeof current === "object")) {
        return count + (JSON.stringify(current) === JSON.stringify(base) ? 0 : 1);
      }
      return count + (current === base ? 0 : 1);
    }, 0);

    const dirtyTotal = SECTIONS.reduce((count, section) => count + dirtyOf(section), 0);

    const nativeMode = values.palette === "native";
    const colorSection = h(SectionCard, { key: "color", section: SECTIONS[0], dirty: dirtyOf(SECTIONS[0]) },
      h(PalettePicker),
      nativeMode ? h("p", { className: "cx-settings-note" }, t("nativeLimitedHint")) : null,
      h(AccentPicker),
      h(Segmented, {
        label: t("contrastLabel"),
        hint: t("contrastHint"),
        disabled: nativeMode,
        value: values.contrast,
        onChange: (next) => store.update({ contrast: next }),
        options: CONTRAST_IDS.map((id) => ({ value: id, label: t(id === "standard" ? "contrastStandard" : "contrastEnhanced") })),
      })
    );

    const typeSection = h(SectionCard, { key: "type", section: SECTIONS[1], dirty: dirtyOf(SECTIONS[1]) },
      h("datalist", { id: "cx-font-text-list" },
        FONT_PRESETS.text.map((preset) => h("option", { key: preset.value, value: preset.value }, preset.label))),
      h("datalist", { id: "cx-font-code-list" },
        FONT_PRESETS.code.map((preset) => h("option", { key: preset.value, value: preset.value }, preset.label))),
      h(FontRow, { field: "textFont", labelKey: "textFontLabel", listId: "cx-font-text-list" }),
      h(FontRow, { field: "codeFont", labelKey: "codeFontLabel", listId: "cx-font-code-list" }),
      h(SizeRow, { role: "text", field: "textSize", labelKey: "sizeTextLabel" }),
      h(SizeRow, { role: "code", field: "codeSize", labelKey: "sizeCodeLabel" }),
      h(Segmented, {
        label: t("widthLabel"),
        hint: t("widthHint"),
        value: values.width,
        onChange: (next) => store.update({ width: next }),
        options: WIDTH_IDS.map((id) => ({ value: id, label: t(id === "auto" ? "widthAuto" : id === "narrow" ? "widthNarrow" : "widthWide") })),
      }),
      h(Segmented, {
        label: t("densityLabel"),
        hint: t("densityHint"),
        value: values.density,
        onChange: (next) => store.update({ density: next }),
        options: DENSITY_IDS.map((id) => ({ value: id, label: t(id === "comfortable" ? "densityComfortable" : "densityCompact") })),
      })
    );

    const uiSection = h(SectionCard, { key: "ui", section: SECTIONS[2], dirty: dirtyOf(SECTIONS[2]) },
      h(LogoCard),
      h(Segmented, {
        label: t("radiusLabel"),
        hint: t("radiusHint"),
        value: values.radius,
        onChange: (next) => store.update({ radius: next }),
        options: RADIUS_IDS.map((id) => ({ value: id, label: t(id === "standard" ? "radiusStandard" : id === "sharp" ? "radiusSharp" : "radiusSoft") })),
      }),
      h(Segmented, {
        label: t("motionLabel"),
        hint: t("motionHint"),
        value: values.motion,
        onChange: (next) => store.update({ motion: next }),
        options: MOTION_IDS.map((id) => ({ value: id, label: t(id === "full" ? "motionFull" : "motionReduced") })),
      }),
      h(Switch, {
        label: t("flyoutDotsLabel"),
        hint: t("flyoutDotsHint"),
        checked: values.flyoutDots,
        onChange: (next) => store.update({ flyoutDots: next }),
      }),
      h(Switch, {
        label: t("grabberLabel"),
        hint: t("grabberHint"),
        checked: values.grabber,
        onChange: (next) => store.update({ grabber: next }),
      })
    );

    const dataSection = h(SectionCard, { key: "data", section: SECTIONS[3], dirty: dirtyOf(SECTIONS[3]) },
      h(DataTools)
    );

    const panels = { color: colorSection, type: typeSection, ui: uiSection, data: dataSection };
    const current = SECTIONS.find((section) => section.id === active) ?? SECTIONS[0];

    return h("div", { className: OWN.settings, "data-codex-settings": "" },
      h("header", { className: "cx-settings-head" },
        h("h2", null, t("title")),
        h("p", { className: "cx-settings-intro" }, t("intro"))
      ),
      h("div", { className: "cx-settings-tabs", role: "tablist", "aria-label": t("title"), ref: tabsRef },
        SECTIONS.map((section) => {
          const on = section.id === active;
          const dirty = dirtyOf(section);
          return h("button", {
            key: section.id,
            type: "button",
            role: "tab",
            id: tabId(section.id),
            "data-tab": section.id,
            className: "cx-settings-tab" + (on ? " is-on" : "") + (dirty > 0 ? " has-dirty" : ""),
            "aria-selected": on ? "true" : "false",
            "aria-controls": panelId(section.id),
            tabIndex: on ? 0 : -1,
            onClick: () => activate(section.id),
            onKeyDown: onTabKeyDown,
          },
            h(NavIcon, { id: section.id }),
            h("span", null, t(section.navKey)),
            dirty > 0 ? h("span", { className: "cx-settings-tab-dot", "aria-hidden": true }) : null
          );
        })
      ),
      h("div", {
        key: current.id,
        className: "cx-settings-panel",
        ref: panelRef,
        role: "tabpanel",
        id: panelId(current.id),
        "aria-labelledby": tabId(current.id),
        tabIndex: -1,
      },
        current.preview ? h(PreviewCard) : null,
        panels[current.id]
      ),
      snapshot.storageError
        ? h("p", { className: "cx-settings-note", role: "status" }, t("storageError"))
        : null,
      h("footer", { className: "cx-settings-footer" },
        h("p", { className: "cx-settings-footer-note" }, t("footerNote")),
        h("button", {
          type: "button",
          className: "cx-settings-btn",
          disabled: dirtyTotal === 0,
          onClick: () => store.reset(),
        }, t("footerReset"))
      )
    );
  }

  /**
   * 设置页入口（settings.section / plugins.bundle.config 共用；summary 只给一行摘要）。
   * @returns {any} 节点。
   */
  function AppearanceSection(props) {
    if (props?.view === "summary") {
      return h("span", { className: OWN.settings + "-summary" }, t("summary"));
    }
    return h(AppearancePage);
  }

  /**
   * 侧栏左上角自定义标志（sidebar.brand.mark 占用者）。
   * @param {{size?: number}} props 宿主给的目标尺寸。
   * @returns {any} img 节点或 null。
   */
  function BrandMark({ size }) {
    const snapshot = useAppearanceSnapshot();
    const logo = snapshot.values.logo;
    if (logo === null) return null;
    const px = typeof size === "number" && size > 0 ? size : 24;
    return h("img", {
      className: OWN.brandImage,
      src: logo.dataUrl,
      alt: "",
      width: px,
      height: px,
      draggable: false,
      decoding: "async",
      style: { width: px + "px", height: px + "px" },
    });
  }

  /**
   * 左下角入口（sidebar.footer.action；位于账户行上方）。
   *
   * 与 sidebar 其它图标一致：**纯图标按钮**（无文字），名称只走 aria-label
   * 与悬停浮层（rail.js 自绘组，同 Cordis 徽章）。宿主 `wide` 不参与形态
   * 决策——图标轨布局下 footArea 永远是 56px 图标列，展开态也不放文字，
   * 避免 40×36 芯片里塞标签挤压其它图标。
   * @param {{wide?: boolean, openSettings?: () => void}} props 宿主列状态与打开动作。
   * @returns {any} 按钮节点。
   */
  function SettingsEntry({ openSettings }) {
    useLocaleRevision();
    const label = t("entry");
    return h("button", {
      type: "button",
      className: OWN.settingsEntry,
      "aria-label": label,
      "aria-haspopup": "dialog",
      onClick: (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (typeof openSettings === "function") openSettings();
      },
    },
      h(SlidersIcon, { size: 24 })
    );
  }

  /**
   * 设置导航图标（settings.section.icon；id 与本插件 section 对齐）。
   * @param {{size?: number}} props 宿主给的图标尺寸。
   * @returns {any} svg 节点。
   */
  function SectionIcon({ size }) {
    return h(SlidersIcon, { size: typeof size === "number" && size > 0 ? size : 16 });
  }

  return { AppearanceSection, BrandMark, SettingsEntry, SectionIcon };
}
