import type { Block } from 'payload'

export const NewsBlock: Block = {
  slug: 'news',
  labels: { singular: 'News grid', plural: 'News grids' },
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
        { name: 'excerptEn', type: 'text' },
        { name: 'excerptZh', type: 'text' },
        { name: 'date', type: 'text' },
        { name: 'categoryEn', type: 'text' },
        { name: 'categoryZh', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}
