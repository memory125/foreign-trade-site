import type { Block } from 'payload'

export const HeroCarouselBlock: Block = {
  slug: 'hero-carousel',
  labels: { singular: 'Hero carousel', plural: 'Hero carousels' },
  fields: [
    {
      name: 'slides',
      type: 'array',
      required: true,
      minRows: 1,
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
      ],
    },
    { name: 'autoplay', type: 'checkbox', defaultValue: true },
    { name: 'interval', type: 'number', defaultValue: 5, min: 2, max: 30 },
  ],
}
