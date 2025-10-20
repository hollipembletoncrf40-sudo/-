# 我的博客 (Next.js 14 + Tailwind + MDX)

一个可静态导出的博客模板，开箱即用，适配 GitHub Pages（项目站点和用户/组织根站点）。

技术栈：
- Next.js 14（App Router，TypeScript，静态导出）
- Tailwind CSS + Typography
- MDX（remark-gfm + rehype-pretty-code/Shiki）
- next-themes 暗色模式

## 本地开发

1. 安装依赖

```bash
npm install
```

2. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 构建与导出

```bash
# 生成 RSS 并构建、导出静态文件到 out/
npm run build
```

构建时会读取以下环境变量：
- `NEXT_PUBLIC_BASE_PATH`：形如 `/your-repo`，用于项目站点。根站点留空即可。
- `NEXT_PUBLIC_SITE_URL`：用于生成 canonical、sitemap、RSS 等绝对链接，例：`https://<username>.github.io/<repo>` 或 `https://<username>.github.io`。

> 默认情况下，GitHub Actions 会自动判断是否为用户/组织根站点：
> - 如果仓库名是 `username.github.io`，则 `NEXT_PUBLIC_BASE_PATH` 为空，`NEXT_PUBLIC_SITE_URL=https://username.github.io`
> - 否则，`NEXT_PUBLIC_BASE_PATH=/<repo>`，`NEXT_PUBLIC_SITE_URL=https://username.github.io/<repo>`

本地调试项目站点：

```bash
NEXT_PUBLIC_BASE_PATH=/your-repo NEXT_PUBLIC_SITE_URL=https://username.github.io/your-repo npm run dev
```

本地调试根站点：

```bash
NEXT_PUBLIC_BASE_PATH= NEXT_PUBLIC_SITE_URL=https://username.github.io npm run dev
```

## 部署到 GitHub Pages

仓库内包含工作流 `.github/workflows/deploy.yml`：
- 推送到 `main` 分支会自动构建并发布到 GitHub Pages。
- 默认以“项目站点”方式部署（`https://username.github.io/<repo>`），
  当仓库名为 `username.github.io` 时，会自动切换为“根站点”。

如果你希望以根站点部署（用户名仓库），仅需将仓库名命名为 `yourname.github.io`。
也可以手动在工作流中或仓库环境变量中设置：
- `NEXT_PUBLIC_BASE_PATH` 为空字符串
- `NEXT_PUBLIC_SITE_URL` 为根域名（如 `https://yourname.github.io`）

## 内容与结构

- MDX 文章放在 `content/posts/*.mdx`，支持 Frontmatter：
  - `title`、`date`、`tags`、`description`、`slug?(可选)`、`cover?(可选)`
  - 未提供 `slug` 时会由文件名推导
- 组件位于 `components/`
- 页面位于 `app/`（App Router）

## 命令

- `npm run dev` 本地开发
- `npm run build` 生成 `public/rss.xml`、构建并静态导出到 `out/`
- `npm run lint` 代码检查

## 自定义

- 站点标题、描述等常量在 `lib/config.ts` 中维护。
- 主题切换由 `next-themes` 实现，暗色/浅色跟随系统可选。
- 代码高亮使用 `rehype-pretty-code`（Shiki），样式在 `styles/globals.css` 中可微调。

欢迎 fork 并根据需要改造！
