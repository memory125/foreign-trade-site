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
              'absolute left-1/2 top-1/2 flex h-11 w-11 -ml-[22px] -mt-[22px] items-center justify-center min-[360px]:h-16 min-[360px]:w-16 min-[360px]:-ml-8 min-[360px]:-mt-8 sm:h-[68px] sm:w-[68px] sm:-ml-[34px] sm:-mt-[34px]',
              radiusClass,
            )}
            style={{ transform: `rotate(${angle}deg) translateY(calc(-1 * var(--r)))` }}
          >
            <div className="h-full w-full" style={{ transform: `rotate(${-angle}deg)` }}>
              <div
                title={item.name}
                className={cn(
                  'flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_18px_40px_-24px_rgba(11,26,46,0.65)] min-[360px]:rounded-2xl min-[360px]:p-2.5 sm:p-3',
                  logoAnimation,
                )}
              >
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-contain" />
                ) : (
                  <span className="break-words px-0.5 text-center text-[10px] font-black leading-[1.1] tracking-tight text-navy sm:text-[11px]">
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
    <div className="relative mx-auto aspect-square w-full max-w-[260px] overflow-hidden min-[360px]:max-w-[320px] sm:max-w-[440px]">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(13,148,136,0.14),transparent_65%)]" aria-hidden />
      <div className="absolute inset-[30px] rounded-full border border-dashed border-slate-300 min-[360px]:inset-[34px] sm:inset-[48px]" aria-hidden />
      <div className="absolute inset-[72px] rounded-full border border-dashed border-slate-200 min-[360px]:inset-[88px] sm:inset-[120px]" aria-hidden />

      <OrbitRing
        items={outer}
        radiusClass="[--r:100px] min-[360px]:[--r:126px] sm:[--r:172px]"
        ringAnimation="animate-orbit"
        logoAnimation="animate-orbit-counter-outer"
      />
      <OrbitRing
        items={inner}
        radiusClass="[--r:58px] min-[360px]:[--r:72px] sm:[--r:100px]"
        ringAnimation="animate-orbit-inner"
        logoAnimation="animate-orbit-counter-inner"
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-[72px] w-[72px] flex-col items-center justify-center rounded-full bg-navy px-2 text-center text-white shadow-[0_24px_60px_-24px_rgba(11,26,46,0.85)] min-[360px]:h-[92px] min-[360px]:w-[92px] min-[360px]:px-3 sm:h-[124px] sm:w-[124px]">
          <span className="text-[10px] font-extrabold leading-tight min-[360px]:text-xs sm:text-base">{centerLabel}</span>
          {centerSub && (
            <span className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-teal min-[360px]:mt-1 min-[360px]:text-[9px] min-[360px]:tracking-[0.14em] sm:text-[10px]">
              {centerSub}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
