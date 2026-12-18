export function StatsBand({
  stats,
  locale,
}: {
  stats: { value: string; labelEn: string; labelZh?: string | null }[] | null | undefined
  locale: 'en' | 'zh'
}) {
  if (!stats?.length) return null

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-navy via-[#0d3a4f] to-teal text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
      <div className="container-shell relative grid grid-cols-2 gap-8 py-14 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div key={`${stat.value}-${index}`} className="text-center">
            <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">{stat.value}</p>
            <p className="mt-2 text-sm font-medium text-teal-100">
              {locale === 'zh' ? stat.labelZh || stat.labelEn : stat.labelEn}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
