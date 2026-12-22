import type { AdminViewServerProps } from 'payload'
import React from 'react'

import { BLOCK_CATALOG } from '../../blocks/blockCatalog'
import { PAGE_TEMPLATES } from '../../pageTemplates'
import { AdminViewShell } from './AdminViewShell'

interface StepCard {
  id: string
  num: string
  zh: string
  en: string
  intro: string
  points: Array<{ zh: string; detail: string }>
  tip?: string
  links?: Array<{ href: string; label: string }>
}

const STEPS: StepCard[] = [
  {
    id: 'create',
    num: '01',
    zh: '创建新页面',
    en: 'Create a page from a template',
    intro:
      '最快的方式是从模板开始。打开「创建页面」，选一套最接近需求的模板，填写中英文标题和 URL，几秒钟就能得到一个已经排好版的完整页面。',
    points: [
      {
        zh: '选择模板',
        detail:
          `内置 ${PAGE_TEMPLATES.length} 套模板：空白起步页、产品/服务落地页、公司介绍、产品详情页、联系与询盘、常见问题页。模板里的区块都满足必填字段，不会出现“创建后打不开”的情况。`,
      },
      {
        zh: '填写页面信息',
        detail:
          'Title (EN)、Title (ZH) 和 URL Slug 必填。输入英文标题时 Slug 会自动生成，也可以手动修改；Slug 只能使用小写字母、数字和连字符（-），且不能和已有页面重复。',
      },
      {
        zh: '按需增减模板区块',
        detail:
          '在右侧「已选模板」里可以移除暂时不需要的区块（至少保留 1 个），被移除的区块创建后仍可随时从布局面板加回来。',
      },
      {
        zh: '创建并进入编辑页',
        detail:
          '点击「Create page · 创建并进入编辑」后页面立即创建并发布（本集合没有草稿状态），浏览器会跳转到该页面的编辑界面。前台地址为 /en/你的slug 和 /zh/你的slug。',
      },
    ],
    tip:
      '不想用模板？也可以到「Pages · 页面列表」点击 Create New 空白创建，但记得至少添加 1 个布局区块，并填好三个必填字段。',
    links: [
      { href: '/admin/create-page', label: '打开创建页面向导 →' },
      { href: '/admin/collections/pages/create', label: '空白创建' },
    ],
  },
  {
    id: 'blocks',
    num: '02',
    zh: '添加与拖拽布局',
    en: 'Add, drop and edit layout blocks',
    intro:
      '打开任意页面的编辑页，在「Page layout · 页面内容」上方会出现一条紧凑的「Layout palette · 布局面板」工具条。点击「Add layout」从右侧滑出布局抽屉，所有区块默认折叠成一行摘要，长页面也能一眼看清结构。',
    points: [
      {
        zh: '点击添加',
        detail:
          '点击工具条上的「Add layout」打开布局抽屉，可搜索区块（支持中文名、英文名和 slug），或按分组筛选：首屏与横幅、内容与叙事、产品与外贸工具、图片与视频、口碑与公司、转化与工具。点击卡片即可把区块追加到布局末尾，页面会自动滚动到新行。',
      },
      {
        zh: '拖拽插入到指定位置',
        detail:
          '按住抽屉中的任意区块卡片，拖到下方页面布局区域（拖拽时抽屉会自动隐藏）：会出现一条青绿色插入线，松开鼠标后新区块会插入到插入线所在的位置。',
      },
      {
        zh: '折叠、展开与排序',
        detail:
          '每行头部显示「序号 · 区块类型 · 内容摘要」，收起时也能分辨每一行是什么。点击行头或左侧箭头展开编辑内容；拖动行首手柄可调整顺序；行尾菜单可以复制、删除区块；布局字段右上角还有 Collapse all / Show all 一键收起或展开全部行。',
      },
      {
        zh: '编辑双语内容',
        detail:
          '展开一行后按字段填写内容。区块内通常是成对的 En / Zh 字段：英文是必须填写的正文，中文留空时会回退显示英文。带 image 的区块需要先在 Media 中上传图片再选择。',
      },
      {
        zh: '保存',
        detail:
          '编辑完成后点击右上角 Save changes（或按 Ctrl/Cmd + S）。若提示字段错误，多半是某个区块的必填项为空——预览图的说明里写了每个区块的用途，展开对应行补齐即可。',
      },
    ],
    tip:
      '布局字段要求至少保留 1 个区块，所以删除最后一个区块时保存会被拦下；先添加新块再删旧块更顺手。',
    links: [
      { href: '/admin/layout-library', label: '浏览布局库（全部区块）→' },
      { href: '/admin/collections/pages', label: '打开页面列表' },
    ],
  },
  {
    id: 'menu',
    num: '03',
    zh: '创建页头菜单并绑定页面',
    en: 'Build the Header Menu and link pages',
    intro:
      '页头导航不再写死在前端代码里，而是在后台「Globals → Header Menu」中维护。保存后会同时驱动英文站和中文站。',
    points: [
      {
        zh: '添加菜单项',
        detail:
          '打开 Header Menu，在 Menu items 中点击 Add Menu Item：Label (EN) 必填，Label (ZH) 留空时会回退显示英文；URL or path 填站内路径（如 /about-us、/quality-control，以 / 开头），外链则填完整地址（以 https:// 开头，可配“Open in new tab”）。',
      },
      {
        zh: '把刚创建的页面加进菜单',
        detail:
          '菜单项的 URL 直接填「/ + 页面 Slug」即可，例如页面 Slug 是 quality-control，就填 /quality-control。系统会按当前语言自动加前缀，英文站打开 /en/quality-control，中文站打开 /zh/quality-control，不需要手动写语言前缀。',
      },
      {
        zh: '下拉子菜单',
        detail:
          '在某个菜单项里点击 Add Dropdown Item 添加子链接，该菜单项在前台会自动变成带下拉箭头的父级菜单。',
      },
      {
        zh: '调整顺序与按钮',
        detail:
          '拖动菜单项左侧手柄调整顺序；同一页面下方的 Header CTA 可以设置右侧行动按钮（文字、链接、是否显示）。修改后点击右上角 Save changes。',
      },
      {
        zh: '关于「Show in fallback navigation」',
        detail:
          '这个开关只在 Header Menu 从未保存过时作为兜底菜单使用。一旦你在 Header Menu 里保存过内容，页面就以 Header Menu 为准，所以常规做法是：创建页面 → 到 Header Menu 手动添加菜单项。',
      },
    ],
    tip:
      '页面内容保存后即时生效；页头菜单属于布局数据，前台默认有约 60 秒缓存，保存菜单后最多约 1 分钟生效。主菜单、下拉子菜单与页面绑定的完整图解见「菜单与页面绑定指南」。',
    links: [
      { href: '/admin/globals/navigation', label: '打开 Header Menu →' },
      { href: '/admin/menu-guide', label: '菜单与页面绑定完整指南 →' },
      { href: '/admin/globals/site-settings', label: '站点设置' },
    ],
  },
  {
    id: 'footer',
    num: '04',
    zh: '配置页脚',
    en: 'Configure the footer',
    intro:
      '页脚同样由后台 Global 管理，内容与页头菜单相互独立。打开「Globals → Footer」即可配置品牌文案、社交链接、链接栏目与显示开关。',
    points: [
      {
        zh: '品牌与社交',
        detail:
          'Tagline 留空时沿用 Site Settings 里的标语；可填写英文/中文标语，并维护社交平台与链接。',
      },
      {
        zh: '链接栏目（1–4 栏）',
        detail:
          '每个栏目有英文标题、中文标题和若干链接。启用 1–4 个栏目时，前台会自动切换为对应的自适应列数网格。',
      },
      {
        zh: '显示开关',
        detail:
          '可以分别控制品牌区、栏目区、底部版权/社交等模块是否显示。全部改完后点击 Save changes。',
      },
    ],
    links: [
      { href: '/admin/globals/footer', label: '打开 Footer 设置 →' },
      { href: '/admin/globals/site-settings', label: '站点设置（公司信息 / 联系方式）' },
    ],
  },
]

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: '保存了页面或菜单，前台为什么没有立刻变化？',
    a: '页面内容保存后即时生效，刷新 /en/<slug> 或 /zh/<slug> 即可看到。页头菜单与页脚属于布局数据，前台默认有约 60 秒缓存（revalidate: 60），保存后最多约 1 分钟自动更新；重启前端 dev 可立即生效。如果仍未变化，确认已点击 Save changes 且访问的是 /en/… 或 /zh/… 对应地址。',
  },
  {
    q: '点击创建页面后提示失败怎么办？',
    a: '常见原因有三个：Slug 与已有页面重复（换一个 slug）、标题或 slug 为空、或者模板区块不满足必填字段。向导顶部的红色提示会写出具体错误。',
  },
  {
    q: '为什么某个区块展开后有很多必填项？',
    a: '各区块的必填字段不同：Hero / CTA 必填英文和中文标题；Features / Stats / FAQ / Contact actions 等列表至少需要一项且项内有标题；Spec table 的行需要英文标签。布局库的每张卡片都标注了用途，可先浏览再添加。',
  },
  {
    q: '区块里的图片怎么添加？',
    a: '先到 Media 上传图片，再回到页面编辑页展开对应区块，在 image 字段里选择刚上传的媒体。空图片不会阻止保存，但前台可能不显示该视觉区域。',
  },
  {
    q: '页面能随时调整布局吗？',
    a: '可以。打开页面编辑页，通过顶部布局面板继续添加区块，拖动已有行的手柄排序，或使用行尾菜单复制、删除。调整后保存即可。',
  },
  {
    q: '如何删除一个不再需要的页面？',
    a: '到 Pages 列表勾选该页面删除即可。如果它还在 Header Menu 或 Footer 中被引用，请同步到 Header Menu / Footer 删除对应链接，避免前台出现死链。',
  },
]

export function GuideView(props: AdminViewServerProps) {
  return (
    <AdminViewShell viewProps={props}>
      <div className="pb-shell pb-guide">
        <header className="pb-hero">
          <div>
            <span className="pb-kicker">Page Builder Guide</span>
            <h1 className="pb-title">
              页面搭建指南 <span>How to build a page</span>
            </h1>
            <p className="pb-lead">
              从模板创建页面，用布局面板组合 {BLOCK_CATALOG.length} 个区块，再把页面绑定到页头菜单与页脚。
              按下面 4 个步骤操作，第一次使用也能在几分钟内完成一个双语页面。
            </p>
          </div>
          <div className="pb-actions">
            <a className="pb-btn pb-btn--primary" href="/admin/create-page">
              ＋ Create page · 创建页面
            </a>
            <a className="pb-btn" href="/admin/layout-library">
              Layout library · 布局库
            </a>
            <a className="pb-btn" href="/admin/menu-guide">
              Menu guide · 菜单指南
            </a>
          </div>
        </header>

        <nav aria-label="Guide sections" className="pb-guide__toc">
          {STEPS.map((step) => (
            <a href={`#${step.id}`} key={step.id}>
              <strong>{step.num}</strong> {step.zh}
            </a>
          ))}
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

        <section className="pb-panel pb-guide__checklist" id="checklist">
          <div className="pb-panel__head">
            <div>
              <h2>发布前检查清单 · Pre-publish checklist</h2>
              <p>保存前对照一遍，可以避免大部分前台“看起来不对”的问题。</p>
            </div>
          </div>
          <ul className="pb-checklist">
            <li>页面的 Title (EN)、Title (ZH) 和 Slug 都已填写，且 Slug 不重复。</li>
            <li>布局至少包含 1 个区块；每个区块内的必填字段（尤其是 En / Zh 标题）已补齐。</li>
            <li>需要图片的区块已从 Media 选择图片（先上传再选择）。</li>
            <li>已点击右上角 Save changes，看到保存成功提示。</li>
            <li>如页面需要出现在页头，已到 Header Menu 添加 URL 为「/slug」的菜单项并保存。</li>
            <li>
              前台访问 <code>/en/你的slug</code> 与 <code>/zh/你的slug</code> 检查双语内容（页面保存后即时生效；页头/页脚导航最多约 60 秒生效）。
            </li>
          </ul>
        </section>

        <section className="pb-guide__faq" id="faq">
          <div className="pb-panel__head">
            <div>
              <h2>常见问题 · FAQ</h2>
              <p>遇到问题时先看这里，大多数情况都有直接答案。</p>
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
            <strong>准备好了吗？</strong>
            <p>从一套模板开始，把第一张页面搭出来。</p>
          </div>
          <div className="pb-actions">
            <a className="pb-btn pb-btn--primary" href="/admin/create-page">
              ＋ Create page · 创建页面
            </a>
            <a className="pb-btn" href="/admin/collections/pages">
              Pages · 页面列表
            </a>
            <a className="pb-btn" href="/admin/globals/navigation">
              Header Menu · 页头菜单
            </a>
            <a className="pb-btn" href="/admin/menu-guide">
              Menu guide · 菜单指南
            </a>
          </div>
        </div>
      </div>
    </AdminViewShell>
  )
}
