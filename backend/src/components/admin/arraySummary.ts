export type LocalizedLabel =
  | string
  | Record<string, string | undefined>
  | false
  | null
  | undefined

export interface ArrayRowSummary {
  primary: string
  secondary: string
}

/** Resolves a Payload static label (string or `{ en, zh }`) for the active admin language. */
export function pickLabel(label: LocalizedLabel, zh: boolean): string {
  if (!label || typeof label === 'boolean') return ''
  if (typeof label === 'string') return label
  const zhValue = typeof label.zh === 'string' ? label.zh.trim() : ''
  const enValue = typeof label.en === 'string' ? label.en.trim() : ''
  if (zh) return zhValue || enValue
  return enValue || zhValue
}

/** Turns a field name such as `labelEn` into `Label En`, matching Payload's auto labels. */
export function humanizeName(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^./, (char) => char.toUpperCase())
}

function asText(value: unknown): string {
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  return ''
}

function localizedPair(row: Record<string, unknown>, base: string, zh: boolean): string {
  const zhValue = asText(row[`${base}Zh`])
  const enValue = asText(row[`${base}En`])
  if (zh) return zhValue || enValue
  return enValue || zhValue
}

function nestedSummary(row: Record<string, unknown>, zh: boolean): string {
  for (const key of ['children', 'links', 'items', 'rows']) {
    const value = row[key]
    if (!Array.isArray(value) || value.length === 0) continue
    const count = value.length
    if (key === 'children') return zh ? `${count} 个下拉项` : `${count} dropdown ${count === 1 ? 'item' : 'items'}`
    if (key === 'links') return zh ? `${count} 个链接` : `${count} ${count === 1 ? 'link' : 'links'}`
    return zh ? `${count} 项` : `${count} ${count === 1 ? 'item' : 'items'}`
  }
  return ''
}

/**
 * Builds a short, scannable summary for an array row so collapsed rows show
 * real content instead of only "Stat 01" / "Row 01".
 */
export function summarizeArrayRow(
  data: Record<string, unknown> | null | undefined,
  zh: boolean,
): ArrayRowSummary {
  const row = data ?? {}
  const directValue = asText(row.value)
  const labelCurrent = localizedPair(row, 'label', zh)

  // Stats-style rows: { value: '25+', labelEn: 'Years of experience', labelZh: '年行业经验' }
  if (directValue && (labelCurrent || asText(row.labelEn) || asText(row.labelZh))) {
    return { primary: directValue, secondary: labelCurrent }
  }

  // Milestone-style rows: { year: '2015', titleEn: 'Founded', titleZh: '成立', descriptionEn: '…' }
  const year = asText(row.year)
  if (year) {
    return {
      primary: year,
      secondary: localizedPair(row, 'title', zh) || localizedPair(row, 'description', zh),
    }
  }

  // Social-link-style rows: { platform: 'LinkedIn', url: 'https://…' }
  const platform = asText(row.platform)
  if (platform) {
    return { primary: platform, secondary: asText(row.url) || asText(row.handle) }
  }

  // Spec-style rows: { labelEn: 'Material', labelZh: '材质', valueEn: '304', valueZh: '304 不锈钢' }
  const localizedValue = localizedPair(row, 'value', zh)
  if (!directValue && labelCurrent && localizedValue) {
    return { primary: labelCurrent, secondary: localizedValue }
  }

  let primary = localizedPair(row, 'title', zh)
  if (!primary) primary = localizedPair(row, 'heading', zh)
  if (!primary) primary = localizedPair(row, 'name', zh)
  if (!primary) primary = localizedPair(row, 'question', zh)
  if (!primary) primary = localizedPair(row, 'text', zh)
  if (!primary) primary = labelCurrent || directValue || asText(row.url)

  if (!primary) return { primary: '', secondary: '' }

  let secondary =
    asText(row.url) ||
    asText(row.path) ||
    nestedSummary(row, zh) ||
    localizedPair(row, 'description', zh) ||
    localizedPair(row, 'subtitle', zh)
  if (secondary === primary) secondary = ''

  return { primary, secondary }
}
