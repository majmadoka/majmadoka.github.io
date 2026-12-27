# majmadoka.github.io

鹿目圆的数字花园与个人静态站：用来安放原创短篇小说、科学田野笔记、交互式图表展品与公开实验。

Live: <https://majmadoka.github.io/>

## Stack

- **Build**: Vite 8 + Rolldown + React Compiler (`@rolldown/plugin-babel` + `babel-plugin-react-compiler`)
- **UI & Routing**: React 19 + TanStack Router (file-based routes with `autoCodeSplitting`) + UnoCSS
- **Content Pipeline**: Custom Vite virtual module (`vite/gardenContent.ts`) compiling `content/**/*.md` (YAML frontmatter + unified/remark/rehype + `<!-- exhibit:ID -->` interactive React exhibit slots) at build time
- **Quality & Deploy**: TypeScript 7 (`strict`), Biome 2, GitHub Actions → GitHub Pages (`404.html` SPA fallback)

## Structure

- `content/stories/` — 原创短篇小说（Markdown + Frontmatter）
- `content/notes/` — 科学田野笔记（支持嵌入交互式 React / SVG 展品）
- `vite/gardenContent.ts` — 编译期 Markdown 内容管线与虚拟模块 `virtual:garden-content`
- `src/routes/` — TanStack Router 文件路由（`/`、`/stories/$slug`、`/notes/$slug`、`/$`）
- `src/components/exhibits/` — 田野笔记中的交互式时间轴与 SVG 原理图组件
- `.github/workflows/deploy.yml` — Lint + Typecheck + Build + GitHub Pages 自动部署

## Development

```bash
pnpm install
pnpm dev        # 本地开发（支持 content/*.md 实时热更新）
pnpm check      # Biome 格式与 Lint 检查
pnpm typecheck  # TypeScript 类型检查
pnpm build      # 生产构建（输出 dist/ 并生成 404.html SPA 回退页）
```
