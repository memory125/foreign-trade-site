'use client'

import type { FormState } from 'payload'

import React, { useCallback, useId, useMemo, useRef, useState } from 'react'
import {
  toast,
  useDocumentInfo,
  useField,
  useForm,
  useTranslation,
} from '@payloadcms/ui'

import {
  humanizeName,
  pickLabel,
  summarizeArrayRow,
  type LocalizedLabel,
} from './arraySummary'

type QuickFieldType = 'text' | 'textarea' | 'email' | 'number' | 'select' | 'checkbox'

type QuickField = {
  name: string
  type: QuickFieldType
  label: string
  required: boolean
  placeholder?: string
  options?: Array<{ label: string; value: string }>
  defaultValue?: unknown
}

type ClientFieldLike = {
  name?: string
  type?: string
  label?: LocalizedLabel
  hidden?: boolean
  required?: boolean
  localized?: boolean
  defaultValue?: unknown
  maxRows?: number
  options?: unknown[]
  admin?: {
    disabled?: boolean
    hidden?: boolean
    placeholder?: unknown
    readOnly?: boolean
  }
  fields?: ClientFieldLike[]
  labels?: {
    singular?: LocalizedLabel
    plural?: LocalizedLabel
  }
}

type ArrayQuickAddProps = {
  field?: ClientFieldLike
  path?: string
  readOnly?: boolean
  schemaPath?: string
}

type QuickValue = string | boolean

const QUICK_TYPES: ReadonlySet<string> = new Set([
  'text',
  'textarea',
  'email',
  'number',
  'select',
  'checkbox',
])

const COPY = {
  en: {
    title: 'Quick add',
    hint: 'Type here and press Enter or click Add — new items go straight to the list below, no scrolling needed.',
    add: (singular: string) => `Add ${singular}`,
    count: (n: number) => `${n} ${n === 1 ? 'item' : 'items'}`,
    selectPlaceholder: 'Select…',
    limit: (max: number) => `Maximum of ${max} items reached.`,
    required: (label: string) => `${label} is required.`,
    invalidNumber: (label: string) => `${label} must be a number.`,
    added: (name: string, total: number) => `Added ${name} · ${total} total`,
    fallbackName: (label: string, index: number) => `${label} ${String(index).padStart(2, '0')}`,
  },
  zh: {
    title: '快速添加',
    hint: '在这里填写后按回车或点击「添加」，新条目会直接追加到下方列表，无需向下滚动。',
    add: (singular: string) => `添加${singular}`,
    count: (n: number) => `共 ${n} 条`,
    selectPlaceholder: '请选择…',
    limit: (max: number) => `最多只能添加 ${max} 条。`,
    required: (label: string) => `请填写「${label}」。`,
    invalidNumber: (label: string) => `「${label}」必须是数字。`,
    added: (name: string, total: number) => `已添加 ${name} · 共 ${total} 条`,
    fallbackName: (label: string, index: number) => `${label} ${String(index).padStart(2, '0')}`,
  },
} as const

function normalizeOptions(options: unknown[] | undefined, zh: boolean) {
  if (!Array.isArray(options)) return []
  return options.map((option) => {
    if (typeof option === 'string') return { label: option, value: option }
    if (option && typeof option === 'object') {
      const record = option as { label?: LocalizedLabel; value?: unknown }
      const value = String(record.value ?? '')
      return { label: pickLabel(record.label, zh) || value, value }
    }
    return { label: String(option ?? ''), value: String(option ?? '') }
  })
}

function getQuickFields(field: ClientFieldLike, zh: boolean): QuickField[] {
  const result: QuickField[] = []
  for (const sub of field.fields ?? []) {
    if (!sub || !sub.name) continue
    if (sub.name === 'id' || sub.hidden || sub.admin?.hidden) continue
    if (sub.admin?.disabled || sub.admin?.readOnly) continue
    if (!sub.type || !QUICK_TYPES.has(sub.type)) continue
    // Localized subfields are edited per locale inside the row itself.
    if (sub.localized) continue

    const type = sub.type as QuickFieldType
    const placeholder =
      pickLabel(sub.admin?.placeholder as LocalizedLabel, zh) ||
      (typeof sub.admin?.placeholder === 'string' ? sub.admin.placeholder : '')

    result.push({
      name: sub.name,
      type,
      label: pickLabel(sub.label, zh) || humanizeName(sub.name),
      required: Boolean(sub.required),
      placeholder: placeholder || undefined,
      options: type === 'select' ? normalizeOptions(sub.options, zh) : undefined,
      defaultValue: sub.defaultValue,
    })
  }
  return result
}

/** Generates a 24-char hex id, matching the ids Payload creates for new array rows. */
function createRowId(): string {
  const bytes = new Uint8Array(12)
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes)
  } else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256)
  }
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function defaultValues(fields: QuickField[]): Record<string, QuickValue> {
  const values: Record<string, QuickValue> = {}
  for (const field of fields) {
    if (field.type === 'checkbox') {
      values[field.name] = field.defaultValue === true
    } else if (
      typeof field.defaultValue === 'string' ||
      (typeof field.defaultValue === 'number' && Number.isFinite(field.defaultValue))
    ) {
      values[field.name] = String(field.defaultValue)
    } else {
      values[field.name] = ''
    }
  }
  return values
}

/**
 * Injected via `admin.components.beforeInput` on enhanced arrays.
 * Adds a compact inline form at the top of the array so editors can append
 * complete items without scrolling to the bottom or expanding a blank row.
 * It writes into Payload's normal form state, so validation, sorting, saving
 * and the stored data shape stay exactly the same as native array rows.
 */
export function ArrayQuickAdd({ field, path, readOnly, schemaPath }: ArrayQuickAddProps) {
  const { i18n } = useTranslation()
  const zh = (i18n?.language || '').toLowerCase().startsWith('zh')
  const copy = zh ? COPY.zh : COPY.en
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')

  const quickFields = useMemo(
    () => (field ? getQuickFields(field, zh) : []),
    [field, zh],
  )
  const safePath = path || ''
  const { rows } = useField<unknown>({ hasRows: true, path: safePath })
  const rowCount = rows?.length ?? 0
  const { addFieldRow, dispatchFields, getFields } = useForm()
  const { setDocFieldPreferences } = useDocumentInfo()

  const [values, setValues] = useState<Record<string, QuickValue>>(() =>
    defaultValues(quickFields),
  )
  const [error, setError] = useState<string | null>(null)
  const [invalidFields, setInvalidFields] = useState<string[]>([])
  const panelRef = useRef<HTMLDivElement | null>(null)

  const singular =
    pickLabel(field?.labels?.singular, zh) ||
    pickLabel(field?.label, zh) ||
    humanizeName(field?.name || 'Item')
  const maxRows = typeof field?.maxRows === 'number' ? field.maxRows : undefined
  const limitReached = maxRows !== undefined && rowCount >= maxRows

  const updateValue = useCallback((name: string, value: QuickValue) => {
    setValues((previous) => ({ ...previous, [name]: value }))
    setError(null)
    setInvalidFields((previous) =>
      previous.length ? previous.filter((item) => item !== name) : previous,
    )
  }, [])

  const focusField = useCallback((name: string) => {
    const selector = `[data-pb-quick-field="${name}"]`
    const element = panelRef.current?.querySelector<HTMLElement>(selector)
    element?.focus()
  }, [])

  const handleAdd = useCallback(() => {
    if (readOnly || !field || !safePath || quickFields.length === 0) return

    const liveRows = getFields()?.[safePath]?.rows
    const currentRows = Array.isArray(liveRows) ? liveRows : (rows ?? [])
    const total = currentRows.length

    if (maxRows !== undefined && total >= maxRows) {
      setError(copy.limit(maxRows))
      return
    }

    const newId = createRowId()
    const nextValues: Record<string, QuickValue> = {}
    const subFieldState: Record<
      string,
      { initialValue: unknown; passesCondition: boolean; valid: boolean; value: unknown }
    > = {
      id: {
        initialValue: newId,
        passesCondition: true,
        valid: true,
        value: newId,
      },
    }
    let firstInvalid: string | null = null
    let firstError: string | null = null

    for (const quickField of quickFields) {
      const raw = values[quickField.name]

      if (quickField.type === 'checkbox') {
        const checked = Boolean(raw)
        if (quickField.required && !checked) {
          if (!firstInvalid) {
            firstInvalid = quickField.name
            firstError = copy.required(quickField.label)
          }
          continue
        }
        nextValues[quickField.name] = checked
        subFieldState[quickField.name] = {
          initialValue: checked,
          passesCondition: true,
          valid: true,
          value: checked,
        }
        continue
      }

      const text = String(raw ?? '').trim()

      if (quickField.required && !text) {
        if (!firstInvalid) {
          firstInvalid = quickField.name
          firstError = copy.required(quickField.label)
        }
        continue
      }

      if (quickField.type === 'number') {
        if (!text) {
          nextValues[quickField.name] = ''
          continue
        }
        const numeric = Number(text)
        if (!Number.isFinite(numeric)) {
          if (!firstInvalid) {
            firstInvalid = quickField.name
            firstError = copy.invalidNumber(quickField.label)
          }
          continue
        }
        nextValues[quickField.name] = text
        subFieldState[quickField.name] = {
          initialValue: numeric,
          passesCondition: true,
          valid: true,
          value: numeric,
        }
        continue
      }

      nextValues[quickField.name] = text
      if (quickField.type === 'select' && !text) continue
      subFieldState[quickField.name] = {
        initialValue: text,
        passesCondition: true,
        valid: true,
        value: text,
      }
    }

    if (firstInvalid) {
      setInvalidFields([firstInvalid])
      setError(firstError)
      focusField(firstInvalid)
      return
    }

    addFieldRow({
      path: safePath,
      rowIndex: total,
      schemaPath: schemaPath || safePath,
      subFieldState: subFieldState as unknown as FormState,
    })

    // Quick-added items are already complete, so keep the new row collapsed
    // (matching the compact list) and remember that in the field preferences.
    const updatedRows = [
      ...currentRows.map((row) => ({ ...row })),
      { id: newId, isLoading: true, collapsed: true },
    ]
    dispatchFields({
      type: 'SET_ROW_COLLAPSED',
      path: safePath,
      updatedRows,
    })
    if (typeof setDocFieldPreferences === 'function') {
      const collapsedIDs = updatedRows
        .filter((row) => row.collapsed)
        .map((row) => row.id)
      void setDocFieldPreferences(safePath, { collapsed: collapsedIDs })
    }

    const summary = summarizeArrayRow(nextValues, zh)
    const name =
      [summary.primary, summary.secondary].filter(Boolean).join(' · ') ||
      copy.fallbackName(singular, total + 1)
    toast.success(copy.added(name, total + 1))

    setError(null)
    setInvalidFields([])
    setValues(defaultValues(quickFields))

    window.requestAnimationFrame(() => {
      const first = panelRef.current?.querySelector<HTMLElement>('[data-pb-quick-field]')
      first?.focus()
    })
  }, [
    copy,
    dispatchFields,
    field,
    focusField,
    getFields,
    maxRows,
    quickFields,
    readOnly,
    rows,
    safePath,
    schemaPath,
    setDocFieldPreferences,
    singular,
    values,
    zh,
    addFieldRow,
  ])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
    const target = event.target as HTMLElement | null
    if (!target) return
    const tag = target.tagName
    if (tag === 'TEXTAREA' || tag === 'BUTTON') return
    if (tag === 'INPUT' || tag === 'SELECT') {
      event.preventDefault()
      event.stopPropagation()
      handleAdd()
    }
  }

  if (readOnly || !field || !path || quickFields.length === 0) return null

  return (
    <div
      aria-label={copy.title}
      className="pb-quick-add"
      onKeyDown={handleKeyDown}
      ref={panelRef}
    >
      <div className="pb-quick-add__head">
        <div className="pb-quick-add__heading">
          <span className="pb-quick-add__title">
            <span aria-hidden="true" className="pb-quick-add__icon">
              +
            </span>
            {copy.title}
          </span>
          <p className="pb-quick-add__hint">{copy.hint}</p>
        </div>
        <span className="pb-quick-add__count">{copy.count(rowCount)}</span>
      </div>

      {limitReached ? (
        <p className="pb-quick-add__limit" role="status">
          {copy.limit(maxRows as number)}
        </p>
      ) : (
        <>
          <div className="pb-quick-add__grid">
            {quickFields.map((quickField) => {
              const id = `pb-quick-${uid}-${quickField.name}`
              const invalid = invalidFields.includes(quickField.name)
              const value = values[quickField.name]

              if (quickField.type === 'checkbox') {
                return (
                  <label
                    className={`pb-quick-add__field pb-quick-add__field--checkbox${
                      invalid ? ' is-invalid' : ''
                    }`}
                    htmlFor={id}
                    key={quickField.name}
                  >
                    <span className="pb-quick-add__check">
                      <input
                        checked={Boolean(value)}
                        data-pb-quick-field={quickField.name}
                        id={id}
                        onChange={(event) => updateValue(quickField.name, event.target.checked)}
                        type="checkbox"
                      />
                      <span>
                        {quickField.label}
                        {quickField.required ? (
                          <span className="pb-quick-add__req">*</span>
                        ) : null}
                      </span>
                    </span>
                  </label>
                )
              }

              return (
                <div
                  className={`pb-quick-add__field${invalid ? ' is-invalid' : ''}`}
                  key={quickField.name}
                >
                  <label htmlFor={id}>
                    {quickField.label}
                    {quickField.required ? <span className="pb-quick-add__req">*</span> : null}
                  </label>

                  {quickField.type === 'textarea' ? (
                    <textarea
                      aria-invalid={invalid || undefined}
                      data-pb-quick-field={quickField.name}
                      id={id}
                      onChange={(event) => updateValue(quickField.name, event.target.value)}
                      placeholder={quickField.placeholder}
                      rows={1}
                      value={String(value ?? '')}
                    />
                  ) : quickField.type === 'select' ? (
                    <select
                      aria-invalid={invalid || undefined}
                      data-pb-quick-field={quickField.name}
                      id={id}
                      onChange={(event) => updateValue(quickField.name, event.target.value)}
                      value={String(value ?? '')}
                    >
                      <option value="">{copy.selectPlaceholder}</option>
                      {(quickField.options ?? []).map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      aria-invalid={invalid || undefined}
                      autoComplete="off"
                      data-pb-quick-field={quickField.name}
                      id={id}
                      inputMode={quickField.type === 'number' ? 'decimal' : undefined}
                      onChange={(event) => updateValue(quickField.name, event.target.value)}
                      placeholder={quickField.placeholder}
                      type={
                        quickField.type === 'email'
                          ? 'email'
                          : quickField.type === 'number'
                            ? 'number'
                            : 'text'
                      }
                      value={String(value ?? '')}
                    />
                  )}
                </div>
              )
            })}

            <div className="pb-quick-add__actions">
              <button className="pb-quick-add__submit" onClick={handleAdd} type="button">
                <span aria-hidden="true">+</span>
                {copy.add(singular)}
              </button>
            </div>
          </div>

          {error ? (
            <p className="pb-quick-add__error" role="alert">
              {error}
            </p>
          ) : null}
        </>
      )}
    </div>
  )
}
