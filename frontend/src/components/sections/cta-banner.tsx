import { ArrowRight, Headphones } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'

export async function CtaBanner() {
  const t = await getTranslations('home')

  return (
    <section className="section-pad bg-white">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy via-[#0d3a4f] to-teal px-6 py-14 text-center shadow-2xl shadow-navy/20 sm:px-12 lg:py-20">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-teal/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur">
              <Headphones className="h-6 w-6" />
            </div>
            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              {t('ctaTitle')}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200">
              {t('ctaDesc')}
            </p>
            <Button asChild size="lg" className="mt-8 bg-white text-navy shadow-xl hover:bg-slate-100">
              <Link href="/contact">
                {t('ctaButton')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
