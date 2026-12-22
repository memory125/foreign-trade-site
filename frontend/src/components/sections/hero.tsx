import { ArrowRight, BadgeCheck, Globe2, MessageSquareText } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'

export async function Hero({ image }: { image?: string }) {
  const t = await getTranslations('home')

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-teal/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-accent/15 blur-[120px]" />

      <div className="container-shell relative grid grid-cols-1 items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        <div className="reveal-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-4 py-1.5 text-xs font-semibold text-teal">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            {t('badge')}
          </div>

          <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.65rem]">
            {t('title1')}
            <br />
            <span className="text-gradient">{t('title2')}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {t('description')}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-teal text-white">
              <Link href="/products">
                {t('primaryCta')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/20 bg-white/5 text-white hover:border-teal/50 hover:bg-white/10 hover:text-white"
            >
              <Link href="/contact">{t('secondaryCta')}</Link>
            </Button>
          </div>

          <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-7">
            {[
              { icon: Globe2, value: '40+', label: t('stat1') },
              { icon: BadgeCheck, value: '2,500+', label: t('stat2') },
              { icon: MessageSquareText, value: '98%', label: t('stat3') },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center gap-2 text-xl font-extrabold text-white">
                  <item.icon className="h-4 w-4 text-teal" />
                  {item.value}
                </div>
                <p className="mt-1 text-xs text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:mx-0">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-teal/20 via-transparent to-accent/10 blur-2xl" />
          <div className="glass-card animate-float-slow relative overflow-hidden rounded-[1.75rem] border-white/20 bg-white/10 p-3">
            <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-teal/40 to-navy">
              {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image} alt="Featured industrial product" className="aspect-[4/3] w-full object-cover" />
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center bg-grid text-7xl font-black text-white/10">
                  NT
                </div>
              )}
            </div>
            <div className="flex items-center justify-between px-3 pb-2 pt-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-teal">Quality First</p>
                <p className="mt-1 text-lg font-bold text-white">ISO 9001 · CE · RoHS</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal text-white shadow-lg shadow-teal/30">
                <BadgeCheck className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-white/15 bg-navy/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
            <p className="text-xs text-slate-400">On-time delivery</p>
            <p className="text-xl font-extrabold text-teal">98.6%</p>
          </div>
          <div className="absolute -right-4 -top-5 hidden rounded-2xl border border-white/15 bg-navy/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
            <p className="text-xs text-slate-400">Export markets</p>
            <p className="text-xl font-extrabold text-white">40+</p>
          </div>
        </div>
      </div>
    </section>
  )
}
