import type { Block } from 'payload'

export const ContactActionsBlock: Block = {
  slug: 'contact-actions',
  labels: { singular: 'Contact quick actions', plural: 'Contact quick actions' },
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
        {
          name: 'type',
          type: 'select',
          defaultValue: 'email',
          options: [
            { label: 'Email', value: 'email' },
            { label: 'Phone', value: 'phone' },
            { label: 'WhatsApp', value: 'whatsapp' },
            { label: 'WeChat', value: 'wechat' },
            { label: 'Website', value: 'website' },
          ],
        },
        { name: 'labelEn', type: 'text', required: true },
        { name: 'labelZh', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}
