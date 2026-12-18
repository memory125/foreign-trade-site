import type { Block } from 'payload'

export const ImageHeroBlock: Block = {
  slug: 'image-hero',
  labels: { singular: 'Image hero (Ken Burns)', plural: 'Image heroes' },
  fields: [
    { name: 'eyebrowEn', type: 'text' },
    { name: 'eyebrowZh', type: 'text' },
    { name: 'titleEn', type: 'text', required: true },
    { name: 'titleZh', type: 'text', required: true },
    { name: 'subtitleEn', type: 'text' },
    { name: 'subtitleZh', type: 'text' },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'buttonLabelEn', type: 'text' },
    { name: 'buttonLabelZh', type: 'text' },
    { name: 'buttonHref', type: 'text', defaultValue: '/contact' },
    {
      name: 'height',
      type: 'select',
      defaultValue: 'large',
      options: [
        { label: 'Large (80vh)', value: 'large' },
        { label: 'Medium (60vh)', value: 'medium' },
      ],
    },
  ],
}
