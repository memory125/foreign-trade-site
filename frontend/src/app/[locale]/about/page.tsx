import type { Metadata } from 'next'
import { BadgeCheck, FileCheck2, Layers3, ScanSearch } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { CtaBanner } from '@/components/sections/cta-banner'
import { StatsBand } from '@/components/sections/stats-band'
import { fetchPayload } from '@/lib/payload'
import { pick, type Locale, type SiteSettings } from '@/lib/types'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'about' })
  return { title: t('title'), description: t('desc') }
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'about' })
  const settings = await fetchPayload<SiteSettings | null>('globals/site-settings', locale, {}, null)
  const l = locale as Locale

  const quality = [
    { icon: BadgeCheck, title: t('q1') },
    { icon: ScanSearch, title: t('q2') },
    { icon: FileCheck2, title: t('q3') },
    { icon: Layers3, title: t('q4') },
  ]

  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-teal/20 blur-[120px]" />
        <div className="container-shell relative py-20 lg:py-28">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal">
            <span className="h-px w-7 bg-teal" />
            {t('label')}
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {pick(settings?.aboutTitle, l) || t('title')}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {t('desc')}
          </p>
        </div>
      </section>

      <StatsBand stats={settings?.stats} locale={l} />

      <section className="section-pad bg-white">
        <div className="container-shell grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{t('storyTitle')}</h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-teal" />
            <p className="mt-7 text-base leading-[1.9] text-slate-600">
              {pick(settings?.aboutText, l)}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-teal-50 to-white p-7">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal">01</span>
              <h3 className="mt-4 text-lg font-bold text-navy">{t('missionTitle')}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{pick(settings?.mission, l)}</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 to-white p-7">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal">02</span>
              <h3 className="mt-4 text-lg font-bold text-navy">{t('visionTitle')}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{pick(settings?.vision, l)}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-slate-50">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal">
                <span className="h-px w-7 bg-teal" />
                {t('label')}
              </div>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{t('timelineTitle')}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{t('timelineDesc')}</p>
            </div>
          </div>

          <div className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-5 hidden h-px bg-teal/30 md:block" />
            {(settings?.milestones || []).map((milestone, index) => (
              <div key={index} className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-4 border-slate-50 bg-teal text-xs font-bold text-white shadow-md">
                  {milestone.year.slice(-2)}
                </div>
                <p className="mt-5 text-2xl font-extrabold text-navy">{milestone.year}</p>
                <h3 className="mt-2 text-base font-bold text-navy">
                  {l === 'zh' ? milestone.titleZh || milestone.titleEn : milestone.titleEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {l === 'zh' ? milestone.descriptionZh || milestone.descriptionEn : milestone.descriptionEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{t('qualityTitle')}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{t('qualityDesc')}</p>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {quality.map((item) => (
                  <div key={item.title} className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-bold text-navy">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-teal/15 to-navy/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-navy via-[#0d3a4f] to-teal p-10 text-white shadow-xl">
                <div className="absolute inset-0 bg-grid opacity-25" />
                <div className="relative">
                  <BadgeCheck className="h-12 w-12 text-teal" />
                  <p className="mt-8 text-4xl font-extrabold">ISO 9001</p>
                  <p className="mt-2 text-sm text-slate-300">Quality Management System Certified</p>
                  <div className="mt-10 h-px w-full bg-white/15" />
                  <div className="mt-6 flex gap-8 text-sm">
                    <span className="font-semibold">CE</span>
                    <span className="font-semibold">RoHS</span>
                    <span className="font-semibold">REACH</span>
                    <span className="font-semibold">FSC</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
