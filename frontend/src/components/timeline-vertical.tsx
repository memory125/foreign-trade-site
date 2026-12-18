import { cn } from '@/lib/utils'

export interface VerticalTimelineItem {
  id?: string
  year: string
  title: string
  description: string
  image: string
}

export function TimelineVertical({ items }: { items: VerticalTimelineItem[] }) {
  return (
    <div className="relative">
      <div className="absolute bottom-0 left-4 top-0 w-px bg-slate-200 lg:left-1/2 lg:-translate-x-1/2" />

      <div className="space-y-10 lg:space-y-16">
        {items.map((item, index) => {
          const right = index % 2 === 1
          return (
            <div
              key={item.id || index}
              className="relative pl-12 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0"
            >
              <span className="absolute left-4 top-2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-teal bg-white lg:left-1/2">
                <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              </span>

              <div
                className={cn(
                  'lg:row-start-1',
                  right ? 'lg:col-start-2 lg:pl-2' : 'lg:col-start-1 lg:pr-2 lg:text-right',
                )}
              >
                <span className="inline-flex rounded-full bg-teal/10 px-3 py-1 text-xs font-black tracking-wider text-teal">
                  {item.year}
                </span>
                <h3 className="mt-3 text-xl font-bold text-navy sm:text-2xl">{item.title}</h3>
                {item.description && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                )}
              </div>

              {item.image && (
                <div
                  className={cn(
                    'mt-5 lg:row-start-1 lg:mt-0',
                    right ? 'lg:col-start-1' : 'lg:col-start-2',
                  )}
                >
                  <div className="product-frame aspect-[16/10]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
