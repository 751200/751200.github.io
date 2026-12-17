# 从 Hexo (ShokaX) 迁移到 Astro (ShokaX Astro 版) 说明

本目录是从 `home_resource`（Hexo + ShokaX 主题）迁移而来的 Astro 博客。

## 已完成

### 1. 文章迁移

- 全部 12 篇文章已复制到 `src/posts/`，保留原有目录结构：
  - 根目录：`2026-03-13-jmm-java内存模型.md` 等 5 篇
  - `java基础/反射.md`
  - `java基础/并发/` 下 4 篇
  - `java基础/集合/Collection.md`、`java基础/集合/Collection/ArrayList.md`
- frontmatter 已转换：
  - 移除 Hexo 专用字段 `preview: ""`、`index_img: false`
  - `categories` 统一为数组格式（Astro content collection schema 要求）
- 图片资源已复制到 `src/assets/images/`：
  - `Collection_image.png`、`ArrayList_image.png`
- 已删除主题自带的示例文章（`getting-started.md`、`svelte-5-features.md`、`unocss-guide.md`、`understanding-astro.md`、`custom-syntax-demo.mdx`、`note-mdx-demo.mdx`、`spoiler-mdx-test.mdx`、`encrypted-test.md`、`image-zoom-test.md`、`post-migration-test.md`、`sticky-example.md`、`hello-world.md`、`customizing-theme/`），`src/posts/` 现仅保留你的 12 篇文章。
- 原 Hexo 项目（`home_resource/`）**未删除**，作为备份保留。

### 2. 站点配置（`src/theme.config.ts`）

- 站点名：也没想好
- 副标题：没想好写什么
- 作者：751200
- 社交链接：GitHub (https://github.com/751200)
- 首页精选分类：redis、Java
- 页脚起始年份：2024
- ICP 备案：已关闭（如需开启请填写备案号）

### 3. 插件配置（`hyacine.plugin.ts`）

- 音乐播放器：已换成你的网易云歌单 `2723148524`
- 其他插件（站点运行时间、鼠标烟花、文章时效提醒、访问统计、可见度标题等）保持默认

### 4. 部署配置（`astro.config.mjs`）

- `site` 已改为 `https://751200.github.io`

## 待你手动处理

### 评论系统（Waline）

`hyacine.plugin.ts` 中 `walineComments` 的 `serverURL` 目前为空，评论区不会显示。
如需评论功能，请部署一个 Waline 服务端（推荐 Vercel 一键部署），然后填入：

```ts
walineComments({
  serverURL: "https://your-waline.vercel.app",
  lang: "zh-CN",
}),
```

### GitHub Pages 部署

1. 在 GitHub 仓库 `751200/751200.github.io` 中配置 Pages 使用 GitHub Actions。
2. 参考 `astro-blog` 自带的 `.github/` 工作流，或使用 `withastro/action`。
3. 构建产物在 `dist/` 目录。

## 常用命令

```bash
pnpm install      # 安装依赖
pnpm run dev      # 本地开发（默认 http://localhost:4321）
pnpm run build    # 生产构建（输出到 dist/）
pnpm run preview  # 预览构建产物
```

## 与 Hexo 版的差异

| 项目     | Hexo (ShokaX)        | Astro (ShokaX)        |
| -------- | -------------------- | --------------------- |
| 文章目录 | `source/_posts/`     | `src/posts/`          |
| 站点配置 | `_config.yml`        | `src/theme.config.ts` |
| 主题配置 | `_config.shokax.yml` | `src/theme.config.ts` |
| 插件配置 | `_config.yml` 内     | `hyacine.plugin.ts`   |
| 构建命令 | `hexo g`             | `pnpm run build`      |
| 本地预览 | `hexo s`             | `pnpm run dev`        |
| 输出目录 | `public/`            | `dist/`               |
