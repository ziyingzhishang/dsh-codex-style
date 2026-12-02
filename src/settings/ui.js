/* ==========================================================================
 * 外观设置 UI（React 组件；宿主 Slot 负责渲染与卸载）。
 *
 * 状态来源单一：settings/model.js 的 store（localStorage 持久化），
 * 组件用 useSyncExternalStore 订阅（React <18 时退化为 useState+effect）。
 * 所有交互立即写 store → apply.js 的样式层热更新 → 界面即时变化。
 * 这里不做任何宿主 DOM 读取/改写：入口与标志都通过公开 Slot 挂载。
 * ========================================================================== */
import { OWN } from "../dom-contract.js";
import { FONT_PRESETS, SIZE_SPECS, normalizeSize } from "./model.js";
import { readLogoFile, LOGO_ERRORS } from "./files.js";

/** 错误码 → 文案键。 */
const LOGO_ERROR_COPY = {
  [LOGO_ERRORS.type]: "logoErrorType",
  [LOGO_ERRORS.size]: "logoErrorSize",
  [LOGO_ERRORS.read]: "logoErrorRead",
  [LOGO_ERRORS.large]: "logoErrorLarge",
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

  /**
   * 单行字体输入（带 datalist 建议；本地草稿避免归一过程打断输入）。
   * @param {{field: "textFont"|"codeFont", labelKey: string, presetKey: "text"|"code", listId: string}} props 参数。
   * @returns {any} 行节点。
   */
  function FontRow({ field, labelKey, presetKey, listId }) {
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

    return h("section", { className: "cx-settings-card" },
      h("div", { className: "cx-settings-card-head" },
        h("div", null,
          h("h3", { className: "cx-settings-card-title" }, t("logoTitle")),
          h("p", { className: "cx-settings-card-desc" }, t("logoDesc"))
        )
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
   * 字体卡片：正文字体 + 代码字体 + 字号 + 实时预览。
   * @returns {any} 卡片节点。
   */
  function FontCard() {
    const snapshot = useAppearanceSnapshot();
    const listIds = { text: "cx-font-text-list", code: "cx-font-code-list" };
    return h("section", { className: "cx-settings-card" },
      h("div", { className: "cx-settings-card-head" },
        h("div", null,
          h("h3", { className: "cx-settings-card-title" }, t("fontTitle")),
          h("p", { className: "cx-settings-card-desc" }, t("fontDesc"))
        )
      ),
      h("datalist", { id: listIds.text },
        FONT_PRESETS.text.map((preset) => h("option", { key: preset.value, value: preset.value }, preset.label))),
      h("datalist", { id: listIds.code },
        FONT_PRESETS.code.map((preset) => h("option", { key: preset.value, value: preset.value }, preset.label))),
      h(FontRow, { field: "textFont", labelKey: "textFontLabel", presetKey: "text", listId: listIds.text }),
      h(FontRow, { field: "codeFont", labelKey: "codeFontLabel", presetKey: "code", listId: listIds.code }),
      h(SizeRow, { role: "text", field: "textSize", labelKey: "sizeTextLabel" }),
      h(SizeRow, { role: "code", field: "codeSize", labelKey: "sizeCodeLabel" }),
      h("div", { className: "cx-settings-preview", "aria-hidden": true },
        h("span", { className: "cx-settings-preview-title" }, t("previewTitle")),
        h("span", { className: "cx-settings-preview-text" }, t("previewText")),
        h("span", { className: "cx-settings-preview-code" }, t("previewCode"))
      ),
      snapshot.storageError
        ? h("p", { className: "cx-settings-note", role: "status" }, t("storageError"))
        : null
    );
  }

  /**
   * 设置页正文。
   * @returns {any} 页面节点。
   */
  function AppearancePage() {
    const snapshot = useAppearanceSnapshot();
    useLocaleRevision();
    return h("div", { className: OWN.settings, "data-codex-settings": "" },
      h("header", { className: "cx-settings-head" },
        h("h2", null, t("title")),
        h("p", { className: "cx-settings-intro" }, t("intro"))
      ),
      h(LogoCard),
      h(FontCard),
      h("footer", { className: "cx-settings-footer" },
        h("p", { className: "cx-settings-footer-note" }, t("footerNote")),
        h("button", {
          type: "button",
          className: "cx-settings-btn",
          disabled: snapshot.values.logo === null
            && snapshot.values.textFont === ""
            && snapshot.values.codeFont === ""
            && snapshot.values.textSize === null
            && snapshot.values.codeSize === null,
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
