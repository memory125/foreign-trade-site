import type { Block } from 'payload'

export const QuoteParallaxBlock: Block = {
  slug: 'quote-parallax',
  labels: { singular: 'Parallax quote', plural: 'Parallax quotes' },
  fields: [
    { name: 'quoteEn', type: 'textarea', required: true },
    { name: 'quoteZh', type: 'textarea' },
    { name: 'author', type: 'text', required: true },
    { name: 'roleEn', type: 'text' },
    { name: 'roleZh', type: 'text' },
    { name: 'company', type: 'text' },
    { name: 'avatar', type: 'upload', relationTo: 'media' },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
}
