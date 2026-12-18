import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'companyName',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'tagline',
      type: 'text',
      localized: true,
    },
    {
      name: 'aboutTitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'aboutText',
      type: 'text',
      localized: true,
    },
    {
      name: 'mission',
      type: 'text',
      localized: true,
    },
    {
      name: 'vision',
      type: 'text',
      localized: true,
    },
    {
      name: 'stats',
      type: 'array',
      label: { en: 'Company stats', zh: '公司数据' },
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'labelEn', type: 'text', required: true },
        { name: 'labelZh', type: 'text', required: true },
      ],
    },
    {
      name: 'milestones',
      type: 'array',
      label: { en: 'Company milestones', zh: '发展历程' },
      fields: [
        { name: 'year', type: 'text', required: true },
        { name: 'titleEn', type: 'text', required: true },
        { name: 'titleZh', type: 'text', required: true },
        { name: 'descriptionEn', type: 'text' },
        { name: 'descriptionZh', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phone', type: 'text' },
      ],
    },
    { name: 'whatsapp', type: 'text' },
    { name: 'address', type: 'text', localized: true },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        { name: 'platform', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
