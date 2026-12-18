import type { Block } from 'payload'

export const ProductTabsBlock: Block = {
  slug: 'product-tabs',
  labels: { singular: 'Product tabs', plural: 'Product tabs' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'allLabelEn', type: 'text', defaultValue: 'All products' },
    { name: 'allLabelZh', type: 'text', defaultValue: '全部产品' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'nameEn', type: 'text', required: true },
        { name: 'nameZh', type: 'text', required: true },
        { name: 'categoryEn', type: 'text', required: true },
        { name: 'categoryZh', type: 'text', required: true },
        { name: 'summaryEn', type: 'text' },
        { name: 'summaryZh', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}
