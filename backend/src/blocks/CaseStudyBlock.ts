import type { Block } from 'payload'

export const CaseStudyBlock: Block = {
  slug: 'cases',
  labels: { singular: 'Case study grid', plural: 'Case study grids' },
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
        { name: 'titleEn', type: 'text', required: true },
        { name: 'titleZh', type: 'text', required: true },
        { name: 'client', type: 'text' },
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
