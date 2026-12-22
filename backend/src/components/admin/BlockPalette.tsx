'use client'

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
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
    hint: 'Pick from ready-made sections to build the page. Click to append, or drag onto the layout to insert anywhere.',
    open: 'Add layout',
    search: 'Search layouts by name, summary or slug…',
    all: 'All',
    openLibrary: 'Layout library',
    guide: 'Build guide',
    close: 'Close palette',
    count: (n: number) => `${n} layouts`,
    drawerHint:
      'Click a card to add it at the end of the page, or drag it onto the page layout to drop it in a specific spot.',
    footerTip: 'Drag a card onto the layout below to insert it between rows.',
    clear: 'Clear search',
    empty: 'No layouts match your search.',
    emptyHint: 'Try a different keyword or switch back to All.',
    added: (name: string) => `Added ${name}. Expand the new row to edit its content.`,
  },
  zh: {
    title: '布局面板',
    hint: '从现成区块中挑选并拼装页面：点击追加到末尾，或拖入页面布局中插入到任意位置。',
    open: '添加布局',
    search: '搜索布局（中文 / English / slug）…',
    all: '全部',
    openLibrary: '打开布局库',
    guide: '操作指南',
    close: '关闭面板',
    count: (n: number) => `${n} 个布局`,
    drawerHint: '点击卡片追加到页面末尾，或把卡片拖到页面布局中，插入到指定位置。',
    footerTip: '提示：把卡片拖到下方页面布局中，可在两行之间插入。',
    clear: '清空搜索',
    empty: '没有匹配的布局。',
    emptyHint: '换个关键词试试，或切换回「全部」。',
    added: (name: string) => `已添加「${name}」，展开新行即可编辑内容。`,
  },
} as const

function groupLabel(group: BlockGroupKey, zh: boolean): string {
  return zh ? BLOCK_GROUPS[group].zh : BLOCK_GROUPS[group].en
}

function PaletteIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <rect height="7" rx="2" stroke="currentColor" strokeWidth="1.8" width="7" x="3.5" y="3.5" />
      <rect height="7" rx="2" stroke="currentColor" strokeWidth="1.8" width="7" x="13.5" y="3.5" />
      <rect height="7" rx="2" stroke="currentColor" strokeWidth="1.8" width="7" x="3.5" y="13.5" />
      <rect height="7" rx="2" stroke="currentColor" strokeWidth="1.8" width="7" x="13.5" y="13.5" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
      <path d="M8 3.2v9.6M3.2 8h9.6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="m13.4 13.4 3.4 3.4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
      <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  )
}

export function BlockPalette() {
  const fieldPath = useFieldPath()
  const path = fieldPath || 'layout'
  const { addFieldRow, getDataByPath } = useForm()
  const { i18n } = useTranslation()
  const zh = (i18n?.language || '').toLowerCase().startsWith('zh')
  const t = zh ? COPY.zh : COPY.en

  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [group, setGroup] = useState<BlockGroupKey | 'all'>('all')
  const [dragging, setDragging] = useState<string | null>(null)

  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLElement | null>(null)
  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const fieldElRef = useRef<HTMLElement | null>(null)
  const indicatorRef = useRef<HTMLDivElement | null>(null)
  const dropIndexRef = useRef<number | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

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
    if (fieldElRef.current) fieldElRef.current.classList.remove('pb-palette-drop-target')
    dropIndexRef.current = null
  }, [])

  const closeDrawer = useCallback(() => {
    setOpen(false)
    setDragging(null)
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus({ preventScroll: true })
    })
  }, [])

  const openDrawer = useCallback(() => {
    setSearch('')
    setGroup('all')
    setOpen(true)
  }, [])

  const addBlock = useCallback(
    (slug: string, index?: number) => {
      const block = BLOCK_CATALOG_BY_SLUG[slug]
      if (!block) return

      const currentRows = (getDataByPath(path) as unknown[] | undefined) ?? []
      const rowIndex =
        typeof index === 'number' ? Math.max(0, Math.min(index, currentRows.length)) : currentRows.length

      addFieldRow({ blockType: slug, path, rowIndex, schemaPath: path })
      closeDrawer()

      const name = zh ? block.nameZh : block.nameEn
      toast.success(t.added(name))

      window.setTimeout(() => {
        const rowId = `${path.split('.').join('-')}-row-${rowIndex}`
        document.getElementById(rowId)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 160)
    },
    [addFieldRow, closeDrawer, getDataByPath, path, t, zh],
  )

  // While the drawer is open: lock page scroll, close on Escape, focus the search box.
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeDrawer()
      }
    }
    document.addEventListener('keydown', handleKeyDown)

    const focusTimer = window.setTimeout(() => searchInputRef.current?.focus(), 90)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [closeDrawer, open])

  useEffect(() => {
    const fieldEl = document.getElementById(`field-${path.replace(/\./g, '__')}`)
    if (!fieldEl) return
    fieldElRef.current = fieldEl

    const indicator = document.createElement('div')
    indicator.className = 'pb-palette-drop-indicator'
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
      fieldEl.classList.add('pb-palette-drop-target')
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
      fieldEl.classList.remove('pb-palette-drop-target')
    }
  }, [addBlock, getDataByPath, path, removeDropIndicator])

  const handlePanelKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab') return
    const panel = panelRef.current
    if (!panel) return
    const focusable = Array.from(
      panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled])',
      ),
    ).filter((el) => el.offsetParent !== null)
    if (focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <>
      <section aria-label={t.title} className="pb-palette-bar">
        <div className="pb-palette-bar__lead">
          <span aria-hidden="true" className="pb-palette-bar__icon">
            <PaletteIcon />
          </span>
          <div className="pb-palette-bar__text">
            <div className="pb-palette-bar__title-row">
              <h3 className="pb-palette-bar__title">{t.title}</h3>
              <span className="pb-palette-bar__badge">{t.count(BLOCK_CATALOG.length)}</span>
            </div>
            <p className="pb-palette-bar__hint">{t.hint}</p>
          </div>
        </div>
        <div className="pb-palette-bar__actions">
          <button
            aria-expanded={open}
            aria-haspopup="dialog"
            className="pb-palette-bar__open"
            onClick={openDrawer}
            ref={triggerRef}
            type="button"
          >
            <PlusIcon />
            {t.open}
          </button>
          <a
            className="pb-palette-bar__link"
            href="/admin/layout-library"
            rel="noreferrer"
            target="_blank"
          >
            {t.openLibrary} ↗
          </a>
          <a className="pb-palette-bar__link" href="/admin/guide" rel="noreferrer" target="_blank">
            {t.guide} ↗
          </a>
        </div>
      </section>

      {mounted && open
        ? createPortal(
            <div
              aria-label={t.title}
              aria-modal="true"
              className={`pb-palette-drawer${dragging ? ' is-dragging' : ''}`}
              role="dialog"
            >
              <div
                aria-hidden="true"
                className="pb-palette-drawer__backdrop"
                onClick={closeDrawer}
              />
              <aside
                className="pb-palette-drawer__panel"
                onKeyDown={handlePanelKeyDown}
                ref={panelRef}
              >
                <header className="pb-palette-drawer__header">
                  <div className="pb-palette-drawer__heading">
                    <span className="pb-palette-drawer__eyebrow">Page builder</span>
                    <div className="pb-palette-drawer__title-row">
                      <h2 className="pb-palette-drawer__title">{t.title}</h2>
                      <span className="pb-palette-drawer__badge">
                        {t.count(BLOCK_CATALOG.length)}
                      </span>
                    </div>
                    <p className="pb-palette-drawer__hint">{t.drawerHint}</p>
                    <div className="pb-palette-drawer__links">
                      <a href="/admin/layout-library" rel="noreferrer" target="_blank">
                        {t.openLibrary} ↗
                      </a>
                      <a href="/admin/guide" rel="noreferrer" target="_blank">
                        {t.guide} ↗
                      </a>
                    </div>
                  </div>
                  <button
                    aria-label={t.close}
                    className="pb-palette-drawer__close"
                    onClick={closeDrawer}
                    type="button"
                  >
                    <CloseIcon />
                  </button>
                </header>

                <div className="pb-palette-drawer__toolbar">
                  <div className="pb-palette-drawer__search">
                    <SearchIcon />
                    <input
                      aria-label={t.search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder={t.search}
                      ref={searchInputRef}
                      type="search"
                      value={search}
                    />
                    {search ? (
                      <button
                        aria-label={t.clear}
                        className="pb-palette-drawer__clear"
                        onClick={() => {
                          setSearch('')
                          searchInputRef.current?.focus()
                        }}
                        type="button"
                      >
                        <CloseIcon />
                      </button>
                    ) : null}
                  </div>
                  <div className="pb-palette-drawer__groups" role="tablist">
                    <button
                      aria-selected={group === 'all'}
                      className={`pb-palette-drawer__group${group === 'all' ? ' is-active' : ''}`}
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
                        className={`pb-palette-drawer__group${group === key ? ' is-active' : ''}`}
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

                <div className="pb-palette-drawer__grid">
                  {filtered.map((block) => {
                    const name = zh ? block.nameZh : block.nameEn
                    const secondary = zh ? block.nameEn : block.nameZh
                    return (
                      <button
                        className={`pb-palette-card${dragging === block.slug ? ' is-dragging' : ''}`}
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
                        <span className="pb-palette-card__thumb">
                          <img
                            alt={block.summaryEn}
                            draggable={false}
                            loading="lazy"
                            src={block.image}
                          />
                          <span aria-hidden="true" className="pb-palette-card__add">
                            <PlusIcon />
                          </span>
                        </span>
                        <span className="pb-palette-card__name">{name}</span>
                        <span className="pb-palette-card__sub">{secondary}</span>
                      </button>
                    )
                  })}
                  {filtered.length === 0 ? (
                    <div className="pb-palette-drawer__empty">
                      <strong>{t.empty}</strong>
                      <span>{t.emptyHint}</span>
                    </div>
                  ) : null}
                </div>

                <footer className="pb-palette-drawer__footer">
                  <span>{t.footerTip}</span>
                  <span>
                    {filtered.length} / {BLOCK_CATALOG.length}
                  </span>
                </footer>
              </aside>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
