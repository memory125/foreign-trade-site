import { Quote, Star } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { SectionHeading } from '@/components/section-heading'
import { pick, type Locale, type Testimonial } from '@/lib/types'

export async function Testimonials({
  testimonials,
  locale,
}: {
  testimonials: Testimonial[]
  locale: Locale
}) {
  const t = await getTranslations('home')

  return (
    <section className="section-pad relative overflow-hidden bg-slate-50">
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-teal/5 blur-3xl" />
      <div className="container-shell relative">
        <SectionHeading
          label={t('testimonialsLabel')}
          title={t('testimonialsTitle')}
          description={t('testimonialsDesc')}
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item, index) => (
            <figure
              key={`${item.author}-${index}`}
              className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
            >
              <Quote className="h-8 w-8 text-teal/30" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                “{pick(item.quote, locale)}”
              </blockquote>
              <div className="mt-5 flex gap-0.5 text-amber-400">
                {Array.from({ length: item.rating || 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <figcaption className="mt-4 border-t border-slate-100 pt-4">
                <p className="text-sm font-bold text-navy">{item.author}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {pick(item.role, locale)}{item.company ? ` · ${item.company}` : ''}
                </p>
                {item.country && (
                  <p className="mt-1 text-xs font-medium text-teal">{item.country}</p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
