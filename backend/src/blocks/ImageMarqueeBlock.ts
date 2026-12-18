import type { Block } from 'payload'

export const ImageMarqueeBlock: Block = {
  slug: 'image-marquee',
  labels: { singular: 'Image marquee', plural: 'Image marquees' },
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
        { name: 'captionEn', type: 'text' },
        { name: 'captionZh', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}
