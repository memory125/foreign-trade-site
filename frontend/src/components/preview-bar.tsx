'use client'

import { Eye, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { PREVIEW_COOKIE } from '@/lib/preview'

/**
 * Floating bar shown only while previewing through `/api/preview`
 * (the readable `pb-preview=1` cookie is present). Exiting clears Draft Mode
 * and the cookie, then reloads the current page from the normal cache.
 */
export function PreviewBar() {
  const t = useTranslations('preview')
  const pathname = usePathname()
  const [active, setActive] = useState(false)
  const [exitPath, setExitPath] = useState('')

  useEffect(() => {
    const enabled = document.cookie
      .split(';')
      .some((part) => part.trim() === `${PREVIEW_COOKIE}=1`)
    setActive(enabled)
    if (enabled) {
      setExitPath(`${window.location.pathname}${window.location.search}`)
    }
  }, [pathname])

  if (!active) return null

  return (
    <aside
      aria-label={t('label')}
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex justify-center px-4 print:hidden"
      role="status"
    >
      <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-full border border-white/15 bg-navy px-4 py-2 text-xs font-semibold text-white shadow-[0_18px_40px_-16px_rgba(15,23,42,0.75)] sm:text-[13px]">
        <span className="inline-flex items-center gap-2">
          <Eye aria-hidden="true" className="h-4 w-4 text-teal" />
          {t('label')}
        </span>
        <span className="hidden text-white/65 md:inline">{t('hint')}</span>
        <form action="/api/preview/exit" className="inline-flex" method="GET">
          <input name="path" type="hidden" value={exitPath} />
          <button
            className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white transition hover:bg-white/25"
            type="submit"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
            {t('exit')}
          </button>
        </form>
      </div>
    </aside>
  )
}
