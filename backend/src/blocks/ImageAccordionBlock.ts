import type { Block } from 'payload'

export const ImageAccordionBlock: Block = {
  slug: 'image-accordion',
  labels: { singular: 'Image accordion', plural: 'Image accordions' },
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
        { name: 'descriptionEn', type: 'text' },
        { name: 'descriptionZh', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}
