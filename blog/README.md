# 小满手记

刘小满的个人博客。收录前端文章、原创诗词和开源项目。使用 Vue 3、TypeScript、Pinia、Vue Router 和 Vite。

## 本地开发

推荐 Node.js 24。在 `blog/` 目录执行以下命令。已有依赖时直接执行开发、测试或构建命令。

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

## 阅读和交互

- 首页切换明暗主题时，营地在夜晚和清晨之间切换。全景按钮可单独查看插画。篝火声默认关闭，播放后可以跨页面收听和暂停。
- 按 Ctrl + K 或 Cmd + K 搜索文章、诗词和作品。支持多关键词、类型筛选、上下键选择、Enter 打开和 Esc 关闭。文章正文索引在首次打开搜索时加载。
- 文章目录支持锚点链接。代码块可复制。文章和诗词可用书签按钮收藏，前往 `/saved` 查看。收藏、字号和主题存储在当前浏览器内。
- 作品封面通过 CSS 透视和三维变换绘制。点击 `/projects` 中的「悬浮星核」才加载 Three.js。离开视口或切到后台会暂停渲染，关闭后释放资源，WebGL 不可用时显示静态替代图形。
- 指针效果仅对精确指针启用。系统开启减少动态效果后会禁用倾斜、粒子动效和主题切换动画。

## 内容维护

- 作者和联系方式位于 `src/data/site.json`。
- 在 `src/data/posts.json` 维护文章索引，Markdown 正文存放在 `public/posts/<id>.md`。可选的 `cover` 对应 `public/images/<cover>.webp`。保存文章后运行 `node scripts/compute-post-meta.mjs` 更新字数和阅读时长，再运行 `npm test`。
- `vite.config.ts` 根据文章索引生成独立的正文搜索模块。新增或修改文章后需要重新构建发布。
- `src/data/literature.json` 存放原创诗词。诗集在 `/poems`，词集在 `/ci`。单篇地址由板块路径和作品 ID 组成。`stanzas` 保留原文及分阕，词牌放在 `tune`。原稿基准是 `tests/fixtures/literature-original.txt`。
- 首页使用 `src/data/projects.json` 前两项，作品页展示全部。项目资料见 [作品来源](docs/portfolio-sources.md)。[素材记录](docs/artwork.md) 说明了字体、插画与音效的来源。

## 发布

将构建产物 `dist/` 部署至域名根目录。History 路由需要回退至 `index.html`，同时原样提供 `posts/*.md`、图片、字体和音频文件。可在构建环境中设置 `VITE_SITE_URL` 指定站点地址。Three.js 独立包会触发 Vite 默认的 500 kB 提示，不参与首页加载。
