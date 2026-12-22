import { cookies, draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

import { routing } from '@/i18n/routing'
import { PREVIEW_COOKIE, safePreviewPath } from '@/lib/preview'

export const dynamic = 'force-dynamic'

/** Exit Draft Mode (used by the preview bar form) and return to the same page. */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const target = safePreviewPath(searchParams.get('path')) || `/${routing.defaultLocale}`

  const draft = await draftMode()
  draft.disable()

  const cookieStore = await cookies()
  cookieStore.delete(PREVIEW_COOKIE)

  redirect(target)
}
