/* 宿主平台模块表注入的 React 运行时；构建期 external，本包不安装 @types/react。 */
declare module "react" {
  const React: any;
  export default React;
}
