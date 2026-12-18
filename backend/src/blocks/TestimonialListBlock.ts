import type { Block } from 'payload'

export const TestimonialListBlock: Block = {
  slug: 'testimonial-list',
  labels: { singular: 'CMS testimonial list', plural: 'CMS testimonial lists' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'limit', type: 'number', defaultValue: 3, min: 1, max: 12 },
  ],
}
