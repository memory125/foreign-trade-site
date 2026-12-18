export interface MarqueeImage {
  id?: string
  caption: string
  image: string
  href?: string
}

function ImageTile({ item }: { item: MarqueeImage }) {
  const content = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt={item.caption}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {item.caption && (
        <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-navy/90 to-transparent p-4 text-xs font-bold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {item.caption}
        </span>
      )}
    </>
  )

  const className =
    'group relative h-44 w-64 shrink-0 overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100 sm:h-56 sm:w-80'

  return item.href ? (
    <a href={item.href} className={className}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  )
}

function ImageRow({ items, reverse, duration }: { items: MarqueeImage[]; reverse: boolean; duration: number }) {
  return (
    <div
      className="flex w-max gap-4 group-hover:[animation-play-state:paused] animate-marquee"
      style={{ animationDuration: `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
    >
      {[...items, ...items].map((item, index) => (
        <ImageTile key={`${item.id || item.caption || 'img'}-${index}`} item={item} />
      ))}
    </div>
  )
}

export function ImageMarquee({ items }: { items: MarqueeImage[] }) {
  if (items.length === 0) return null
  const top = items.filter((_, index) => index % 2 === 0)
  const bottom = items.filter((_, index) => index % 2 === 1)

  return (
    <div
      className="group relative space-y-4 overflow-hidden"
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
      }}
    >
      <ImageRow items={top} reverse={false} duration={46} />
      <ImageRow items={bottom.length > 0 ? bottom : top} reverse duration={56} />
    </div>
  )
}
