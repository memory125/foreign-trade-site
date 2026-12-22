import type { Metadata } from 'next'
import { Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { ContactForm } from '@/components/contact-form'
import { fetchPayload } from '@/lib/payload'
import { pick, type Locale, type Product, type SiteSettings } from '@/lib/types'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'contact' })
  return { title: t('title'), description: t('desc') }
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ product?: string }>
}) {
  const { locale } = await params
  const { product } = await searchParams
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'contact' })
  const l = locale as Locale

  const [settings, productResponse] = await Promise.all([
    fetchPayload<SiteSettings | null>('globals/site-settings', locale, {}, null),
    fetchPayload<{ docs: Product[] }>('products', locale, { limit: 100, sort: 'sortOrder' }, { docs: [] }),
  ])

  const faqs = [1, 2, 3, 4].map((n) => ({
    q: t(`faq${n}q` as 'faq1q'),
    a: t(`faq${n}a` as 'faq1a'),
  }))

  const info = [
    { icon: Mail, label: t('emailUs'), value: settings?.email, href: settings?.email ? `mailto:${settings.email}` : undefined },
    { icon: Phone, label: t('callUs'), value: settings?.phone, href: settings?.phone ? `tel:${settings.phone.replace(/\s/g, '')}` : undefined },
    { icon: MessageCircle, label: 'WhatsApp', value: settings?.whatsapp, href: settings?.whatsapp ? `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}` : undefined },
    { icon: MapPin, label: t('visitUs'), value: pick(settings?.address, l) },
    { icon: Clock3, label: t('businessHours'), value: t('hoursValue') },
  ].filter((item) => Boolean(item.value))

  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
        <div className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-teal/20 blur-[120px]" />
        <div className="container-shell relative py-20 lg:py-24">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal">
            <span className="h-px w-7 bg-teal" />
            {t('label')}
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {t('title')}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {t('desc')}
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">{t('formTitle')}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{t('formDesc')}</p>
            <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-navy/5 sm:p-8">
              <ContactForm
                locale={l}
                products={productResponse.docs || []}
                initialProduct={product}
              />
            </div>
          </div>

          <aside>
            <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">{t('infoTitle')}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{t('infoDesc')}</p>

            <div className="mt-7 space-y-3">
              {info.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 rounded-xl border border-slate-200/80 bg-slate-50/50 p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="mt-1 block break-words text-sm font-semibold text-navy hover:text-teal">
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-semibold leading-relaxed text-navy">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-teal p-7 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-100">Response time</p>
              <p className="mt-2 text-2xl font-extrabold">&lt; 24 hours</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {locale === 'zh' ? '我们通常在一个工作日内回复所有询盘。' : 'We typically reply to every enquiry within one business day.'}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-pad bg-slate-50">
        <div className="container-shell max-w-4xl">
          <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">{t('faqTitle')}</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-navy marker:hidden">
                  {faq.q}
                  <span className="text-xl font-normal text-teal transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
