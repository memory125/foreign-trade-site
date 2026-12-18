import type { Block } from 'payload'

export const TestimonialMarqueeBlock: Block = {
  slug: 'testimonial-marquee',
  labels: { singular: 'Testimonial marquee', plural: 'Testimonial marquees' },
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
        { name: 'quoteEn', type: 'textarea', required: true },
        { name: 'quoteZh', type: 'textarea' },
        { name: 'name', type: 'text', required: true },
        { name: 'roleEn', type: 'text' },
        { name: 'roleZh', type: 'text' },
        { name: 'company', type: 'text' },
        { name: 'avatar', type: 'upload', relationTo: 'media' },
        { name: 'rating', type: 'number', defaultValue: 5, min: 1, max: 5 },
      ],
    },
  ],
}
