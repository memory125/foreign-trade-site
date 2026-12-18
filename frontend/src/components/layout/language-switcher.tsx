'use client'

import { Languages } from 'lucide-react'
import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  return (
    <div className="flex items-center gap-1.5">
      <Languages className="hidden h-4 w-4 text-slate-400 sm:block" aria-hidden="true" />
      <Select
        value={locale}
        onValueChange={(value) => router.replace(pathname, { locale: value as 'en' | 'zh' })}
      >
        <SelectTrigger className="h-9 w-[86px] rounded-lg border-slate-200 bg-white/80 text-xs font-semibold shadow-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="zh">中文</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
