import type { Block } from 'payload'

export const SpecTableBlock: Block = {
  slug: 'spec-table',
  labels: { singular: 'Specification table', plural: 'Specification tables' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'downloadLabelEn', type: 'text' },
    { name: 'downloadLabelZh', type: 'text' },
    { name: 'downloadHref', type: 'text' },
    {
      name: 'rows',
      type: 'array',
      required: true,
      fields: [
        { name: 'labelEn', type: 'text', required: true },
        { name: 'labelZh', type: 'text' },
        { name: 'valueEn', type: 'text' },
        { name: 'valueZh', type: 'text' },
        { name: 'highlight', type: 'checkbox', defaultValue: false },
      ],
    },
  ],
}
