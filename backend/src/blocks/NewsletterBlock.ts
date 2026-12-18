import type { Block } from 'payload'

export const NewsletterBlock: Block = {
  slug: 'newsletter',
  labels: { singular: 'Newsletter capture', plural: 'Newsletter blocks' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'placeholderEn', type: 'text', defaultValue: 'Your email address' },
    { name: 'placeholderZh', type: 'text', defaultValue: '您的邮箱地址' },
    { name: 'buttonLabelEn', type: 'text', defaultValue: 'Subscribe' },
    { name: 'buttonLabelZh', type: 'text', defaultValue: '订阅' },
    { name: 'successEn', type: 'text', defaultValue: 'Thanks for subscribing!' },
    { name: 'successZh', type: 'text', defaultValue: '感谢订阅！' },
    {
      name: 'style',
      type: 'select',
      defaultValue: 'light',
      options: [
        { label: 'Light', value: 'light' },
        { label: 'Dark', value: 'dark' },
        { label: 'Gradient', value: 'gradient' },
      ],
    },
  ],
}
