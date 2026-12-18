import type { Block } from 'payload'

export const CalculatorBlock: Block = {
  slug: 'calculator',
  labels: { singular: 'Price calculator', plural: 'Price calculators' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'currency', type: 'text', defaultValue: '$' },
    {
      name: 'products',
      type: 'array',
      required: true,
      fields: [
        { name: 'nameEn', type: 'text', required: true },
        { name: 'nameZh', type: 'text', required: true },
        { name: 'price', type: 'number', required: true, min: 0 },
      ],
    },
    {
      name: 'tiers',
      type: 'array',
      admin: { description: 'Volume discounts, e.g. min 100 units → 5%' },
      fields: [
        { name: 'minQty', type: 'number', required: true },
        { name: 'discount', type: 'number', required: true, min: 0, max: 100 },
      ],
    },
    { name: 'noteEn', type: 'text' },
    { name: 'noteZh', type: 'text' },
  ],
}
