import React from 'react'

const STEPS = [
  {
    zh: '选择页面模板并填写标题、Slug，几秒创建新页面。',
    en: 'Pick a template, enter titles and slug — a complete page is created for you.',
  },
  {
    zh: '在编辑页顶部的布局面板点击或拖拽区块，拖动手柄调整顺序。',
    en: 'Click or drag layouts from the palette above the page, then reorder by dragging.',
  },
  {
    zh: '保存后到 Header Menu 添加菜单项，前台中英文页面立即生成。',
    en: 'Save, then add the page to Header Menu. Both language versions are generated automatically.',
  },
]

export function BuilderDashboard() {
  return (
    <section className="pb-dashboard">
      <div className="pb-dashboard__intro">
        <span className="pb-kicker">Page Builder</span>
        <h2 className="pb-dashboard__title">三步搭建页面 · Build a page in 3 steps</h2>
        <p className="pb-dashboard__lead">
          从模板开始，用可视化布局面板组合区块，再绑定到页头菜单 —— 不需要写代码。
        </p>
      </div>

      <ol className="pb-dashboard__steps">
        {STEPS.map((step, index) => (
          <li className="pb-dashboard__step" key={step.en}>
            <span className="pb-dashboard__step-num">{index + 1}</span>
            <div>
              <p className="pb-dashboard__step-zh">{step.zh}</p>
              <p className="pb-dashboard__step-en">{step.en}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="pb-actions">
        <a className="pb-btn pb-btn--primary" href="/admin/create-page">
          ＋ Create page · 创建页面
        </a>
        <a className="pb-btn" href="/admin/layout-library">
          Layout library · 布局库
        </a>
        <a className="pb-btn" href="/admin/guide">
          Build guide · 操作指南
        </a>
        <a className="pb-btn" href="/admin/menu-guide">
          Menu guide · 菜单指南
        </a>
      </div>
    </section>
  )
}
