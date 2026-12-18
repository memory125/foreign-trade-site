import type { Block } from 'payload'

export const PricingToggleBlock: Block = {
  slug: 'pricing-toggle',
  labels: { singular: 'Pricing with period toggle', plural: 'Pricing with period toggle' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'monthlyLabelEn', type: 'text', defaultValue: 'Monthly' },
    { name: 'monthlyLabelZh', type: 'text', defaultValue: '按月' },
    { name: 'yearlyLabelEn', type: 'text', defaultValue: 'Yearly' },
    { name: 'yearlyLabelZh', type: 'text', defaultValue: '按年' },
    { name: 'saveLabelEn', type: 'text', defaultValue: 'Save 20%' },
    { name: 'saveLabelZh', type: 'text', defaultValue: '省 20%' },
    {
      name: 'plans',
      type: 'array',
      required: true,
      fields: [
        { name: 'nameEn', type: 'text', required: true },
        { name: 'nameZh', type: 'text', required: true },
        { name: 'monthlyPrice', type: 'text', required: true },
        { name: 'yearlyPrice', type: 'text', required: true },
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
        { name: 'featured', type: 'checkbox', defaultValue: false },
        { name: 'buttonLabelEn', type: 'text', defaultValue: 'Get started' },
        { name: 'buttonLabelZh', type: 'text', defaultValue: '开始合作' },
      ],
    },
  ],
}
