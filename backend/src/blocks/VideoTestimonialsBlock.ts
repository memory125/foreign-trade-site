import type { Block } from 'payload'

export const VideoTestimonialsBlock: Block = {
  slug: 'video-testimonials',
  labels: { singular: 'Video testimonials', plural: 'Video testimonials' },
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
        { name: 'quoteEn', type: 'text' },
        { name: 'quoteZh', type: 'text' },
        { name: 'videoUrl', type: 'text', required: true },
        { name: 'thumbnail', type: 'upload', relationTo: 'media' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
