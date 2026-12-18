import type { Block } from 'payload'

export const ProductSpotlightBlock: Block = {
  slug: 'product-spotlight',
  labels: { singular: 'Product spotlight', plural: 'Product spotlights' },
  fields: [
    { name: 'badgeEn', type: 'text' },
    { name: 'badgeZh', type: 'text' },
    { name: 'nameEn', type: 'text', required: true },
    { name: 'nameZh', type: 'text' },
    { name: 'taglineEn', type: 'textarea' },
    { name: 'taglineZh', type: 'textarea' },
    { name: 'priceEn', type: 'text' },
    { name: 'priceZh', type: 'text' },
    { name: 'priceNoteEn', type: 'text' },
    { name: 'priceNoteZh', type: 'text' },
    {
      name: 'images',
      type: 'array',
      required: true,
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    {
      name: 'features',
      type: 'array',
      fields: [
        { name: 'textEn', type: 'text', required: true },
        { name: 'textZh', type: 'text' },
      ],
    },
    {
      name: 'specs',
      type: 'array',
      fields: [
        { name: 'labelEn', type: 'text', required: true },
        { name: 'labelZh', type: 'text' },
        { name: 'valueEn', type: 'text' },
        { name: 'valueZh', type: 'text' },
      ],
    },
    { name: 'buttonLabelEn', type: 'text' },
    { name: 'buttonLabelZh', type: 'text' },
    { name: 'buttonHref', type: 'text' },
    { name: 'secondaryLabelEn', type: 'text' },
    { name: 'secondaryLabelZh', type: 'text' },
    { name: 'secondaryHref', type: 'text' },
  ],
}
