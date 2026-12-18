import type { Block } from 'payload'

export const PricingBlock: Block = {
  slug: 'pricing',
  labels: { singular: 'Pricing plans', plural: 'Pricing plans' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'nameEn', type: 'text', required: true },
        { name: 'nameZh', type: 'text', required: true },
        { name: 'price', type: 'text', required: true },
        { name: 'periodEn', type: 'text' },
        { name: 'periodZh', type: 'text' },
        { name: 'descriptionEn', type: 'text' },
        { name: 'descriptionZh', type: 'text' },
        {
          name: 'features',
          type: 'array',
          fields: [
            { name: 'textEn', type: 'text', required: true },
            { name: 'textZh', type: 'text', required: true },
          ],
        },
        {
          name: 'featured',
          type: 'checkbox',
          defaultValue: false,
          admin: { description: 'Highlight this plan' },
        },
        { name: 'buttonLabelEn', type: 'text' },
        { name: 'buttonLabelZh', type: 'text' },
        { name: 'buttonHref', type: 'text', defaultValue: '/contact' },
      ],
    },
  ],
}
