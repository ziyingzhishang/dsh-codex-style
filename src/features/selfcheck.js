/* ==========================================================================
 * 自检探针（Phase 0 · 宿主升级后的「静默失效」取证工具）。
 *
 * 背景（2026-12-14）：宿主升级到 0.3.0-rc.1 后出现两处**无声**退化——折叠态
 * 图标纵向错位、最近会话浮层不弹出。两者都不报错：
 *   · 样式侧：签名门控仍命中（DOM 层级没变），样式照常注入，只是几何/规则
 *     与新宿主值不再吻合 ⇒ 错位但无异常；
 *   · 行为侧：session-flyout 的 `ctx.get(name, false)`、`isRailMode()` 全是
 *     fail-open（缺服务/门控不满足就静默 no-op）⇒ 不弹出也不报错。
 *
 * 本探针不修任何东西，只负责「把现场变成可读数据」：把一次测量的结果写进
 * `html[data-cx-selfcheck]`（JSON）并打一条 `console.info`，于是宿主再升级时
 * 一次重启 + 一行 console 就能定位，不必逐项手查计算样式。
 *
 * 采集内容（全部只读，不做任何样式/属性写入宿主节点）：
 *   1. gate：root 是否找到、尺寸、display/flexDirection/padding、轨道变量 δ；
 *   2. children：root 的**直接子级**逐个 (类名, y, 高, display, position) ——
 *      收起态是 flex 纵排、DOM 序即视觉序，加/减一个子级就会整体错位；
 *   3. chips：鲸鱼芯片 / 新会话芯片 / 首行 / 末行 / more 启动器 / 底部按钮的
 *      rect 与不透明度 —— 纵向节奏是否参差一眼可见；
 *   4. railGate：浮层门控的四个条件逐项求值（哪个条件挂了一目了然）；
 *   5. services：uiWorkspace / sessions / uiSession / theme / locale 的解析类型；
 *   6. flyout：body 上是否已有浮层节点及其 position/opacity/z-index；
 *   7. hover：**自驱动悬停**（合成 pointerover → 等 420ms → 读浮层是否落地、
 *      行数、display/opacity），不依赖用户真的去悬停——「浮层根本打不开」
 *      与「打开了但不可见」由此可区分。探测结束补发 pointerout 收起，不留痕；
 *   8. foot：底部区实际子级与按钮类名（0.3.0 底盘按钮已不再是 .iconButton，
 *      签名失配时先取证再写规则）。
 *   9. capabilities / diag：服务成员级能力（openSession / list.getSnapshot /
 *      toggleSidebar）与浮层打开链路计数（pointerEvents→pointerHits→
 *      railModeRejects→scheduled→opens→blocked/mounted/lastError），把「静默
 *      不弹」定位到具体一步（详见 session-flyout.js 的 FLYOUT_DIAG）。
 *
 * 触发时机：**默认关闭**，需显式开启（见下方 FLAG_KEY / #cx-selfcheck）；
 * 开启后：挂载后扫描（最多 ~3s 重试）→ root class 变化（展开/收起）→
 * 视口 resize（去抖）。同一份结果不重复打印。
 *
 * 生命周期：install 返回 disposer —— 断观察器、清计时器、撤属性，卸载后
 * 宿主上不留任何痕迹。
 * ========================================================================== */
import { SIDEBAR as S, OWN_ATTRS } from "../dom-contract.js";
import { FLYOUT } from "../styles/session-flyout.js";
import { FLYOUT_DIAG } from "./session-flyout.js";

/** 与 session-flyout / rail 门控同一条媒体查询（视口宽度阈值）。 */
const RAIL_MEDIA = "(min-width: 768px)";
/** 结果落在 documentElement 上的属性名（OWN_ATTRS 登记，smoke 守护）。 */
const ATTR = OWN_ATTRS.selfcheck;
/** root 未挂载时的重试间隔与上限（≈ 3s 后安静放弃）。 */
const RETRY_MS = 120;
const MAX_RETRIES = 25;
/** resize / 收起切态的测量去抖。 */
const DEBOUNCE_MS = 180;
/** console 前缀（唯一检索锚点）。 */
const TAG = "[codex-style:selfcheck]";

/** 保留一位小数，避免把 1e-13 噪声写进报告。 */
function round(value) {
  return Math.round(value * 10) / 10;
}

/** 元素矩形（缺失返回 null）。 */
function rectOf(el) {
  if (el === null || el === undefined) return null;
  const r = el.getBoundingClientRect();
  return { x: round(r.x), y: round(r.y), w: round(r.width), h: round(r.height) };
}

/** 简写节点身份：`div.kB3qhq_topStrip`（类名多时只留前 2 个，防报告过长）。 */
function brief(el) {
  const cls = [...el.classList].slice(0, 2).join(".");
  return el.tagName.toLowerCase() + (cls === "" ? "" : "." + cls);
}

/** 全量类名（哈希类全保留：宿主换组件时用它回 bundle 反查）。 */
function classListOf(el) {
  return [...el.classList].join(" ");
}

/**
 * 安装自检探针。
 * @param {any} ctx 宿主插件上下文（仅用 ctx.get 探测服务是否在位）。
 * @returns {() => void} 销毁函数（幂等安全）。
 */
export function installSelfcheck(ctx) {
  const doc = typeof document === "undefined" ? undefined : document;
  const win = typeof window === "undefined" ? undefined : window;
  // 能力守卫：测试桩 / 极简 DOM 里没有查询与样式读取能力时整体 no-op
  // （探针是排障工具，绝不能因为自己跑不起来把插件装配链拖下水）。
  if (
    doc === undefined ||
    win === undefined ||
    typeof doc.querySelector !== "function" ||
    doc.documentElement === undefined ||
    doc.documentElement === null ||
    typeof win.getComputedStyle !== "function"
  ) {
    return function () {};
  }

  // ---- 开关：默认关闭，只有显式打开才采集 ----
  // 探针会写 DOM 属性、打 console 表、并**自驱动一次合成悬停**（浮层会短暂
  // 弹出 420ms）——这些都不该是普通用户每次启动的体验。故默认 no-op，
  // 排障时在 DevTools 控制台执行下面任一方式后刷新：
  //   localStorage.setItem("dsh-codex-style:selfcheck", "1")   （持久）
  //   location.hash = "#cx-selfcheck"                          （单次）
  // 关闭：localStorage.removeItem("dsh-codex-style:selfcheck")。
  const FLAG_KEY = "dsh-codex-style:selfcheck";
  const enabled = () => {
    try {
      if (
        win.localStorage !== undefined &&
        win.localStorage !== null &&
        win.localStorage.getItem(FLAG_KEY) === "1"
      )
        return true;
    } catch (error) {
      /* 隐私模式 / 禁用存储：退回 hash 判定 */
    }
    try {
      return (
        typeof win.location === "object" &&
        win.location !== null &&
        /cx-selfcheck/.test(String(win.location.hash || win.location.search || ""))
      );
    } catch (error) {
      return false;
    }
  };
  if (!enabled()) return function () {};

  let disposed = false;
  let retries = 0;
  let retryTimer = null;
  let debounceTimer = null;
  let lastJson = "";
  let observer = null;
  let hoverProbe = null;
  let hoverTimer = null;
  let hoverDone = false;
  // 两态几何台账：δ（--cx-rail-delta）必须等于「宽态首行 y − 收起态首行 y」，
  // 但一次快照只看得到当前一态 ⇒ 跨次累积，展开/收起各走一遍即可精确重算。
  const stateHistory = {};

  /** 服务解析（与行为模块同口径：fail-open，取不到即 undefined）。 */
  const service = (name) => {
    if (ctx === undefined || ctx === null || typeof ctx.get !== "function") return undefined;
    try {
      return ctx.get(name, false);
    } catch (error) {
      return undefined;
    }
  };

  /** 采集一次现场快照（纯读：只调用查询与 getComputedStyle）。 */
  const snapshot = () => {
    const root = doc.querySelector(S.root);
    const report = {
      at: new Date().toISOString(),
      viewport: {
        w: round(win.innerWidth),
        h: round(win.innerHeight),
        dpr: round(win.devicePixelRatio || 1),
      },
      rootFound: root !== null,
    };
    if (root === null) return report;

    const rootStyle = win.getComputedStyle(root);
    report.root = {
      rect: rectOf(root),
      display: rootStyle.display,
      flexDirection: rootStyle.flexDirection,
      padding: rootStyle.padding,
      width: rootStyle.width,
      railWidthVar: rootStyle.getPropertyValue("--cx-rail-w").trim(),
      railDeltaVar: rootStyle.getPropertyValue("--cx-rail-delta").trim(),
    };

    // 直接子级：收起态 flex 纵排，任何新增/缺失都会整体错位 ⇒ 全量记录。
    report.children = [...root.children].map((node) => {
      const style = win.getComputedStyle(node);
      const r = rectOf(node);
      return {
        node: brief(node),
        y: r === null ? null : r.y,
        h: r === null ? null : r.h,
        display: style.display,
        position: style.position,
        marginTop: style.marginTop,
        marginBottom: style.marginBottom,
      };
    });

    // 芯片：纵向节奏与不透明度（错位/被盖的典型信号）。
    const rows = root.querySelectorAll(S.panelList + " " + S.panelRow);
    const firstRow = rows.length > 0 ? rows[0] : null;
    const lastRow = rows.length > 0 ? rows[rows.length - 1] : null;
    const chip = (label, el) => {
      if (el === null || el === undefined) return { label, missing: true };
      const style = win.getComputedStyle(el);
      return {
        label,
        node: brief(el),
        rect: rectOf(el),
        opacity: style.opacity,
        visibility: style.visibility,
        display: style.display,
      };
    };
    report.chips = [
      chip("logo", root.querySelector(S.topStrip + " " + S.iconButton)),
      chip("toggle", root.querySelector(S.topStrip + " " + S.toggle)),
      chip("newSession", root.querySelector(S.newSession)),
      chip("firstRow", firstRow),
      chip("lastRow", lastRow),
      chip("more", root.querySelector(S.moreAnchor)),
      chip("foot", root.querySelector(S.footArea + " " + S.iconButton)),
    ];
    report.rowCount = rows.length;
    if (firstRow !== null && lastRow !== null && rows.length > 1) {
      const pitch = (rectOf(lastRow).y - rectOf(firstRow).y) / (rows.length - 1);
      report.rowPitch = round(pitch);
    }

    // 分态几何台账（见 stateHistory 注释）：each 快照只记自己那一态。
    const stateKey = root.classList.contains(S.collapsed.slice(1)) ? "collapsed" : "wide";
    stateHistory[stateKey] = {
      firstRowY: firstRow === null ? null : rectOf(firstRow).y,
      newSessionRowY: (() => {
        const row = root.querySelector(S.newSessionRow);
        return row === null ? null : rectOf(row).y;
      })(),
      topStripH: (() => {
        const strip = root.querySelector(S.topStrip);
        return strip === null ? null : rectOf(strip).h;
      })(),
      railWidthVar: win.getComputedStyle(root).getPropertyValue("--cx-rail-w").trim(),
      railDeltaVar: win.getComputedStyle(root).getPropertyValue("--cx-rail-delta").trim(),
    };
    if (
      stateHistory.wide !== undefined &&
      stateHistory.collapsed !== undefined &&
      stateHistory.wide.firstRowY !== null &&
      stateHistory.collapsed.firstRowY !== null
    ) {
      stateHistory.deltaShouldBe = round(
        stateHistory.collapsed.firstRowY - stateHistory.wide.firstRowY
      );
    }
    report.states = stateHistory;

    // 底部区：0.3.0 的底盘按钮不再是 .iconButton（settingsArea / 注入行换了
    // 组件），记录实际子级与按钮的全量类名，避免继续往失配签名上写规则。
    const foot = root.querySelector(S.footArea);
    report.foot =
      foot === null
        ? { missing: true }
        : {
            children: [...foot.children].map((node) => ({
              node: brief(node),
              classes: classListOf(node),
              rect: rectOf(node),
            })),
            buttons: [...foot.querySelectorAll("button")].map((node) => ({
              classes: classListOf(node),
              rect: rectOf(node),
            })),
          };

    // 自驱动悬停的测量结果（首次测量时尚未跑，为 null）。
    report.hover = hoverProbe;

    // 浮层门控的四个条件（与 session-flyout.isRailMode 同构，逐项求值）。
    report.railGate = {
      collapsedClass: root.classList.contains(S.collapsed.slice(1)),
      shortcutModal: root.hasAttribute(S.shortcutModal.slice(1, -1)),
      windowsTitlebar: doc.documentElement.hasAttribute(S.windowsTitlebar.slice(1, -1)),
      mediaMatch: typeof win.matchMedia === "function" ? win.matchMedia(RAIL_MEDIA).matches : null,
    };

    // 行为模块依赖的服务是否在位（缺一个就够让浮层静默不弹）。
    report.services = {};
    for (const name of ["uiWorkspace", "sessions", "uiSession", "theme", "locale"]) {
      report.services[name] = typeof service(name);
    }
    // 服务解析成 "object" 不代表 API 在（类实例/空对象都算 object）。这里把
    // 浮层打开链路真正依赖的成员逐个求值：缺哪个成员，blocked 就是哪个名字。
    const shape = (owner, key) => {
      if (owner === undefined || owner === null) return "owner-missing";
      return typeof owner[key] === "function" ? "fn" : "not-fn";
    };
    const uiWorkspaceService = service("uiWorkspace");
    const sessionsService = service("sessions");
    const layoutService = service("layout");
    report.capabilities = {
      uiWorkspace:
        uiWorkspaceService === undefined || uiWorkspaceService === null ? "missing" : "present",
      openSession: shape(uiWorkspaceService, "openSession"),
      sessions: sessionsService === undefined || sessionsService === null ? "missing" : "present",
      sessionsList: shape(sessionsService, "list"),
      sessionsGetSnapshot: shape(
        sessionsService !== null && sessionsService !== undefined ? sessionsService.list : null,
        "getSnapshot"
      ),
      layout: layoutService === undefined || layoutService === null ? "missing" : "present",
      toggleSidebar: shape(layoutService, "toggleSidebar"),
    };
    // 打开链路的现场计数（FLYOUT_DIAG 是模块级诊断，只读拷贝进报告）。
    report.diag = {
      pointerEvents: FLYOUT_DIAG.pointerEvents,
      pointerHits: FLYOUT_DIAG.pointerHits,
      railModeRejects: FLYOUT_DIAG.railModeRejects,
      scheduled: FLYOUT_DIAG.scheduled,
      opens: FLYOUT_DIAG.opens,
      blocked: FLYOUT_DIAG.blocked,
      mounted: FLYOUT_DIAG.mounted,
      lastError: FLYOUT_DIAG.lastError,
      activateError: FLYOUT_DIAG.activateError,
    };

    // 浮层现状：body 上是否已有节点（区分「没打开」与「打开但不可见」）。
    const fly = doc.body.querySelector(FLYOUT.root);
    if (fly === null) {
      report.flyout = { present: false };
    } else {
      const style = win.getComputedStyle(fly);
      report.flyout = {
        present: true,
        rect: rectOf(fly),
        position: style.position,
        opacity: style.opacity,
        visibility: style.visibility,
        zIndex: style.zIndex,
      };
    }
    return report;
  };

  /**
   * 自驱动悬停：只跑一次。合成 pointerover 触发 session-flyout 的悬停打开，
   * 420ms 后读浮层落点（超过 open 的 scheduleOpen 去抖），再补发 pointerout 收起。
   * 目的：把「浮层打不开」与「打开了但不可见」这两种静默失效分开。
   */
  const probeHover = () => {
    if (hoverDone || disposed) return;
    const root = doc.querySelector(S.root);
    const trigger = root === null ? null : root.querySelector(S.newSession);
    if (trigger === null) return;
    hoverDone = true;
    // 清空诊断计数，让 report.diag 精确对应这一次自驱动悬停。
    FLYOUT_DIAG.reset();
    const fire = (type) => {
      try {
        trigger.dispatchEvent(new win.PointerEvent(type, { bubbles: true, pointerType: "mouse" }));
      } catch (error) {
        return false;
      }
      return true;
    };
    hoverProbe = { fired: fire("pointerover"), present: null };
    hoverTimer = win.setTimeout(() => {
      hoverTimer = null;
      if (disposed) return;
      const node = doc.body.querySelector(FLYOUT.root);
      if (node === null) {
        hoverProbe.present = false;
      } else {
        const style = win.getComputedStyle(node);
        hoverProbe.present = true;
        hoverProbe.rect = rectOf(node);
        hoverProbe.rowCount = node.querySelectorAll(FLYOUT.row).length;
        hoverProbe.display = style.display;
        hoverProbe.opacity = style.opacity;
        hoverProbe.visibility = style.visibility;
      }
      // 收起：不留残余浮层，也不改变用户的侧栏状态。
      fire("pointerout");
      publish("hover probe");
    }, 420);
  };

  /** 采集并发布；结果未变化则不重复打印。 */
  const publish = (reason) => {
    if (disposed) return;
    let json = "";
    try {
      const report = snapshot();
      report.reason = reason;
      json = JSON.stringify(report);
      doc.documentElement.setAttribute(ATTR, json);
      if (json === lastJson) return;
      lastJson = json;
      console.info(TAG + " " + reason, report);
      if (Array.isArray(report.children)) console.table(report.children);
    } catch (error) {
      console.warn(TAG + " snapshot failed", error);
      return;
    }
  };

  /** root 就绪前重试（宿主 React 提交晚于插件 apply）。 */
  const scan = (reason) => {
    if (disposed) return;
    if (doc.querySelector(S.root) !== null) {
      publish(reason);
      probeHover();
      observe();
      return;
    }
    if (retries >= MAX_RETRIES) {
      publish(reason + " (root not found after " + MAX_RETRIES + " retries)");
      return;
    }
    retries += 1;
    retryTimer = win.setTimeout(() => scan(reason), RETRY_MS);
  };

  const schedule = (reason) => {
    if (disposed) return;
    if (debounceTimer !== null) win.clearTimeout(debounceTimer);
    debounceTimer = win.setTimeout(() => {
      debounceTimer = null;
      publish(reason);
    }, DEBOUNCE_MS);
  };

  /** 盯 root 的 class 翻转（展开/收起是纯 class 变化）。 */
  const observe = () => {
    if (disposed || observer !== null || typeof win.MutationObserver !== "function") return;
    const root = doc.querySelector(S.root);
    if (root === null) return;
    observer = new win.MutationObserver(() => schedule("root class changed"));
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
  };

  const onResize = () => schedule("viewport resized");

  if (typeof win.addEventListener === "function") win.addEventListener("resize", onResize);
  scan("mounted");

  return function () {
    if (disposed) return;
    disposed = true;
    if (retryTimer !== null) win.clearTimeout(retryTimer);
    if (debounceTimer !== null) win.clearTimeout(debounceTimer);
    if (hoverTimer !== null) win.clearTimeout(hoverTimer);
    retryTimer = null;
    debounceTimer = null;
    hoverTimer = null;
    if (observer !== null) {
      observer.disconnect();
      observer = null;
    }
    if (typeof win.removeEventListener === "function") win.removeEventListener("resize", onResize);
    doc.documentElement.removeAttribute(ATTR);
  };
}
