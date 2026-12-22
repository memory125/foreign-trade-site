import type { AdminViewServerProps } from 'payload'
import React from 'react'

import { AdminViewShell } from './AdminViewShell'
import { buildPreviewUrl } from './preview'

interface MenuStep {
  id: string
  num: string
  zh: string
  en: string
  intro: string
  points: Array<{ zh: string; detail: string }>
  tip?: string
  links?: Array<{ href: string; label: string }>
}

const STEPS: MenuStep[] = [
  {
    id: 'page',
    num: '01',
    zh: '先创建并发布页面',
    en: 'Create and publish the page first',
    intro:
      '菜单项本质上是链接。先把页面建好、记下它的 Slug，再回到菜单里绑定，整个过程最顺。',
    points: [
      {
        zh: '创建页面',
        detail:
          '打开「Create page」页面向导选择模板，或到「Pages → Create New」空白创建；填写 Title (EN)、Title (ZH) 与 URL Slug（例如 quality-control）。保存后页面立即发布（Pages 没有草稿状态）。',
      },
      {
        zh: '确认前台地址',
        detail:
          '自定义页面的前台地址是 /en/<slug> 和 /zh/<slug>，例如 /en/quality-control 与 /zh/quality-control。新建或修改页面后即时生效，可以直接打开确认内容无误。',
      },
      {
        zh: '记下 Slug',
        detail:
          'Slug 就是页面在菜单里的「绑定凭证」：菜单 URL 填「/ + Slug」即可。页面发布后如果又修改了 Slug，记得回来同步菜单里的旧路径。',
      },
      {
        zh: '内置页面也可以绑定',
        detail:
          '首页（/）、Products（/products）、About（/about）、Contact（/contact）是前端内置页面，同样可以按下面的规则添加到菜单。',
      },
    ],
    tip: '还没建页面？先到「Create page」用模板创建一个，再回来配置菜单。',
    links: [
      { href: '/admin/create-page', label: '＋ Create page · 创建页面' },
      { href: '/admin/collections/pages', label: 'Pages · 页面列表' },
      { href: '/admin/guide', label: '页面搭建指南' },
    ],
  },
  {
    id: 'main',
    num: '02',
    zh: '添加主菜单项',
    en: 'Add main menu items',
    intro:
      '主菜单显示在页头（桌面端为横向导航，移动端为抽屉里的一级菜单），数据保存在 Globals → Header Menu。',
    points: [
      {
        zh: '打开 Header Menu',
        detail:
          '在后台左侧进入「Globals → Header Menu」（也可以直接访问 /admin/globals/navigation）。修改后同时驱动英文站与中文站。',
      },
      {
        zh: '添加主菜单项',
        detail:
          '在 Menu items 区域点击「Add Menu Item」。每个主菜单项包含：Label (EN)（必填）、Label (ZH)、URL or path、Open in new tab。',
      },
      {
        zh: '填写双语名称',
        detail:
          'Label (EN) 显示在英文站，Label (ZH) 显示在中文站；中文留空时两个站点都回退显示英文名称。',
      },
      {
        zh: '调整主菜单顺序',
        detail:
          '按住菜单项左侧的拖拽手柄上下移动，即可调整页头横向顺序；不再需要的菜单项可在行尾「…」菜单中删除。',
      },
    ],
    tip: '主菜单建议控制在 4–6 项，把次要页面放进子菜单，页头会更清爽。',
    links: [
      { href: '/admin/globals/navigation', label: '打开 Header Menu →' },
      { href: '#anatomy', label: '查看菜单结构示例' },
    ],
  },
  {
    id: 'bind',
    num: '03',
    zh: '绑定页面：填写 /slug',
    en: 'Link a page with /slug',
    intro:
      '绑定页面的关键只有一条：站内路径只写「/slug」，不要带 /en 或 /zh 语言前缀。',
    points: [
      {
        zh: '填「/ + 页面 Slug」',
        detail:
          '例如页面 Slug 为 quality-control，就在 URL or path 填 /quality-control。系统会按访问者语言自动加前缀：英文站生成 /en/quality-control，中文站生成 /zh/quality-control。',
      },
      {
        zh: '不要写语言前缀',
        detail:
          '如果填 /en/quality-control，中文站会被拼成 /zh/en/quality-control 而返回 404；只写 /quality-control 才能同时适配中英文站点。',
      },
      {
        zh: '其它可填路径',
        detail:
          '首页填 /；内置页填 /products、/about、/contact；带锚点填 /about#team；带查询参数填 /products?category=pumps。所有以 / 开头的站内路径都会自动加语言前缀。',
      },
      {
        zh: '外链与特殊协议',
        detail:
          '以 https://、http:// 开头的完整地址，以及 mailto:、tel:、#anchor 会原样输出，不自动加语言前缀；需要在新窗口打开时勾选 Open in new tab（自动附加 rel="noopener noreferrer"）。',
      },
    ],
    tip: '页面改名或修改 Slug 后，Header Menu 与 Footer 里的旧路径不会自动更新，请同步修改，否则前台会出现死链或 404。',
    links: [
      { href: '#examples', label: '查看链接填写示例' },
      { href: '/admin/globals/navigation', label: '打开 Header Menu →' },
    ],
  },
  {
    id: 'submenu',
    num: '04',
    zh: '添加子菜单（下拉菜单）',
    en: 'Add dropdown submenus',
    intro:
      '子菜单（下拉菜单）挂在主菜单项下面，只支持一层。添加后，父项在桌面端悬停或键盘聚焦时会展开下拉列表。',
    points: [
      {
        zh: '添加子菜单项',
        detail:
          '展开要作为父级的主菜单项，在 Dropdown items 区域点击「Add Dropdown Item」。每个子项包含 Label (EN)（必填）、Label (ZH)、URL or path（必填）与 Open in new tab。',
      },
      {
        zh: '父项可点击 + 展开下拉',
        detail:
          '父项的 URL or path 也填一个路径（例如 /products），则父项本身可点击，同时悬停会展开下拉子菜单。',
      },
      {
        zh: '父项只作分组标题',
        detail:
          '父项的 URL or path 留空时，它不生成链接，只作为下拉分组标题显示（不可点击）。此时必须至少有一个有效子项，否则该项不会出现在前台。',
      },
      {
        zh: '子项绑定页面',
        detail:
          '子项同样用「/ + 页面 Slug」绑定页面，例如在 Products 下添加 All products（/products）、Quality Control（/quality-control）。子项路径也按当前语言自动加前缀。',
      },
      {
        zh: '只支持一层下拉',
        detail:
          '子项下面不能再嵌套三级菜单。如果需要更多层级，建议拆成多个主菜单项，或在页面内使用分类导航。',
      },
    ],
    tip: '当前页高亮会自动生效：访问 /quality-control 时，绑定该路径的主菜单项或下拉子项会高亮，命中子项时父项同步高亮。',
    links: [{ href: '/admin/globals/navigation', label: '打开 Header Menu →' }],
  },
  {
    id: 'cta',
    num: '05',
    zh: 'CTA 按钮、保存与验证',
    en: 'CTA button, save and verify',
    intro:
      '菜单结构和链接都填好后，检查右侧按钮配置并保存，然后到前台中英文各验证一遍。',
    points: [
      {
        zh: '配置 Header CTA 按钮',
        detail:
          '在 Header CTA button 区域：Show CTA button 控制是否显示；Label (EN) 留空默认 Get a Quote，Label (ZH) 留空默认「获取报价」；URL or path 留空默认 /contact；可勾选 Open in new tab。',
      },
      {
        zh: '保存并等待生效',
        detail:
          '点击右上角「Save changes」。页头/页脚等布局数据在前台默认有约 60 秒缓存（revalidate: 60），最多约 1 分钟自动更新；想立刻看到可以重启前端 dev。页面内容本身保存即生效。',
      },
      {
        zh: '前台验证',
        detail:
          '分别打开 /en 与 /zh 检查：主菜单顺序、双语名称、悬停/点击下拉、当前页高亮、CTA 按钮；再缩窄浏览器窗口，检查移动端抽屉菜单能否正常展开与收起。',
      },
      {
        zh: '清空或恢复演示菜单',
        detail:
          '保存后如果 Menu items 为空，桌面端不再显示主导航；想恢复演示菜单可运行 cd backend; npx tsx add-navigation-footer.ts（只重置 Header Menu 与 Footer，不影响页面、产品和询盘）。',
      },
    ],
    tip: '关于「Show in fallback navigation」：它只在 Header Menu 从未保存过时作为默认导航兜底；保存过自定义菜单后，请一律在 Header Menu 里维护链接。',
    links: [
      { href: '/admin/globals/navigation', label: '打开 Header Menu →' },
      { href: '/admin/globals/footer', label: '打开 Footer 设置 →' },
    ],
  },
  {
    id: 'footer',
    num: '06',
    zh: '页脚链接（Footer）',
    en: 'Footer links',
    intro:
      '页脚里的自定义链接与主菜单使用同一套链接规则；如果页脚不需要自定义栏目，可以跳过这一步。',
    points: [
      {
        zh: '自定义链接栏目',
        detail:
          '进入「Globals → Footer → Link columns」：点击 Add Column 添加栏目，每栏填写 Heading (EN)（必填）、Heading (ZH) 以及多条 Links；每条链接填 Label (EN)、Label (ZH)、URL or path。栏目可拖拽排序。',
      },
      {
        zh: '栏目布局',
        detail:
          '1–4 个栏目时前台会自动按数量适配列数（4 个栏目排成 2×2）；删除全部栏目则不再显示自定义栏目。',
      },
      {
        zh: '底部链接与版权',
        detail:
          'Bottom bar 中的 Legal links 可添加隐私政策、服务条款等底部链接，填写规则与主菜单一致；版权文案支持 {year} 与 {company} 占位符。',
      },
      {
        zh: '内置区块与显示开关',
        detail:
          'Built-in sections 可开关产品分类、联系方式、订阅模块并自定义标题；从未保存过 Footer 时，前台使用内置默认页脚。',
      },
    ],
    tip: '页脚链接同样只写 /slug，不要带 /en 或 /zh；保存后最多约 60 秒生效。',
    links: [
      { href: '/admin/globals/footer', label: '打开 Footer 设置 →' },
      { href: '/admin/globals/navigation', label: '打开 Header Menu →' },
    ],
  },
]

const EXAMPLES: Array<{
  target: string
  slug: string
  input: string
  en: string
  zh: string
  note: string
}> = [
  {
    target: '首页',
    slug: '—（内置）',
    input: '/',
    en: '/en',
    zh: '/zh',
    note: '只写 /，不要写 /en',
  },
  {
    target: '品质管控（自定义页面）',
    slug: 'quality-control',
    input: '/quality-control',
    en: '/en/quality-control',
    zh: '/zh/quality-control',
    note: '最常用：/ + 页面 Slug',
  },
  {
    target: '产品目录',
    slug: '—（内置）',
    input: '/products',
    en: '/en/products',
    zh: '/zh/products',
    note: '内置列表页',
  },
  {
    target: '产品分类',
    slug: 'pumps（分类 Slug）',
    input: '/products?category=pumps',
    en: '/en/products?category=pumps',
    zh: '/zh/products?category=pumps',
    note: '查询参数原样保留',
  },
  {
    target: '关于我们 · 团队锚点',
    slug: '—（内置）',
    input: '/about#team',
    en: '/en/about#team',
    zh: '/zh/about#team',
    note: '#hash 原样保留（目标页需有对应锚点）',
  },
  {
    target: '外部网站',
    slug: '—',
    input: 'https://example.com',
    en: 'https://example.com',
    zh: 'https://example.com',
    note: '原样输出，可勾选 Open in new tab',
  },
  {
    target: '邮件链接',
    slug: '—',
    input: 'mailto:sales@example.com',
    en: 'mailto:sales@example.com',
    zh: 'mailto:sales@example.com',
    note: '不自动加语言前缀',
  },
  {
    target: '当前页锚点',
    slug: '—',
    input: '#inquiry',
    en: '#inquiry',
    zh: '#inquiry',
    note: '只跳转到当前页对应锚点',
  },
]

const CHECKLIST = [
  '页面已创建并保存，记下 Slug，前台 /en/<slug> 可以正常打开。',
  '每个主菜单项都填了 Label (EN)；中文名建议填写，留空会回退显示英文。',
  '主菜单与子菜单的站内 URL 都以 / 开头，且没有写 /en 或 /zh 前缀。',
  '下拉子项的 URL or path 必填；父项要可点击就填 URL，只作分组标题则留空。',
  '不需要新窗口的链接不要勾选 Open in new tab；外链勾选后会自动附加 rel="noopener noreferrer"。',
  '修改了页面 Slug 或删除页面后，已同步更新 Header Menu / Footer 中的旧链接。',
  '保存过 Header Menu 后，不再依赖 Pages 里的 Show in fallback navigation。',
  '保存后分别到 /en 与 /zh 检查主菜单、下拉子菜单、移动端抽屉与 CTA 按钮；导航数据最多约 60 秒生效。',
]

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: '为什么我填了 /quality-control，前台地址却变成 /en/quality-control？',
    a: '这是预期行为。所有以 / 开头的站内路径都会按当前语言自动加前缀：英文站加 /en，中文站加 /zh。你只需要填 /quality-control，不需要也不应该手写语言前缀。',
  },
  {
    q: '填成 /en/quality-control 会怎样？',
    a: '英文站可能还能打开，但中文站会拼成 /zh/en/quality-control 而返回 404。请改成 /quality-control，让系统自动适配两种语言。',
  },
  {
    q: '保存菜单后，前台为什么没有立刻变化？',
    a: '页头/页脚属于布局数据，前台默认有约 60 秒缓存（revalidate: 60），最多约 1 分钟后自动更新；重启前端 dev 可立即生效。页面内容本身保存后刷新即可看到。',
  },
  {
    q: '为什么我添加的子菜单没有显示？',
    a: '先确认父项的 Label (EN) 已填写；每个子项都需要 Label (EN) 和 URL or path，空行会被前台忽略。另外下拉只支持一层，子项下不能再嵌套。',
  },
  {
    q: '如何让父菜单只作为分组标题、点击不跳转？',
    a: '把父项的 URL or path 留空，并在 Dropdown items 里至少添加一个有效子项。此时父项在桌面端悬停或键盘聚焦时展开下拉，但本身不可点击。',
  },
  {
    q: '菜单项的顺序怎么调整？',
    a: '在 Header Menu 的 Menu items 中拖动每个菜单项左侧的手柄即可调整主菜单顺序；子项在各自的 Dropdown items 内拖动排序。修改后点击 Save changes。',
  },
  {
    q: '在 Pages 勾选了 Show in fallback navigation，为什么页头没有这个页面？',
    a: '该开关只在 Header Menu 从未保存过时作为默认导航兜底。一旦保存过自定义菜单，页头就以 Header Menu 为准；请直接到 Header Menu 添加对应的 /slug 菜单项。',
  },
  {
    q: '页脚链接在哪里修改？',
    a: '进入 Globals → Footer：Link columns 管理自定义栏目，Bottom bar → Legal links 管理底部链接，规则与主菜单一致。想恢复演示菜单与页脚可运行 cd backend; npx tsx add-navigation-footer.ts。',
  },
  {
    q: '删除了页面，菜单里的链接会一起消失吗？',
    a: '不会。菜单只保存链接文本与路径，不会感知页面被删除；请到 Header Menu / Footer 手动删除对应项，否则前台点击会出现 404。',
  },
  {
    q: '菜单支持三级或更多层级吗？',
    a: '不支持。Header Menu 只支持「主菜单项 + 一层下拉子菜单」；需要展示更多链接时，建议拆成多个主菜单项，或把页面本身做成分类导航。',
  },
]

export function MenuGuideView(props: AdminViewServerProps) {
  return (
    <AdminViewShell viewProps={props}>
      <div className="pb-shell pb-guide pb-menu-guide">
        <header className="pb-hero">
          <div>
            <span className="pb-kicker">Menu &amp; Links Guide</span>
            <h1 className="pb-title">
              菜单与页面绑定指南 <span>How to build menus &amp; link pages</span>
            </h1>
            <p className="pb-lead">
              主菜单、下拉子菜单、页面绑定、CTA 按钮与页脚链接的完整操作说明：先在 Pages 创建页面，
              再到 Globals → Header Menu 添加主菜单与子菜单，站内链接只需填写「/slug」，中英文站点会自动适配。
            </p>
          </div>
          <div className="pb-actions">
            <a className="pb-btn pb-btn--primary" href="/admin/globals/navigation">
              打开 Header Menu →
            </a>
            <a
              className="pb-btn"
              href={buildPreviewUrl('/en')}
              rel="noopener noreferrer"
              target="_blank"
              title="在新标签页预览英文首页（含页头菜单）"
            >
              预览首页 EN ↗
            </a>
            <a
              className="pb-btn"
              href={buildPreviewUrl('/zh')}
              rel="noopener noreferrer"
              target="_blank"
              title="在新标签页预览中文首页（含页头菜单）"
            >
              预览首页 中文 ↗
            </a>
            <a className="pb-btn" href="/admin/globals/footer">
              Footer · 页脚设置
            </a>
            <a className="pb-btn" href="/admin/guide">
              页面搭建指南
            </a>
          </div>
        </header>

        <nav aria-label="Menu guide sections" className="pb-guide__toc">
          {STEPS.map((step) => (
            <a href={`#${step.id}`} key={step.id}>
              <strong>{step.num}</strong> {step.zh}
            </a>
          ))}
          <a href="#anatomy">
            <strong>▤</strong> 菜单结构示例
          </a>
          <a href="#examples">
            <strong>/</strong> 链接填写示例
          </a>
          <a href="#checklist">
            <strong>✓</strong> 发布前检查
          </a>
          <a href="#faq">
            <strong>?</strong> 常见问题
          </a>
        </nav>

        <div className="pb-guide__steps">
          {STEPS.map((step) => (
            <section className="pb-guide-step" id={step.id} key={step.id}>
              <div className="pb-guide-step__side">
                <span className="pb-guide-step__num">{step.num}</span>
                <h2>{step.zh}</h2>
                <p className="pb-guide-step__en">{step.en}</p>
              </div>
              <div className="pb-guide-step__body">
                <p className="pb-guide-step__intro">{step.intro}</p>
                <ol className="pb-guide-step__points">
                  {step.points.map((point) => (
                    <li key={point.zh}>
                      <strong>{point.zh}</strong>
                      <p>{point.detail}</p>
                    </li>
                  ))}
                </ol>
                {step.tip ? (
                  <div className="pb-guide-step__tip">
                    <span>提示</span>
                    <p>{step.tip}</p>
                  </div>
                ) : null}
                {step.links ? (
                  <div className="pb-guide-step__links">
                    {step.links.map((link) => (
                      <a className="pb-btn" href={link.href} key={link.href}>
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <section className="pb-panel pb-menu-anatomy" id="anatomy">
          <div className="pb-panel__head">
            <div>
              <h2>菜单结构示例 · Menu anatomy</h2>
              <p>
                一个典型的页头菜单：主菜单项横向排列，带子项的菜单在桌面端悬停时展开下拉；父项可点击，也可以只作分组标题。
              </p>
            </div>
          </div>
          <div className="pb-menu-anatomy__grid">
            <div className="pb-menu-mock">
              <div className="pb-menu-mock__bar">
                <span className="pb-menu-mock__brand">NovaTrade</span>
                <span className="pb-menu-mock__item is-open">
                  Products <i>▾</i>
                </span>
                <span className="pb-menu-mock__item is-open">
                  Solutions <i>▾</i>
                </span>
                <span className="pb-menu-mock__item">Quality Control</span>
                <span className="pb-menu-mock__item">Contact</span>
                <span className="pb-menu-mock__cta">Get a Quote</span>
              </div>
              <div className="pb-menu-mock__drops">
                <div className="pb-menu-mock__drop">
                  <span className="pb-menu-mock__drop-title">
                    Products <em>父项 URL：/products · 可点击</em>
                  </span>
                  <span className="pb-menu-mock__link">
                    All products <code>/products</code>
                  </span>
                  <span className="pb-menu-mock__link">
                    Quality Control <code>/quality-control</code>
                  </span>
                </div>
                <div className="pb-menu-mock__drop">
                  <span className="pb-menu-mock__drop-title">
                    Solutions <em>父项 URL 留空 · 仅作分组标题</em>
                  </span>
                  <span className="pb-menu-mock__link">
                    Packaging &amp; Shipping <code>/packing-shipping</code>
                  </span>
                  <span className="pb-menu-mock__link">
                    Quality Control <code>/quality-control</code>
                  </span>
                </div>
              </div>
            </div>
            <ul className="pb-menu-legend">
              <li>
                <span className="pb-pill pb-pill--accent">主菜单项</span>
                <div>
                  <strong>Menu item</strong>
                  <p>
                    页头横向一级菜单。必填 Label (EN) 与 URL or path（仅分组标题可留空）；支持双语名称、新窗口与拖拽排序。
                  </p>
                </div>
              </li>
              <li>
                <span className="pb-pill">下拉子菜单</span>
                <div>
                  <strong>Dropdown items</strong>
                  <p>
                    挂在主菜单项下的一层子链接，每个子项都有独立的双语名称与必填 URL，同样用「/slug」绑定页面。
                  </p>
                </div>
              </li>
              <li>
                <span className="pb-pill">分组标题</span>
                <div>
                  <strong>URL 留空的父项</strong>
                  <p>
                    父项不填 URL 时不可点击，只作为下拉分组标题；它必须至少包含一个有效子项才会出现在前台。
                  </p>
                </div>
              </li>
              <li>
                <span className="pb-pill">行动按钮</span>
                <div>
                  <strong>Header CTA button</strong>
                  <p>
                    页头右侧的强调按钮：可设置显示开关、双语文字、链接与是否新窗口；留空时使用默认 Get a Quote / 获取报价 与 /contact。
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="pb-panel pb-menu-examples" id="examples">
          <div className="pb-panel__head">
            <div>
              <h2>链接填写示例 · URL cheat sheet</h2>
              <p>
                后台只填「URL or path」一列；前台地址由系统按当前语言自动生成，英文站加 /en，中文站加 /zh。
              </p>
            </div>
          </div>
          <div className="pb-table-wrap">
            <table className="pb-table">
              <thead>
                <tr>
                  <th>目标</th>
                  <th>页面 Slug</th>
                  <th>后台填写的 URL or path</th>
                  <th>英文站实际地址</th>
                  <th>中文站实际地址</th>
                  <th>说明</th>
                </tr>
              </thead>
              <tbody>
                {EXAMPLES.map((row) => (
                  <tr key={`${row.target}-${row.input}`}>
                    <td>{row.target}</td>
                    <td>{row.slug}</td>
                    <td>
                      <code>{row.input}</code>
                    </td>
                    <td>{row.en}</td>
                    <td>{row.zh}</td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="pb-panel pb-guide__checklist" id="checklist">
          <div className="pb-panel__head">
            <div>
              <h2>发布前检查清单 · Pre-publish checklist</h2>
              <p>保存 Header Menu / Footer 前后对照一遍，可以避免大部分前台导航问题。</p>
            </div>
          </div>
          <ul className="pb-checklist">
            {CHECKLIST.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="pb-guide__faq" id="faq">
          <div className="pb-panel__head">
            <div>
              <h2>常见问题 · FAQ</h2>
              <p>菜单不显示、链接 404、子菜单不生效等问题先看这里。</p>
            </div>
          </div>
          <div className="pb-guide__faq-grid">
            {FAQS.map((item) => (
              <article className="pb-guide-faq" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="pb-guide__footer">
          <div>
            <strong>准备好配置菜单了吗？</strong>
            <p>先创建页面并记下 Slug，再到 Header Menu 添加主菜单与下拉子菜单。</p>
          </div>
          <div className="pb-actions">
            <a className="pb-btn pb-btn--primary" href="/admin/globals/navigation">
              打开 Header Menu →
            </a>
            <a className="pb-btn" href="/admin/globals/footer">
              Footer · 页脚设置
            </a>
            <a className="pb-btn" href="/admin/create-page">
              ＋ Create page
            </a>
            <a className="pb-btn" href="/admin/guide">
              Build guide · 搭建指南
            </a>
          </div>
        </div>
      </div>
    </AdminViewShell>
  )
}
