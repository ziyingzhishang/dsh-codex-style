/* ==========================================================================
 * 设置页标签栏键盘导航单测（纯函数，无 DOM 依赖）。
 * 运行：node test/unit/settings-tabs.test.mjs
 * ========================================================================== */
import { nextTabIndex } from "../../src/settings/tabs.js";

let failures = 0;
const check = (label, actual, expected) => {
  if (actual === expected) {
    console.log("ok:", label);
  } else {
    failures++;
    console.log("FAIL:", label, "— got", JSON.stringify(actual), "want", JSON.stringify(expected));
  }
};

// ---------- 方向键：首尾循环 ----------
check("ArrowRight 往后一格", nextTabIndex(4, 0, "ArrowRight"), 1);
check("ArrowRight 末格回卷到首格", nextTabIndex(4, 3, "ArrowRight"), 0);
check("ArrowLeft 往前一格", nextTabIndex(4, 2, "ArrowLeft"), 1);
check("ArrowLeft 首格回卷到末格", nextTabIndex(4, 0, "ArrowLeft"), 3);
check("ArrowDown 等同 ArrowRight", nextTabIndex(4, 1, "ArrowDown"), 2);
check("ArrowUp 等同 ArrowLeft", nextTabIndex(4, 1, "ArrowUp"), 0);

// ---------- Home / End ----------
check("Home 到首格", nextTabIndex(4, 2, "Home"), 0);
check("End 到末格", nextTabIndex(4, 1, "End"), 3);
check("Home 已在首格仍是首格（调用方据 next===index 跳过）", nextTabIndex(4, 0, "Home"), 0);
check("End 已可越界回落到末格", nextTabIndex(4, 9, "End"), 3);

// ---------- 不处理的键 ----------
check("Tab 不拦截", nextTabIndex(4, 1, "Tab"), -1);
check("Enter 不拦截", nextTabIndex(4, 1, "Enter"), -1);
check("空键不拦截", nextTabIndex(4, 1, ""), -1);
check("字母键不拦截", nextTabIndex(4, 1, "a"), -1);

// ---------- 边界 ----------
check("单标签向右仍回到自身", nextTabIndex(1, 0, "ArrowRight"), 0);
check("无标签返回 -1", nextTabIndex(0, 0, "ArrowRight"), -1);
check("非法 count 返回 -1", nextTabIndex(2.5, 0, "ArrowRight"), -1);
check("非法下标按 0 起算", nextTabIndex(4, -3, "ArrowRight"), 1);

if (failures > 0) {
  console.log("\n" + failures + " CHECK(S) FAILED");
  process.exit(1);
}
console.log("\nALL SETTINGS TAB CHECKS PASSED");
