import type { Locale, MediaItem } from './types'

const API_URL = process.env.PAYLOAD_API_URL || 'http://localhost:3001'
const PUBLIC_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3001'

type Params = Record<string, string | number | boolean>

/**
 * Server-side fetch to the headless Payload CMS. Returns `fallback` if the
 * backend is unreachable so the site can still build/render in isolation.
 */
export async function fetchPayload<T>(
  path: string,
  locale: string,
  params: Params = {},
  fallback: T,
): Promise<T> {
  const search = new URLSearchParams({
    locale,
    depth: '3',
    ...Object.entries(params).reduce<Record<string, string>>((acc, [key, value]) => {
      acc[key] = String(value)
      return acc
    }, {}),
  })

  try {
    const response = await fetch(`${API_URL}/api/${path}?${search.toString()}`, {
      next: { revalidate: 60 },
    })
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
