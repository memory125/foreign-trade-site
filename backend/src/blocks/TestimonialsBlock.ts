import type { Block } from 'payload'

export const TestimonialsBlock: Block = {
  slug: 'testimonials',
  labels: { singular: 'Testimonials', plural: 'Testimonials' },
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
        { name: 'quoteEn', type: 'text', required: true },
        { name: 'quoteZh', type: 'text', required: true },
        { name: 'author', type: 'text', required: true },
        { name: 'roleEn', type: 'text' },
        { name: 'roleZh', type: 'text' },
        { name: 'company', type: 'text' },
        { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
      ],
    },
  ],
}
