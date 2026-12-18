import type { Block } from 'payload'

export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: 'Hero banner', plural: 'Hero banners' },
  fields: [
    { name: 'eyebrowEn', type: 'text' },
    { name: 'eyebrowZh', type: 'text' },
    { name: 'titleEn', type: 'text', required: true },
    { name: 'titleZh', type: 'text', required: true },
    { name: 'subtitleEn', type: 'text' },
    { name: 'subtitleZh', type: 'text' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'buttonLabelEn', type: 'text' },
    { name: 'buttonLabelZh', type: 'text' },
    { name: 'buttonHref', type: 'text', admin: { description: 'e.g. /contact' } },
  ],
}
