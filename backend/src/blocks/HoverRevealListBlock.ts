import type { Block } from 'payload'

export const HoverRevealListBlock: Block = {
  slug: 'hover-reveal-list',
  labels: { singular: 'Hover reveal list', plural: 'Hover reveal lists' },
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
        { name: 'titleZh', type: 'text' },
        { name: 'categoryEn', type: 'text' },
        { name: 'categoryZh', type: 'text' },
        { name: 'year', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}
