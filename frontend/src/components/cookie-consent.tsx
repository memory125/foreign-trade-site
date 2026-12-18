'use client'

import { useEffect, useState } from 'react'
import { Cookie, X } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'

const STORAGE_KEY = 'novatrade-cookie-consent'

export function CookieConsent({
  title,
  text,
  acceptLabel,
  declineLabel,
  linkLabel,
  href,
}: {
  title: string
  text: string
  acceptLabel: string
  declineLabel: string
  linkLabel: string
  href: string
}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      setVisible(!window.localStorage.getItem(STORAGE_KEY))
    } catch {
      setVisible(true)
    }
  }, [])

  if (!visible) return null

  const choose = (value: string) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value)
    } catch {
      // storage unavailable — still dismiss for this session
    }
    setVisible(false)
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-[80] border-t border-white/10 bg-navy/95 p-4 text-white shadow-2xl backdrop-blur">
      <div className="container-shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/15 text-teal">
            <Cookie className="h-5 w-5" />
          </div>
          <div>
            {title && <p className="text-sm font-bold">{title}</p>}
            <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
              {text}{' '}
              {linkLabel && (
                <Link href={href || '/contact'} className="font-semibold text-teal underline underline-offset-2">
                  {linkLabel}
                </Link>
              )}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white" onClick={() => choose('declined')}>
            <X className="h-3.5 w-3.5" />
            {declineLabel}
          </Button>
          <Button size="sm" className="bg-teal text-white" onClick={() => choose('accepted')}>
            {acceptLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
