import type { Block } from 'payload'

export const QuoteWizardBlock: Block = {
  slug: 'quote-wizard',
  labels: { singular: 'Quote wizard', plural: 'Quote wizards' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'step1En', type: 'text', defaultValue: 'Choose a product' },
    { name: 'step1Zh', type: 'text', defaultValue: '选择产品' },
    { name: 'step2En', type: 'text', defaultValue: 'Quantity' },
    { name: 'step2Zh', type: 'text', defaultValue: '数量' },
    { name: 'step3En', type: 'text', defaultValue: 'Your details' },
    { name: 'step3Zh', type: 'text', defaultValue: '您的信息' },
    { name: 'submitEn', type: 'text', defaultValue: 'Send request' },
    { name: 'submitZh', type: 'text', defaultValue: '发送请求' },
    { name: 'successEn', type: 'text', defaultValue: 'Thank you! We will reply shortly.' },
    { name: 'successZh', type: 'text', defaultValue: '谢谢！我们会尽快回复。' },
    {
      name: 'products',
      type: 'array',
      required: true,
      fields: [
        { name: 'nameEn', type: 'text', required: true },
        { name: 'nameZh', type: 'text', required: true },
      ],
    },
  ],
}
