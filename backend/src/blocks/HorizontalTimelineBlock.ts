import type { Block } from 'payload'

export const HorizontalTimelineBlock: Block = {
  slug: 'horizontal-timeline',
  labels: { singular: 'Horizontal timeline', plural: 'Horizontal timelines' },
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
        { name: 'year', type: 'text', required: true },
        { name: 'titleEn', type: 'text', required: true },
        { name: 'titleZh', type: 'text' },
        { name: 'descriptionEn', type: 'text' },
        { name: 'descriptionZh', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
