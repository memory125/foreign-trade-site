import React from 'react'

export function PagesListBanner() {
  return (
    <div className="pb-list-banner">
      <div>
        <strong>从模板快速创建页面</strong>
        <p>
          选择预置模板几秒生成完整页面；也可以打开布局库浏览全部 101 个区块，或查看建站操作指南。
        </p>
      </div>
      <div className="pb-actions">
        <a className="pb-btn pb-btn--primary" href="/admin/create-page">
          ＋ Create from template
        </a>
        <a className="pb-btn" href="/admin/layout-library">
          Layout library
        </a>
        <a className="pb-btn" href="/admin/guide">
          Build guide
        </a>
        <a className="pb-btn" href="/admin/menu-guide">
          Menu guide
        </a>
      </div>
    </div>
  )
}
