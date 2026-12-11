/* ==========================================================================
 * 外观设置的装配层：store + 字体层 + Slot 注册。
 *
 * 注册面（全部走宿主公开 Slot 契约，绝不读写宿主 DOM）：
 *  - settings.section      「Codex 风格」设置页（Left nav 一张卡片）
 *  - settings.section.icon 该页导航图标
 *  - plugins.bundle.config 插件详情页（插件设置页）里的同款配置面板
 *  - sidebar.brand.mark    自定义 logo（仅在用户设置后占用，清除即释放，
 *                          宿主默认鲸鱼标自动回来）
 *  - sidebar.footer.action 账户行正上方的外观入口（点开宿主设置面板）
 *
 * 生命周期：本函数在 entry.js 的 ctx.effect 里执行，返回的 cleanup 负责
 * 逆序释放全部资源；任一服务缺失（宿主版本差异）对应注册安静跳过，
 * 字体/logo 的既有能力不受影响（fail-open）。
 * ========================================================================== */
import React from "react";
import { SIDEBAR, SOURCE } from "../dom-contract.js";
import { appearancePanelCss } from "../styles/appearance-panel.js";
import { insertStylesheet } from "../stylesheet.js";
import { setLocaleOverride } from "../i18n.js";
import { createAppearanceStore, safeStorage } from "./model.js";
import { installAppearanceLayer, installUiAttributes } from "./apply.js";
import { installThemeTokens } from "./theme.js";
import { makeTranslate } from "./copy.js";
import { createAppearanceUi } from "./ui.js";

/** 设置页在导航中的位置（宿主内置：account -10 / general 0 / models 10 / plugins 15 / agent-presets 20）。 */
const SECTION_ORDER = 25;
/** 插件详情页里配置面板的稳定 id（keyed slot key 必须是包名）。 */
const BUNDLE_KEY = SOURCE;
/** 入口在侧栏 foot 动作行里的顺序（cordis 面板为 0）。 */
const ENTRY_ORDER = 40;

/**
 * 惰性解析宿主客户端服务（缺失返回 undefined，绝不抛错）。
 * @param {any} ctx 插件上下文。
 * @param {string} name 服务名。
 * @returns {any} 服务实例或 undefined。
 */
function serviceOf(ctx, name) {
  try {
    if (typeof ctx.get === "function") return ctx.get(name, false);
    return ctx[name];
  } catch (_error) {
    return undefined;
  }
}

/**
 * 读取最顶层模态名（与快捷键层同口径：宿主 Modal 的 `data-shortcut-modal`）。
 * 返回 null 表示当前没有模态；读取失败也按「无模态」处理。
 * @returns {string|null} 模态名。
 */
function topModalName() {
  if (typeof document === "undefined" || typeof document.querySelectorAll !== "function")
    return null;
  try {
    const dialogs = document.querySelectorAll(SIDEBAR.shortcutModal);
    const top = dialogs[dialogs.length - 1];
    if (top === undefined) return null;
    const name = top.getAttribute("data-shortcut-modal");
    return name && name.length > 0 ? name : "other";
  } catch (_error) {
    return null;
  }
}

/**
 * 通过宿主的命令表执行 `settings.open`（打开 DSH 设置面板）。
 *
 * 为什么不是 `ctx.shortcuts.invoke(...)`：ShortcutsService 的门面只暴露
 * register/describeBinding 等**注册侧**方法，真正的命令执行器在其公开字段
 * `registry`（ShortcutRegistry）上；宿主自己的菜单输入适配也是
 * `registry.invoke(commandId, context)`（见 dsh-client-ui-shortcuts）。
 * 这里先用 `registry.commands` 确认命令已注册，避免静默空转。
 * @param {any} ctx 插件上下文。
 * @returns {boolean} 是否已把「打开设置」交给宿主命令表。
 */
function invokeSettingsOpen(ctx) {
  const shortcuts = serviceOf(ctx, "shortcuts");
  if (shortcuts === undefined || shortcuts === null) return false;
  const registry = shortcuts.registry;
  const invoke =
    typeof shortcuts.invoke === "function"
      ? shortcuts.invoke.bind(shortcuts)
      : registry !== undefined && registry !== null && typeof registry.invoke === "function"
        ? registry.invoke.bind(registry)
        : undefined;
  if (invoke === undefined) return false;
  const commands = registry?.commands;
  if (
    commands !== undefined &&
    commands !== null &&
    typeof commands.has === "function" &&
    !commands.has("settings.open")
  ) {
    return false;
  }
  /* settings.open 的 resolve 只读 { modal }：null＝无模态，放行后自己 open()。 */
  invoke("settings.open", { modal: topModalName() });
  return true;
}

/**
 * 左下角入口点击：打开宿主设置面板；已打开时不做 toggle（避免误关）。
 * 命令不可用（极旧宿主 / settings 条目未挂载）时才回退到插件页。
 * @param {any} ctx 插件上下文。
 * @returns {void}
 */
function openSettingsHome(ctx) {
  if (topModalName() === "settings") return;
  try {
    if (invokeSettingsOpen(ctx)) return;
  } catch (_error) {
    /* 命令表调用异常时继续走回退路径 */
  }
  try {
    const navigation = serviceOf(ctx, "pluginNavigation");
    const layout = serviceOf(ctx, "layout");
    if (
      navigation !== undefined &&
      navigation !== null &&
      typeof navigation.openBundle === "function"
    ) {
      navigation.openBundle(BUNDLE_KEY);
      return;
    }
    if (layout !== undefined && layout !== null && typeof layout.selectPanel === "function") {
      layout.selectPanel("plugins");
    }
  } catch (_error) {
    /* 回退也失败：入口保持可见，不影响其余功能 */
  }
}

/**
 * 安装外观设置（store + 样式层 + Slot 注册）。
 * @param {any} ctx 插件客户端上下文。
 * @returns {() => void} 一次性销毁函数。
 */
export function installAppearance(ctx) {
  const store = createAppearanceStore({ storage: safeStorage() });
  const locale = serviceOf(ctx, "locale");
  const t = makeTranslate(locale);
  const slots = serviceOf(ctx, "slots");
  /** @type {Array<() => void>} */
  const disposers = [];

  /* 配色 token 层：走宿主 theme 服务的 overrideTokens（浅/深由宿主按模式落值）。 */
  disposers.push(installThemeTokens(ctx, store));

  /* CSS 覆盖层：字体/字号/列宽/圆角。 */
  const layer = installAppearanceLayer(store.getSnapshot().values);
  disposers.push(() => layer.dispose());
  disposers.push(store.subscribe(() => layer.set(store.getSnapshot().values)));

  /* UI 偏好属性：密度 / 动效 / 抓手 / 浮层状态点。 */
  const chrome = installUiAttributes(store.getSnapshot().values);
  disposers.push(() => chrome.dispose());
  disposers.push(store.subscribe(() => chrome.set(store.getSnapshot().values)));

  /* 界面语言覆盖：store 的 uiLang 写入 i18n 覆盖注册表（空串 = 跟随宿主）。
   * 词典消费方经 resolveKey 现取，切换语言即时生效，无需重绘；安装期先同步
   * 一次，保证首屏渲染即用用户已选语言。 */
  const syncLocale = () => setLocaleOverride(store.getSnapshot().values.uiLang);
  syncLocale();
  disposers.push(store.subscribe(syncLocale));

  disposers.push(insertStylesheet(appearancePanelCss()));

  const ui = createAppearanceUi(React, { store, t, locale });

  if (
    slots !== undefined &&
    slots !== null &&
    typeof slots.inject === "function" &&
    typeof slots.register === "function"
  ) {
    /** @param {string} key slot 名 @param {() => (() => void)|void} callback 声明回调 */
    const inject = (key, callback) => {
      try {
        const disposer = slots.inject(key, () => callback());
        if (typeof disposer === "function") disposers.push(disposer);
      } catch (error) {
        console.error("[codex-style] appearance slot injection failed:", key, error);
      }
    };

    /** @param {Record<string, unknown>} options 注册选项 @param {any} component 组件 */
    const register = (options, component) => {
      const disposer = slots.register(/** @type {any} */ (options), component);
      if (typeof disposer === "function") disposers.push(disposer);
    };

    /* 1) 设置面板里独立一页（入口 C 的落点）。 */
    inject("settings.section", () =>
      register(
        {
          name: "settings.section",
          id: "codex-style",
          order: SECTION_ORDER,
          label: () => t("nav"),
          inject: () => ({ store, t, locale }),
        },
        ui.AppearanceSection
      )
    );

    /* 2) 该页的导航图标（id 与 section 对齐）。 */
    inject("settings.section.icon", () =>
      register(
        {
          name: "settings.section.icon",
          id: "codex-style",
          order: SECTION_ORDER,
        },
        ui.SectionIcon
      )
    );

    /* 3) 插件设置页（Plugins 面板 → 本包详情）里的配置面板；key 必须是包名。 */
    inject("plugins.bundle.config", () =>
      register(
        {
          name: "plugins.bundle.config",
          key: BUNDLE_KEY,
          inject: () => ({ store, t, locale }),
        },
        ui.AppearanceSection
      )
    );

    /* 4) 侧栏左上角自定义标志：只在用户设置后占用，清除即释放（宿主默认标回来）。 */
    inject("sidebar.brand.mark", () => {
      /** @type {(() => void)|undefined} */
      let unregister;
      const sync = () => {
        const hasLogo = store.getSnapshot().values.logo !== null;
        if (hasLogo && unregister === undefined) {
          /* 单值 Slot 同优先级会直接抛错（官方品牌包 @priority 0 占位），
           * 且「lowest renders」：用 -1 精确盖住官方标志，解除即自动回来。 */
          unregister = slots.register({ name: "sidebar.brand.mark", priority: -1 }, ui.BrandMark);
        } else if (!hasLogo && unregister !== undefined) {
          unregister();
          unregister = undefined;
        }
      };
      const off = store.subscribe(sync);
      sync();
      return () => {
        off();
        if (unregister !== undefined) {
          unregister();
          unregister = undefined;
        }
      };
    });

    /* 5) 账户行正上方的外观入口。 */
    inject("sidebar.footer.action", () =>
      register(
        {
          name: "sidebar.footer.action",
          id: "codex-appearance",
          order: ENTRY_ORDER,
          inject: () => ({ openSettings: () => openSettingsHome(ctx) }),
        },
        ui.SettingsEntry
      )
    );
  }

  return function () {
    const errors = [];
    for (let index = disposers.length - 1; index >= 0; index--) {
      try {
        disposers[index]();
      } catch (error) {
        errors.push(error);
      }
    }
    if (errors.length > 0) {
      throw new Error(
        "codex-style: " + errors.length + " disposer(s) threw during the appearance dispose chain",
        { cause: errors }
      );
    }
  };
}
