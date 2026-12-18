import type { Block } from 'payload'

export const ProductListBlock: Block = {
  slug: 'product-list',
  labels: { singular: 'CMS product list', plural: 'CMS product lists' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    {
      name: 'categorySlug',
      type: 'text',
      admin: { description: 'Optional category slug to filter, e.g. industrial-machinery' },
    },
    { name: 'limit', type: 'number', defaultValue: 4, min: 1, max: 12 },
  ],
}
