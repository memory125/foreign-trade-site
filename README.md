# NovaTrade · 外贸 B2B 企业官网与可视化页面构建器

**Payload CMS 3 · Next.js 16 · next-intl · shadcn/ui · Tailwind CSS 4**

一个可直接运行、前后端分离的外贸 B2B 企业官网示例：后台用 **Payload CMS** 管理内容，通过 **101 个可复用页面区块** 拼装页面；前台用 **Next.js 16** 服务端渲染，支持中英双语、产品目录、询盘转化与组件展示，页头导航与页脚同样由后台可视化配置。后台提供 **Create page** 创建页面向导（6 套模板）、独立 **Layout library** 布局库、中文 **操作指南** 与 **菜单与页面绑定指南**，编辑页内置 **Layout palette** 布局抽屉（紧凑工具条一键打开，点击/拖拽插入区块），区块行默认折叠并显示内容摘要，长页面搭建更轻松；Pages、Products 与各 Global 编辑页还提供中英文 **Preview** 一键预览（Draft Mode 绕过缓存）。

[界面预览](#界面预览) · [主要特性](#主要特性) · [技术栈](#技术栈) · [架构](#架构) · [快速开始](#快速开始) · [页面构建器](#页面构建器) · [预览功能](#预览功能) · [自定义菜单与页脚](#自定义菜单与页脚) · [区块目录](#区块目录) · [目录结构](#目录结构) · [可用脚本](#可用脚本) · [环境变量](#环境变量) · [部署指南](#部署指南) · [常见问题与实现说明](#常见问题与实现说明) · [License](#license)

> 示例业务为虚构的工业品出口企业 **NovaTrade Industrial Co., Ltd.**。所有公司信息、产品、图片与客户评价均为演示数据，上线前请替换为真实内容。

---

## 界面预览

| 站点首页（English） | 中文首页 |
|---|---|
| ![站点首页](docs/screenshots/home-en.jpg) | ![中文首页](docs/screenshots/home-zh.jpg) |
| **页面构建器 · Add Layout 布局预览抽屉** | **组件展示页（`/en/component-showcase`）** |
| ![页面构建器布局预览](docs/screenshots/page-builder-previews.jpg) | ![组件展示页](docs/screenshots/component-showcase.jpg) |
| **产品目录（分类筛选 + 搜索）** | **联系我们（询盘表单）** |
| ![产品目录](docs/screenshots/products-en.jpg) | ![联系我们](docs/screenshots/contact-en.jpg) |

更多截图见 [`docs/screenshots/`](docs/screenshots/)，全部 101 个区块的预览与说明见 [`docs/BLOCKS.md`](docs/BLOCKS.md)。

---

## 主要特性

- **可视化页面构建器**：三种方式快速建页——**Create page** 向导（`/admin/create-page`，6 套模板一键创建并展示预览/进入编辑页入口）、**Layout library** 独立布局库（`/admin/layout-library`，搜索/分组浏览 101 个区块与 6 套模板），或 **Pages → Create New** 手动搭建。编辑页通过吸顶的 **Layout palette** 工具条打开右侧布局抽屉：中英文搜索、分组筛选、点击追加、拖拽插入到指定行（拖拽时抽屉自动隐藏并显示插入线）；所有区块行默认折叠并显示 `序号 · 区块类型 · 内容摘要`，支持 **Collapse All / Show All**。侧边栏、Dashboard 顶部与 Pages 列表均有快捷入口，另有独立中文 **操作指南**（`/admin/guide`）与 **菜单指南**（`/admin/menu-guide`）。前台通过动态路由 `/{locale}/{slug}` 实时渲染，无需改代码。
- **101 个可复用区块 · 6 大分组**：首屏与横幅、内容与叙事、产品与外贸工具、图片与视频、口碑与公司、转化与工具。每个区块都配有定制的 **3:2 布局预览 SVG**，在 Layout library、Layout palette 抽屉与创建页面向导中展示。
- **外贸业务专用区块**：装柜测算器（Container loading planner）、Incoterms 导航、全球市场地图、质检驾驶舱、规格配置器、价格计算器、产品对比板、360° 产品查看器、报价向导等。
- **中英双语**：Payload 开启 `en` / `zh` 本地化，前台基于 next-intl 提供 `/en` 与 `/zh` 两套路由、导航与文案；区块内容使用成对的 `xxxEn` / `xxxZh` 字段维护双语。
- **自定义菜单与页脚**：后台 **Globals → Header Menu / Footer** 分别配置页头导航与页脚。Header Menu 支持拖拽排序、双语标签（中文留空自动回退英文）、单层下拉菜单、站内/外链/锚点/`mailto:`、新窗口打开与 CTA 按钮；Footer 支持品牌标语覆盖、社交链接开关、自定义链接栏目、产品分类/联系方式/订阅开关、`{year}` / `{company}` 版权模板与底部法律链接。未保存对应 Global 时自动回退到内置默认菜单与页脚。主菜单、下拉子菜单、页面绑定、CTA 与页脚链接的逐步说明见后台 **Menu guide**（`/admin/menu-guide`）。
- **数组字段快速添加**：Site Settings（公司数据 / 发展历程 / 社交链接）、Header Menu（菜单项 / 下拉子项）、Footer（栏目 / 链接 / 底部链接）与 Products（规格 / 核心特点）的数组字段在列表**顶部**内置 **Quick add** 面板：一次填完一整条，按回车或点击按钮即追加到列表末尾（必填校验、自动清空、焦点回到首个输入框、Toast 确认），无需滚动到列表底部；列表行默认折叠并显示 `序号 · 内容摘要`（如 `05 25+ · Years of experience`、`07 Catalog · /catalog`），展开后子字段以多列网格排布，原有数据结构、拖拽排序与行操作菜单保持不变。
- **后台一键预览（中英文）**：Pages、Products、Categories、Testimonials 编辑页与 Site Settings、Header Menu、Footer 全局设置页右上角内置醒目的 **Preview EN | 中文** 分体按钮，一键在新标签页打开对应前台页面并可在中英文之间切换；配置 `PREVIEW_SECRET` 后自动启用 Next.js Draft Mode，绕过前台 60 秒缓存直接显示最新保存的内容，预览页底部提供「退出预览」浮条。**Create page** 向导创建成功后直接给出中英文预览入口，**Menu guide** 页头也提供首页预览链接。
- **产品目录与详情**：支持按分类筛选、按名称/SKU 搜索；产品详情包含规格、特点、应用场景、图片画廊与相关产品，全部在后台维护。
- **询盘与转化闭环**：联系页表单、Inquiry form 区块、Quote wizard 报价向导、Newsletter capture 订阅模块均直接写入 CMS 的 `inquiries` 集合，后台可集中查看。
- **组件展示页**：`/en/component-showcase`（中文 `/zh/component-showcase`）本身就是一个由 CMS 区块拼装的长页面，集中展示各区块的真实渲染效果。
- **SEO 基础设施**：动态 `sitemap.ts`、`robots.ts`、页面 Metadata 与 JSON-LD（Organization / ContactPoint）结构化数据。
- **开发友好的后台登录**：开发模式（`npm run dev`）下登录页自动填充演示账号；生产构建默认关闭，且不会覆盖用户或密码管理器已填写的内容。
- **统一视觉与响应式**：品牌色 navy / teal / sky / amber 通过 CSS 变量统一管理，桌面与移动端自适应。

---

## 技术栈

| 层 | 技术 | 端口 |
|---|---|---|
| 后端 CMS | Payload CMS **3.91.0**（SQLite，`@payloadcms/db-sqlite`）+ Lexical 富文本编辑器 + REST / GraphQL API | `3001` |
| 前端站点 | Next.js **16.3**（App Router、React 19、Turbopack）+ next-intl 4 | `3000` |
| UI | shadcn/ui（Radix UI）+ Tailwind CSS 4 + lucide-react | — |
| 国际化 | Payload Localization（`en` / `zh`）+ next-intl 路由与消息目录 | — |
| 图形与资源 | 101 张定制 SVG 布局预览（3:2，600×400）；`seed` 使用 sharp 生成演示产品图并上传至 Media | — |

---

## 架构

```
浏览器
  │  http://localhost:3000/zh/products
  ▼
┌───────────────────────────┐         REST + JSON          ┌───────────────────────────┐
│ frontend/  Next.js 16     │  ────────────────────────►   │ backend/  Payload CMS 3   │
│  · 服务端组件取数 (SSR/SSG) │  ◄────────────────────────   │  · /admin  管理后台        │
│  · 客户端交互组件          │     ?locale=en&depth=3       │  · /api/*  REST API        │
│  · next-intl 路由与文案    │                              │  · /block-previews/*.svg   │
└───────────────────────────┘                              └───────────────────────────┘
                                                                    │
                                                              SQLite: payload.db
```

- **取数**：前端通过 `frontend/src/lib/payload.ts` 的 `fetchPayload()` 在服务端请求 Payload REST API，默认缓存 `revalidate: 60`（页头/页脚 Global 等）；后端不可用时返回空数据并打印警告，前端仍可独立构建。第 5 个参数可覆盖缓存策略。动态 CMS 页面路由 `/en/<slug>`、`/zh/<slug>`（`app/[locale]/[...slug]/page.tsx`）使用 `dynamic = 'force-dynamic'` 并对 `pages` / `products` 传入 `{ cache: 'no-store', revalidate: 0 }`，新建或修改的页面即时生效。
- **表单写入**：联系页与询盘表区块通过 Server Action 调用 `POST /api/inquiries` 写入 CMS。
- **跨域**：后端 CORS 默认仅允许 `http://localhost:3000`（及 `127.0.0.1:3000`），部署到新域名时需在 `backend/src/payload.config.ts` 中同步修改。
- **页面构建**：`Pages` 集合的 `layout` 为 blocks 字段，`Pages.ts` 通过 `withBlockPresentation()` 为每个区块注入分组与预览缩略图，后台渲染抽屉，前台由 `page-renderer.tsx` 按 slug 映射到对应 React 组件。

---

## 快速开始

### 环境要求

- **Node.js ≥ 20.18**（本项目在 Node 24.12 上验证；Payload 固定为 **3.91.0**，更高版本对 Node 小版本有更高要求，详见[常见问题](#常见问题与实现说明)）
- npm

### 1. 启动后端 CMS

```bash
cd backend
npm install
cp .env.example .env          # Windows PowerShell: Copy-Item .env.example .env
npm run seed                  # 首次运行：写入演示数据并创建管理员账号
npm run dev                   # http://localhost:3001/admin
```

> `npm run seed` 会清空并重建 `products` / `categories` / `testimonials` / `pages` / `media` 中的演示内容，并写入/覆盖 **Header Menu** 与 **Footer** 两个 Global 的演示配置（不会删除 `inquiries` 与已有管理员）。如已有真实数据请勿重复执行。

### 2. 启动前端站点

另开一个终端：

```bash
cd frontend
npm install
cp .env.example .env.local    # Windows PowerShell: Copy-Item .env.example .env.local
npm run dev                   # http://localhost:3000
```

### 3. 登录后台

| 项目 | 值 |
|---|---|
| 后台地址 | <http://localhost:3001/admin> |
| 演示账号 | `admin@novatrade.example` |
| 演示密码 | `Admin@123456` |

开发模式下登录页会自动填充以上账号密码，直接点击 **Login** 即可。自动填充由 `backend/src/components/AutoFillLogin.tsx` 实现，可用以下环境变量覆盖（写入 `backend/.env`，修改后需重启后端）：

| 变量 | 说明 |
|---|---|
| `NEXT_PUBLIC_ADMIN_AUTOFILL` | `true` 强制开启、`false` 强制关闭；未定义时仅在 `NODE_ENV=development` 开启，**生产构建默认关闭** |
| `NEXT_PUBLIC_ADMIN_EMAIL` | 自动填充的邮箱（默认 `admin@novatrade.example`） |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | 自动填充的密码（默认 `Admin@123456`） |

> ⚠️ 上线前务必修改管理员密码与 `PAYLOAD_SECRET`，并保持 `NEXT_PUBLIC_ADMIN_AUTOFILL` 关闭。

### 访问地址

| 地址 | 说明 |
|---|---|
| <http://localhost:3000> | 自动跳转到 `/en` |
| <http://localhost:3000/en> · `/zh` | 英文 / 中文首页 |
| <http://localhost:3000/en/products> | 产品列表（分类筛选 + 搜索） |
| <http://localhost:3000/en/products/automatic-packaging-line> | 产品详情示例 |
| <http://localhost:3000/en/component-showcase> · `/zh/component-showcase` | 组件展示页（全部区块拼装演示） |
| <http://localhost:3000/en/about> · `/en/contact` | 关于我们 · 联系我们 / 询盘表单 |
| <http://localhost:3001/admin> | Payload 管理后台（侧边栏 **Page Builder** 分组含以下四个入口） |
| <http://localhost:3001/admin/create-page> | **Create page** 页面向导（选择模板 → 填写标题/Slug → 一键创建 → 预览中英文前台或进入编辑页） |
| <http://localhost:3001/admin/layout-library> | **Layout library** 布局库（101 个区块 + 6 套页面模板） |
| <http://localhost:3001/admin/guide> | **Build guide** 中文操作指南（页面搭建） |
| <http://localhost:3001/admin/menu-guide> | **Menu guide** 菜单与页面绑定指南（主菜单 / 子菜单 / 绑定页面 / CTA / 页脚） |
| <http://localhost:3001/admin/collections/pages> | Pages 页面列表（顶部有创建页/布局库/指南/菜单指南横幅） |
| <http://localhost:3001/admin/globals/navigation> · `/admin/globals/footer` | 后台自定义顶部菜单 · 页脚 |
| <http://localhost:3001/block-previews/hero.svg> | 区块布局预览图示例（静态 SVG） |

---

## 页面构建器

### 后台 Page Builder 快捷入口

| 入口 | 地址 | 说明 |
|---|---|---|
| **Create page** 创建页面向导 | `/admin/create-page` | 两步向导：选择模板（6 套）→ 填写中英文标题与 Slug，一键创建；成功页可立即预览中英文前台或进入编辑页 |
| **Layout library** 布局库 | `/admin/layout-library` | 独立浏览全部 101 个区块与 6 套模板：搜索、分组筛选、预览图与介绍；模板卡片可一键带入创建向导（`?template=<id>`） |
| **Build guide** 操作指南 | `/admin/guide` | 中文新手引导：创建页面 → 添加/拖拽布局 → 配置 Header Menu 并绑定页面 → 配置 Footer，附发布前检查清单与 FAQ |
| **Menu guide** 菜单与页面绑定指南 | `/admin/menu-guide` | 独立菜单指引：先创建并发布页面 → 添加主菜单项 → 用 `/slug` 绑定页面 → 添加下拉子菜单 → CTA 按钮/保存/验证 → 页脚链接；附菜单结构示例、链接填写速查表、发布前检查清单与 FAQ |
| Pages 页面列表 | `/admin/collections/pages` | 列表顶部横幅提供以上四个入口 |
| 页面编辑页 | `/admin/collections/pages/<id>` | `Page layout` 字段顶部是一条紧凑吸顶的 **Layout palette** 工具条，点击 **+ Add layout** 从右侧滑出布局抽屉（搜索/分组/点击追加/拖拽插入）；右上角提供 **Preview EN / 中文** 预览按钮 |

以上入口同时出现在后台侧边栏 **Page Builder** 分组（Create page / Layout library / Build guide / Menu guide）与 Dashboard 顶部卡片中。

### 新建页面

**方式一（推荐）：模板向导** — 打开 `/admin/create-page`（或侧边栏 **Create page**）：

1. 选择模板：**空白起步页**（1 个区块）、**产品 / 服务落地页**（3）、**公司介绍**（4）、**产品详情页**（4）、**联系与询盘**（4）、**常见问题页**（3）。
2. 填写中英文标题后会按英文标题自动生成 **URL Slug**（可手动修改）；右侧显示将创建的区块，可点击 `×` 移除或在创建后从布局面板补回（至少保留 1 个区块）。
3. 点击 **Create page · 创建页面**，页面创建成功（直接发布）后进入成功页：可点击 **预览英文前台 · Preview EN** 或 **预览中文前台 · 中文** 在新标签页查看前台效果，或点击 **进入编辑页继续编辑** 继续完善布局。
4. 在 **Layout library** 的 **Templates** 标签页点击「使用此模板」也会直接进入向导第二步（如 `/admin/create-page?template=product`）。

**方式二：手动创建** — 进入 **Pages** → **Create New**，填写 **Title (EN)** / **Title (ZH)** 与 **Slug**（例如 `quality-control`，前台访问路径为 `/en/quality-control`、`/zh/quality-control`），然后按下述方式添加区块。

### 编辑页：Layout palette 抽屉与折叠摘要

- **紧凑工具条**：`Page layout` 字段顶部是一条吸顶的 **Layout palette** 工具条（图标、`101 layouts` 徽标、提示文字、**+ Add layout** 按钮与 Layout library / Build guide 链接），不再像旧版那样占据大块页面空间；向下滚动长页面时工具条会停在文档操作栏下方，随时可以添加区块。
- **右侧布局抽屉**：点击 **+ Add layout** 从右侧滑出 720px 宽的抽屉（移动端全屏），列出全部 101 个区块（3:2 预览图、中文名与英文名），支持中英文名称/简介/slug 搜索与 6 个分组筛选，卡片悬停显示 `+` 角标；支持 `Esc` 关闭、点击遮罩关闭、焦点管理与页面滚动锁定。
- **点击添加**：点击卡片即追加到布局末尾，抽屉自动关闭、Toast 提示并自动滚动到新行。
- **拖拽插入**：按住抽屉中的卡片拖到页面布局区域（拖拽时抽屉自动隐藏露出页面），会出现青绿色插入线与目标高亮；在目标行上半部松开即插入到该行之前，下半部松开插入到该行之后（越过最后一行则追加到末尾）。
- **行默认折叠 + 摘要**：每个区块行初始折叠，行头显示 `序号 · 区块类型 · 内容摘要`（如 `01 Hero banner · Quality you can trace`、`02 Feature grid · Our quality checkpoints`），摘要自动取该区块的主标题或首个子项，长页面也能一眼看清结构；面板右上角 **Collapse All / Show All** 可一键收起或展开全部行。
- **编辑与排序**：点击行头或箭头展开字段；拖动行首手柄排序；行右侧 `…` 菜单可复制/删除区块；`layout` 至少需要 1 个区块。区块内的中英文内容通过成对的 `xxxEn` / `xxxZh` 字段分别维护。
- **保存与访问**：点击 **Save** 后访问 `/{locale}/{slug}` 查看（`/en/<slug>` 与 `/zh/<slug>` 新建后即时可访问，无需等待缓存刷新）；也可以直接点击编辑页右上角的 **Preview EN / 中文** 按钮，在新标签页预览并绕过页头/页脚等缓存。若勾选 **Show in fallback navigation**，仅在 **Header Menu** / **Footer** Global 尚未保存过时作为默认导航的回退项；保存自定义菜单后，请直接在 **Globals → Header Menu** 里添加页面链接（如 `/quality-control`）。

### 6 个区块分组

| 分组 | Group（后台英文标题） | 数量 | 代表区块 |
|---|---|---:|---|
| 首屏与横幅 | Heroes & banners | 10 | Hero banner、Tabbed hero、Hero carousel、Image hero、Video background hero、Image collage hero |
| 内容与叙事 | Content & storytelling | 24 | Content section、Media + text rows、Bento grid、Timeline、Process wheel、Flip cards |
| 产品与外贸工具 | Products & trade tools | 23 | Product spotlight、Container loading planner、Incoterms navigator、Compliance checker、Sailing schedule、Landed cost estimator |
| 图片与视频 | Media & galleries | 13 | Gallery、Masonry gallery、Factory tour、Video gallery、Image hotspots、Horizontal showcase |
| 口碑与公司 | Social proof & company | 19 | Testimonials、Logo cloud、Logo orbit、ESG dashboard、Team grid、Capability radar、Global offices & clocks |
| 转化与工具 | Conversion & utilities | 12 | CTA banner、Split CTA、Inquiry form、Meeting scheduler、Quote wizard、Sample kit builder |

> 分组标题与布局预览缩略图由 `Pages.ts` 中的 `withBlockPresentation()` 自动注入；分组标题为 `{ en, zh }` 双语对象，由 Payload 按后台界面语言解析（当前后台默认英文，显示英文分组名；在 `payload.config.ts` 配置后台 i18n 后可自动显示中文）。同一函数还通过区块的 `admin.components.Label` 注入 `BlockRowLabel`（注意：Payload 3.91 中 Blocks 使用 `Label`，Array 才使用 `RowLabel`），在编辑页行头渲染序号、区块名称与内容摘要。

### Page Builder 视图与组件

| 文件（`backend/src/`） | 作用 |
|---|---|
| `components/admin/AdminViewShell.tsx` | 自定义后台顶层视图的外壳：用 `@payloadcms/next/templates` 的 `DefaultTemplate` 包裹，保留侧边栏与后台主题样式 |
| `components/admin/CreatePageWizard.tsx` · `CreatePageView.tsx` | **Create page** 两步向导：模板选择、已选区块移除/恢复、字段校验、`POST /api/pages` 创建后展示成功面板（中英文预览 / 进入编辑页） |
| `components/admin/LayoutLibraryBrowser.tsx` · `LayoutLibraryView.tsx` | **Layout library** 浏览器：区块/模板双标签页、搜索、分组筛选、卡片网格与模板「使用此模板」链接 |
| `components/admin/GuideView.tsx` | **Build guide** 独立中文操作指南（4 步教程 + 发布前清单 + FAQ + 快捷链接） |
| `components/admin/MenuGuideView.tsx` | **Menu guide** 独立菜单与页面绑定指南（6 步教程 + 菜单结构示例 + 链接填写速查表 + 检查清单 + FAQ） |
| `components/admin/BlockPalette.tsx` | 编辑页 `layout` 字段 `beforeInput` 组件：紧凑吸顶工具条 + 右侧布局抽屉（搜索/分组、点击追加、HTML5 拖拽插入并自动隐藏抽屉、插入线 + 命中行判定、焦点管理与滚动锁定） |
| `components/admin/BlockRowLabel.tsx` | 每个区块行的摘要标题：序号 + 区块中英文名 + 内容摘要 |
| `components/admin/ArrayQuickAdd.tsx` | 数组字段 `beforeInput` 快捷添加面板（**Quick add**）：自动读取子字段生成紧凑表单，校验必填、回车/点击追加、Toast 与焦点管理，新行自动折叠 |
| `components/admin/ArrayRowLabel.tsx` · `arraySummary.ts` | 数组行摘要标题（`序号 · 主要内容 · 次要内容`，如 `25+ · Years of experience`、`2015 · Founded`、`4 links`）与中英文标签解析 |
| `components/admin/arrayAdmin.ts` | `enhancedArray()` 配置 helper：为数组字段统一注入 Quick add、行摘要、默认折叠与紧凑网格类名 `pb-array-compact` |
| `components/admin/PageBuilderNav.tsx` · `BuilderDashboard.tsx` · `PagesListBanner.tsx` | 侧边栏快捷入口（4 项）、Dashboard 三步卡片、Pages 列表顶部横幅 |
| `blocks/blockCatalog.ts` | 布局库展示目录：逐区块中文名、英文名、中文简介、分组与预览图（由 `BLOCK_PRESENTATION` 派生） |
| `pageTemplates.ts` | 6 套合法双语页面模板（`blank` / `landing` / `company` / `product` / `contact` / `faq`），供向导与布局库共用 |
| `app/(payload)/custom.scss` | 上述视图与组件的全部样式（`pb-*` / `pb-quick-add*` / `pb-array-*` / `pb-palette*` / `block-row-label*`），适配明暗主题与响应式 |

### Layout 布局预览图

- **目录与注入**：`backend/src/blocks/blockPresentation.ts` 维护 101 个区块的 `{ group, alt }` 目录；`Pages.ts` 使用 `withBlockPresentation([...blocks])` 为每个区块自动注入 `admin.group` 与 `admin.images.thumbnail`（`{ url: '/block-previews/<slug>.svg', alt }`），**无需修改任何区块定义文件**。目录缺少某个已注册区块的元数据时会直接报错，避免漏配。
- **预览文件**：`backend/public/block-previews/<slug>.svg`，统一 600×400（3:2）、品牌色 navy / teal / sky / amber 的示意线框 + 迷你插画，用于传达版式结构，**并非真实页面截图**。
- **生成器**：`backend/scripts/generate-block-previews.ts`（入口，校验目录与画面 slug 一一对应、写入 SVG 并清理过期文件）、`preview-kit.ts`（SVG 原语、色板与图案）、`art/*.ts`（按 6 个分组拆分的 101 个画面）、`preview-art.ts`（汇总）。重新生成：

  ```bash
  cd backend
  npm run generate:previews
  ```

- **新增 / 删除区块时**：在 `blockPresentation.ts` 登记目录 → 在 `scripts/art/` 补充画面并接入 `preview-art.ts` → 运行 `npm run generate:previews` → 在 `frontend/src/components/page-renderer.tsx` 补充前端渲染。详细步骤见 [`docs/BLOCKS.md`](docs/BLOCKS.md#新增区块时如何同步预览与分组)。

### 前台渲染

- 动态页面路由：`frontend/src/app/[locale]/[...slug]/page.tsx`，按 slug 从 Payload 获取页面并渲染其 `layout` 区块。路由声明 `export const dynamic = 'force-dynamic'`，并通过 `fetchPayload()` 的第 5 个参数 `{ cache: 'no-store', revalidate: 0 }` 读取 `pages` 与 `products`，因此后台新建或编辑页面后，`/en/<slug>` 与 `/zh/<slug>` 立即生效（不被 60 秒数据缓存或 404 缓存拖慢）。`fetchPayload()` 默认仍为 `{ revalidate: 60 }`（页头/页脚等布局数据）。
- 区块映射：`frontend/src/components/page-renderer.tsx` 将每个区块 slug 映射到对应 React 组件；交互型区块的客户端组件位于 `frontend/src/components/`，基础 UI 组件位于 `frontend/src/components/ui/`。

---

## 预览功能

后台在编辑页右上角（**Save** 按钮旁）提供醒目的 **Preview EN / 中文** 分体按钮，一键在新标签页打开对应的前台页面，并可在中英文预览之间切换：

| 编辑对象 | 预览地址 | 说明 |
|---|---|---|
| Pages | `/{locale}/{slug}` | 按文档 slug 预览动态页面（如 `/en/quality-control`、`/zh/quality-control`）；新建且 slug 为空时不显示按钮 |
| Products | `/{locale}/products/{slug}` | 产品详情页（名称、描述、规格、图片等，按文档语言预览） |
| Categories | `/{locale}/products?category={slug}` | 产品列表按该分类筛选的结果 |
| Testimonials | `/{locale}` | 首页客户评价区域 |
| Site Settings | `/{locale}/about` | 关于页（stats / milestones / about 文案）与页脚联系方式 |
| Header Menu（Navigation） | `/{locale}` | 首页（页头菜单、下拉菜单与 CTA） |
| Footer | `/{locale}` | 首页（页脚全部配置） |

- **按钮状态**：主按钮对应当前编辑的文档语言（`en` → EN，`zh` → 中文），右侧副按钮一键切换到另一种语言；有未保存修改时按钮变为橙色并弹出 Toast 提醒「预览显示的是已保存的内容，请先保存最新修改再预览」。Payload 会在保存后重新计算预览 URL。
- **绕过前台缓存（Draft Mode）**：在 `backend/.env` 与 `frontend/.env.local` 中配置相同的 `PREVIEW_SECRET` 后，Preview 按钮打开 `/api/preview?secret=...&path=/{locale}/...`（`frontend/src/app/api/preview/route.ts`）：校验密钥与路径（仅允许 `/en`、`/zh` 站内路径，防止开放重定向）后启用 Next.js Draft Mode 并跳转到目标页。预览期间：
  - 所有 `fetch()`（包括默认 `revalidate: 60` 的页头/页脚/站点设置/产品/首页数据）跳过 Next.js 数据缓存直连 Payload，页面跳过 ISR 响应缓存，因此保存后刷新即可看到最新内容；普通访客仍命中原有缓存。
  - 页面底部显示「预览模式 · 正在显示最新保存的内容」浮条，点击 **退出预览** 会通过 `/api/preview/exit` 关闭 Draft Mode、清除预览 Cookie 并返回当前页面。
  - 预览 Cookie 仅对当前浏览器会话生效，关闭浏览器后自动失效；Draft Mode 的 `__prerender_bypass` Cookie 由 Next.js 在每次 `next build` 后自动轮换。
- **未配置 `PREVIEW_SECRET` 时**：Preview 按钮直接打开前台公开地址（仍可预览，但页头/页脚/产品等使用 60 秒缓存的页面需等待缓存过期或重启前端才能看到最新内容）。
- **创建页面向导与菜单指南**：`/admin/create-page` 创建成功后停留在成功页，提供 **预览英文前台 · Preview EN**、**预览中文前台 · 中文** 与 **进入编辑页继续编辑** 按钮；**Menu guide**（`/admin/menu-guide`）页头同样提供首页中英文预览入口。
- **相关实现**：`backend/src/components/admin/preview.ts`（前台地址、`admin.preview` URL 生成、密钥拼接）、`PreviewButton.tsx`（替换 Payload 原生图标按钮的自定义组件）、各 Collection / Global 的 `admin.preview` 与 `PreviewButton` 注册、`frontend/src/lib/preview.ts`（安全路径校验）与 `frontend/src/components/preview-bar.tsx`（预览浮条）。新增或移动后台组件后需运行 `npm run generate:importmap` 并重启后端。

---

## 自定义菜单与页脚

顶部导航与页脚由两个独立的 Payload Global 管理，入口在后台左侧 **Globals → Header Menu** 与 **Globals → Footer**。保存后前台 SSR 页面中的页头/页脚最多约 60 秒（`[locale]/layout.tsx` 中 `fetchPayload` 的 `revalidate: 60`）自动更新，无需重启服务或修改代码；如需立即看到，可在编辑页点击 **Preview EN / 中文**（Draft Mode 绕过缓存）或重启前端开发服务器。**Menu guide** 页头也提供首页中英文预览按钮。

### 顶部菜单（Header Menu，slug `navigation`）

| 配置 | 字段与说明 |
|---|---|
| Menu items | 菜单项列表，拖拽调整顺序。每项含 **Label (EN)**（必填）、**Label (ZH)**（留空回退英文）、**URL or path**、**Open in new tab**。 |
| Dropdown items | 每个菜单项下的单层下拉子项，同样支持双语标签、URL 与新窗口。父项 URL 留空时只作下拉分组标题（桌面端悬停或键盘聚焦展开；移动端抽屉内分组平铺）。 |
| Header CTA button | 页头右侧按钮：`Show CTA button` 开关、前端双语文案（留空回退 `Get a Quote` / `获取报价`）、URL（默认 `/contact`）与是否新窗口。 |

- **链接规则**：以 `/` 开头的站内路径（可带查询串或 `#hash`）自动拼接当前语言前缀，例如 `/products` 在英文站输出 `/en/products`、中文站输出 `/zh/products`，`/about#team` 输出 `/en/about#team`；`https://`、`http://`、`mailto:`、`tel:`、`#anchor` 原样输出；勾选新窗口的链接自动附加 `rel="noopener noreferrer"`。后台填写字面路径即可，**不要**带 `/en` 或 `/zh` 前缀。
- **当前页高亮**：根据当前路径自动高亮对应菜单项（含查询串/锚点链接）；下拉子项命中时父项同步高亮。下拉标题（空 URL）无链接但可键盘聚焦。
- **清空菜单**：保存后若 `Menu items` 为空，桌面端不渲染主导航；若同时关闭 CTA，移动端也不显示菜单按钮。要恢复演示配置可运行 `npx tsx add-navigation-footer.ts`。

### 页脚（Footer，slug `footer`）

| 后台区块 | 字段与说明 |
|---|---|
| Brand & social | 品牌标语覆盖（默认读取 **Site Settings → Tagline**）；`Show social links` 控制是否显示 Site Settings 中的社交链接。 |
| Link columns | `Columns` 自定义链接栏目（可拖拽排序），每栏含双语标题（中文留空回退英文）和多条 `Links`（双语标签、URL、新窗口）。自定义栏目排在分类与联系方式之前；删除全部栏目即不再显示自定义栏目。 |
| Built-in sections | `Show product categories` 与分类标题（固定显示前 6 个分类，链接到 `/products?category=<slug>`）；`Show contact` 与联系方式标题（邮箱、电话、地址来自 Site Settings）；`Show newsletter` 与订阅标题/描述（英文留空回退界面文案，表单仍为演示用本地状态）。 |
| Bottom bar | `Copyright (EN/ZH)` 支持 `{year}`、`{company}` 占位符，留空使用默认版权行（自动处理公司名末尾句点）；`Legal links` 为版权行旁的底部链接（双语标签、URL、新窗口）。 |

- **栏目布局**：右侧自定义栏目与分类、联系方式按配置数量自适应：1–3 个区块并排，4 个区块自动排成 2×2（避免长邮箱/长标题被挤压换行），5 个及以上使用 3 列；移动端自动降为 1–2 列。左侧品牌区始终显示 Logo、标语与（可选的）社交按钮。
- **未保存全局的回退**：若 `navigation` 或 `footer` 从未保存过（API 响应无 `id`），前台自动使用内置默认菜单（Home / Products / About / Contact + 勾选 **Show in fallback navigation** 的页面）和默认页脚（快速链接、分类、联系方式、订阅、社交与版权）。一旦在后台保存（即使清空全部项目），即按已保存配置渲染。
- **恢复演示配置**：`cd backend` 后运行 `npx tsx add-navigation-footer.ts`（PowerShell 可先执行 `$env:NODE_ENV='production'`），只重置 `navigation` 与 `footer`，不会改动页面、产品、询盘或用户。

前台实现位置：`frontend/src/app/[locale]/layout.tsx` 并行拉取 `globals/navigation`、`globals/footer` 并传入页头/页脚；`frontend/src/lib/site-navigation.ts` 负责双语取值、链接解析、激活态匹配与 `{token}` 模板替换；`frontend/src/components/layout/site-header.tsx`、`site-footer.tsx`、`nav-link.tsx` 负责渲染。

### 数组字段：顶部快速添加与紧凑行

后台的列表型字段（Site Settings 的公司数据 / 发展历程 / 社交链接、Header Menu 的菜单项与下拉子项、Footer 的栏目 / 栏目链接 / 底部链接、Products 的规格参数与核心特点）统一通过 `enhancedArray()` 包装（`backend/src/components/admin/arrayAdmin.ts`），在不改变字段名、数据结构与校验规则的前提下优化编辑体验：

- **Quick add 面板（列表顶部）**：按子字段自动生成紧凑表单（文本 / 多行文本 / 邮箱 / 数字 / 下拉 / 复选框；必填项带 `*`），填写后按 **Enter** 或点击 **Add …** 即把完整的一条追加到数组末尾；自动校验必填、清空表单、把焦点移回第一个输入框，并用 Toast 显示刚添加的摘要与总数。原有的底部 **Add** 按钮由顶部面板取代，添加再多条目也不需要向下滚动；`maxRows` 达到上限时会显示提示并禁用提交。
- **折叠行 + 内容摘要**：数组行默认折叠，行头显示 `序号 · 内容摘要`（如 `05 25+ · Years of experience`、`04 2022 · Global expansion`、`02 Products · /products`、`01 Quick links · 6 links`、`07 Catalog · /catalog`）；点击行头或箭头即可展开编辑。
- **行内多列网格**：展开后行内子字段自动排成多列网格（嵌套数组、复选框、多行文本、上传/关联等字段独占整行），比原生纵向堆叠更紧凑；移动端自动降为单列。
- **与原功能完全兼容**：拖拽排序、行右侧 `…` 菜单（上移 / 下移 / 下方插入 / 复制 / 粘贴 / 删除）、**Collapse All / Show All** 与文档保存校验均沿用 Payload 原生实现；Quick add 写入的是正常的表单状态，保存后与手动添加的行完全一致。新增的完整条目自动保持折叠，并记录到字段折叠偏好中。
- **应用到其他数组**：在字段定义外包裹 `enhancedArray({ name, type: 'array', ... }, { compact: true, initCollapsed: true })` 即可；新增或移动组件后运行 `npm run generate:importmap` 并重启后端。当前未改造 101 个区块内部的数组字段。

---

## 区块目录

完整目录（含 101 张预览图、slug、中文说明与英文 `alt` 描述）见 **[`docs/BLOCKS.md`](docs/BLOCKS.md)**。

| 分组 | 数量 | 分组内区块示例 |
|---|---:|---|
| 首屏与横幅 | 9 | Announcement bar、Countdown banner、Text marquee、Rotating headline |
| 内容与叙事 | 24 | Feature split、Number strip、Animated counters、Before / after slider、Sticky scroll story、Parallax quote |
| 产品与外贸工具 | 21 | Product tabs、Spec configurator、Product comparison board、Freight mode comparator、Landed cost estimator、Material & finish lab |
| 图片与视频 | 12 | Image accordion、Video testimonials、Stacking cards、Hover reveal list、Parallax image duo |
| 口碑与公司 | 18 | CMS testimonial list、Testimonial marquee、Partner logo strip、Capability radar、Global offices & clocks、FAQ with tabs |
| 转化与工具 | 11 | Quote wizard、Contact quick actions、Map + contact、Sample kit builder、CMS page list、Language cards |

---

## 目录结构

```
foreign-trade-site/
├── backend/                              # Payload CMS 3 后端（:3001）
│   ├── src/
│   │   ├── app/(payload)/                # Payload 自动生成的 Admin + REST / GraphQL 路由；custom.scss 为 Page Builder 样式
│   │   ├── blocks/                       # ★ 101 个页面区块定义 + blockPresentation.ts（分组/预览/行摘要）+ blockCatalog.ts（布局库目录）
│   │   ├── collections/                  # Pages / Products / Categories / Inquiries / Media / Testimonials / Users
│   │   ├── components/
│   │   │   ├── AutoFillLogin.tsx         # 开发模式登录页自动填充
│   │   │   └── admin/                    # Page Builder 后台视图与组件（向导/布局库/指南/菜单指南/布局面板/行摘要/导航/仪表盘横幅）+ 数组快速添加与紧凑行（ArrayQuickAdd / ArrayRowLabel / arrayAdmin / arraySummary）+ 前台预览（preview.ts / PreviewButton.tsx）
│   │   ├── globals/                      # 全局配置：SiteSettings / Navigation（顶部菜单）/ Footer（页脚）
│   │   ├── pageTemplates.ts              # ★ 6 套页面模板（Create page 向导与 Layout library 共用）
│   │   ├── payload.config.ts             # 数据库、本地化、CORS、Globals 注册、Admin 视图与组件配置
│   │   ├── payload-types.ts              # 自动生成的 TS 类型
│   │   ├── seed.ts                       # 演示数据 + 管理员账号（sharp 生成产品图）
│   │   ├── seed-showcase.ts              # 组件展示页数据
│   │   ├── seed-site-chrome.ts           # Header Menu / Footer Global 演示配置
│   │   ├── add-showcase.ts               # 仅重建组件展示页（不重置其他数据）
│   │   └── add-navigation-footer.ts      # 仅重置 Header Menu / Footer Global（不重置其他数据）
│   ├── scripts/
│   │   ├── generate-block-previews.ts    # ★ 布局预览生成入口（npm run generate:previews）
│   │   ├── patch-payload-root-layout.mjs # postinstall：为 Payload Admin 的 <body> 补 suppressHydrationWarning
│   │   ├── preview-kit.ts                # SVG 原语、色板、图案与图标
│   │   ├── preview-art.ts                # 汇总 101 个区块画面
│   │   └── art/                          # 按 6 个分组拆分的预览画面绘制函数
│   ├── public/block-previews/            # ★ 101 张 600×400（3:2）布局预览 SVG
│   ├── media/                            # 上传的媒体文件（运行时生成，已 gitignore）
│   ├── .env.example
│   └── package.json
├── frontend/                             # Next.js 16 前端站点（:3000）
│   ├── src/
│   │   ├── app/[locale]/                 # 首页 / 产品 / 关于 / 联系 / [...slug] 动态页面（force-dynamic 即时生效）/ Server Actions
│   │   ├── app/api/preview/              # Draft Mode 预览入口（route.ts）与退出（exit/route.ts）
│   │   ├── app/{sitemap,robots}.ts       # SEO 路由
│   │   ├── components/                   # page-renderer.tsx、preview-bar.tsx（预览浮条）、layout/、sections/、ui/（shadcn/ui）与交互区块组件
│   │   ├── i18n/                         # next-intl 路由与请求配置
│   │   ├── messages/{en,zh}.json         # 界面文案
│   │   ├── lib/payload.ts                # fetchPayload()（默认 revalidate 60，可传第 5 参数覆盖缓存）/ 媒体 URL / 询盘提交
│   │   ├── lib/preview.ts                # 预览 Cookie 常量与安全路径校验
│   │   ├── lib/site-navigation.ts        # 菜单/页脚双语取值、链接解析、激活态与模板占位符
│   │   └── proxy.ts                      # 语言路由（Next 16 Proxy）
│   ├── .env.example
│   └── package.json
├── docs/
│   ├── BLOCKS.md                         # ★ 101 个区块分组目录（含预览图与说明）
│   └── screenshots/                      # README 截图（JPEG）
├── README.md
└── LICENSE
```

---

## 可用脚本

### 后端（`backend/`）

| 命令 | 说明 |
|---|---|
| `npm run dev` | 启动 Payload 开发服务器（`:3001`） |
| `npm run postinstall` | `npm install` 后自动运行 `scripts/patch-payload-root-layout.mjs`：为 `@payloadcms/next` 的 Admin `<body>` 注入 `suppressHydrationWarning`（幂等），消除浏览器扩展导致的开发模式 hydration 误报 |
| `npm run seed` | 重置并写入演示数据与管理员账号（⚠️ 清空 products / categories / testimonials / pages / media，并覆盖 Header Menu / Footer Global） |
| `npm run generate:previews` | 按 `blockPresentation.ts` 重新生成 101 张区块布局预览 SVG |
| `npm run generate:types` | 根据集合配置重新生成 `src/payload-types.ts` |
| `npm run generate:importmap` | 重新生成 Admin importMap。新增/移动 `components/admin/*`、修改 `payload.config.ts` 的后台视图或区块组件路径后需执行（`importMap.js` 已提交），并重启后端 `npm run dev`（改 `payload.config.ts` 后必须重启） |
| `npm run build` · `npm run start` | 生产构建 / 启动（`:3001`） |
| `npx tsx add-showcase.ts` | 仅重建 `/en/component-showcase` 页面，不重置其他数据（PowerShell 可先 `$env:NODE_ENV='production'`） |
| `npx tsx add-navigation-footer.ts` | 仅重置 Header Menu 与 Footer 两个 Global 为演示配置，不重置其他数据（PowerShell 可先 `$env:NODE_ENV='production'`） |

### 前端（`frontend/`）

| 命令 | 说明 |
|---|---|
| `npm run dev` | 启动 Next.js 开发服务器（`:3000`） |
| `npm run build` · `npm run start` | 生产构建 / 启动（`:3000`） |

> 前端执行 `npm run build` 前请先停止正在运行的 `npm run dev`，否则两者会争用 `.next` 目录。

---

## 环境变量

### 后端 `backend/.env`（模板：`backend/.env.example`）

| 变量 | 必填 | 默认值 / 示例 | 说明 |
|---|---|---|---|
| `DATABASE_URI` | 否 | `file:./payload.db` | SQLite 数据文件路径（相对 `backend/`） |
| `PAYLOAD_SECRET` | **是** | — | Payload 加密密钥；可用 `openssl rand -hex 24` 或任意长随机字符串生成 |
| `NEXT_PUBLIC_ADMIN_AUTOFILL` | 否 | 未定义（`NODE_ENV=development` 时开启） | 是否在登录页自动填充演示账号；`true` / `false` |
| `NEXT_PUBLIC_ADMIN_EMAIL` | 否 | `admin@novatrade.example` | 自动填充邮箱 |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | 否 | `Admin@123456` | 自动填充密码 |
| `FRONTEND_URL` | 否 | `http://localhost:3000` | 后台 Preview 按钮指向的前台地址（也支持 `NEXT_PUBLIC_FRONTEND_URL` / `NEXT_PUBLIC_SITE_URL` 回退） |
| `PREVIEW_SECRET` | 否 | — | 与前端相同的 Draft Mode 预览密钥；配置后 Preview 链接经 `/api/preview` 绕过前台缓存，未配置则直接打开前台公开地址 |

### 前端 `frontend/.env.local`（模板：`frontend/.env.example`）

| 变量 | 必填 | 默认值 | 说明 |
|---|---|---|---|
| `PAYLOAD_API_URL` | 否 | `http://localhost:3001` | 服务端取数地址（`fetchPayload`） |
| `NEXT_PUBLIC_PAYLOAD_URL` | 否 | `http://localhost:3001` | 浏览器访问媒体文件的后端地址（`mediaUrl`） |
| `NEXT_PUBLIC_SITE_URL` | 否 | `http://localhost:3000` | 用于 `sitemap.ts`、`robots.ts` 与 JSON-LD 的正式站点域名 |
| `PREVIEW_SECRET` | 否 | — | Draft Mode 预览密钥，必须与 `backend/.env` 中的 `PREVIEW_SECRET` 一致；未配置时 `/api/preview` 返回 401 |

---

## 部署指南

1. **修改密钥与账号**：设置强随机 `PAYLOAD_SECRET`，修改或替换默认演示管理员账号与密码，并保持 `NEXT_PUBLIC_ADMIN_AUTOFILL` 关闭（生产构建下未显式设置时默认即为关闭）。
2. **配置域名与 CORS**：
   - `backend/src/payload.config.ts` 的 `cors` 加入前端正式域名；
   - 前端设置 `PAYLOAD_API_URL`、`NEXT_PUBLIC_PAYLOAD_URL` 为后端正式地址，`NEXT_PUBLIC_SITE_URL` 为前端正式域名；
   - 后端设置 `FRONTEND_URL` 为前端正式域名（供 Preview 按钮生成前台链接）；
   - 前后端设置相同的强随机 `PREVIEW_SECRET`（如 `openssl rand -hex 24`），启用绕过缓存的 Draft Mode 预览。
3. **构建与启动**：

   ```bash
   # 后端（需先停止 dev）
   cd backend && npm run build && npm run start

   # 前端（需先停止 dev）
   cd frontend && npm run build && npm run start
   ```

4. **数据库与媒体**：SQLite 适合演示与轻量场景，生产建议切换 PostgreSQL 适配器（`@payloadcms/db-postgres`）；`backend/media/` 为本地持久化目录，容器化部署时请挂载卷或改用对象存储。
5. **询盘通知**：`inquiries` 集合默认仅后台可读；生产环境可接入邮件通知或 Webhook。
6. **区块预览图**：`backend/public/block-previews/` 随代码提交，生产环境作为静态资源由 Next.js 直接提供；修改区块后记得重新执行 `npm run generate:previews`。

---

## 常见问题与实现说明

1. **为什么固定 Payload 3.91.0？**
   本项目验证环境为 Node 24.12；Payload ≥ 3.92 对 Node 小版本有更高要求。升级 Node 后可同步升级前后端（`@payloadcms/*` 与 `payload` 版本号必须一致）。升级后请检查 `backend/scripts/patch-payload-root-layout.mjs` 是否仍能匹配新版 `RootLayout` 的 `<body>`（见第 10 条）。
2. **为什么双语内容多用 `xxxEn` / `xxxZh` 成对字段？**
   当前版本的 SQLite 适配器对 `localized: true` 的 `textarea` 字段序列化存在兼容问题，因此长文本统一使用 `text` 类型；数组字段（规格、特点、里程碑等）及页面区块内容采用 `xxxEn` / `xxxZh` 成对字段方案。`seed` 按 `locale: 'en'` / `'zh'` 分别写入，API 读取时返回对应语言的纯字符串。
3. **Next 16 的语言路由为什么是 `proxy.ts`？**
   Next.js 16 中 `middleware.ts` 更名为 `proxy.ts`。项目以 next-intl 的 `createMiddleware` 作为 `proxy` 导出（`frontend/src/proxy.ts`），行为与旧版 middleware 一致。
4. **后端没启动时前端能构建吗？**
   可以。`fetchPayload()` 捕获失败后返回空数据并打印警告，但页面内容会为空，因此运行时应保证后端可用。
5. **演示产品图片是怎么来的？**
   `seed.ts` 使用 sharp 生成渐变产品图并上传到 Payload `media` 集合，前端通过 `mediaUrl()` 拼接后端地址显示，不依赖外部图片服务。
6. **执行 `npm run build` 报 `.next` 被占用？**
   先停止 `npm run dev` 再构建，两者不能同时写入 `.next` 目录。
7. **新增区块后抽屉里缺少预览或分组报错？**
   `withBlockPresentation()` 会对缺失元数据的区块直接报错；在 `blockPresentation.ts` 补齐目录、并在 `scripts/art/` 补充画面后运行 `npm run generate:previews` 即可。详见 [`docs/BLOCKS.md`](docs/BLOCKS.md#新增区块时如何同步预览与分组)。
8. **如何修改品牌色与界面文案？**
   品牌色在 `frontend/src/app/globals.css` 的 CSS 变量中（`--navy`、`--teal`、`--accent` 等）；界面文案在 `frontend/src/messages/en.json` 与 `zh.json` 中，键名一一对应，开发模式热更新。
9. **如何自定义顶部菜单与页脚？**
   登录后台进入 **Globals → Header Menu** / **Globals → Footer** 修改并保存，前台约 60 秒内自动生效（`fetchPayload` 的 `revalidate: 60` 缓存）；如需立即看到效果，可在编辑页右上角点击 **Preview EN / 中文**（配置 `PREVIEW_SECRET` 后启用 Draft Mode 绕过缓存）或重启前端开发服务器。站内链接填写 `/` 开头的路径（不要带 `/en`、`/zh` 前缀），外链填写完整 `https://...`。需要恢复演示菜单与页脚时运行 `cd backend; npx tsx add-navigation-footer.ts`，不会影响页面、产品与询盘数据。
10. **后台开发模式出现 hydration 报错（`data-new-gr-c-s-check-loaded` / `data-gr-ext-installed` 等）？**
    这是 Grammarly、翻译/密码管理等浏览器扩展在 React hydration 之前向 `<html>` / `<body>` 注入属性导致的误报，不影响生产构建与后台功能。项目已内置处理：`payload.config.ts` 开启 `admin.suppressHydrationWarning`（作用于 `<html>`）；由于 Payload 3.91 的 `RootLayout` 未把该属性传给 `<body>`，`backend/scripts/patch-payload-root-layout.mjs` 会在 `npm install`（`postinstall`）时为 `@payloadcms/next` 编译产物中的 `<body>` 补上 `suppressHydrationWarning: true`。若曾用 `npm install --ignore-scripts` 安装或升级了 Payload，请在后端目录重新运行 `npm install`（或 `node scripts/patch-payload-root-layout.mjs`）并重启 `npm run dev`；若脚本提示找不到 `<body>`，需按新版 Payload 的 `RootLayout` 调整脚本。前端 `[locale]/layout.tsx` 的 `<html>` / `<body>` 也已直接声明 `suppressHydrationWarning`。临时禁用对应扩展并刷新页面同样可以消除该报错。
11. **新建页面或修改布局后，前台多久能看到？**
    页面即时生效：后台保存即时写入数据库，前台动态路由 `frontend/src/app/[locale]/[...slug]/page.tsx` 声明了 `export const dynamic = 'force-dynamic'`，并通过 `fetchPayload(..., { cache: 'no-store', revalidate: 0 })` 每次请求读取 `pages` 与 `products`，因此新建页面访问 `/en/<slug>`、`/zh/<slug>`（含中文版）以及保存修改后刷新即可看到，不再出现首次 404 或 60 秒延迟。页头/页脚/站点设置/产品详情/首页等仍使用默认 `revalidate: 60` 缓存，普通访客最多约 1 分钟后看到更新；编辑时点击编辑页右上角的 **Preview EN / 中文**（配置 `PREVIEW_SECRET` 后启用 Draft Mode）可立即绕过缓存查看最新保存的内容。若数据异常，可直接请求后端 `/api/pages?where[slug][equals]=<slug>&locale=zh` 确认数据已写入。
12. **为什么后台页面里自定义的区块行摘要不生效 / 新增后台视图 404 或样式丢失？**
    - 区块行摘要通过区块定义的 `admin.components.Label` 注入（`withBlockPresentation()` 已统一处理）；若在 Array 字段里自定义才使用 `RowLabel`。
    - 新增或移动 `components/admin/*` 后需运行 `npm run generate:importmap` 并重启后端 `npm run dev`；修改 `payload.config.ts` 中的 `admin.components.views` 后也必须重启后端。
    - 自定义顶层 Admin 视图不会被 Payload 自动套上 `DefaultTemplate`，必须像 `AdminViewShell.tsx` 那样手动用 `DefaultTemplate` 包裹，否则会丢失侧边栏与后台样式。

---

## License

[MIT](LICENSE) © 2026 memory125

演示品牌 NovaTrade 及全部示例数据均为虚构，仅用于展示项目能力；正式商用前请替换为您自己的品牌、内容与图片。
