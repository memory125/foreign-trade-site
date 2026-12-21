import type { ArrayField } from 'payload'

const QUICK_ADD_BEFORE_INPUT = ['/components/admin/ArrayQuickAdd#ArrayQuickAdd']
const QUICK_ADD_ROW_LABEL = '/components/admin/ArrayRowLabel#ArrayRowLabel'

export type EnhancedArrayOptions = {
  /** Start with rows collapsed (default true) so long lists stay compact. */
  initCollapsed?: boolean
  /** Lay out fields inside each row as a compact multi-column grid (default true). */
  compact?: boolean
}

/**
 * Upgrades a Payload array field with:
 * - a Quick add panel above the rows (`beforeInput`), so editors can append
 *   complete items without scrolling to the bottom of the list,
 * - meaningful collapsed row summaries (`RowLabel`), e.g. "25+ · Years of experience",
 * - a compact multi-column grid for the fields inside each row.
 *
 * The stored data shape, validation, drag sorting and row actions stay
 * exactly the same as a native Payload array field.
 */
export function enhancedArray(
  field: ArrayField,
  options: EnhancedArrayOptions = {},
): ArrayField {
  const { compact = true, initCollapsed = true } = options
  const admin = field.admin ?? {}
  const className = [admin.className, compact ? 'pb-array-compact' : null]
    .filter(Boolean)
    .join(' ')

  return {
    ...field,
    admin: {
      ...admin,
      className: className || undefined,
      initCollapsed: admin.initCollapsed ?? initCollapsed,
      components: {
        ...admin.components,
        beforeInput: QUICK_ADD_BEFORE_INPUT,
        RowLabel: QUICK_ADD_ROW_LABEL,
      },
    },
  }
}
