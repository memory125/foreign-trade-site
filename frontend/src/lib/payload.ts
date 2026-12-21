import type { Locale, MediaItem } from './types'

const API_URL = process.env.PAYLOAD_API_URL || 'http://localhost:3001'
const PUBLIC_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3001'

type Params = Record<string, string | number | boolean>

export type FetchPayloadCacheOptions = {
  /** Override the Next.js fetch cache (default: revalidate every 60s). */
  cache?: RequestCache
  /** Seconds before revalidation; pass 0 for per-request data. */
  revalidate?: number | false
}

/**
 * Server-side fetch to the headless Payload CMS. Returns `fallback` if the
 * backend is unreachable so the site can still build/render in isolation.
 */
export async function fetchPayload<T>(
  path: string,
  locale: string,
  params: Params = {},
  fallback: T,
  cacheOptions: FetchPayloadCacheOptions = { revalidate: 60 },
): Promise<T> {
  const search = new URLSearchParams({
    locale,
    depth: '3',
    ...Object.entries(params).reduce<Record<string, string>>((acc, [key, value]) => {
      acc[key] = String(value)
      return acc
    }, {}),
  })
  const fetchInit: RequestInit & { next?: { revalidate?: number | false } } = {
    ...(cacheOptions.cache ? { cache: cacheOptions.cache } : {}),
    ...(cacheOptions.revalidate !== undefined
      ? { next: { revalidate: cacheOptions.revalidate } }
      : {}),
  }

  try {
    const response = await fetch(`${API_URL}/api/${path}?${search.toString()}`, fetchInit)
    if (!response.ok) throw new Error(`Payload API ${response.status} for /api/${path}`)
    return (await response.json()) as T
  } catch (error) {
    console.warn(`[payload] ${path}:`, (error as Error).message)
    return fallback
  }
}

/** Resolve a Payload media URL to an absolute URL the browser can load. */
export function mediaUrl(media?: MediaItem | string | null): string {
  if (!media) return ''
  if (typeof media === 'string') return media
  if (!media.url) return ''
  if (media.url.startsWith('http')) return media.url
  return `${PUBLIC_URL}${media.url}`
}

/** Submit an enquiry to the Payload `inquiries` collection. */
export async function submitInquiry(data: Record<string, string>): Promise<boolean> {
  const response = await fetch(`${API_URL}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return response.ok
}
