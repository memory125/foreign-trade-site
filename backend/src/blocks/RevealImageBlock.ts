import type { Block } from 'payload'

export const RevealImageBlock: Block = {
  slug: 'reveal-image',
  labels: { singular: 'Expanding image', plural: 'Expanding images' },
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'eyebrowEn', type: 'text' },
    { name: 'eyebrowZh', type: 'text' },
    { name: 'titleEn', type: 'text', required: true },
    { name: 'titleZh', type: 'text' },
    { name: 'descriptionEn', type: 'textarea' },
    { name: 'descriptionZh', type: 'textarea' },
  ],
}
