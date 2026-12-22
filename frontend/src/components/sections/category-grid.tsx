import { ArrowUpRight, Box, Cog, Cpu, Factory, Package, ShieldCheck } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { SectionHeading } from '@/components/section-heading'
import { pick, type Category, type Locale } from '@/lib/types'

const iconMap: Record<string, typeof Factory> = {
  factory: Factory,
  cpu: Cpu,
  package: Package,
  cog: Cog,
  shield: ShieldCheck,
  box: Box,
}

export async function CategoryGrid({
  categories,
  locale,
}: {
  categories: Category[]
  locale: Locale
}) {
  const t = await getTranslations('home')
  const tc = await getTranslations('common')

  return (
    <section className="section-pad relative bg-white">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            label={t('categoriesLabel')}
            title={t('categoriesTitle')}
            description={t('categoriesDesc')}
          />
          <ButtonLink href="/products" label={tc('viewAll')} />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon || 'box'] || Box
            return (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-teal/40 hover:shadow-xl hover:shadow-navy/10"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-teal/5 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white shadow-lg shadow-navy/15 transition-colors group-hover:bg-teal">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="relative mt-5 text-lg font-bold text-navy">{pick(category.name, locale)}</h3>
                <p className="relative mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {pick(category.description, locale)}
                </p>
                <div className="relative mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-teal">
                  <span>0{index + 1}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ButtonLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-sm transition hover:border-teal hover:text-teal"
    >
      {label}
      <ArrowUpRight className="h-4 w-4" />
    </Link>
  )
}
