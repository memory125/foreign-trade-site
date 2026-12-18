import type { MenuLink } from './types'

export interface ResolvedNavLink {
  id?: string
  label: string
  url: string
  newTab: boolean
  children: ResolvedNavLink[]
}

/** Pick the EN / ZH side of a paired content field (falls back to the other language). */
export function pickPair(en?: string | null, zh?: string | null, locale?: string): string {
  const value = locale === 'zh' ? zh || en : en || zh
  return (value || '').trim()
}

/** Turn bilingual CMS link rows into locale-resolved links, dropping empty or incomplete rows. */
export function resolveNavLinks(items?: MenuLink[] | null, locale?: string): ResolvedNavLink[] {
  if (!Array.isArray(items)) return []
  return items
    .map((item) => {
      const children = resolveNavLinks(item.children, locale)
      return {
        id: item.id,
        label: pickPair(item.labelEn, item.labelZh, locale),
        url: (item.url || '').trim(),
        newTab: Boolean(item.newTab),
        children,
      }
    })
    .filter((item) => item.label && (item.url || item.children.length > 0))
}

/** Internal paths start with a single slash and receive the active locale from next-intl. */
export function isInternalPath(url: string): boolean {
  return url.startsWith('/') && !url.startsWith('//')
}

/** Active-state check against the locale-less pathname returned by next-intl's usePathname. */
export function isActivePath(pathname: string, url?: string | null): boolean {
  if (!url || !isInternalPath(url)) return false
  const target = url.split(/[?#]/)[0].replace(/\/+$/, '') || '/'
  const current = pathname.replace(/\/+$/, '') || '/'
  if (target === '/') return current === '/'
  return current === target || current.startsWith(`${target}/`)
}

/** Replace `{token}` placeholders in a CMS text template. */
export function renderTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? values[key] : match))
}
