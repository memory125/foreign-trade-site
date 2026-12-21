'use client'

import { getTranslation } from '@payloadcms/translations'
import { useConfig, useRowLabel, useTranslation } from '@payloadcms/ui'
import React from 'react'

import { BLOCK_CATALOG_BY_SLUG } from '../../blocks/blockCatalog'

type RowData = Record<string, unknown> & {
  blockType?: string
  id?: string
}

const TITLE_KEYS = [
  'titleEn',
  'headingEn',
  'nameEn',
  'labelEn',
  'questionEn',
  'quoteEn',
  'eyebrowEn',
  'subheadingEn',
  'textEn',
  'badgeEn',
  'title',
  'heading',
  'name',
  'label',
  'value',
]

const NESTED_KEYS = [
  'slides',
  'items',
  'rows',
  'tabs',
  'cards',
  'entries',
  'plans',
  'members',
  'certificates',
  'steps',
  'stages',
  'quotes',
  'testimonials',
  'logos',
  'images',
  'panels',
  'stats',
  'metrics',
]

function nonEmpty(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function firstTitle(record: Record<string, unknown>): string | undefined {
  for (const key of TITLE_KEYS) {
    const value = record[key]
    if (nonEmpty(value)) return value.trim()
  }
  return undefined
}

function getRowSummary(data: RowData): string | undefined {
  const direct = firstTitle(data)
  if (direct) return direct

  for (const key of NESTED_KEYS) {
    const value = data[key]
    if (!Array.isArray(value)) continue
    for (const item of value) {
      if (!item || typeof item !== 'object') continue
      const title = firstTitle(item as Record<string, unknown>)
      if (title) return title
    }
  }

  for (const [key, value] of Object.entries(data)) {
    if (key === 'blockType' || key === 'id' || key === 'blockName') continue
    if (key.endsWith('En') && nonEmpty(value)) return value.trim()
  }

  return undefined
}

/**
 * Compact header for every layout row: 01 · Hero banner · actual headline.
 * Rendered both collapsed and expanded so long pages stay easy to scan.
 */
export function BlockRowLabel() {
  const { data, rowNumber } = useRowLabel<RowData>()
  const { config } = useConfig()
  const { i18n } = useTranslation()

  const row = data ?? {}
  const blockType = typeof row.blockType === 'string' ? row.blockType : undefined
  const catalog = blockType ? BLOCK_CATALOG_BY_SLUG[blockType] : undefined
  const uiLanguage = (i18n?.language || '').toLowerCase()
  const zhUi = uiLanguage.startsWith('zh')
  let blockLabel: React.ReactNode = blockType || 'Block'
  if (catalog) {
    blockLabel = zhUi ? catalog.nameZh : catalog.nameEn
  } else if (blockType) {
    const blocksMap = config.blocksMap as unknown as Record<
      string,
      { labels?: { singular?: string | Record<string, string> } } | undefined
    >
    const singleton = blocksMap[blockType]?.labels?.singular
    if (singleton) {
      blockLabel = getTranslation(
        singleton as Parameters<typeof getTranslation>[0],
        i18n,
      )
    }
  }
  const summary = getRowSummary(row)
  const index = String((rowNumber ?? 0) + 1).padStart(2, '0')

  return (
    <span className="block-row-label">
      <span className="block-row-label__index">{index}</span>
      <span className="block-row-label__type">{blockLabel}</span>
      {summary ? (
        <span className="block-row-label__title" title={summary}>
          {summary}
        </span>
      ) : null}
    </span>
  )
}
