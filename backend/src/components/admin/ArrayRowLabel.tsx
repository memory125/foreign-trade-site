'use client'

import React from 'react'
import { useRowLabel, useTranslation } from '@payloadcms/ui'

import {
  humanizeName,
  pickLabel,
  summarizeArrayRow,
  type LocalizedLabel,
} from './arraySummary'

type ArrayRowLabelField = {
  label?: LocalizedLabel
  labels?: {
    singular?: LocalizedLabel
    plural?: LocalizedLabel
  }
  name?: string
}

/**
 * Row header for enhanced arrays: `[03] 25+ · Years of experience`.
 * Works both collapsed and expanded, so long lists stay easy to scan.
 */
export function ArrayRowLabel({ field }: { field?: ArrayRowLabelField }) {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>()
  const { i18n } = useTranslation()
  const zh = (i18n?.language || '').toLowerCase().startsWith('zh')

  const summary = summarizeArrayRow(data, zh)
  const index = String((rowNumber ?? 0) + 1).padStart(2, '0')
  const singular =
    pickLabel(field?.labels?.singular, zh) ||
    pickLabel(field?.label, zh) ||
    humanizeName(field?.name || 'Item')
  const primary = summary.primary || `${singular} ${index}`

  return (
    <span className="pb-array-row-label">
      <span className="pb-array-row-label__index">{index}</span>
      <span className="pb-array-row-label__primary" title={primary}>
        {primary}
      </span>
      {summary.primary && summary.secondary ? (
        <span className="pb-array-row-label__secondary" title={summary.secondary}>
          {summary.secondary}
        </span>
      ) : null}
    </span>
  )
}
