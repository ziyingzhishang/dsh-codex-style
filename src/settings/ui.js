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
import { detectLocale, resolveKey } from "../i18n.js";
import { OWN } from "../dom-contract.js";
import {
  ACCENT_IDS,
  APPEARANCE_DEFAULTS,
  CONTRAST_IDS,
  FONT_PRESETS,
  LAYERED_IDS,
  MOTION_IDS,
  PALETTE_IDS,
  RADIUS_IDS,
  LANG_OPTIONS,
  RAIL_IDS,
  TEMP_IDS,
  SIZE_SPECS,
  TYPOGRAPHY_PRESETS,
  matchTypographyPreset,
  normalizeHexColor,
  normalizeSize,
  parseAppearanceImport,
  previewStyle,
  serializeAppearance,
  typographyPresetPatch,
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
  {
    id: "color",
    navKey: "navColor",
    titleKey: "sectionColorTitle",
    descKey: "sectionColorDesc",
    preview: true,
    fields: ["palette", "accent", "accentCustom", "temp", "layered", "contrast"],
  },
  {
    id: "type",
    navKey: "navType",
    titleKey: "sectionTypeTitle",
    descKey: "sectionTypeDesc",
    preview: true,
    fields: ["textFont", "codeFont", "textSize", "codeSize", "width", "lineHeight", "density"],
  },
  {
    id: "ui",
    navKey: "navInterface",
    titleKey: "sectionInterfaceTitle",
    descKey: "sectionInterfaceDesc",
    preview: true,
    fields: ["uiLang", "logo", "rail", "radius", "motion", "flyoutDots", "grabber"],
  },
  {
    id: "data",
    navKey: "navData",
    titleKey: "sectionDataTitle",
    descKey: "sectionDataDesc",
    preview: true,
    fields: ["ts", "digest"],
  },
];

/** 色温档 → 文案键（滑杆的 aria-valuetext 与档位名共用）。 */
const TEMP_COPY_KEYS = {
  cool: "tempCoolLevel",
  neutral: "tempNeutralLevel",
  warm: "tempWarmLevel",
};

/**
 * 色温档取文案键。
 * @param {string} id 色温档 id。
 * @returns {string} 文案键；未知档回落中性。
 */
function tempKey(id) {
  return TEMP_COPY_KEYS[id] || TEMP_COPY_KEYS.neutral;
}

/** 原生模式（关闭配色层）的色板展示色：跟宿主中性面 + 宿主蓝。 */
const NATIVE_SWATCH = {
  light: { bg: "#F4F4F3", card: "#FFFFFF", ink: "#1B1B1B", dim: "#6B6B6B", accent: "#4D6BFE" },
  dark: { bg: "#17181A", card: "#232426", ink: "#F2F2F2", dim: "#A0A0A0", accent: "#6E8BFF" },
};

/** 分区标签图标（16px 线性图标，与宿主设置页同语言）。 */
const NAV_ICONS = {
  color: ["M8 2.2c-2.6 3.2-4 5.2-4 7a4 4 0 0 0 8 0c0-1.8-1.4-3.8-4-7z"],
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
  const useExternal =
    typeof React.useSyncExternalStore === "function" ? React.useSyncExternalStore : null;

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
      if (locale === undefined || locale === null || typeof locale.subscribe !== "function")
        return () => {};
      return locale.subscribe(listener);
    }, []);
    const getRevision = React.useCallback(() => {
      if (locale === undefined || locale === null || typeof locale.getSnapshot !== "function")
        return 0;
      const snapshot = locale.getSnapshot();
      if (typeof snapshot?.revision === "number") return snapshot.revision;
      return typeof snapshot?.active === "string" ? snapshot.active : 0;
    }, []);
    if (useExternal !== null) return useExternal(subscribe, getRevision);
    return 0;
  }

  /** 滑杆图标（外观设置语义）。 */
  function SlidersIcon({ size = 16 }) {
    return h(
      "svg",
      {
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
    return h(
      "svg",
      {
        viewBox: "0 0 16 16",
        width: size,
        height: size,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.4,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
      },
      ...(NAV_ICONS[id] || []).map((d, index) => h("path", { key: index, d }))
    );
  }

  /** 预设 id → 文案键（标题 / 参数摘要 / 一句话说明分开，摘要写死档位便于比较）。 */
  const PRESET_COPY = {
    standard: {
      label: "typePresetStandard",
      spec: "typePresetStandardSpec",
      sub: "typePresetStandardSub",
    },
    comfort: {
      label: "typePresetComfort",
      spec: "typePresetComfortSpec",
      sub: "typePresetComfortSub",
    },
    compact: {
      label: "typePresetCompact",
      spec: "typePresetCompactSpec",
      sub: "typePresetCompactSub",
    },
    large: { label: "typePresetLarge", spec: "typePresetLargeSpec", sub: "typePresetLargeSub" },
  };

  /** 字体选择器实体（下拉 + 自定义输入），供微调网格复用，不带标题。 */
  function FontSelect({ field, presets }) {
    const snapshot = useAppearanceSnapshot();
    const value = snapshot.values[field];
    const known = presets.some((preset) => preset.value === value);
    const custom = value !== "" && !known;
    const [draft, setDraft] = React.useState(null);
    const shown = draft === null ? (custom ? value : "") : draft;
    return h(
      "div",
      { className: "cx-settings-font" + (custom ? " is-custom" : "") },
      h(
        "select",
        {
          className: "cx-settings-select",
          value: custom ? "__custom" : "",
          "aria-label": t(field === "textFont" ? "textFontLabel" : "codeFontLabel"),
          onChange: (event) => {
            const next = event.currentTarget.value;
            if (next === "__custom") {
              setDraft(value);
              return;
            }
            setDraft(null);
            store.update({ [field]: next });
          },
        },
        h("option", { value: "" }, t("fontFollow")),
        ...presets.map((preset) =>
          h(
            "option",
            { key: preset.value, value: preset.value },
            preset.label[localeKey()] || preset.label.zh
          )
        ),
        h("option", { value: "__custom" }, t("fontCustom"))
      ),
      custom
        ? h("input", {
            className: "cx-settings-input",
            type: "text",
            spellCheck: false,
            autoComplete: "off",
            placeholder: t("fontCustomPlaceholder"),
            value: shown,
            onChange: (event) => {
              const raw = event.currentTarget.value;
              setDraft(raw);
              store.update({ [field]: raw });
            },
            onBlur: () => setDraft(null),
            "aria-label":
              t(field === "textFont" ? "textFontLabel" : "codeFontLabel") + " " + t("fontCustom"),
          })
        : null
    );
  }

  /** 字号步进器实体（±1），不带标题与跟随开关。 */
  function SizeControl({ role, field }) {
    const snapshot = useAppearanceSnapshot();
    const spec = SIZE_SPECS[role];
    const value = snapshot.values[field];
    const follow = value === null;
    const current = follow ? spec.fallback : value;
    const set = (next) => store.update({ [field]: normalizeSize(next, role) });
    /* 跟随状态下点 ± 视为「从默认档开始微调」：直接落到默认值 ±1，而不是无反应。 */
    const step = (delta) => set(follow ? spec.fallback + delta : current + delta);
    return h(
      "div",
      { className: "cx-settings-stepper" + (follow ? " is-follow" : "") },
      h(
        "button",
        {
          type: "button",
          className: "cx-settings-stepper-btn",
          "aria-label": t("sizeStepDown"),
          disabled: current <= spec.min,
          onClick: () => step(-1),
        },
        "\u2212"
      ),
      h(
        "span",
        { className: "cx-settings-stepper-value", "aria-live": "polite" },
        follow ? t("sizeDefault", { px: spec.fallback }) : t("sizeValue", { px: current })
      ),
      h(
        "button",
        {
          type: "button",
          className: "cx-settings-stepper-btn",
          "aria-label": t("sizeStepUp"),
          disabled: current >= spec.max,
          onClick: () => step(1),
        },
        "+"
      )
    );
  }

  /** 行距档位 → 摘要文案。 */
  function lineHeightText(id) {
    return id === "compact"
      ? t("lineHeightCompact")
      : id === "relaxed"
        ? t("lineHeightRelaxed")
        : t("lineHeightStandard");
  }

  /** 列宽档位 → 摘要文案。 */
  function widthText(id) {
    return id === "narrow"
      ? t("widthSegNarrow")
      : id === "wide"
        ? t("widthSegWide")
        : t("widthSegAuto");
  }

  /**
   * 排版页主体（方向 B：预设优先 + 常驻效果预览）。
   *
   * 结构：排版风格卡（4 个预设卡 + 当前值 chips）→ 高级微调卡（折叠，
   * 两列网格：字体 / 字号 / 列宽 / 行距 / 密度）→ 常驻「当前效果」预览条。
   * 预设只改字号 + 行距 + 列宽，命中与否由 matchTypographyPreset 从当前值
   * 反推，不额外存状态；chips 只读，点击展开微调。
   * @returns {any} 面板节点。
   */
  function TypographyPanel() {
    const snapshot = useAppearanceSnapshot();
    const values = snapshot.values;
    const presetId = matchTypographyPreset(values);
    const [advOpen, setAdvOpen] = React.useState(false);

    const presetTiles = TYPOGRAPHY_PRESETS.map((preset) => {
      const on = preset.id === presetId;
      const copy = PRESET_COPY[preset.id] ?? PRESET_COPY.standard;
      return h(
        "button",
        {
          key: preset.id,
          type: "button",
          role: "radio",
          "aria-checked": on ? "true" : "false",
          "data-preset": preset.id,
          className: "cx-settings-preset" + (on ? " is-on" : ""),
          onClick: () => store.update(typographyPresetPatch(preset.id)),
        },
        h(
          "span",
          { className: "cx-settings-preset-name" },
          t(copy.label),
          preset.id === "standard"
            ? h("span", { className: "cx-settings-preset-tag" }, t("typePresetDefaultTag"))
            : null
        ),
        h("span", { className: "cx-settings-preset-spec" }, t(copy.spec)),
        h("span", { className: "cx-settings-preset-desc" }, t(copy.sub))
      );
    });

    const sizeText =
      values.textSize === null
        ? String(SIZE_SPECS.text.fallback) + "px"
        : String(values.textSize) + "px";
    /* 摘要按原型顺序拼：字体 · 字号 · 列宽 · 行距（原型 id=typeAdvSub 的
       写法是 `${font} · ${px} · ${width} · ${lineHeight}`）。 */
    const fontPreset = FONT_PRESETS.text.find((preset) => preset.value === values.textFont);
    /* "" / null 都表示跟随宿主（下拉首项的空值），与字号的 overlay 语义一致。 */
    const fontText =
      values.textFont === "" || values.textFont === null
        ? t("sizeFollow")
        : fontPreset
          ? fontPreset.label[localeKey()] || fontPreset.label.zh
          : values.textFont;
    const summary =
      presetId === null
        ? t("typeCustomHint")
        : [fontText, sizeText, widthText(values.width), lineHeightText(values.lineHeight)].join(
            " · "
          );

    /* 「跟随宿主」复选框挂在字号步进右侧：原型里字号只有步进器，但插件这边
       需要一条回到「不覆盖」的路，否则一旦调过就回不去 null。 */
    const followBox = (field, role) =>
      h(
        "label",
        { className: "cx-settings-follow" },
        h("input", {
          type: "checkbox",
          checked: values[field] === null,
          onChange: (event) =>
            store.update({
              [field]: event.currentTarget.checked ? null : SIZE_SPECS[role].fallback,
            }),
        }),
        h("span", null, t("sizeFollow"))
      );

    const advBody = advOpen
      ? h(
          "div",
          { className: "cx-settings-adv-body", id: "cx-settings-type-advanced" },
          h(
            SettingsRow,
            { label: t("textFontLabel"), hint: t("textFontHint") },
            h(FontSelect, { field: "textFont", presets: FONT_PRESETS.text })
          ),
          h(
            SettingsRow,
            { label: t("codeFontLabel"), hint: t("codeFontHint") },
            h(FontSelect, { field: "codeFont", presets: FONT_PRESETS.code })
          ),
          h(
            SettingsRow,
            { label: t("sizeTextLabel"), hint: t("sizeTextHint") },
            h(SizeControl, { role: "text", field: "textSize" }),
            followBox("textSize", "text")
          ),
          h(
            SettingsRow,
            { label: t("sizeCodeLabel"), hint: t("sizeCodeHint") },
            h(SizeControl, { role: "code", field: "codeSize" }),
            followBox("codeSize", "code")
          ),
          h(Segmented, {
            label: t("widthLabel"),
            hint: t("widthHint"),
            wide: true,
            value: values.width,
            onChange: (next) => store.update({ width: next }),
            options: [
              { value: "auto", label: t("widthSegAuto") },
              { value: "narrow", label: t("widthSegNarrow") },
              { value: "wide", label: t("widthSegWide") },
            ],
          }),
          h(Segmented, {
            label: t("lineHeightLabel"),
            hint: t("lineHeightHint"),
            wide: true,
            value: values.lineHeight,
            onChange: (next) => store.update({ lineHeight: next }),
            options: [
              { value: "compact", label: t("lineHeightCompact") },
              { value: "standard", label: t("lineHeightStandard") },
              { value: "relaxed", label: t("lineHeightRelaxed") },
            ],
          }),
          h(Segmented, {
            label: t("densityLabel"),
            hint: t("densityHint"),
            wide: true,
            value: values.density,
            onChange: (next) => store.update({ density: next }),
            options: [
              { value: "comfortable", label: t("densityComfortable") },
              { value: "compact", label: t("densityCompact") },
            ],
          })
        )
      : null;

    return h(
      React.Fragment,
      null,
      h(
        "div",
        {
          className: "cx-settings-presets",
          role: "radiogroup",
          "aria-label": t("typePresetTitle"),
        },
        ...presetTiles
      ),
      h(
        "div",
        { className: "cx-settings-adv" },
        h(
          "button",
          {
            type: "button",
            className: "cx-settings-adv-head" + (advOpen ? " is-open" : ""),
            "aria-expanded": advOpen ? "true" : "false",
            "aria-controls": "cx-settings-type-advanced",
            onClick: () => setAdvOpen((open) => !open),
          },
          h(
            "svg",
            {
              className: "cx-settings-adv-caret",
              viewBox: "0 0 12 12",
              width: 12,
              height: 12,
              fill: "none",
              stroke: "currentColor",
              strokeWidth: 1.6,
              "aria-hidden": true,
            },
            h("path", { d: "M4 2.5 8 6l-4 3.5", strokeLinecap: "round", strokeLinejoin: "round" })
          ),
          h("span", { className: "cx-settings-adv-title" }, t("typeAdvanced")),
          h("span", { className: "cx-settings-adv-sub" }, summary)
        ),
        advBody
      )
    );
  }

  /**
   * 设置行（原型 settings-v4 的 .row）：左侧「标题 + 说明」上下堆叠、吃满剩余
   * 宽度，右侧控件同一行、靠右对齐；block 时控件自成一块占满整行（色板用）。
   * @param {{label: string, hint?: string, block?: boolean, disabled?: boolean, children?: any}} props 参数。
   * @returns {any} 行节点。
   */
  function SettingsRow({ label, hint, block, disabled, children }) {
    return h(
      "div",
      {
        className:
          "cx-settings-field" + (block ? " is-block" : "") + (disabled ? " is-disabled" : ""),
      },
      h(
        "div",
        { className: "cx-settings-field-copy" },
        h("span", { className: "cx-settings-label" }, label),
        hint ? h("span", { className: "cx-settings-hint" }, hint) : null
      ),
      h("div", { className: "cx-settings-field-ctl" }, children)
    );
  }

  /**
   * 分段选择（单选，role=radiogroup）。
   * @param {{label: string, hint?: string, value: string, options: Array<{value: string, label: string}>, onChange: (value: string) => void, wide?: boolean, disabled?: boolean}} props 参数。
   * @returns {any} 控件节点。
   */
  function Segmented({ label, hint, value, options, onChange, wide, disabled }) {
    return h(
      SettingsRow,
      { label, hint, disabled },
      h(
        "div",
        {
          className: "cx-settings-seg" + (wide ? " is-wide" : ""),
          role: "radiogroup",
          "aria-label": label,
        },
        options.map((option) =>
          h(
            "button",
            {
              key: option.value,
              type: "button",
              role: "radio",
              "aria-checked": value === option.value ? "true" : "false",
              "aria-disabled": disabled ? "true" : undefined,
              disabled: disabled === true,
              className: "cx-settings-seg-item" + (value === option.value ? " is-on" : ""),
              onClick: () => onChange(option.value),
            },
            option.label
          )
        )
      )
    );
  }

  /**
   * 开关（role=switch）。
   * @param {{label: string, hint?: string, checked: boolean, onChange: (next: boolean) => void}} props 参数。
   * @returns {any} 控件节点。
   */
  function Switch({ label, hint, checked, onChange }) {
    return h(
      SettingsRow,
      { label, hint },
      h(
        "button",
        {
          type: "button",
          role: "switch",
          "aria-checked": checked ? "true" : "false",
          "aria-label": label,
          className: "cx-settings-switch" + (checked ? " is-on" : ""),
          onClick: () => onChange(!checked),
        },
        h("span", { className: "cx-settings-switch-knob", "aria-hidden": true })
      )
    );
  }

  /**
   * 背景色温：偏冷 ← 中性 → 偏暖（三段，palette.js 的 hue shift）。
   *
   * 2026-12-09 按 settings-v4 原型改为三段按钮：色温在真机上只有「冷/中性/暖」
   * 三种被用户实际区分的取值，滑杆 5 档反而让中间档语义模糊（滑到 1.5 档算冷还是
   * 中性？），且滑杆的刻度点在深色下辨识度低。分段按钮把三档写成文字，一眼可选。
   * @returns {any} 控件节点。
   */
  function TempControl() {
    const snapshot = useAppearanceSnapshot();
    const values = snapshot.values;
    const disabled = values.palette === "native";
    return h(Segmented, {
      label: t("tempLabel"),
      hint: t("tempHint"),
      value: values.temp,
      disabled,
      onChange: (next) => store.update({ temp: next }),
      options: TEMP_IDS.map((id) => ({ value: id, label: t(tempKey(id)) })),
    });
  }

  /**
   * 色板选择：每张卡片用「表面 + 卡片 + 墨色 + 强调点」四色示意。
   * @returns {any} 控件节点。
   */
  function PalettePicker() {
    const snapshot = useAppearanceSnapshot();
    const values = snapshot.values;
    const cards = PALETTE_IDS.map((id) => {
      const palette = PALETTES[id];
      let swatch;
      if (id === "native") {
        swatch = NATIVE_SWATCH;
      } else {
        const layer = buildTokenLayer({
          palette: id,
          accent: values.accent,
          contrast: values.contrast,
        });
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
      return h(
        "button",
        {
          key: id,
          type: "button",
          role: "radio",
          "aria-checked": values.palette === id ? "true" : "false",
          "aria-label": palette.label[localeKey()] || palette.label.zh,
          className: "cx-settings-palette" + (values.palette === id ? " is-on" : ""),
          onClick: () => store.update({ palette: id }),
        },
        /* 浅/深双色块并排（原型 .pvw）：深色半幅里那枚小胶囊代表「一行正文」，
           颜色直接取该档深色下的正文墨色，比画线更接近真机观感。 */
        h(
          "span",
          { className: "cx-settings-palette-face" },
          ["light", "dark"].map((mode) =>
            h("span", {
              key: mode,
              className: "cx-settings-palette-half is-" + mode,
              style: {
                background: swatch[mode].bg,
                ...(mode === "dark" ? { "--cx-pal-pill": swatch[mode].ink } : null),
              },
            })
          )
        ),
        h(
          "span",
          { className: "cx-settings-palette-meta" },
          h(
            "span",
            { className: "cx-settings-palette-label" },
            palette.label[localeKey()] || palette.label.zh
          ),
          h(
            "span",
            { className: "cx-settings-palette-hint" },
            palette.hint[localeKey()] || palette.hint.zh
          )
        ),
        h(
          "span",
          { className: "cx-settings-palette-check", "aria-hidden": true },
          h(
            "svg",
            {
              viewBox: "0 0 12 12",
              width: 10,
              height: 10,
              fill: "none",
              stroke: "currentColor",
              strokeWidth: 1.8,
            },
            h("path", {
              d: "M2.5 6.2 4.8 8.5 9.5 3.6",
              strokeLinecap: "round",
              strokeLinejoin: "round",
            })
          )
        )
      );
    });
    /* 色板是「整行自成一块」的行：copy 在上、8 张卡在下（原型 data-kind=palette）。 */
    return h(
      SettingsRow,
      { label: t("paletteLabel"), hint: t("paletteDesc"), block: true },
      h(
        "div",
        { className: "cx-settings-palettes", role: "radiogroup", "aria-label": t("paletteLabel") },
        ...cards
      )
    );
  }

  /** 当前 locale 的词典键（检测链统一在 i18n.js：locale 服务 → 文档 lang → zh；
   *  用户语言覆盖经 resolveKey 合流点生效，切换即时反映到本页所有词典消费方）。 */
  function localeKey() {
    return resolveKey(detectLocale(locale));
  }

  /**
   * 强调色选择：色点芯片 + 内嵌「取色器 / 十六进制」。
   *
   * 2026-12-09 按 settings-v4 原型合并：原先强调色与自定义 hex 是两个独立分区，
   * 用户选了「自定义」还得往下找第二个分区才能填色，中间还隔着其它设置项。
   * 现在 hex 直接挂在芯片行右侧：空值显示「自动」（跟随当前芯片档位），填了合法
   * 色值即自动切到 custom 档，不再需要单独的「自定义」按钮行与重置按钮。
   * @returns {any} 控件节点。
   */
  function AccentPicker() {
    const snapshot = useAppearanceSnapshot();
    const values = snapshot.values;
    /* 原生模式不覆盖宿主强调色：整组禁用并给出说明（避免「选了没反应」）。 */
    const disabled = values.palette === "native";
    /* 空值语义统一为 ""：空串 = 未启用自定义，十六进制框显示「自动」。 */
    const [draft, setDraft] = React.useState(values.accentCustom || "");
    const [bad, setBad] = React.useState(false);
    React.useEffect(() => {
      setDraft(values.accentCustom || "");
      setBad(false);
    }, [values.accentCustom]);

    const commitHex = (raw) => {
      const text = typeof raw === "string" ? raw.trim() : "";
      if (text === "") {
        setBad(false);
        if (values.accentCustom !== "") store.update({ accentCustom: "" });
        return;
      }
      /* normalizeHexColor 对非法值与空串都返回 ""，空串已在上面的分支处理完，
         走到这里仍是 "" 就只可能是非法格式：给错误提示并拦住不写库。 */
      const normalized = normalizeHexColor(text);
      if (normalized === "") {
        setBad(true);
        return;
      }
      setBad(false);
      setDraft(normalized);
      if (normalized !== values.accentCustom)
        store.update({ accentCustom: normalized, accent: "custom" });
    };

    const chips = ACCENT_IDS.map((id) => {
      const accent = ACCENTS[id];
      /* accentCustom 必须一起传：custom 档的色块取自用户 hex，缺了它芯片永远
         显示兜底珊瑚，用户选了自定义色却看不到色块变化。 */
      const layer = buildTokenLayer({
        palette: values.palette === "native" ? "paper" : values.palette,
        accent: id,
        accentCustom: values.accentCustom,
        contrast: values.contrast,
        temp: values.temp,
        layered: values.layered,
      });
      const dot = layer["--dsw-alias-state-business-primary"]?.light || "#E8583A";
      return h("button", {
        key: id,
        type: "button",
        role: "radio",
        "aria-checked": values.accent === id ? "true" : "false",
        disabled,
        className:
          "cx-settings-accent" +
          (id === "custom" ? " is-custom" : "") +
          (values.accent === id && !disabled ? " is-on" : ""),
        /* 圆形色点不写字（原型 .swatch）：名字进 title/aria-label，选中态靠外环表达。 */
        style: id === "custom" ? undefined : { "--cx-accent-dot": dot },
        title: accent.label[localeKey()] || accent.label.zh,
        "aria-label": accent.label[localeKey()] || accent.label.zh,
        onClick: () => store.update({ accent: id }),
      });
    });
    return h(
      SettingsRow,
      { label: t("accentLabel"), hint: t("accentDesc"), disabled },
      h(
        "div",
        { className: "cx-settings-accents", role: "radiogroup", "aria-label": t("accentLabel") },
        ...chips,
        /* 取色块在前、hex 框在后（原型 nativeColor + hexin 的顺序）。 */
        h(
          "div",
          { className: "cx-settings-hexwrap" },
          h("input", {
            type: "color",
            className: "cx-settings-hex-pick" + (values.accentCustom === "" ? " is-empty" : ""),
            value: values.accentCustom === "" ? "#E8583A" : values.accentCustom,
            disabled,
            "aria-label": t("accentCustomPick"),
            onChange: (event) => commitHex(event.target.value),
          }),
          h("input", {
            type: "text",
            className: "cx-settings-hex-text" + (bad ? " is-invalid" : ""),
            value: draft,
            disabled,
            spellCheck: false,
            placeholder: t("accentCustomPlaceholder"),
            "aria-label": t("accentCustomLabel"),
            "aria-invalid": bad ? "true" : undefined,
            onChange: (event) => {
              setDraft(event.target.value);
              if (bad) setBad(false);
            },
            onBlur: (event) => commitHex(event.target.value),
            onKeyDown: (event) => {
              if (event.key === "Enter") commitHex(event.currentTarget.value);
            },
          })
        )
      ),
      bad ? h("p", { className: "cx-settings-error" }, t("accentCustomInvalid")) : null
    );
  }

  /**
   * 实时预览卡：迷你会话（侧栏轨 + 标题 + 用户/助手消息 + 代码 + 输入框）。
   *
   * 2026-12-08 双栏改版：在配色/界面两页作为右栏常驻（sticky），设置项在左栏流式
   * 排列。预览本身可折叠 —— 窄窗口或想专心调参数时收起成一行摘要（只留标志 +
   * 一行文字），左栏随即变成单列宽版，不影响原有操作路径。
   * @param {{open?: boolean, onToggle?: () => void}} [props] 折叠态与回调（缺省即展开、无按钮）。
   * @returns {any} 预览节点。
   */
  function PreviewCard(props) {
    const given = props === undefined || props === null ? {} : props;
    const snapshot = useAppearanceSnapshot();
    const values = snapshot.values;
    const logo = values.logo;
    const open = given.open !== false;
    const toggle = typeof given.onToggle === "function" ? given.onToggle : null;
    return h(
      "section",
      {
        className: "cx-settings-card cx-settings-preview-card" + (open ? "" : " is-collapsed"),
        "data-preview": open ? "open" : "closed",
      },
      h(
        "div",
        { className: "cx-settings-card-head" },
        h("h3", { className: "cx-settings-card-title" }, t("previewTitleLive")),
        /* 页头右侧那行小字就是折叠开关：原型此处只有一个 span，做成按钮会多出
           24px 高、把页头撑到 47px，右栏高度就再也对不上原型的 41px。保持
           文本外观，仅补上按钮语义与 hover/focus 反馈。 */
        toggle === null
          ? h("span", { className: "cx-settings-card-desc" }, t("previewSubtitle"))
          : h(
              "button",
              {
                type: "button",
                className: "cx-settings-card-desc cx-settings-preview-toggle",
                "aria-expanded": open ? "true" : "false",
                "aria-label": t(open ? "previewCollapse" : "previewExpand"),
                title: t(open ? "previewCollapse" : "previewExpand"),
                onClick: toggle,
              },
              t("previewSubtitle")
            )
      ),
      open
        ? h(
            "div",
            {
              className: "cx-settings-preview-window",
              style: previewStyle(values),
              "aria-hidden": true,
            },
            h(
              "div",
              { className: "cx-settings-preview-rail" },
              logo === null
                ? h("span", { className: "cx-settings-preview-logo" })
                : h("img", { className: "cx-settings-preview-logo", src: logo.dataUrl, alt: "" }),
              h("span", { className: "cx-settings-preview-chip is-accent" }),
              h("span", { className: "cx-settings-preview-chip" }),
              h("span", { className: "cx-settings-preview-chip" })
            ),
            h(
              "div",
              { className: "cx-settings-preview-main" },
              h("div", { className: "cx-settings-preview-title" }, t("previewSidebar")),
              h("div", { className: "cx-settings-preview-msg is-user" }, t("previewUser")),
              h(
                "div",
                { className: "cx-settings-preview-msg is-assistant" },
                t("previewAssistant")
              ),
              h("div", { className: "cx-settings-preview-ts" }, t("previewNow")),
              values.digest
                ? h("div", { className: "cx-settings-preview-digest" }, t("previewDigest"))
                : null,
              h("div", { className: "cx-settings-preview-code" }, t("previewCode")),
              h(
                "div",
                { className: "cx-settings-preview-composer" },
                h("span", { className: "cx-settings-preview-placeholder" }, t("fontPlaceholder")),
                h("span", { className: "cx-settings-preview-send" })
              )
            )
          )
        : null
    );
  }

  /**
   * 界面语言行：覆盖插件界面语言的四语选择器（空串 = 跟随宿主）。
   * 选中后由 register.js 同步进 i18n 覆盖注册表，所有词典消费方
   * （含本页色板/强调色标签与浮层文案）即时生效，无需重绘。
   * @returns {any} 行节点。
   */
  function LangRow() {
    const snapshot = useAppearanceSnapshot();
    /* 小写别名：DOM 契约门禁按 `.<hash>_<part>` 形状抓上游类名，
     * `...LANG_OPTIONS` 的展开写法会误中该形状，故先落成小写局部量。 */
    const langOptions = LANG_OPTIONS.map((option) =>
      h(
        "option",
        { key: option.id, value: option.id },
        "labelKey" in option ? t(option.labelKey) : option.label
      )
    );
    return h(
      SettingsRow,
      { label: t("langTitle"), hint: t("langDesc") },
      h(
        "select",
        {
          className: "cx-settings-select",
          value: snapshot.values.uiLang,
          "aria-label": t("langTitle"),
          onChange: (event) => {
            store.update({ uiLang: event.currentTarget.value });
          },
        },
        ...langOptions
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

    return h(
      React.Fragment,
      null,
      h(
        SettingsRow,
        { label: t("logoTitle"), hint: t("logoDesc") },
        h(
          "div",
          { className: "cx-settings-logo-row" },
          h(
            "button",
            {
              type: "button",
              className: "cx-settings-logo-thumb",
              "data-dragging": dragging ? "true" : "false",
              "data-busy": busy ? "true" : "false",
              "aria-label": t("logoAria"),
              title:
                logo === null ? t("logoDefault") : t("logoCurrent", { name: logo.name || "image" }),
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
            logo === null
              ? h("span", { className: "cx-settings-logo-empty", "aria-hidden": true }, "\u25CE")
              : h("img", { src: logo.dataUrl, alt: "", decoding: "async" })
          ),
          h(
            "button",
            {
              type: "button",
              className: "cx-settings-btn",
              disabled: busy,
              onClick: openPicker,
            },
            busy ? t("logoUploading") : t("logoChoose")
          ),
          h(
            "button",
            {
              type: "button",
              className: "cx-settings-btn cx-settings-btn-ghost",
              disabled: logo === null || busy,
              onClick: () => {
                setErrorKey("");
                store.clearLogo();
              },
            },
            t("logoReset")
          )
        )
      ),
      errorKey ? h("p", { className: "cx-settings-note", role: "alert" }, t(errorKey)) : null,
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
    const snapshot = useAppearanceSnapshot();
    const values = snapshot.values;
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

    return h(
      React.Fragment,
      null,
      h(
        "div",
        { className: "cx-settings-block-head" },
        h("h4", { className: "cx-settings-block-title" }, t("dataBlockTitle")),
        h("p", { className: "cx-settings-block-desc" }, t("dataImportHint"))
      ),
      h(
        "div",
        { className: "cx-settings-actions" },
        h(
          "button",
          { type: "button", className: "cx-settings-btn", onClick: download },
          t("dataExport")
        ),
        h(
          "button",
          {
            type: "button",
            className: "cx-settings-btn",
            onClick: () => inputRef.current?.click(),
          },
          t("dataImport")
        )
      ),
      status
        ? h(
            "p",
            {
              className: "cx-settings-status" + (statusKind === "error" ? " is-error" : ""),
              role: "status",
            },
            status
          )
        : null,
      /* 行组单独占一段 card-body：原型里这几个行属于「数据」卡片内的第二个 card-body，
         与外层 flush 的 SectionCard body 嵌套，才能拿到 2px 4px 6px 的行内缩。 */
      /* 消息区常显开关（宿主无对应渲染逻辑，纯 CSS 覆写，见 styles/message-extras.js） */
      h(
        "div",
        { className: "cx-settings-card-body" },
        h(Switch, {
          label: t("tsLabel"),
          hint: t("tsHint"),
          checked: values.ts === true,
          onChange: (next) => store.update({ ts: next }),
        }),
        h(Switch, {
          label: t("digestLabel"),
          hint: t("digestHint"),
          checked: values.digest === true,
          onChange: (next) => store.update({ digest: next }),
        })
      ),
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
   * 分区卡片外壳：标题 + 已改徽标 + 本区恢复默认，可选卡片页脚。
   * @param {{section: any, dirty: number, foot?: any, reset?: boolean, flush?: boolean, children?: any[]}} props 参数。
   * @returns {any} 分区节点。
   */
  function SectionCard({ section, dirty, foot, reset = true, flush = false, children }) {
    const title = t(section.titleKey);
    /* React 的 props.children：0 个 = undefined，1 个 = 元素本身，多个 = 数组。
     * 统一成数组再展开（否则单子元素时展开会抛 not iterable）。 */
    const body = children === undefined ? [] : Array.isArray(children) ? children : [children];
    return h(
      "section",
      {
        className: "cx-settings-card",
        id: "cx-settings-" + section.id,
        "data-section": section.id,
      },
      h(
        "div",
        { className: "cx-settings-card-head" },
        h(
          "div",
          { className: "cx-settings-card-main" },
          h("h3", { className: "cx-settings-card-title" }, title),
          h("p", { className: "cx-settings-card-desc" }, t(section.descKey))
        ),
        h(
          "div",
          { className: "cx-settings-card-tools" },
          h(
            "span",
            { className: "cx-settings-badge" + (dirty > 0 ? "" : " is-idle") },
            dirty > 0 ? t("modifiedCount", { count: dirty }) : t("unchanged")
          ),
          /* 原型 settings-v4 的「本区恢复默认」常显、无改动时置灰：按钮位置固定，
             不会因为改动数变化而让卡片标题行左右跳动。 */
          reset
            ? h(
                "button",
                {
                  type: "button",
                  className: "cx-settings-btn cx-settings-btn-ghost",
                  disabled: dirty === 0,
                  onClick: () => {
                    const patch = {};
                    for (const field of section.fields) patch[field] = APPEARANCE_DEFAULTS[field];
                    store.update(patch);
                  },
                },
                t("sectionReset")
              )
            : null
        )
      ),
      h("div", { className: "cx-settings-card-body" + (flush ? " is-flush" : "") }, ...body),
      foot ?? null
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
    /* 右栏预览折叠态存在 store 里（跨会话记忆），不是组件局部 state。 */
    const previewOpen = values.previewOpen !== false;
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
      if (panel && typeof panel.scrollIntoView === "function")
        panel.scrollIntoView({ block: "start" });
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
    const dirtyOf = (section) =>
      section.fields.reduce((count, field) => {
        const current = values[field];
        const base = APPEARANCE_DEFAULTS[field];
        if (
          Array.isArray(current) ||
          Array.isArray(base) ||
          (current && typeof current === "object")
        ) {
          return count + (JSON.stringify(current) === JSON.stringify(base) ? 0 : 1);
        }
        return count + (current === base ? 0 : 1);
      }, 0);

    const dirtyTotal = SECTIONS.reduce((count, section) => count + dirtyOf(section), 0);

    const nativeMode = values.palette === "native";
    /* 卡片页脚（对齐原型 settings-v4 的 .card-foot）：只挂在「数据」页——
       导入导出与危险操作同属数据页语境，配色/排版/界面三页没有页脚。
       二次点击确认：3 秒内不点第二下即复位。 */
    const [resetArmed, setResetArmed] = React.useState(false);
    const resetTimer = React.useRef(null);
    React.useEffect(
      () => () => {
        if (resetTimer.current !== null) clearTimeout(resetTimer.current);
      },
      []
    );
    const armResetAll = () => {
      if (resetTimer.current !== null) clearTimeout(resetTimer.current);
      if (resetArmed) {
        setResetArmed(false);
        store.reset();
        return;
      }
      setResetArmed(true);
      resetTimer.current = setTimeout(() => setResetArmed(false), 3000);
    };
    const dataFoot = h(
      "div",
      { className: "cx-settings-card-foot" },
      h("p", { className: "cx-settings-card-foot-note" }, t("dataFootNote")),
      h(
        "button",
        {
          type: "button",
          className: "cx-settings-btn cx-settings-btn-danger" + (resetArmed ? " is-armed" : ""),
          disabled: dirtyTotal === 0,
          onClick: armResetAll,
        },
        resetArmed ? t("resetAllConfirm") : t("footerReset")
      )
    );

    const colorSection = h(
      SectionCard,
      { key: "color", section: SECTIONS[0], dirty: dirtyOf(SECTIONS[0]) },
      h(PalettePicker),
      nativeMode ? h("p", { className: "cx-settings-note" }, t("nativeLimitedHint")) : null,
      h(AccentPicker),
      h(TempControl),
      h(Segmented, {
        label: t("layeredLabel"),
        hint: t("layeredHint"),
        value: values.layered,
        onChange: (next) => store.update({ layered: next }),
        options: LAYERED_IDS.map((id) => ({ value: id, label: t("layeredLevel" + id) })),
      }),
      h(Segmented, {
        label: t("contrastLabel"),
        hint: t("contrastHint"),
        disabled: nativeMode,
        value: values.contrast,
        onChange: (next) => store.update({ contrast: next }),
        options: CONTRAST_IDS.map((id) => ({
          value: id,
          label: t(id === "standard" ? "contrastStandard" : "contrastEnhanced"),
        })),
      })
    );

    const typeSection = h(
      SectionCard,
      { key: "type", section: SECTIONS[1], dirty: dirtyOf(SECTIONS[1]), flush: true },
      h(TypographyPanel)
    );

    const uiSection = h(
      SectionCard,
      { key: "ui", section: SECTIONS[2], dirty: dirtyOf(SECTIONS[2]) },
      h(LangRow),
      h(LogoCard),
      h(Segmented, {
        label: t("railLabel"),
        hint: t("railHint"),
        value: values.rail,
        onChange: (next) => store.update({ rail: next }),
        options: RAIL_IDS.map((id) => ({
          value: id,
          label: t(id === "compact" ? "railCompact" : id === "wide" ? "railWide" : "railStandard"),
        })),
      }),
      h(Segmented, {
        label: t("radiusLabel"),
        hint: t("radiusHint"),
        value: values.radius,
        onChange: (next) => store.update({ radius: next }),
        options: RADIUS_IDS.map((id) => ({
          value: id,
          label: t(
            id === "standard" ? "radiusStandard" : id === "sharp" ? "radiusSharp" : "radiusSoft"
          ),
        })),
      }),
      h(Segmented, {
        label: t("motionLabel"),
        hint: t("motionHint"),
        value: values.motion,
        onChange: (next) => store.update({ motion: next }),
        options: MOTION_IDS.map((id) => ({
          value: id,
          label: t(id === "full" ? "motionFull" : "motionReduced"),
        })),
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

    const dataSection = h(
      SectionCard,
      {
        key: "data",
        section: SECTIONS[3],
        dirty: dirtyOf(SECTIONS[3]),
        foot: dataFoot,
        reset: false,
        flush: true,
      },
      h(DataTools)
    );

    const panels = { color: colorSection, type: typeSection, ui: uiSection, data: dataSection };
    const current = SECTIONS.find((section) => section.id === active) ?? SECTIONS[0];

    /* 两层结构（别合并）：
       外层 .cx-settings 只负责版心（width:100% + max-width + 居中），
       内层 .cx-settings-container 承载 container-type: inline-size ——
       尺寸包含必须挂在「宽度已确定」的节点上：挂外层时，宿主插件页把它当
       column flex 的 flex item，`margin:0 auto` 让它放弃拉伸退化成
       shrink-to-fit，inline-size 包含再把 max-content 记成 0，整页塌成 0 宽
       的一条（2026-12-09 插件页事故）。 */
    return h(
      "div",
      { className: OWN.settings, "data-codex-settings": "" },
      h(
        "div",
        { className: "cx-settings-container" },
        /* 紧凑页头（对齐统一原型 settings-v4）：一行标题 + 右侧状态。
         原来的 intro 说明段不占版面了，改挂到 h2 的 title 上（悬停可读），
         文案本身仍在 copy.js 里，未删。 */
        h(
          "header",
          { className: "cx-settings-head" },
          h("h2", { className: "cx-settings-title", title: t("intro") }, t("title")),
          h(
            "div",
            { className: "cx-settings-head-meta" },
            h("span", { className: "cx-settings-follow-note" }, t("followThemeNote")),
            h(
              "span",
              {
                className:
                  "cx-settings-badge cx-settings-badge-head" + (dirtyTotal > 0 ? "" : " is-idle"),
                "data-total-dirty": String(dirtyTotal),
              },
              dirtyTotal > 0 ? t("modifiedCount", { count: dirtyTotal }) : t("unchanged")
            )
          )
        ),
        h(
          "div",
          {
            className: "cx-settings-tabs",
            role: "tablist",
            "aria-label": t("title"),
            ref: tabsRef,
          },
          SECTIONS.map((section) => {
            const on = section.id === active;
            const dirty = dirtyOf(section);
            return h(
              "button",
              {
                key: section.id,
                type: "button",
                role: "tab",
                id: tabId(section.id),
                "data-tab": section.id,
                className:
                  "cx-settings-tab" + (on ? " is-on" : "") + (dirty > 0 ? " has-dirty" : ""),
                "aria-selected": on ? "true" : "false",
                "aria-controls": panelId(section.id),
                tabIndex: on ? 0 : -1,
                onClick: () => activate(section.id),
                onKeyDown: onTabKeyDown,
              },
              h(NavIcon, { id: section.id }),
              h("span", null, t(section.navKey)),
              dirty > 0
                ? h("span", { className: "cx-settings-tab-dot", "aria-hidden": true })
                : null
            );
          })
        ),
        h(
          "div",
          {
            key: current.id,
            className: "cx-settings-panel",
            ref: panelRef,
            role: "tabpanel",
            id: panelId(current.id),
            "aria-labelledby": tabId(current.id),
            tabIndex: -1,
          },
          /* 双栏（方向 A）：左栏设置项流式排列，右栏预览常驻 sticky。
           对齐原型 settings-v4：四个 tab 都带右栏预览（原来只有配色/界面两页）。
           预览可折叠 —— 收起后 CSS 把网格切成单列，预览变成顶部一行摘要条，
           左栏占满整宽，回到熟悉的长页操作路径。 */
          h(
            "div",
            { className: "cx-settings-split" + (previewOpen ? "" : " is-preview-closed") },
            h("div", { className: "cx-settings-split-main" }, panels[current.id]),
            h(
              "div",
              { className: "cx-settings-split-preview" },
              h(PreviewCard, {
                open: previewOpen,
                onToggle: () => store.update({ previewOpen: !previewOpen }),
              }),
              h(
                "p",
                { className: "cx-settings-rail-note" },
                h(
                  "svg",
                  {
                    viewBox: "0 0 16 16",
                    width: 13,
                    height: 13,
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 1.3,
                    "aria-hidden": true,
                  },
                  h("circle", { cx: 8, cy: 8, r: 6 }),
                  h("path", { d: "M8 7.2v4M8 5.2v.1" })
                ),
                h("span", null, t("footerNote"))
              )
            )
          )
        ),
        snapshot.storageError
          ? h("p", { className: "cx-settings-note", role: "status" }, t("storageError"))
          : null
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
    return h(
      "button",
      {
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
