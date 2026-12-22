import type { GlobalConfig } from 'payload'

import { enhancedArray } from '../components/admin/arrayAdmin'
import { homePreviewUrl, previewButtonComponent } from '../components/admin/preview'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: { en: 'Header Menu', zh: '顶部菜单' },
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
    enhancedArray({
      name: 'menuItems',
      type: 'array',
      label: { en: 'Menu items', zh: '菜单项' },
      labels: {
        singular: { en: 'Menu item', zh: '菜单项' },
        plural: { en: 'Menu items', zh: '菜单项' },
      },
      admin: {
        description:
          'Header navigation links. Drag to reorder. Internal paths start with "/" (e.g. /products) and are prefixed with the active locale automatically; external links start with https://. Add dropdown items to turn an item into a dropdown.',
      },
      fields: [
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
          label: 'URL or path',
          admin: {
            description:
              'e.g. /products, /about#team, https://example.com, mailto:sales@example.com. Leave empty only for a dropdown group heading.',
          },
        },
        {
          name: 'newTab',
          type: 'checkbox',
          label: 'Open in new tab',
          defaultValue: false,
        },
        enhancedArray({
          name: 'children',
          type: 'array',
          label: 'Dropdown items',
          labels: {
            singular: { en: 'Dropdown item', zh: '下拉菜单项' },
            plural: { en: 'Dropdown items', zh: '下拉菜单项' },
          },
          admin: {
            description: 'Optional one-level dropdown links shown under this item.',
          },
          fields: [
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
                description: 'e.g. /quality-control, /about#team, https://example.com.',
              },
            },
            {
              name: 'newTab',
              type: 'checkbox',
              label: 'Open in new tab',
              defaultValue: false,
            },
          ],
        }),
      ],
    }),
    {
      name: 'cta',
      type: 'group',
      label: { en: 'Header CTA button', zh: '顶部按钮' },
      fields: [
        {
          name: 'showCta',
          type: 'checkbox',
          label: 'Show CTA button',
          defaultValue: true,
        },
        {
          name: 'labelEn',
          type: 'text',
          label: 'Label (EN)',
          admin: {
            description: 'Defaults to "Get a Quote" when empty.',
          },
        },
        {
          name: 'labelZh',
          type: 'text',
          label: 'Label (ZH)',
          admin: {
            description: 'Defaults to "获取报价" when empty.',
          },
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL or path',
          admin: {
            description: 'Defaults to /contact when empty.',
          },
        },
        {
          name: 'newTab',
          type: 'checkbox',
          label: 'Open in new tab',
          defaultValue: false,
        },
      ],
    },
  ],
}
