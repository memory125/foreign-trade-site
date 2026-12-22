import { ArrowUpRight } from 'lucide-react'

import { Link } from '@/i18n/navigation'

export interface StackingCardItem {
  id?: string
  eyebrow: string
  title: string
  description: string
  image: string
  href: string
}

export function StackingCards({ items, linkLabel }: { items: StackingCardItem[]; linkLabel: string }) {
  return (
    <div>
      {items.map((item, index) => (
        <div
          key={item.id || index}
          className="sticky"
          style={{ top: `${84 + index * 16}px`, zIndex: index + 1 }}
        >
          <article className="mb-6 grid grid-cols-1 min-h-[360px] overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_40px_90px_-60px_rgba(11,26,46,0.6)] lg:min-h-[420px] lg:grid-cols-[1.05fr_1fr]">
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-black text-white">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.eyebrow && (
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
                    {item.eyebrow}
                  </span>
                )}
              </div>
              <h3 className="mt-6 text-2xl font-extrabold leading-tight tracking-tight text-navy sm:text-3xl">
                {item.title}
              </h3>
              {item.description && (
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {item.description}
                </p>
              )}
              {item.href && (
                <Link
                  href={item.href}
                  className="group mt-8 inline-flex w-fit items-center gap-2 py-2 text-sm font-bold text-navy transition-colors hover:text-teal"
                >
                  {linkLabel}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              )}
            </div>
            <div className="product-frame relative min-h-[240px] overflow-hidden bg-slate-100 lg:min-h-full">
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
              ) : null}
            </div>
          </article>
        </div>
      ))}
    </div>
  )
}
