import type { GlobalConfig } from 'payload'

import { enhancedArray } from '../components/admin/arrayAdmin'
import { previewButtonComponent, siteSettingsPreviewUrl } from '../components/admin/preview'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
  },
  admin: {
    preview: siteSettingsPreviewUrl,
    components: {
      elements: {
        PreviewButton: previewButtonComponent,
      },
    },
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
    enhancedArray({
      name: 'stats',
      type: 'array',
      label: { en: 'Company stats', zh: '公司数据' },
      labels: {
        singular: { en: 'Stat', zh: '数据项' },
        plural: { en: 'Stats', zh: '数据项' },
      },
      admin: {
        description: {
          en: 'Key numbers shown on the About page and stat strips. Use Quick add above to append a stat without scrolling; click a row to edit it, or drag to reorder.',
          zh: '展示在关于页和公司数据区块的关键数字。可在上方「快速添加」直接追加，无需向下滚动；点击行可展开编辑，拖动可排序。',
        },
      },
      fields: [
        { name: 'value', type: 'text', required: true, label: { en: 'Value', zh: '数值' } },
        { name: 'labelEn', type: 'text', required: true, label: 'Label (EN)' },
        { name: 'labelZh', type: 'text', required: true, label: 'Label (ZH)' },
      ],
    }),
    enhancedArray({
      name: 'milestones',
      type: 'array',
      label: { en: 'Company milestones', zh: '发展历程' },
      labels: {
        singular: { en: 'Milestone', zh: '里程碑' },
        plural: { en: 'Milestones', zh: '里程碑' },
      },
      admin: {
        description: {
          en: 'Timeline entries shown on the About page. Use Quick add above to append a milestone without scrolling; click a row to edit it, or drag to reorder.',
          zh: '展示在关于页的发展历程条目。可在上方「快速添加」直接追加，无需向下滚动；点击行可展开编辑，拖动可排序。',
        },
      },
      fields: [
        { name: 'year', type: 'text', required: true, label: { en: 'Year', zh: '年份' } },
        { name: 'titleEn', type: 'text', required: true, label: 'Title (EN)' },
        { name: 'titleZh', type: 'text', required: true, label: 'Title (ZH)' },
        { name: 'descriptionEn', type: 'text', label: 'Description (EN)' },
        { name: 'descriptionZh', type: 'text', label: 'Description (ZH)' },
      ],
    }),
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phone', type: 'text' },
      ],
    },
    { name: 'whatsapp', type: 'text' },
    { name: 'address', type: 'text', localized: true },
    enhancedArray({
      name: 'socialLinks',
      type: 'array',
      label: { en: 'Social links', zh: '社交链接' },
      labels: {
        singular: { en: 'Social link', zh: '社交链接' },
        plural: { en: 'Social links', zh: '社交链接' },
      },
      admin: {
        description: {
          en: 'Profiles shown in the footer and contact sections. Use Quick add above to append a link without scrolling.',
          zh: '展示在页脚和联系区块的社交主页。可在上方「快速添加」直接追加，无需向下滚动。',
        },
      },
      fields: [
        { name: 'platform', type: 'text', required: true, label: { en: 'Platform', zh: '平台' } },
        { name: 'url', type: 'text', required: true, label: 'URL' },
      ],
    }),
  ],
}
