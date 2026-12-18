import type { Block } from 'payload'

export const AnnouncementBlock: Block = {
  slug: 'announcement',
  labels: { singular: 'Announcement bar', plural: 'Announcement bars' },
  fields: [
    { name: 'textEn', type: 'text', required: true },
    { name: 'textZh', type: 'text', required: true },
    { name: 'linkLabelEn', type: 'text' },
    { name: 'linkLabelZh', type: 'text' },
    { name: 'href', type: 'text', defaultValue: '/contact' },
    {
      name: 'style',
      type: 'select',
      defaultValue: 'teal',
      options: [
        { label: 'Teal', value: 'teal' },
        { label: 'Navy', value: 'navy' },
        { label: 'Gradient', value: 'gradient' },
      ],
    },
  ],
}
