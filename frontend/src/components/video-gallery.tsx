'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface VideoItem {
  id?: string
  title: string
  url: string
  thumbnail: string
}

function embed(url: string): string {
  const id = url.match(/youtu\.be\/([\w-]+)/)?.[1] || url.match(/v=([\w-]+)/)?.[1]
  if (id) return `https://www.youtube-nocookie.com/embed/${id}`
  const vimeo = url.match(/vimeo\.com\/(\d+)/)?.[1]
  if (vimeo) return `https://player.vimeo.com/video/${vimeo}`
  return url
}

export function VideoGallery({ items }: { items: VideoItem[] }) {
  const [active, setActive] = useState(0)
  if (items.length === 0) return null

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_0.8fr]">
      <div className="overflow-hidden rounded-3xl bg-navy shadow-xl shadow-navy/10">
        <div className="aspect-video w-full">
          <iframe
            key={active}
            src={embed(items[active].url)}
            title={items[active].title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {items.map((item, index) => (
          <button
            key={item.id || index}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              'group flex items-center gap-3 overflow-hidden rounded-2xl border p-2 text-left transition-all',
              active === index
                ? 'border-teal bg-teal/5 shadow-sm'
                : 'border-slate-200/80 bg-white hover:border-teal/40',
            )}
          >
            <div className="product-frame relative aspect-video w-28 shrink-0">
              {item.thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.thumbnail} alt="" className="h-full w-full" />
              ) : null}
              <span className="absolute inset-0 flex items-center justify-center bg-navy/30 text-white">
                <Play className="h-5 w-5" />
              </span>
            </div>
            <span className={`text-sm font-bold ${active === index ? 'text-teal' : 'text-navy'}`}>
              {item.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
