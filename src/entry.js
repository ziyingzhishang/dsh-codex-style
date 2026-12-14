/* ==========================================================================
 * 装配层（composition root）：把各纯模块/功能模块组合成插件对象。
 * 唯一职责是接线——不包含数据、不含行为细节。
 *
 * ctx.effect 语义（cordis fiber）：executor 立即执行，返回值登记为销毁
 * 函数；因此全部资源在 executor 内注册，销毁函数逐一释放。
 *
 * 生命周期契约（2026-11-26 会诊 arch-1 / CR-6 加固）：
 *  - fail-closed：宿主缺 ctx.effect 时**不安装**——静默丢弃 disposer 会
 *    违反「插件禁用即完整回滚」（旧降级路径会泄漏样式表与监听器）；
 *  - 注册链异常隔离：任一 install 抛错 → 已注册资源逆序回滚后再抛；
 *  - 销毁链异常隔离：逐个 disposer 单独 try/catch，全部释放后统一抛出
 *    收集的异常（一个 disposer 抛错不得中断其余释放）。
 * ========================================================================== */
import { insertStylesheet } from "./stylesheet.js";
import { railCss } from "./styles/rail.js";
import { fontCss } from "./styles/fonts.js";
import { composerCss } from "./styles/composer.js";
import { cardCss } from "./styles/conversation-card.js";
import { sidebarLevelsCss } from "./styles/sidebar-levels.js";
import { panelSwitchCss } from "./styles/panel-switch.js";
import { sessionFlyoutCss } from "./styles/session-flyout.js";
import { preferencesCss } from "./styles/preferences.js";
import { messageExtrasCss } from "./styles/message-extras.js";
import { installComposerResize } from "./features/composer-resize.js";
import { installPanelSwitchGuard } from "./features/panel-switch.js";
import { installSessionFlyout } from "./features/session-flyout.js";
import { installSelfcheck } from "./features/selfcheck.js";
import { installAppearance } from "./settings/register.js";
import { installHostLanguages } from "./host-languages.js";

/**
 * 资源注册表（单处维护：effect 标签由本表自动拼接，新增资源只改这里）。
 * 每项 install(ctx) 返回销毁函数（可返回 undefined = 无需销毁）。
 */
const INSTALLABLES = [
  { label: "font stack fix", install: () => insertStylesheet(fontCss()) },
  // 偏好层：动效减弱（手动 + prefers-reduced-motion），只压时长不改几何。
  { label: "preferences", install: () => insertStylesheet(preferencesCss()) },
  { label: "Codex icon rail", install: () => insertStylesheet(railCss()) },
  {
    label: "composer resize",
    install: () => {
      const releaseCss = insertStylesheet(composerCss());
      const releaseFeature = installComposerResize();
      return function () {
        releaseFeature();
        releaseCss();
      };
    },
  },
  // 消息区两个常显开关（时间戳 / 思考摘要）：属性门控，默认不设属性 = 零影响。
  { label: "message extras", install: () => insertStylesheet(messageExtrasCss()) },
  { label: "conversation card", install: () => insertStylesheet(cardCss()) },
  { label: "two-level sidebar", install: () => insertStylesheet(sidebarLevelsCss()) },
  {
    label: "panel switch settle",
    install: () => {
      const releaseCss = insertStylesheet(panelSwitchCss());
      const releaseFeature = installPanelSwitchGuard();
      return function () {
        releaseFeature();
        releaseCss();
      };
    },
  },
  {
    // 最近会话浮层：样式 + 行为；服务缺失（宿主版本差异）时行为模块自行
    // no-op（fail-open），样式表仍挂载（无浮层即无消费者，不影响宿主）。
    label: "recent-session flyout",
    install: (ctx) => {
      const releaseCss = insertStylesheet(sessionFlyoutCss());
      const releaseFeature = installSessionFlyout(ctx);
      return function () {
        releaseFeature();
        releaseCss();
      };
    },
  },
  {
    // 外观设置（logo / 字体 / 字号）：store + 覆盖样式层 + Slot 注册。
    // 宿主服务缺失时逐项跳过（fail-open），样式表仍挂载。
    label: "appearance settings",
    install: (ctx) => installAppearance(ctx),
  },
  {
    // 宿主语言目录注册：繁中（zh-HK / zh-TW）经 locale.addLanguage 进入宿主
    // General 语言选择器；插件禁用时经销毁链自动注销（服务缺失 fail-open）。
    label: "host languages",
    install: (ctx) => installHostLanguages(ctx),
  },
  {
    // 自检探针（Phase 0 取证）：把门控命中、root 直接子级实测几何、芯片
    // rect/不透明度、服务解析结果与浮层现状写进 html[data-cx-selfcheck]
    // 并打一条 console.info —— 宿主升级导致的「静默错位/静默不弹」一次
    // 重启即可定位。纯读、零宿主写入、随插件卸载整体移除。
    label: "selfcheck probe",
    install: (ctx) => installSelfcheck(ctx),
  },
];

const EFFECT_LABEL = "codex-style: " + INSTALLABLES.map((x) => x.label).join(" + ");

/** 逆序回滚/释放全部 disposer（逐个隔离，收集异常）。 */
function disposeAll(disposers) {
  const errors = [];
  for (let i = disposers.length - 1; i >= 0; i--) {
    const dispose = disposers[i];
    if (typeof dispose !== "function") continue;
    try {
      dispose();
    } catch (e) {
      errors.push(e);
    }
  }
  if (errors.length) {
    throw new Error(
      "codex-style: " +
        errors.length +
        " disposer(s) threw during the dispose chain (the rest were released)",
      { cause: errors }
    );
  }
}

/** 注册全部资源，返回一次性销毁函数。 */
function installAll(ctx) {
  const disposers = [];
  try {
    for (const item of INSTALLABLES) {
      const dispose = item.install(ctx);
      if (typeof dispose === "function") disposers.push(dispose);
    }
  } catch (e) {
    try {
      disposeAll(disposers);
    } catch (_) {
      /* 回滚期异常不掩盖原始注册失败原因 */
    }
    throw e;
  }
  return function () {
    disposeAll(disposers);
  };
}

/** 插件对象：{ inject, apply }（Client 模块契约）。 */
export function createPlugin() {
  return {
    // uiSession.sessionStatus 是宿主登记的「点号属性」：不在 inject 里声明，
    // 读它会被 Cordis 直接拒绝（cannot get property ... without inject），
    // 整条浮层打开链路随之失败。其余服务走 ctx.get 宽容读取，缺了只降级不拦装。
    inject: ["theme", "uiSession", "uiSession.sessionStatus"],
    apply(ctx) {
      // fail-closed：DSH Client 契约必有 ctx.effect（smoke 按此契约测试）；
      // 缺失即不安装，绝不静默注册不可卸载的资源。
      if (typeof ctx.effect !== "function") return;
      ctx.effect(function () {
        return installAll(ctx);
      }, EFFECT_LABEL);
    },
  };
}

export const plugin = createPlugin();
