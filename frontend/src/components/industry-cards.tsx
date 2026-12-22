import { ArrowUpRight } from 'lucide-react'

import { Link } from '@/i18n/navigation'

export interface IndustryCardItem {
  id?: string
  title: string
  description: string
  tag: string
  image: string
  href: string
}

export function IndustryCards({ items }: { items: IndustryCardItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => {
        const inner = (
          <>
            {item.image ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full scale-105 object-cover opacity-25 transition-all duration-700 group-hover:scale-100 group-hover:opacity-70"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/40 transition-opacity duration-500 group-hover:from-navy group-hover:via-navy/70 group-hover:to-navy/20" />
              </>
            ) : (
              <span className="absolute inset-0 bg-navy" />
            )}

            <div className="relative flex h-full min-h-[280px] flex-col p-7">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black tracking-[0.2em] text-teal">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.tag && (
                  <span className="rounded-full border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
                    {item.tag}
                  </span>
                )}
              </div>

              <div className="mt-auto">
                <h3 className="text-xl font-extrabold leading-snug text-white sm:text-2xl">{item.title}</h3>
                {item.description && (
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                )}
                {item.href && (
                  <span className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 group-hover:border-teal group-hover:bg-teal">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                )}
              </div>
            </div>
          </>
        )

        return item.href ? (
          <Link
            key={item.id || index}
            href={item.href}
            className="group relative block overflow-hidden rounded-[1.75rem] border border-white/10"
          >
            {inner}
          </Link>
        ) : (
          <div
            key={item.id || index}
            className="group relative block overflow-hidden rounded-[1.75rem] border border-white/10"
          >
            {inner}
          </div>
        )
      })}
    </div>
  )
}
