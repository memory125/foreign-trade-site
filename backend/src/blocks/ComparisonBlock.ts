import type { Block } from 'payload'

export const ComparisonBlock: Block = {
  slug: 'comparison',
  labels: { singular: 'Comparison table', plural: 'Comparison tables' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    {
      name: 'plans',
      type: 'array',
      required: true,
      minRows: 2,
      maxRows: 3,
      fields: [
        { name: 'nameEn', type: 'text', required: true },
        { name: 'nameZh', type: 'text', required: true },
        {
          name: 'featured',
          type: 'checkbox',
          defaultValue: false,
          admin: { description: 'Highlight this column' },
        },
      ],
    },
    {
      name: 'features',
      type: 'array',
      required: true,
      fields: [
        { name: 'labelEn', type: 'text', required: true },
        { name: 'labelZh', type: 'text', required: true },
        { name: 'value1', type: 'text' },
        { name: 'value2', type: 'text' },
        { name: 'value3', type: 'text' },
      ],
    },
  ],
}
