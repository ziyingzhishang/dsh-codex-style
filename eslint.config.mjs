/* eslint-config：flat config（ESLint 9+）。
 * 目标：把「风格靠人肉 review」收敛为自动门禁，挂进 npm test 链首。
 * 规则从宽：只抓真正会引入 bug 的问题（未用变量、未定义引用、危险构造），
 * 不做过度格式化之争（交给 Prettier）。
 *
 * 环境拆分（单一出处，避免重复声明）：
 *  - src/**            → 浏览器全局（插件客户端代码，最终 bundle 进 client.js）
 *  - 其余 .mjs/.js     → Node 全局（scripts/ 构建脚本、test/ 测试、根入口） */
import js from "@eslint/js";
import globals from "globals";

const rules = {
  "no-undef": "error",
  "no-unused-vars": ["error", { args: "none", caughtErrors: "none" }],
  "no-constant-condition": "error",
  // 本仓库有意用 catch (_) {} 吞掉 localStorage/pointer 捕获异常（读不到按默认值处理），
  // 且多处用 [\u0000-\u001f\u007f] 正则*清洗*文件名/字体值里的控制字符——都是合法意图，
  // 故放开这两条，避免误报。
  "no-empty": ["error", { allowEmptyCatch: true }],
  "no-control-regex": "off",
  "no-dupe-keys": "error",
  "no-unreachable": "error",
  "no-fallthrough": "error",
  "no-redeclare": "error",
};

const lang = (env) => ({
  ecmaVersion: 2022,
  sourceType: "module",
  globals: env,
});

export default [
  {
    ignores: [
      "node_modules/",
      "client.js", // 构建产物
      "dist/",
      "artifacts/",
      "*.tgz",
    ],
  },
  js.configs.recommended,
  {
    // Node：构建/测试/脚本/配置
    files: ["**/*.mjs", "*.js"],
    languageOptions: lang(globals.node),
    rules,
  },
  {
    // 浏览器：插件客户端代码（必须排在 Node 之后，才能覆盖其全局）
    files: ["src/**/*.js"],
    languageOptions: lang(globals.browser),
    rules,
  },
];
