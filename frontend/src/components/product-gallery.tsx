'use client'

import { useState } from 'react'

import { mediaUrl } from '@/lib/payload'
import { isMedia, type MediaItem, pick, type Locale, type Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ProductGallery({
  product,
  locale,
}: {
  product: Product
  locale: Locale
}) {
  const images = [product.image, ...(product.gallery || [])].filter(Boolean)
  const [active, setActive] = useState(0)
  const activeUrl = mediaUrl(isMedia(images[active] as MediaItem | string) ? (images[active] as MediaItem) : null)

  return (
    <div>
      <div className="product-frame relative aspect-[4/3] w-full shadow-lg shadow-navy/10">
        {activeUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={activeUrl} alt={pick(product.name, locale)} className="h-full w-full" />
        ) : (
          <div className="flex h-full items-center justify-center text-6xl font-black text-white/15">
            {product.sku}
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy shadow-sm backdrop-blur">
          {product.sku}
        </span>
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-3 gap-3">
          {images.map((image, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActive(index)}
              className={cn(
                'product-frame aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all',
                active === index ? 'border-teal ring-2 ring-teal/20' : 'border-transparent opacity-70 hover:opacity-100',
              )}
            >
              {isMedia(image as MediaItem | string) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={mediaUrl(image as MediaItem)} alt={`${product.sku} ${index + 1}`} className="h-full w-full" />
              ) : null}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
