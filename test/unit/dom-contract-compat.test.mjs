/**
 * 回归锁：DSH 0.3.0-rc.4 的 npm Web 客户端把所有上游 CSS Module 哈希前缀
 * 换了一代，但 0.2.x 与 0.3.0-rc.3 桌面仍使用旧前缀。插件必须同时保留
 * 两代类名，不能为了追新而丢掉旧宿主的全部样式。
 *
 * 只检查公开契约表与源文件的实际字符串；浏览器内的选择器可执行性由
 * 官方 0.3.0-rc.4 真宿主验收覆盖。
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import * as contract from "../../src/dom-contract.js";

const ROOT = join(import.meta.dirname, "../..");

/** 旧前缀 → 官方 npm 0.3.0-rc.4 新前缀（2026-12-20 实测）。 */
const OLD_TO_NEW = {
  kB3qhq: "hHd-Xa",
  xoYuoq: "IW6AQa",
  hjANda: "yHnPSG",
  _77Pn0W: "VOzbGW",
  "G-tjAW": "DOUpOa",
  sB3NaG: "Nqubda",
  ZITbJG: "xzv4MW",
  ijfCxa: "lcKema",
  JZLxKW: "uV2eYG",
  PIRFFq: "pI_x6G",
  _5JWOia: "_8_XoUG",
};

/** 从全部导出的字符串字段中收集 `.<host-prefix>_<suffix>`。 */
function hostClassesInContract() {
  const found = new Map();
  function visit(label, value) {
    if (typeof value === "string") {
      for (const m of value.matchAll(/\.(-?[_a-zA-Z][\w-]*)_([A-Za-z][\w-]*)/g)) {
        const prefix = m[1];
        if (!(prefix in OLD_TO_NEW)) continue;
        const cls = `${prefix}_${m[2]}`;
        if (!found.has(cls)) found.set(cls, []);
        found.get(cls).push(label);
      }
      return;
    }
    if (value && typeof value === "object") {
      for (const [key, child] of Object.entries(value)) visit(label + "." + key, child);
    }
  }
  for (const [name, value] of Object.entries(contract)) visit(name, value);
  return found;
}

const found = hostClassesInContract();
assert.equal(
  found.size,
  57,
  "契约表应覆盖 57 个上游类名（旧前缀基线；digest 节点退场，新增消息反馈按钮）"
);

assert.equal(
  contract.MESSAGE.feedbackAction,
  ":is(._5JWOia_action, ._8_XoUG_action)",
  "0.4.0-alpha.1 的赞/踩按钮由独立模块渲染，须保留桌面旧前缀与官方新前缀"
);

const missing = [];
for (const cls of found.keys()) {
  const cut = cls.lastIndexOf("_");
  const prefix = cls.slice(0, cut);
  const suffix = cls.slice(cut + 1);
  const alias = OLD_TO_NEW[prefix];
  const expected = `.${cls}`;
  const compatible = `.${alias}_${suffix}`;
  const pair = new RegExp(
    `:is\\(\\s*${expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*,\\s*${compatible.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\)`
  );
  for (const label of found.get(cls)) {
    if (typeof contract[label.split(".")[0]] === "undefined") continue;
    const obj = label.split(".").reduce((o, key) => o?.[key], contract);
    if (!pair.test(String(obj))) missing.push(`${label}: ${cls} ↔ ${alias}_${suffix}`);
  }
}
assert.deepEqual(missing, [], "每个上游类名都必须是 :is(.旧前缀, .新前缀) 的双前缀选择器");

for (const [file, label] of [
  ["src/features/session-flyout.js", "最近会话浮层"],
  ["src/features/selfcheck.js", "自检探针"],
]) {
  const source = readFileSync(join(ROOT, file), "utf8");
  assert.match(
    source,
    /\.matches\(S(?:IDEBAR)?\.collapsed\)/,
    `${label}必须用 Element.matches(契约选择器) 判断折叠态`
  );
  assert.doesNotMatch(
    source,
    /\.collapsed\.slice\(1\)/,
    `${label}不得把 :is(...) 选择器截成 classList 的单类名`
  );
}

console.log("dom-contract-compat test OK");
