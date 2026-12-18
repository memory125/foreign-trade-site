import type { Block } from 'payload'

export const ParallaxDuoBlock: Block = {
  slug: 'parallax-duo',
  labels: { singular: 'Parallax image duo', plural: 'Parallax image duos' },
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
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'captionEn', type: 'text' },
        { name: 'captionZh', type: 'text' },
        {
          name: 'column',
          type: 'select',
          defaultValue: 'left',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Right', value: 'right' },
          ],
        },
      ],
    },
  ],
}
