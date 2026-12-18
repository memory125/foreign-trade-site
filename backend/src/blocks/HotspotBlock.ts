import type { Block } from 'payload'

export const HotspotBlock: Block = {
  slug: 'hotspots',
  labels: { singular: 'Image hotspots', plural: 'Image hotspots' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'x', type: 'number', required: true, min: 0, max: 100, admin: { description: 'Horizontal position in %' } },
        { name: 'y', type: 'number', required: true, min: 0, max: 100, admin: { description: 'Vertical position in %' } },
        { name: 'labelEn', type: 'text', required: true },
        { name: 'labelZh', type: 'text', required: true },
        { name: 'descriptionEn', type: 'text' },
        { name: 'descriptionZh', type: 'text' },
      ],
    },
  ],
}
