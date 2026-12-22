import type { GeneratePreviewURL } from 'payload'

const DEFAULT_FRONTEND_URL = 'http://localhost:3000'

/**
 * Shared "Preview" control injected into collection / global edit views.
 * It replaces Payload's icon-only preview button with clear EN / 中文 links.
 */
export const previewButtonComponent = {
  path: '/components/admin/PreviewButton#PreviewButton',
}

/** Public Next.js site origin (no trailing slash). */
export function frontendOrigin(): string {
  const raw =
    process.env.FRONTEND_URL ||
    process.env.NEXT_PUBLIC_FRONTEND_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    DEFAULT_FRONTEND_URL
  return raw.replace(/\/+$/, '')
}

/** Map Payload's document locale to a front-end locale segment. */
export function normalizePreviewLocale(locale?: string | null): 'en' | 'zh' {
  return typeof locale === 'string' && locale.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

/** Encode each path segment while keeping slashes and query strings intact. */
function encodePath(path: string): string {
  const [pathname, query] = path.split('?', 2)
  const encoded = pathname
    .split('/')
    .map((segment, index) => (index === 0 ? segment : encodeURIComponent(segment)))
    .join('/')
  return query ? `${encoded}?${query}` : encoded
}

/**
 * Build the URL opened by the Preview button.
 *
 * When PREVIEW_SECRET is configured (same value in backend and frontend), the
 * link goes through the front-end `/api/preview` route which enables Next.js
 * Draft Mode, so the preview bypasses the front-end cache and always shows the
 * latest saved content. Without a secret it falls back to the direct page URL.
 */
export function buildPreviewUrl(path: string): string {
  const origin = frontendOrigin()
  const targetPath = encodePath(path.startsWith('/') ? path : `/${path}`)
  const secret = process.env.PREVIEW_SECRET
  if (!secret) return `${origin}${targetPath}`

  const params = new URLSearchParams({ secret, path: targetPath })
  return `${origin}/api/preview?${params.toString()}`
}

function cleanSlug(value: unknown): string {
  return String(value ?? '')
    .trim()
    .replace(/^\/+|\/+$/g, '')
}

/** Pages → `/{locale}/{slug}` (the live route rendered by `[locale]/[...slug]`). */
export const pagePreviewUrl: GeneratePreviewURL = (doc, { locale }) => {
  const slug = cleanSlug(doc?.slug)
  if (!slug) return null
  return buildPreviewUrl(`/${normalizePreviewLocale(locale)}/${slug}`)
}

/** Products → `/{locale}/products/{slug}`. */
export const productPreviewUrl: GeneratePreviewURL = (doc, { locale }) => {
  const slug = cleanSlug(doc?.slug)
  if (!slug) return null
  return buildPreviewUrl(`/${normalizePreviewLocale(locale)}/products/${slug}`)
}

/** Categories → product catalogue filtered by this category. */
export const categoryPreviewUrl: GeneratePreviewURL = (doc, { locale }) => {
  const base = `/${normalizePreviewLocale(locale)}/products`
  const slug = cleanSlug(doc?.slug)
  return buildPreviewUrl(slug ? `${base}?category=${encodeURIComponent(slug)}` : base)
}

/** Site Settings → About page (stats, milestones, about copy, footer contact/social). */
export const siteSettingsPreviewUrl: GeneratePreviewURL = (_doc, { locale }) =>
  buildPreviewUrl(`/${normalizePreviewLocale(locale)}/about`)

/** Header Menu / Footer / Testimonials → home page, where they are rendered. */
export const homePreviewUrl: GeneratePreviewURL = (_doc, { locale }) =>
  buildPreviewUrl(`/${normalizePreviewLocale(locale)}`)
