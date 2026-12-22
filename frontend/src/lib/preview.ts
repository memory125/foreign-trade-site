/** Readable (non-httpOnly) cookie set by /api/preview so the client can show the preview bar. */
export const PREVIEW_COOKIE = 'pb-preview'

const PREVIEW_PATH_PATTERN = /^\/(en|zh)(\/|$)/

/**
 * Return a safe same-origin path under `/en` or `/zh`, or `null` when invalid.
 * Prevents open redirects (`//evil.com`, `/\evil.com`) and paths outside the site.
 */
export function safePreviewPath(raw: string | null | undefined): string | null {
  if (!raw) return null
  const value = raw.trim()
  if (!value.startsWith('/') || value.startsWith('//') || value.includes('\\')) return null
  if (/[\u0000-\u001f\u007f]/.test(value)) return null
  try {
    const url = new URL(value, 'http://preview.local')
    if (url.origin !== 'http://preview.local') return null
    if (!PREVIEW_PATH_PATTERN.test(url.pathname)) return null
    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    return null
  }
}
