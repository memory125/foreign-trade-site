import type { Block } from 'payload'

export const InquiryFormBlock: Block = {
  slug: 'inquiry-form',
  labels: { singular: 'Inquiry form', plural: 'Inquiry forms' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'nameLabelEn', type: 'text', defaultValue: 'Full name' },
    { name: 'nameLabelZh', type: 'text', defaultValue: '姓名' },
    { name: 'emailLabelEn', type: 'text', defaultValue: 'Work email' },
    { name: 'emailLabelZh', type: 'text', defaultValue: '工作邮箱' },
    { name: 'messageLabelEn', type: 'text', defaultValue: 'Your message' },
    { name: 'messageLabelZh', type: 'text', defaultValue: '留言内容' },
    { name: 'submitLabelEn', type: 'text', defaultValue: 'Send enquiry' },
    { name: 'submitLabelZh', type: 'text', defaultValue: '发送询盘' },
    {
      name: 'sideTitleEn',
      type: 'text',
      defaultValue: 'We reply within one business day',
    },
    { name: 'sideTitleZh', type: 'text', defaultValue: '我们会在一个工作日内回复' },
    { name: 'sideTextEn', type: 'text' },
    { name: 'sideTextZh', type: 'text' },
  ],
}
