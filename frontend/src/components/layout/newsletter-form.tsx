'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function NewsletterForm() {
  const t = useTranslations('footer')
  const [done, setDone] = useState(false)

  if (done) {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-teal/10 px-4 py-3 text-sm font-medium text-teal">
        <CheckCircle2 className="h-4 w-4" />
        {t('subscribed')}
      </div>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setDone(true)
      }}
      className="flex flex-col gap-2 sm:flex-row"
    >
      <Input
        type="email"
        required
        placeholder={t('emailPlaceholder')}
        className="border-white/15 bg-white/10 text-white placeholder:text-slate-400 focus-visible:border-teal"
      />
      <Button type="submit" className="shrink-0 bg-teal text-white hover:bg-teal/90">
        {t('subscribe')}
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  )
}
