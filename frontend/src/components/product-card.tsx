import { ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { mediaUrl } from '@/lib/payload'
import { isCategory, isMedia, pick, type Locale, type Product } from '@/lib/types'

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const t = useTranslations('products')
  const category = isCategory(product.category) ? product.category : null
  const image = mediaUrl(isMedia(product.image) ? product.image : null)

  return (
    <Link href={`/products/${product.slug}`} className="group block h-full">
      <Card className="h-full overflow-hidden border-slate-200/80 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-teal/30 hover:shadow-2xl hover:shadow-navy/10">
        <div className="product-frame relative aspect-[4/3]">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt={pick(product.name, locale)} loading="lazy" />
          ) : (
            <div className="flex h-full items-center justify-center text-4xl font-bold text-white/20">
              {product.sku}
            </div>
          )}
          <Badge className="absolute left-3 top-3 bg-white/90 text-navy shadow-sm backdrop-blur">
            {product.sku}
          </Badge>
          <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
        <CardContent className="flex flex-1 flex-col p-5">
          {category && (
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">
              {pick(category.name, locale)}
            </p>
          )}
          <h3 className="mt-2 text-lg font-bold leading-snug text-navy transition-colors group-hover:text-teal">
            {pick(product.name, locale)}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {pick(product.summary, locale)}
          </p>
          <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
            <span className="text-muted-foreground">
              {t('moq')}: <span className="font-semibold text-navy">{product.moq || '—'}</span>
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-teal">
              {t('viewDetails')}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
