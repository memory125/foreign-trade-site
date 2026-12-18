# NovaTrade · 外贸 B2B 企业官网与可视化页面构建器

**Payload CMS 3 · Next.js 16 · next-intl · shadcn/ui · Tailwind CSS 4**

一个可直接运行、前后端分离的外贸 B2B 企业官网示例：后台用 **Payload CMS** 管理内容，通过 **89 个可复用页面区块** 拼装页面；前台用 **Next.js 16** 服务端渲染，支持中英双语、产品目录、询盘转化与组件展示。后台 **Add Layout** 抽屉为每个区块提供 **3:2 布局预览图**，按 6 个分组展示，选择区块时一眼看懂版式。

[界面预览](#界面预览) · [主要特性](#主要特性) · [技术栈](#技术栈) · [架构](#架构) · [快速开始](#快速开始) · [页面构建器](#页面构建器) · [区块目录](#区块目录) · [目录结构](#目录结构) · [可用脚本](#可用脚本) · [环境变量](#环境变量) · [部署指南](#部署指南) · [常见问题与实现说明](#常见问题与实现说明) · [License](#license)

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

更多截图见 [`docs/screenshots/`](docs/screenshots/)，全部 89 个区块的预览与说明见 [`docs/BLOCKS.md`](docs/BLOCKS.md)。

---

## 主要特性

- **可视化页面构建器**：在后台 `Pages` 集合中新建页面，通过 **Add Layout** 抽屉选择区块、拖拽排序、折叠编辑并保存；前台通过动态路由 `/{locale}/{slug}` 实时渲染，无需改代码。
- **89 个可复用区块 · 6 大分组**：首屏与横幅、内容与叙事、产品与外贸工具、图片与视频、口碑与公司、转化与工具。每个区块在抽屉里都有定制的 **3:2 布局预览 SVG**，支持按名称搜索过滤。
- **外贸业务专用区块**：装柜测算器（Container loading planner）、Incoterms 导航、全球市场地图、质检驾驶舱、规格配置器、价格计算器、产品对比板、360° 产品查看器、报价向导等。
- **中英双语**：Payload 开启 `en` / `zh` 本地化，前台基于 next-intl 提供 `/en` 与 `/zh` 两套路由、导航与文案；区块内容使用成对的 `xxxEn` / `xxxZh` 字段维护双语。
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
| 图形与资源 | 89 张定制 SVG 布局预览（3:2，600×400）；`seed` 使用 sharp 生成演示产品图并上传至 Media | — |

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

- **取数**：前端通过 `frontend/src/lib/payload.ts` 的 `fetchPayload()` 在服务端请求 Payload REST API（`revalidate: 60`），后端不可用时返回空数据并打印警告，前端仍可独立构建。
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

> `npm run seed` 会清空并重建 `products` / `categories` / `testimonials` / `pages` / `media` 中的演示内容（不会删除 `inquiries` 与已有管理员）。如已有真实数据请勿重复执行。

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
| <http://localhost:3001/admin> | Payload 管理后台 |
| <http://localhost:3001/block-previews/hero.svg> | 区块布局预览图示例（静态 SVG） |

---

## 页面构建器

### 新建页面

1. 登录后台，进入 **Pages** → **Create New**。
2. 填写 **Title (EN)** / **Title (ZH)** 与 **Slug**（例如 `quality-control`，前台访问路径为 `/en/quality-control`、`/zh/quality-control`）。
3. 在 **Page layout** 中点击 **Add Layout** 打开区块抽屉：
   - 抽屉按 6 个分组展示全部 **89 个区块**，每张卡片带 3:2 布局预览缩略图与区块名称；
   - 顶部搜索框按区块名称实时过滤；
   - 点击卡片即添加该区块并关闭抽屉。
4. 在页面中拖拽调整区块顺序、折叠/展开编辑字段、复制或删除区块；区块内的中英文内容通过成对的 `xxxEn` / `xxxZh` 字段分别维护。
5. 勾选 **Show in header navigation** 后，保存后的页面会出现在前台页头与页脚导航中；点击 **Save** 后访问 `/{locale}/{slug}` 即可查看。

### 6 个区块分组

| 分组 | Group（后台英文标题） | 数量 | 代表区块 |
|---|---|---:|---|
| 首屏与横幅 | Heroes & banners | 9 | Hero banner、Hero carousel、Image hero、Video background hero、Image collage hero |
| 内容与叙事 | Content & storytelling | 24 | Content section、Media + text rows、Bento grid、Timeline、Process wheel、Flip cards |
| 产品与外贸工具 | Products & trade tools | 18 | Product spotlight、Container loading planner、Incoterms navigator、QC dashboard、Price calculator |
| 图片与视频 | Media & galleries | 12 | Gallery、Masonry gallery、Filterable gallery、Video gallery、Image hotspots、Horizontal showcase |
| 口碑与公司 | Social proof & company | 16 | Testimonials、Logo cloud、Logo orbit、Team grid、Certificates wall、FAQ with contact card |
| 转化与工具 | Conversion & utilities | 10 | CTA banner、Split CTA、Inquiry form、Quote wizard、Newsletter capture、Cookie consent |

> 分组标题与布局预览缩略图由 `Pages.ts` 中的 `withBlockPresentation()` 自动注入；分组标题为 `{ en, zh }` 双语对象，由 Payload 按后台界面语言解析（当前后台默认英文，显示英文分组名；在 `payload.config.ts` 配置后台 i18n 后可自动显示中文）。

### Layout 布局预览图

- **目录与注入**：`backend/src/blocks/blockPresentation.ts` 维护 89 个区块的 `{ group, alt }` 目录；`Pages.ts` 使用 `withBlockPresentation([...blocks])` 为每个区块自动注入 `admin.group` 与 `admin.images.thumbnail`（`{ url: '/block-previews/<slug>.svg', alt }`），**无需修改任何区块定义文件**。目录缺少某个已注册区块的元数据时会直接报错，避免漏配。
- **预览文件**：`backend/public/block-previews/<slug>.svg`，统一 600×400（3:2）、品牌色 navy / teal / sky / amber 的示意线框 + 迷你插画，用于传达版式结构，**并非真实页面截图**。
- **生成器**：`backend/scripts/generate-block-previews.ts`（入口，校验目录与画面 slug 一一对应、写入 SVG 并清理过期文件）、`preview-kit.ts`（SVG 原语、色板与图案）、`art/*.ts`（按 6 个分组拆分的 89 个画面）、`preview-art.ts`（汇总）。重新生成：

  ```bash
  cd backend
  npm run generate:previews
  ```

- **新增 / 删除区块时**：在 `blockPresentation.ts` 登记目录 → 在 `scripts/art/` 补充画面并接入 `preview-art.ts` → 运行 `npm run generate:previews` → 在 `frontend/src/components/page-renderer.tsx` 补充前端渲染。详细步骤见 [`docs/BLOCKS.md`](docs/BLOCKS.md#新增区块时如何同步预览与分组)。

### 前台渲染

- 动态页面路由：`frontend/src/app/[locale]/[...slug]/page.tsx`，按 slug 从 Payload 获取页面并渲染其 `layout` 区块。
- 区块映射：`frontend/src/components/page-renderer.tsx` 将每个区块 slug 映射到对应 React 组件；交互型区块的客户端组件位于 `frontend/src/components/`，基础 UI 组件位于 `frontend/src/components/ui/`。

---

## 区块目录

完整目录（含 89 张预览图、slug、中文说明与英文 `alt` 描述）见 **[`docs/BLOCKS.md`](docs/BLOCKS.md)**。

| 分组 | 数量 | 分组内区块示例 |
|---|---:|---|
| 首屏与横幅 | 9 | Announcement bar、Countdown banner、Text marquee、Rotating headline |
| 内容与叙事 | 24 | Feature split、Number strip、Animated counters、Before / after slider、Sticky scroll story、Parallax quote |
| 产品与外贸工具 | 18 | Product tabs、Spec configurator、Product comparison board、Global markets explorer、Pricing with period toggle、Industry cards |
| 图片与视频 | 12 | Image accordion、Video testimonials、Stacking cards、Hover reveal list、Parallax image duo |
| 口碑与公司 | 16 | CMS testimonial list、Testimonial marquee、Partner logo strip、News grid、Case study grid、FAQ with tabs |
| 转化与工具 | 10 | Quote wizard、Contact quick actions、Map + contact、CMS page list、Language cards |

---

## 目录结构

```
foreign-trade-site/
├── backend/                              # Payload CMS 3 后端（:3001）
│   ├── src/
│   │   ├── app/(payload)/                # Payload 自动生成的 Admin + REST / GraphQL 路由
│   │   ├── blocks/                       # ★ 89 个页面区块定义 + blockPresentation.ts（分组与预览目录）
│   │   ├── collections/                  # Pages / Products / Categories / Inquiries / Media / Testimonials / Users
│   │   ├── components/AutoFillLogin.tsx  # 开发模式登录页自动填充
│   │   ├── globals/SiteSettings.ts       # 公司信息 / 数据 / 里程碑 / 联系方式（双语）
│   │   ├── payload.config.ts             # 数据库、本地化、CORS、Admin 配置
│   │   ├── payload-types.ts              # 自动生成的 TS 类型
│   │   ├── seed.ts                       # 演示数据 + 管理员账号（sharp 生成产品图）
│   │   ├── seed-showcase.ts              # 组件展示页数据
│   │   └── add-showcase.ts               # 仅重建组件展示页（不重置其他数据）
│   ├── scripts/
│   │   ├── generate-block-previews.ts    # ★ 布局预览生成入口（npm run generate:previews）
│   │   ├── preview-kit.ts                # SVG 原语、色板、图案与图标
│   │   ├── preview-art.ts                # 汇总 89 个区块画面
│   │   └── art/                          # 按 6 个分组拆分的预览画面绘制函数
│   ├── public/block-previews/            # ★ 89 张 600×400（3:2）布局预览 SVG
│   ├── media/                            # 上传的媒体文件（运行时生成，已 gitignore）
│   ├── .env.example
│   └── package.json
├── frontend/                             # Next.js 16 前端站点（:3000）
│   ├── src/
│   │   ├── app/[locale]/                 # 首页 / 产品 / 关于 / 联系 / [...slug] 动态页面 / Server Actions
│   │   ├── app/{sitemap,robots}.ts       # SEO 路由
│   │   ├── components/                   # page-renderer.tsx、layout/、sections/、ui/（shadcn/ui）与交互区块组件
│   │   ├── i18n/                         # next-intl 路由与请求配置
│   │   ├── messages/{en,zh}.json         # 界面文案
│   │   ├── lib/payload.ts                # 服务端取数 / 媒体 URL / 询盘提交
│   │   └── proxy.ts                      # 语言路由（Next 16 Proxy）
│   ├── .env.example
│   └── package.json
├── docs/
│   ├── BLOCKS.md                         # ★ 89 个区块分组目录（含预览图与说明）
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
| `npm run seed` | 重置并写入演示数据与管理员账号（⚠️ 清空 products / categories / testimonials / pages / media） |
| `npm run generate:previews` | 按 `blockPresentation.ts` 重新生成 89 张区块布局预览 SVG |
| `npm run generate:types` | 根据集合配置重新生成 `src/payload-types.ts` |
| `npm run generate:importmap` | 重新生成 Admin importMap（新增自定义 Admin 组件后使用） |
| `npm run build` · `npm run start` | 生产构建 / 启动（`:3001`） |
| `npx tsx add-showcase.ts` | 仅重建 `/en/component-showcase` 页面，不重置其他数据（PowerShell 可先 `$env:NODE_ENV='production'`） |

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

### 前端 `frontend/.env.local`（模板：`frontend/.env.example`）

| 变量 | 必填 | 默认值 | 说明 |
|---|---|---|---|
| `PAYLOAD_API_URL` | 否 | `http://localhost:3001` | 服务端取数地址（`fetchPayload`） |
| `NEXT_PUBLIC_PAYLOAD_URL` | 否 | `http://localhost:3001` | 浏览器访问媒体文件的后端地址（`mediaUrl`） |
| `NEXT_PUBLIC_SITE_URL` | 否 | `http://localhost:3000` | 用于 `sitemap.ts`、`robots.ts` 与 JSON-LD 的正式站点域名 |

---

## 部署指南

1. **修改密钥与账号**：设置强随机 `PAYLOAD_SECRET`，修改或替换默认演示管理员账号与密码，并保持 `NEXT_PUBLIC_ADMIN_AUTOFILL` 关闭（生产构建下未显式设置时默认即为关闭）。
2. **配置域名与 CORS**：
   - `backend/src/payload.config.ts` 的 `cors` 加入前端正式域名；
   - 前端设置 `PAYLOAD_API_URL`、`NEXT_PUBLIC_PAYLOAD_URL` 为后端正式地址，`NEXT_PUBLIC_SITE_URL` 为前端正式域名。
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
   本项目验证环境为 Node 24.12；Payload ≥ 3.92 对 Node 小版本有更高要求。升级 Node 后可同步升级前后端（`@payloadcms/*` 与 `payload` 版本号必须一致）。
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

---

## License

[MIT](LICENSE) © 2026 memory125

演示品牌 NovaTrade 及全部示例数据均为虚构，仅用于展示项目能力；正式商用前请替换为您自己的品牌、内容与图片。
