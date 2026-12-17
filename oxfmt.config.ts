import { defineConfig } from "oxfmt";

export default defineConfig({
  // 全仓库统一 CRLF（Windows 工作区约定）。
  // oxfmt 不支持 endOfLine: "auto"，默认输出 "lf"；若不显式声明，
  // 每次 format 都会把整个仓库的行尾符翻成 LF，产生大量无意义 diff。
  endOfLine: "crlf",
  ignorePatterns: [
    "dist/**",
    ".playwright-mcp/**",
    ".sisyphus/**",
    "out/**",
    "node_modules",
    "*.mdx",
  ],
});
