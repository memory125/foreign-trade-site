import { cn } from '@/lib/utils'

export interface OrbitLogo {
  id?: string
  name: string
  image: string
  ring: 'inner' | 'outer'
}

function OrbitRing({
  items,
  radiusClass,
  ringAnimation,
  logoAnimation,
}: {
  items: OrbitLogo[]
  radiusClass: string
  ringAnimation: string
  logoAnimation: string
}) {
  if (items.length === 0) return null

  return (
    <div className={cn('absolute inset-0', ringAnimation)}>
      {items.map((item, index) => {
        const angle = (360 / items.length) * index
        return (
          <div
            key={item.id || item.name || index}
            className={cn(
              'absolute left-1/2 top-1/2 flex h-16 w-16 -ml-8 -mt-8 items-center justify-center sm:h-[68px] sm:w-[68px] sm:-ml-[34px] sm:-mt-[34px]',
              radiusClass,
            )}
            style={{ transform: `rotate(${angle}deg) translateY(calc(-1 * var(--r)))` }}
          >
            <div className="h-full w-full" style={{ transform: `rotate(${-angle}deg)` }}>
              <div
                title={item.name}
                className={cn(
                  'flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-[0_18px_40px_-24px_rgba(11,26,46,0.65)] sm:p-3',
                  logoAnimation,
                )}
              >
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-contain" />
                ) : (
                  <span className="px-1 text-center text-[10px] font-black leading-tight tracking-wide text-navy sm:text-[11px]">
                    {item.name}
                  </span>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function LogoOrbit({
  centerLabel,
  centerSub,
  items,
}: {
  centerLabel: string
  centerSub: string
  items: OrbitLogo[]
}) {
  const outer = items.filter((item) => item.ring !== 'inner')
  const inner = items.filter((item) => item.ring === 'inner')

  return (
    <div className="relative mx-auto h-[320px] w-[320px] sm:h-[440px] sm:w-[440px]">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(13,148,136,0.14),transparent_65%)]" aria-hidden />
      <div className="absolute inset-[34px] rounded-full border border-dashed border-slate-300 sm:inset-[48px]" aria-hidden />
      <div className="absolute inset-[88px] rounded-full border border-dashed border-slate-200 sm:inset-[120px]" aria-hidden />

      <OrbitRing
        items={outer}
        radiusClass="[--r:126px] sm:[--r:172px]"
        ringAnimation="animate-orbit"
        logoAnimation="animate-orbit-counter-outer"
      />
      <OrbitRing
        items={inner}
        radiusClass="[--r:72px] sm:[--r:100px]"
        ringAnimation="animate-orbit-inner"
        logoAnimation="animate-orbit-counter-inner"
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-[92px] w-[92px] flex-col items-center justify-center rounded-full bg-navy px-3 text-center text-white shadow-[0_24px_60px_-24px_rgba(11,26,46,0.85)] sm:h-[124px] sm:w-[124px]">
          <span className="text-xs font-extrabold leading-tight sm:text-base">{centerLabel}</span>
          {centerSub && (
            <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-teal sm:text-[10px]">
              {centerSub}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
