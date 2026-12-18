import type { Block } from 'payload'

export const CollageBlock: Block = {
  slug: 'collage',
  labels: { singular: 'Image collage hero', plural: 'Image collage heroes' },
  fields: [
    { name: 'eyebrowEn', type: 'text' },
    { name: 'eyebrowZh', type: 'text' },
    { name: 'titleEn', type: 'text', required: true },
    { name: 'titleZh', type: 'text', required: true },
    { name: 'subtitleEn', type: 'text' },
    { name: 'subtitleZh', type: 'text' },
    { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, required: true },
    { name: 'buttonLabelEn', type: 'text' },
    { name: 'buttonLabelZh', type: 'text' },
    { name: 'buttonHref', type: 'text', defaultValue: '/products' },
  ],
}
