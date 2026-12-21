'use client'

import React, { useMemo, useState } from 'react'

import {
  BLOCK_GROUPS,
  BLOCK_GROUP_ORDER,
  type BlockCatalogEntry,
} from '../../blocks/blockCatalog'
import type { BlockGroupKey } from '../../blocks/blockPresentation'

export interface TemplateSummary {
  id: string
  nameEn: string
  nameZh: string
  descriptionEn: string
  descriptionZh: string
  tagZh: string
  blocks: Array<{
    slug: string
    nameEn: string
    nameZh: string
    image: string
    /** Actual block payload used by the create wizard. */
    data?: Record<string, unknown>
  }>
}

type Props = {
  blocks: BlockCatalogEntry[]
  templates: TemplateSummary[]
}

export function LayoutLibraryBrowser({ blocks, templates }: Props) {
  const [tab, setTab] = useState<'blocks' | 'templates'>('blocks')
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<BlockGroupKey | 'all'>('all')

  const normalizedQuery = query.trim().toLowerCase()

  const groupCounts = useMemo(() => {
    const counts: Record<string, number> = { all: blocks.length }
    for (const block of blocks) {
      counts[block.group] = (counts[block.group] || 0) + 1
    }
    return counts
  }, [blocks])

  const filteredBlocks = useMemo(() => {
    return blocks.filter((block) => {
      if (group !== 'all' && block.group !== group) return false
      if (!normalizedQuery) return true
      return [
        block.slug,
        block.nameEn,
        block.nameZh,
        block.summaryEn,
        block.summaryZh,
        BLOCK_GROUPS[block.group].en,
        BLOCK_GROUPS[block.group].zh,
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    })
  }, [blocks, group, normalizedQuery])

  const filteredTemplates = useMemo(() => {
    if (!normalizedQuery) return templates
    return templates.filter((template) =>
      [
        template.id,
        template.nameEn,
        template.nameZh,
        template.descriptionEn,
        template.descriptionZh,
        template.tagZh,
        ...template.blocks.flatMap((block) => [block.slug, block.nameEn, block.nameZh]),
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery),
    )
  }, [normalizedQuery, templates])

  const resetFilters = () => {
    setQuery('')
    setGroup('all')
  }

  return (
    <div className="pb-shell">
      <header className="pb-hero">
        <div>
          <span className="pb-kicker">Page Builder</span>
          <h1 className="pb-title">Layout Library <span>布局库</span></h1>
          <p className="pb-lead">
            {blocks.length} 个可复用区块、{templates.length} 套整页模板。先在布局库挑选合适的版式，再到页面编辑器中点击或拖拽添加；每个区块都有预览图、中文名和用途说明。
          </p>
        </div>
        <div className="pb-actions">
          <a className="pb-btn pb-btn--primary" href="/admin/create-page">
            ＋ Create page · 创建页面
          </a>
          <a className="pb-btn" href="/admin/guide">
            Build guide · 操作指南
          </a>
          <a className="pb-btn" href="/admin/collections/pages">
            Pages · 页面列表
          </a>
        </div>
      </header>

      <div className="pb-tabs" role="tablist">
        <button
          aria-selected={tab === 'blocks'}
          className={`pb-tab${tab === 'blocks' ? ' is-active' : ''}`}
          onClick={() => setTab('blocks')}
          role="tab"
          type="button"
        >
          布局区块 Blocks <span className="pb-tab__count">{blocks.length}</span>
        </button>
        <button
          aria-selected={tab === 'templates'}
          className={`pb-tab${tab === 'templates' ? ' is-active' : ''}`}
          onClick={() => setTab('templates')}
          role="tab"
          type="button"
        >
          页面模板 Templates <span className="pb-tab__count">{templates.length}</span>
        </button>
      </div>

      <div className="pb-toolbar">
        <input
          aria-label="Search layouts and templates"
          className="pb-search"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索布局、模板（中文 / English / slug）…"
          type="search"
          value={query}
        />
        {query ? (
          <button className="pb-btn pb-btn--ghost" onClick={() => setQuery('')} type="button">
            清除搜索
          </button>
        ) : null}
      </div>

      {tab === 'blocks' ? (
        <>
          <div className="pb-chips" role="tablist">
            <button
              aria-selected={group === 'all'}
              className={`pb-chip${group === 'all' ? ' is-active' : ''}`}
              onClick={() => setGroup('all')}
              role="tab"
              type="button"
            >
              全部 All <span>{groupCounts.all}</span>
            </button>
            {BLOCK_GROUP_ORDER.map((key) => (
              <button
                aria-selected={group === key}
                className={`pb-chip${group === key ? ' is-active' : ''}`}
                key={key}
                onClick={() => setGroup(key)}
                role="tab"
                title={BLOCK_GROUPS[key].en}
                type="button"
              >
                {BLOCK_GROUPS[key].zh} <span>{groupCounts[key] || 0}</span>
              </button>
            ))}
          </div>

          <div className="pb-result-bar">
            <span>
              显示 <strong>{filteredBlocks.length}</strong> / {blocks.length} 个区块
            </span>
            <span className="pb-result-bar__hint">
              使用方法：打开任意页面编辑页 → 顶部 Layout palette 搜索同名区块 → 点击或拖拽到页面中
            </span>
          </div>

          {filteredBlocks.length > 0 ? (
            <div className="pb-grid">
              {filteredBlocks.map((block) => (
                <article className="pb-card" key={block.slug}>
                  <div className="pb-card__media">
                    <img
                      alt={block.summaryEn}
                      loading="lazy"
                      src={block.image}
                    />
                  </div>
                  <div className="pb-card__body">
                    <div className="pb-card__meta">
                      <span className="pb-pill">{BLOCK_GROUPS[block.group].zh}</span>
                      <code className="pb-code">{block.slug}</code>
                    </div>
                    <h3 className="pb-card__title">
                      {block.nameZh}
                      <span>{block.nameEn}</span>
                    </h3>
                    <p className="pb-card__desc">{block.summaryZh}</p>
                    <p className="pb-card__desc pb-card__desc--en">{block.summaryEn}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="pb-empty">
              <p>没有找到匹配「{query}」的布局。</p>
              <button className="pb-btn" onClick={resetFilters} type="button">
                清除筛选
              </button>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="pb-result-bar">
            <span>
              显示 <strong>{filteredTemplates.length}</strong> / {templates.length} 套模板
            </span>
            <span className="pb-result-bar__hint">
              选择模板后填写标题与 Slug，即可一次生成含全部区块的页面
            </span>
          </div>

          {filteredTemplates.length > 0 ? (
            <div className="pb-template-grid">
              {filteredTemplates.map((template) => (
                <article className="pb-template-card" key={template.id}>
                  <div className="pb-template-card__previews">
                    {template.blocks.slice(0, 4).map((block, index) => (
                      <img
                        alt={block.nameEn}
                        key={`${template.id}-${block.slug}-${index}`}
                        loading="lazy"
                        src={block.image}
                      />
                    ))}
                  </div>
                  <div className="pb-template-card__body">
                    <div className="pb-card__meta">
                      <span className="pb-pill pb-pill--accent">{template.tagZh}</span>
                      <span className="pb-muted">{template.blocks.length} 个区块</span>
                    </div>
                    <h3 className="pb-card__title">
                      {template.nameZh}
                      <span>{template.nameEn}</span>
                    </h3>
                    <p className="pb-card__desc">{template.descriptionZh}</p>
                    <p className="pb-card__desc pb-card__desc--en">{template.descriptionEn}</p>
                    <div className="pb-template-card__blocks">
                      {template.blocks.map((block, index) => (
                        <span className="pb-template-block" key={`${template.id}-list-${index}`}>
                          {index + 1}. {block.nameZh}
                        </span>
                      ))}
                    </div>
                    <a
                      className="pb-btn pb-btn--primary"
                      href={`/admin/create-page?template=${encodeURIComponent(template.id)}`}
                    >
                      用此模板创建页面 →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="pb-empty">
              <p>没有找到匹配「{query}」的模板。</p>
              <button className="pb-btn" onClick={resetFilters} type="button">
                清除搜索
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
