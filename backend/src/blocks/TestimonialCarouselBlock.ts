import type { Block } from 'payload'

export const TestimonialCarouselBlock: Block = {
  slug: 'testimonial-carousel',
  labels: { singular: 'Testimonial carousel', plural: 'Testimonial carousels' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'autoplay', type: 'checkbox', defaultValue: true },
    { name: 'interval', type: 'number', defaultValue: 6, min: 2, max: 30 },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 2,
      fields: [
        { name: 'quoteEn', type: 'text', required: true },
        { name: 'quoteZh', type: 'text', required: true },
        { name: 'author', type: 'text', required: true },
        { name: 'roleEn', type: 'text' },
        { name: 'roleZh', type: 'text' },
        { name: 'company', type: 'text' },
        { name: 'avatar', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
