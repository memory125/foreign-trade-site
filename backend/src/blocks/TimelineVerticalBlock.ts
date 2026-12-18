import type { Block } from 'payload'

export const TimelineVerticalBlock: Block = {
  slug: 'timeline-vertical',
  labels: { singular: 'Vertical timeline', plural: 'Vertical timelines' },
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
        { name: 'titleZh', type: 'text', required: true },
        { name: 'descriptionEn', type: 'text' },
        { name: 'descriptionZh', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
