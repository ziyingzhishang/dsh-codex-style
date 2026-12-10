/* 本地 shim：@types/node 的 process.d.ts 里有 `typeof import("punycode")`，
 * 若 node_modules 中恰好存在 punycode 实体包（传递依赖带入），TS 会去检查其
 * 实体 .js 并报一串与业务无关的错误。这里把该裸模块名固定到声明上，
 * 避免类型门禁被依赖实现污染。 */
declare module "punycode" {
  const punycode: {
    decode(input: string): string;
    encode(input: string): string;
    toASCII(input: string): string;
    toUnicode(input: string): string;
    ucs2: { decode(s: string): number[]; encode(a: number[]): string };
    version: string;
  };
  export = punycode;
}
