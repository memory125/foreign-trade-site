'use client'

import { useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowUpRight, Check, Plus, Search, ShieldCheck, X } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { mediaUrl } from '@/lib/payload'
import { isCategory, isMedia, pick, type Locale, type Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export interface ProductCompareProps {
  locale: Locale
  eyebrow: string
  heading: string
  subheading: string
  pickerLabel: string
  defaultSlugs: string[]
  maxItems: number
  categorySlug: string
  moqLabel: string
  leadLabel: string
  certLabel: string
  categoryLabel: string
  summaryLabel: string
  specsLabel: string
  quoteLabel: string
  viewLabel: string
  quoteHref: string
  products: Product[]
}

function splitList(value: string | null | undefined) {
  return (value || '')
    .split(/[,，、]/)
    .map((item) => item.trim())
    .filter(Boolean)
}

export function ProductCompare({
  locale,
  eyebrow,
  heading,
  subheading,
  pickerLabel,
  defaultSlugs,
  maxItems,
  categorySlug,
  moqLabel,
  leadLabel,
  certLabel,
  categoryLabel,
  summaryLabel,
  specsLabel,
  quoteLabel,
  viewLabel,
  quoteHref,
  products,
}: ProductCompareProps) {
  const zh = locale === 'zh'
  const limit = Math.max(2, Math.min(4, Math.round(maxItems || 3) || 3))

  const available = useMemo(() => {
    const list = (products || []).filter((product) => {
      if (!categorySlug) return true
      return isCategory(product.category) && product.category.slug === categorySlug
    })
    return list
  }, [products, categorySlug])

  const [selected, setSelected] = useState<string[]>(() => {
    const slugs = available.map((product) => product.slug)
    const initial = (defaultSlugs || []).filter((slug) => slugs.includes(slug))
    const unique = Array.from(new Set(initial)).slice(0, limit)
    if (unique.length > 0) return unique
    return slugs.slice(0, limit)
  })
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  if (available.length === 0) return null

  const validSelected = selected.filter((slug) => available.some((p) => p.slug === slug))
  const chosenSlugs =
    validSelected.length > 0 ? validSelected.slice(0, limit) : available.slice(0, limit).map((p) => p.slug)
  const chosen = chosenSlugs
    .map((slug) => available.find((product) => product.slug === slug))
    .filter(Boolean) as Product[]
  const pool = available.filter((product) => !chosenSlugs.includes(product.slug))
  const normalizedQuery = query.trim().toLowerCase()
  const filteredPool = pool.filter((product) => {
    if (!normalizedQuery) return true
    const name = pick(product.name, locale).toLowerCase()
    return (
      name.includes(normalizedQuery) ||
      product.sku.toLowerCase().includes(normalizedQuery) ||
      product.slug.toLowerCase().includes(normalizedQuery)
    )
  })
  const atLimit = chosen.length >= limit
  const canRemove = chosen.length > 1

  const addProduct = (slug: string) => {
    setSelected((prev) => {
      const base = prev.filter((item) => available.some((p) => p.slug === item))
      if (base.includes(slug) || base.length >= limit) return base
      return [...base, slug]
    })
    setQuery('')
    setOpen(false)
  }

  const removeProduct = (slug: string) => {
    setSelected((prev) => {
      const base = prev.filter((item) => available.some((p) => p.slug === item))
      if (base.length <= 1) return base
      return base.filter((item) => item !== slug)
    })
  }

  const gridStyle: CSSProperties = {
    gridTemplateColumns: `minmax(132px, 176px) repeat(${chosen.length}, minmax(200px, 1fr))`,
  }

  const labelCellClass =
    'sticky left-0 z-[2] flex items-center border-t border-slate-100 bg-slate-50/95 px-4 py-5 text-[10px] font-black uppercase tracking-[0.16em] text-slate-400 backdrop-blur sm:px-5 sm:text-[11px]'
  const valueCellClass = 'border-t border-l border-slate-100 px-4 py-5 sm:px-5'

  const renderRow = (key: string, label: ReactNode, cells: ReactNode[]) => (
    <>
      <div key={`${key}-label`} className={labelCellClass}>
        {label}
      </div>
      {cells.map((cell, index) => (
        <div key={`${key}-${chosen[index]?.slug || index}`} className={valueCellClass}>
          {cell}
        </div>
      ))}
    </>
  )

  const t = {
    add: zh ? '添加产品' : 'Add product',
    done: zh ? '完成' : 'Done',
    search: zh ? '搜索产品名称或型号…' : 'Search by name or SKU…',
    empty: zh ? '没有更多可添加的产品' : 'No more products to add',
    selected: zh ? '已选' : 'Selected',
    limit: zh ? '最多对比' : 'Up to',
    remove: zh ? '移除' : 'Remove',
    next: zh ? '下一步' : 'Next step',
    noSpecs: zh ? '暂无规格信息' : 'No specifications listed',
  }

  return (
    <section className="section-pad relative overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute -left-40 top-24 h-[26rem] w-[26rem] rounded-full bg-teal/10 blur-[130px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <SectionHeading label={eyebrow} title={heading} description={subheading} />

        {/* Picker toolbar */}
        <div className="relative z-20 mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-extrabold text-navy">{pickerLabel}</p>
            <p className="mt-1 text-xs font-semibold text-slate-500">
              {t.selected} {chosen.length} / {limit} · {t.limit} {limit}
            </p>
          </div>

          <div className="relative">
            <button
              type="button"
              data-testid="compare-picker-toggle"
              aria-expanded={open}
              aria-haspopup="listbox"
              disabled={atLimit || pool.length === 0}
              onClick={() => setOpen((prev) => !prev)}
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-all duration-200',
                atLimit || pool.length === 0
                  ? 'cursor-not-allowed border border-slate-200 bg-slate-50 text-slate-400'
                  : 'border border-navy bg-navy text-white shadow-[0_18px_38px_-24px_rgba(11,26,46,0.9)] hover:bg-[#13294a]',
              )}
            >
              <Plus className="h-4 w-4" />
              {atLimit ? `${t.selected} ${chosen.length}/${limit}` : t.add}
            </button>

            {open && (
              <>
                <button
                  type="button"
                  aria-label={t.done}
                  onClick={() => setOpen(false)}
                  className="fixed inset-0 z-30 cursor-default"
                  tabIndex={-1}
                />
                <div
                  role="listbox"
                  aria-label={pickerLabel}
                  data-testid="compare-picker-panel"
                  className="absolute right-0 z-40 mt-2 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-navy/20"
                >
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="search"
                      autoFocus
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder={t.search}
                      className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm font-medium text-navy outline-none transition focus:border-teal focus:bg-white"
                    />
                  </div>

                  <ul className="mt-3 max-h-72 space-y-1 overflow-y-auto pr-1">
                    {filteredPool.length === 0 && (
                      <li className="px-3 py-6 text-center text-xs font-semibold text-slate-400">
                        {pool.length === 0 ? `${t.empty} (${limit}/${limit})` : t.empty}
                      </li>
                    )}
                    {filteredPool.map((product) => {
                      const image = mediaUrl(isMedia(product.image) ? product.image : null)
                      const category = isCategory(product.category)
                        ? pick(product.category.name, locale)
                        : ''
                      return (
                        <li key={product.slug}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={false}
                            onClick={() => addProduct(product.slug)}
                            data-testid={`compare-add-${product.slug}`}
                            className="group flex w-full items-center gap-3 rounded-xl border border-transparent p-2 text-left transition-all hover:border-teal/30 hover:bg-teal/[0.05]"
                          >
                            <span className="relative h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-navy to-teal">
                              {image && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={image}
                                  alt=""
                                  className="h-full w-full object-cover"
                                  loading="lazy"
                                />
                              )}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-bold text-navy">
                                {pick(product.name, locale)}
                              </span>
                              <span className="mt-0.5 block truncate text-[11px] font-semibold text-slate-500">
                                {product.sku}
                                {category ? ` · ${category}` : ''}
                              </span>
                            </span>
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors group-hover:bg-teal group-hover:text-white">
                              <Plus className="h-3.5 w-3.5" />
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="mt-3 h-9 w-full rounded-xl bg-slate-100 text-xs font-bold text-navy transition hover:bg-slate-200"
                  >
                    {t.done}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Comparison board */}
        <div className="mt-6 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_45px_100px_-70px_rgba(11,26,46,0.6)]">
          <div className="overflow-x-auto">
            <div className="grid min-w-[680px]" style={gridStyle}>
              {/* Product header */}
              <div className="sticky left-0 z-[2] flex flex-col justify-between bg-slate-50/95 px-4 py-5 backdrop-blur sm:px-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-navy text-white">
                  <ShieldCheck className="h-5 w-5 text-teal" />
                </span>
                <p className="mt-3 text-[10px] font-black uppercase leading-relaxed tracking-[0.16em] text-slate-400">
                  {tagText(chosen.length, limit, zh)}
                </p>
              </div>

              {chosen.map((product) => {
                const image = mediaUrl(isMedia(product.image) ? product.image : null)
                const category = isCategory(product.category)
                  ? pick(product.category.name, locale)
                  : ''
                return (
                  <div
                    key={`head-${product.slug}`}
                    data-testid={`compare-col-${product.slug}`}
                    className="relative border-l border-slate-100 px-4 pb-5 pt-5 sm:px-5"
                  >
                    {canRemove && (
                      <button
                        type="button"
                        onClick={() => removeProduct(product.slug)}
                        aria-label={`${t.remove} ${pick(product.name, locale)}`}
                        data-testid={`compare-remove-${product.slug}`}
                        className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-400 shadow-sm transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                    <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-teal">
                      {image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={image}
                          alt={pick(product.name, locale)}
                          className="aspect-[4/3] h-auto w-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex aspect-[4/3] items-center justify-center text-sm font-black tracking-widest text-white/40">
                          {product.sku}
                        </div>
                      )}
                    </div>
                    <p className="mt-4 text-[10px] font-black uppercase tracking-[0.16em] text-teal">
                      {product.sku}
                    </p>
                    <h3 className="mt-1 text-base font-extrabold leading-snug text-navy sm:text-lg">
                      {pick(product.name, locale)}
                    </h3>
                    {category && (
                      <span className="mt-2.5 inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">
                        {category}
                      </span>
                    )}
                  </div>
                )
              })}

              {/* Overview */}
              {renderRow(
                'summary',
                summaryLabel,
                chosen.map((product) => (
                  <p key={`summary-${product.slug}`} className="text-sm leading-relaxed text-slate-600">
                    {pick(product.summary, locale) || '—'}
                  </p>
                )),
              )}

              {/* MOQ */}
              {renderRow(
                'moq',
                moqLabel,
                chosen.map((product) => (
                  <p key={`moq-${product.slug}`} className="text-sm font-extrabold text-navy">
                    {product.moq || '—'}
                  </p>
                )),
              )}

              {/* Lead time */}
              {renderRow(
                'lead',
                leadLabel,
                chosen.map((product) => (
                  <p key={`lead-${product.slug}`} className="text-sm font-extrabold text-navy">
                    {product.leadTime ? pick(product.leadTime, locale) || '—' : '—'}
                  </p>
                )),
              )}

              {/* Category */}
              {renderRow(
                'category',
                categoryLabel,
                chosen.map((product) => {
                  const category = isCategory(product.category) ? product.category : null
                  return (
                    <p key={`cat-${product.slug}`} className="text-sm font-bold text-teal">
                      {category ? pick(category.name, locale) : '—'}
                    </p>
                  )
                }),
              )}

              {/* Certifications */}
              {renderRow(
                'cert',
                certLabel,
                chosen.map((product) => {
                  const certs = splitList(product.certifications)
                  return (
                    <div key={`cert-${product.slug}`} className="flex flex-wrap gap-1.5">
                      {certs.length > 0 ? (
                        certs.map((cert) => (
                          <span
                            key={cert}
                            className="inline-flex items-center gap-1 rounded-full bg-teal/[0.08] px-2.5 py-1 text-[11px] font-bold text-teal"
                          >
                            <Check className="h-3 w-3" strokeWidth={3} />
                            {cert}
                          </span>
                        ))
                      ) : (
                        <span className="text-sm font-bold text-slate-400">—</span>
                      )}
                    </div>
                  )
                }),
              )}

              {/* Specifications */}
              {renderRow(
                'specs',
                specsLabel,
                chosen.map((product) => {
                  const specs = product.specs || []
                  if (specs.length === 0) {
                    return (
                      <p key={`spec-${product.slug}`} className="text-xs font-semibold text-slate-400">
                        {t.noSpecs}
                      </p>
                    )
                  }
                  return (
                    <dl key={`spec-${product.slug}`} className="space-y-2.5">
                      {specs.map((spec, index) => (
                        <div
                          key={spec.id || index}
                          className="flex items-start justify-between gap-3 border-b border-dashed border-slate-200 pb-2.5 last:border-0 last:pb-0"
                        >
                          <dt className="text-xs font-semibold text-slate-500">
                            {pick({ en: spec.labelEn, zh: spec.labelZh }, locale)}
                          </dt>
                          <dd className="text-right text-xs font-bold text-navy">
                            {pick({ en: spec.valueEn, zh: spec.valueZh }, locale)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )
                }),
              )}

              {/* Actions */}
              {renderRow(
                'actions',
                t.next,
                chosen.map((product) => {
                  const detailHref = `/products/${product.slug}`
                  const [baseHref, baseQuery] = quoteHref.split('?')
                  const params = new URLSearchParams(baseQuery || '')
                  params.set('product', product.slug)
                  params.set('sku', product.sku)
                  const inquiryHref = `${baseHref || '/contact'}?${params.toString()}`
                  return (
                    <div key={`actions-${product.slug}`} className="flex flex-col gap-2">
                      <Button asChild size="sm" className="w-full rounded-full">
                        <Link href={inquiryHref} data-testid={`compare-quote-${product.slug}`}>
                          {quoteLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                      <Button asChild size="sm" variant="outline" className="w-full rounded-full">
                        <Link href={detailHref}>{viewLabel}</Link>
                      </Button>
                    </div>
                  )
                }),
              )}
            </div>
          </div>
        </div>
        {chosen.length > 1 && (
          <p className="mt-3 text-xs font-medium text-slate-500 sm:hidden">
            {zh ? '左右滑动对比全部产品 →' : 'Swipe sideways to compare all products →'}
          </p>
        )}
      </div>
    </section>
  )
}

function tagText(count: number, limit: number, zh: boolean) {
  return zh ? `并排对比 · ${count}/${limit}` : `Side by side · ${count}/${limit}`
}
