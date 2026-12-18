import type { Block } from 'payload'

export const ProductBlock: Block = {
  slug: 'products',
  labels: { singular: 'Product showcase', plural: 'Product showcases' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    {
      name: 'products',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      required: true,
    },
  ],
}
