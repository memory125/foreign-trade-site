'use client'

import { Check, Globe2 } from 'lucide-react'
import { useLocale } from 'next-intl'

import { usePathname, useRouter } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

const options = [
  { code: 'en', label: 'English', native: 'Global business' },
  { code: 'zh', label: '中文', native: '中文服务' },
]

export function LanguageCards() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {options.map((option) => {
        const active = locale === option.code
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => router.replace(pathname, { locale: option.code as 'en' | 'zh' })}
            className={cn(
              'group flex items-center justify-between rounded-2xl border p-6 text-left transition-all duration-300',
              active
                ? 'border-teal bg-teal/5 shadow-sm'
                : 'border-slate-200/80 bg-white hover:border-teal/40 hover:shadow-lg',
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                'flex h-12 w-12 items-center justify-center rounded-xl transition-colors',
                active ? 'bg-teal text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-teal/10 group-hover:text-teal',
              )}>
                <Globe2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-bold text-navy">{option.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{option.native}</p>
              </div>
            </div>
            {active && (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal text-white">
                <Check className="h-3.5 w-3.5" />
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
