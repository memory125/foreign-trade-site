import { timingSafeEqual } from 'node:crypto'
import { cookies, draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

import { PREVIEW_COOKIE, safePreviewPath } from '@/lib/preview'

export const dynamic = 'force-dynamic'

function secretMatches(provided: string | null, expected: string): boolean {
  if (!provided) return false
  const a = Buffer.from(provided)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

/**
 * Entry point for the admin Preview buttons:
 * `/api/preview?secret=...&path=/en/some-page`
 *
 * Validates the shared secret and target path, enables Next.js Draft Mode
 * (so fetches and pages bypass the cache and show the latest saved content),
 * then redirects to the requested front-end page.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const expected = process.env.PREVIEW_SECRET
  const secret = searchParams.get('secret')
  const target = safePreviewPath(searchParams.get('path'))

  if (!expected || !secretMatches(secret, expected)) {
    return new Response('Invalid preview token', {
      status: 401,
      headers: { 'Cache-Control': 'no-store' },
    })
  }

  if (!target) {
    return new Response('Invalid preview path', {
      status: 400,
      headers: { 'Cache-Control': 'no-store' },
    })
  }

  const draft = await draftMode()
  draft.enable()

  const cookieStore = await cookies()
  cookieStore.set(PREVIEW_COOKIE, '1', {
    httpOnly: false,
    path: '/',
    sameSite: 'lax',
  })

  redirect(target)
}
