import type { Block } from 'payload'

export const TeamBlock: Block = {
  slug: 'team',
  labels: { singular: 'Team grid', plural: 'Team grids' },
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
        { name: 'name', type: 'text', required: true },
        { name: 'roleEn', type: 'text' },
        { name: 'roleZh', type: 'text' },
        { name: 'avatar', type: 'upload', relationTo: 'media' },
        { name: 'email', type: 'text' },
        { name: 'linkedin', type: 'text' },
      ],
    },
  ],
}
