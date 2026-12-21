'use client'

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toast, useFieldPath, useForm, useTranslation } from '@payloadcms/ui'

import {
  BLOCK_CATALOG,
  BLOCK_CATALOG_BY_SLUG,
  BLOCK_GROUPS,
  BLOCK_GROUP_ORDER,
} from '../../blocks/blockCatalog'
import type { BlockGroupKey } from '../../blocks/blockPresentation'

const BLOCK_MIME = 'application/x-payload-block'

const COPY = {
  en: {
    title: 'Layout palette',
    hint: 'Click a card to add it at the end, or drag it onto the page layout below to insert it exactly where you want.',
    search: 'Search layouts…',
    all: 'All',
    openLibrary: 'Open layout library',
    guide: 'Build guide',
    hide: 'Hide palette',
    show: 'Show palette',
    count: (n: number) => `${n} layouts`,
    added: (name: string) => `Added ${name}. Expand the new row to edit its content.`,
    untitled: 'Untitled layout',
  },
  zh: {
    title: '布局快捷面板',
    hint: '点击卡片添加到最后，或把卡片拖到下方页面布局中，出现插入线后松开即可插入到指定位置。',
    search: '搜索布局（中文 / English）…',
    all: '全部',
    openLibrary: '打开布局库',
    guide: '操作指南',
    hide: '收起面板',
    show: '展开面板',
    count: (n: number) => `${n} 个布局`,
    added: (name: string) => `已添加「${name}」，展开新行即可编辑内容。`,
    untitled: '未命名布局',
  },
} as const

function groupLabel(group: BlockGroupKey, zh: boolean): string {
  return zh ? BLOCK_GROUPS[group].zh : BLOCK_GROUPS[group].en
}

export function BlockPalette() {
  const fieldPath = useFieldPath()
  const path = fieldPath || 'layout'
  const { addFieldRow, getDataByPath } = useForm()
  const { i18n } = useTranslation()
  const zh = (i18n?.language || '').toLowerCase().startsWith('zh')
  const t = zh ? COPY.zh : COPY.en

  const [open, setOpen] = useState(true)
  const [search, setSearch] = useState('')
  const [group, setGroup] = useState<BlockGroupKey | 'all'>('all')
  const [dragging, setDragging] = useState<string | null>(null)
  const [adding, setAdding] = useState<string | null>(null)

  const fieldElRef = useRef<HTMLElement | null>(null)
  const indicatorRef = useRef<HTMLDivElement | null>(null)
  const dropIndexRef = useRef<number | null>(null)
  const resetTimerRef = useRef<number | null>(null)

  const groupCounts = useMemo(() => {
    const counts: Record<string, number> = { all: BLOCK_CATALOG.length }
    for (const block of BLOCK_CATALOG) {
      counts[block.group] = (counts[block.group] || 0) + 1
    }
    return counts
  }, [])

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return BLOCK_CATALOG.filter((block) => {
      if (group !== 'all' && block.group !== group) return false
      if (!query) return true
      const haystack = [
        block.slug,
        block.nameEn,
        block.nameZh,
        block.summaryEn,
        block.summaryZh,
        block.group,
        BLOCK_GROUPS[block.group].en,
        BLOCK_GROUPS[block.group].zh,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(query)
    })
  }, [group, search])

  const removeDropIndicator = useCallback(() => {
    if (indicatorRef.current) indicatorRef.current.style.display = 'none'
    if (fieldElRef.current) fieldElRef.current.classList.remove('block-palette-drop-target')
    dropIndexRef.current = null
  }, [])

  const addBlock = useCallback(
    (slug: string, index?: number) => {
      const block = BLOCK_CATALOG_BY_SLUG[slug]
      if (!block) return

      const currentRows = (getDataByPath(path) as unknown[] | undefined) ?? []
      const rowIndex =
        typeof index === 'number' ? Math.max(0, Math.min(index, currentRows.length)) : currentRows.length

      addFieldRow({ blockType: slug, path, rowIndex, schemaPath: path })
      setAdding(slug)
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current)
      resetTimerRef.current = window.setTimeout(() => setAdding(null), 600)

      const name = zh ? block.nameZh : block.nameEn
      toast.success(t.added(name))

      window.setTimeout(() => {
        const rowId = `${path.split('.').join('-')}-row-${rowIndex}`
        document.getElementById(rowId)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 80)
    },
    [addFieldRow, getDataByPath, path, t, zh],
  )

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current)
    }
  }, [])

  useEffect(() => {
    const fieldEl = document.getElementById(`field-${path.replace(/\./g, '__')}`)
    if (!fieldEl) return
    fieldElRef.current = fieldEl

    const indicator = document.createElement('div')
    indicator.className = 'block-palette__drop-indicator'
    indicator.style.display = 'none'
    document.body.appendChild(indicator)
    indicatorRef.current = indicator

    const isBlockDrag = (event: DragEvent) =>
      Array.from(event.dataTransfer?.types ?? []).includes(BLOCK_MIME)

    const updateIndicator = (clientY: number) => {
      const rows = (getDataByPath(path) as unknown[] | undefined) ?? []
      const fieldRect = fieldEl.getBoundingClientRect()
      const rowPrefix = `${path.replace(/\./g, '-')}-row-`
      const rowEls: Array<{ index: number; el: HTMLElement }> = []
      for (let i = 0; i < rows.length; i += 1) {
        const el = document.getElementById(`${rowPrefix}${i}`)
        if (el) rowEls.push({ index: i, el })
      }

      let index = rows.length
      let y = fieldRect.top + 8

      if (rowEls.length > 0) {
        let placed = false
        for (const row of rowEls) {
          const rect = row.el.getBoundingClientRect()
          if (clientY < rect.top + rect.height / 2) {
            index = row.index
            y = rect.top - 3
            placed = true
            break
          }
        }
        if (!placed) {
          const lastRect = rowEls[rowEls.length - 1].el.getBoundingClientRect()
          index = rows.length
          y = lastRect.bottom + 3
        }
      }

      dropIndexRef.current = index
      indicator.style.display = 'block'
      indicator.style.left = `${Math.max(0, fieldRect.left)}px`
      indicator.style.top = `${Math.max(0, y)}px`
      indicator.style.width = `${fieldRect.width}px`
      fieldEl.classList.add('block-palette-drop-target')
    }

    const handleDragOver = (event: DragEvent) => {
      if (!isBlockDrag(event)) return
      event.preventDefault()
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'
      updateIndicator(event.clientY)
    }

    const handleDragLeave = (event: DragEvent) => {
      if (!isBlockDrag(event)) return
      const related = event.relatedTarget as Node | null
      if (related && fieldEl.contains(related)) return
      removeDropIndicator()
    }

    const handleDrop = (event: DragEvent) => {
      if (!isBlockDrag(event)) return
      event.preventDefault()
      const slug =
        event.dataTransfer?.getData(BLOCK_MIME) || event.dataTransfer?.getData('text/plain')
      const index = dropIndexRef.current
      removeDropIndicator()
      setDragging(null)
      if (slug && BLOCK_CATALOG_BY_SLUG[slug]) {
        addBlock(slug, typeof index === 'number' ? index : undefined)
      }
    }

    const handleDragEnd = () => {
      setDragging(null)
      removeDropIndicator()
    }

    fieldEl.addEventListener('dragover', handleDragOver)
    fieldEl.addEventListener('dragleave', handleDragLeave)
    fieldEl.addEventListener('drop', handleDrop)
    document.addEventListener('dragend', handleDragEnd)

    return () => {
      fieldEl.removeEventListener('dragover', handleDragOver)
      fieldEl.removeEventListener('dragleave', handleDragLeave)
      fieldEl.removeEventListener('drop', handleDrop)
      document.removeEventListener('dragend', handleDragEnd)
      indicator.remove()
      indicatorRef.current = null
      fieldEl.classList.remove('block-palette-drop-target')
    }
  }, [addBlock, getDataByPath, path, removeDropIndicator])

  return (
    <section className={`block-palette${open ? '' : ' block-palette--closed'}`}>
      <header className="block-palette__header">
        <div className="block-palette__heading">
          <div className="block-palette__title-row">
            <h3 className="block-palette__title">{t.title}</h3>
            <span className="block-palette__badge">{t.count(BLOCK_CATALOG.length)}</span>
          </div>
          <p className="block-palette__hint">{t.hint}</p>
        </div>
        <div className="block-palette__header-actions">
          <a className="block-palette__link" href="/admin/layout-library" rel="noreferrer" target="_blank">
            {t.openLibrary} ↗
          </a>
          <a className="block-palette__link" href="/admin/guide" rel="noreferrer" target="_blank">
            {t.guide} ↗
          </a>
          <button
            className="block-palette__toggle"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? t.hide : t.show}
          </button>
        </div>
      </header>

      {open ? (
        <>
          <div className="block-palette__toolbar">
            <input
              aria-label={t.search}
              className="block-palette__search"
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t.search}
              type="search"
              value={search}
            />
            <div className="block-palette__groups" role="tablist">
              <button
                aria-selected={group === 'all'}
                className={`block-palette__group${group === 'all' ? ' is-active' : ''}`}
                onClick={() => setGroup('all')}
                role="tab"
                type="button"
              >
                {t.all}
                <span>{groupCounts.all}</span>
              </button>
              {BLOCK_GROUP_ORDER.map((key) => (
                <button
                  aria-selected={group === key}
                  className={`block-palette__group${group === key ? ' is-active' : ''}`}
                  key={key}
                  onClick={() => setGroup(key)}
                  role="tab"
                  title={groupLabel(key, !zh)}
                  type="button"
                >
                  {groupLabel(key, zh)}
                  <span>{groupCounts[key] || 0}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="block-palette__grid">
            {filtered.map((block) => {
              const name = zh ? block.nameZh : block.nameEn
              const secondary = zh ? block.nameEn : block.nameZh
              return (
                <button
                  className={`block-palette__card${dragging === block.slug ? ' is-dragging' : ''}${
                    adding === block.slug ? ' is-adding' : ''
                  }`}
                  draggable
                  key={block.slug}
                  onClick={() => addBlock(block.slug)}
                  onDragEnd={() => {
                    setDragging(null)
                    removeDropIndicator()
                  }}
                  onDragStart={(event) => {
                    event.dataTransfer.effectAllowed = 'copy'
                    event.dataTransfer.setData(BLOCK_MIME, block.slug)
                    event.dataTransfer.setData('text/plain', block.slug)
                    setDragging(block.slug)
                  }}
                  title={`${block.nameZh} / ${block.nameEn} — ${block.summaryZh}`}
                  type="button"
                >
                  <span className="block-palette__thumb">
                    <img alt={block.summaryEn} draggable={false} loading="lazy" src={block.image} />
                  </span>
                  <span className="block-palette__card-label">{name}</span>
                  <span className="block-palette__card-sub">{secondary}</span>
                </button>
              )
            })}
            {filtered.length === 0 ? (
              <p className="block-palette__empty">
                {zh ? '没有匹配的布局，换个关键词试试。' : 'No layouts match your search.'}
              </p>
            ) : null}
          </div>
        </>
      ) : null}
    </section>
  )
}
