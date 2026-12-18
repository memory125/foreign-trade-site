import type { Block } from 'payload'

export const QuoteBlock: Block = {
  slug: 'quote',
  labels: { singular: 'Big quote', plural: 'Big quotes' },
  fields: [
    { name: 'quoteEn', type: 'text', required: true },
    { name: 'quoteZh', type: 'text', required: true },
    { name: 'author', type: 'text', required: true },
    { name: 'roleEn', type: 'text' },
    { name: 'roleZh', type: 'text' },
    { name: 'company', type: 'text' },
    { name: 'avatar', type: 'upload', relationTo: 'media' },
  ],
}
