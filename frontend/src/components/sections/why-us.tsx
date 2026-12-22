import { BadgeDollarSign, Headset, ShieldCheck, Truck } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { SectionHeading } from '@/components/section-heading'

export async function WhyUs() {
  const t = await getTranslations('home')

  const items = [
    { icon: ShieldCheck, title: t('why1Title'), description: t('why1Desc') },
    { icon: BadgeDollarSign, title: t('why2Title'), description: t('why2Desc') },
    { icon: Truck, title: t('why3Title'), description: t('why3Desc') },
    { icon: Headset, title: t('why4Title'), description: t('why4Desc') },
  ]

  return (
    <section className="section-pad bg-white">
      <div className="container-shell">
        <SectionHeading
          label={t('whyLabel')}
          title={t('whyTitle')}
          description={t('whyDesc')}
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <div
              key={item.title}
              className="group relative rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-teal/40 hover:shadow-xl hover:shadow-navy/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              <span className="absolute right-6 top-6 text-4xl font-black text-slate-100 transition-colors group-hover:text-teal/15">
                0{index + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
