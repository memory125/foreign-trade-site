import type { Field, GlobalConfig } from 'payload'

import { enhancedArray } from '../components/admin/arrayAdmin'
import { homePreviewUrl, previewButtonComponent } from '../components/admin/preview'

const linkFields = (): Field[] => [
  {
    name: 'labelEn',
    type: 'text',
    required: true,
    label: 'Label (EN)',
  },
  {
    name: 'labelZh',
    type: 'text',
    label: 'Label (ZH)',
    admin: {
      description: 'Falls back to the English label when empty.',
    },
  },
  {
    name: 'url',
    type: 'text',
    required: true,
    label: 'URL or path',
    admin: {
      description:
        'Internal path starting with "/" (e.g. /products, /contact) or a full URL (https://, mailto:, tel:, #anchor).',
    },
  },
  {
    name: 'newTab',
    type: 'checkbox',
    label: 'Open in new tab',
    defaultValue: false,
  },
]

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: { en: 'Footer', zh: '页脚' },
  access: {
    read: () => true,
  },
  admin: {
    preview: homePreviewUrl,
    components: {
      elements: {
        PreviewButton: previewButtonComponent,
      },
    },
  },
  fields: [
    {
      type: 'collapsible',
      label: { en: 'Brand & social', zh: '品牌与社交' },
      fields: [
        {
          name: 'taglineEn',
          type: 'text',
          label: 'Tagline override (EN)',
          admin: {
            description: 'Leave empty to use the tagline from Site Settings.',
          },
        },
        {
          name: 'taglineZh',
          type: 'text',
          label: 'Tagline override (ZH)',
        },
        {
          name: 'showSocialLinks',
          type: 'checkbox',
          label: 'Show social links',
          defaultValue: true,
          admin: {
            description: 'Social links are managed in Site Settings → Social links.',
          },
        },
      ],
    },
    {
      type: 'collapsible',
      label: { en: 'Link columns', zh: '链接栏目' },
      fields: [
        enhancedArray({
          name: 'columns',
          type: 'array',
          label: { en: 'Columns', zh: '栏目' },
          labels: {
            singular: { en: 'Column', zh: '栏目' },
            plural: { en: 'Columns', zh: '栏目' },
          },
          admin: {
            description:
              'Custom link columns rendered between the brand block and the built-in Categories / Contact sections. Drag to reorder; remove all columns to show none.',
          },
          fields: [
            {
              name: 'titleEn',
              type: 'text',
              required: true,
              label: 'Heading (EN)',
            },
            {
              name: 'titleZh',
              type: 'text',
              label: 'Heading (ZH)',
              admin: {
                description: 'Falls back to the English heading when empty.',
              },
            },
            enhancedArray({
              name: 'links',
              type: 'array',
              label: 'Links',
              labels: {
                singular: { en: 'Link', zh: '链接' },
                plural: { en: 'Links', zh: '链接' },
              },
              fields: linkFields(),
            }),
          ],
        }),
      ],
    },
    {
      type: 'collapsible',
      label: { en: 'Built-in sections', zh: '内置区块' },
      fields: [
        {
          name: 'showCategories',
          type: 'checkbox',
          label: 'Show product categories',
          defaultValue: true,
          admin: {
            description: 'Lists up to 6 product categories from the Categories collection.',
          },
        },
        {
          name: 'categoriesTitleEn',
          type: 'text',
          label: 'Categories heading (EN)',
          admin: {
            description: 'Defaults to "Categories" when empty.',
          },
        },
        {
          name: 'categoriesTitleZh',
          type: 'text',
          label: 'Categories heading (ZH)',
        },
        {
          name: 'showContact',
          type: 'checkbox',
          label: 'Show contact details',
          defaultValue: true,
          admin: {
            description: 'Email, phone and address come from Site Settings.',
          },
        },
        {
          name: 'contactTitleEn',
          type: 'text',
          label: 'Contact heading (EN)',
          admin: {
            description: 'Defaults to "Contact" when empty.',
          },
        },
        {
          name: 'contactTitleZh',
          type: 'text',
          label: 'Contact heading (ZH)',
        },
        {
          name: 'showNewsletter',
          type: 'checkbox',
          label: 'Show newsletter sign-up',
          defaultValue: true,
        },
        {
          name: 'newsletterTitleEn',
          type: 'text',
          label: 'Newsletter heading (EN)',
          admin: {
            description: 'Defaults to "Stay in the loop" when empty.',
          },
        },
        {
          name: 'newsletterTitleZh',
          type: 'text',
          label: 'Newsletter heading (ZH)',
        },
        {
          name: 'newsletterDescriptionEn',
          type: 'text',
          label: 'Newsletter description (EN)',
        },
        {
          name: 'newsletterDescriptionZh',
          type: 'text',
          label: 'Newsletter description (ZH)',
        },
      ],
    },
    {
      type: 'collapsible',
      label: { en: 'Bottom bar', zh: '底栏' },
      fields: [
        {
          name: 'copyrightEn',
          type: 'text',
          label: 'Copyright (EN)',
          admin: {
            description:
              'Use {year} and {company} as placeholders, e.g. "© {year} {company} · All rights reserved." Leave empty for the default line.',
          },
        },
        {
          name: 'copyrightZh',
          type: 'text',
          label: 'Copyright (ZH)',
          admin: {
            description: 'Same placeholders as the English version: {year} and {company}.',
          },
        },
        enhancedArray({
          name: 'legalLinks',
          type: 'array',
          label: { en: 'Legal links', zh: '底部链接' },
          labels: {
            singular: { en: 'Legal link', zh: '底部链接' },
            plural: { en: 'Legal links', zh: '底部链接' },
          },
          admin: {
            description: 'Optional links shown next to the copyright line (e.g. Privacy Policy, Terms).',
          },
          fields: linkFields(),
        }),
      ],
    },
  ],
}
