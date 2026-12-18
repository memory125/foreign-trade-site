import { ArrowLeft, Compass } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'

export default async function NotFound() {
  const t = await getTranslations('common')

  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-5 py-24">
      <div className="max-w-lg text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal/10 text-teal">
          <Compass className="h-8 w-8" />
        </div>
        <p className="mt-8 text-7xl font-black text-navy/10">404</p>
        <h1 className="mt-2 text-3xl font-extrabold text-navy">{t('notFoundTitle')}</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t('notFoundDesc')}</p>
        <Button asChild className="mt-8">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            {t('backHome')}
          </Link>
        </Button>
      </div>
    </section>
  )
}
