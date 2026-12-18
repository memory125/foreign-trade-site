// @ts-nocheck
import type { Payload } from 'payload'

/**
 * Demo content for the customisable header menu and footer globals.
 * Field names use paired EN/ZH values so both languages are edited side by side.
 */
export const navigationData = {
  menuItems: [
    { labelEn: 'Home', labelZh: '首页', url: '/', newTab: false },
    { labelEn: 'Products', labelZh: '产品中心', url: '/products', newTab: false },
    { labelEn: 'About Us', labelZh: '关于我们', url: '/about', newTab: false },
    { labelEn: 'Contact', labelZh: '联系我们', url: '/contact', newTab: false },
    { labelEn: 'Quality Control', labelZh: '品质管控', url: '/quality-control', newTab: false },
    { labelEn: 'Packing & Shipping', labelZh: '包装与运输', url: '/packing-shipping', newTab: false },
  ],
  cta: {
    showCta: true,
    labelEn: 'Get a Quote',
    labelZh: '获取报价',
    url: '/contact',
    newTab: false,
  },
}

export const footerData = {
  taglineEn: null,
  taglineZh: null,
  showSocialLinks: true,
  columns: [
    {
      titleEn: 'Quick links',
      titleZh: '快速链接',
      links: [
        { labelEn: 'Home', labelZh: '首页', url: '/', newTab: false },
        { labelEn: 'Products', labelZh: '产品中心', url: '/products', newTab: false },
        { labelEn: 'About Us', labelZh: '关于我们', url: '/about', newTab: false },
        { labelEn: 'Contact', labelZh: '联系我们', url: '/contact', newTab: false },
        { labelEn: 'Quality Control', labelZh: '品质管控', url: '/quality-control', newTab: false },
        { labelEn: 'Packing & Shipping', labelZh: '包装与运输', url: '/packing-shipping', newTab: false },
      ],
    },
  ],
  showCategories: true,
  categoriesTitleEn: 'Categories',
  categoriesTitleZh: '产品类别',
  showContact: true,
  contactTitleEn: 'Contact',
  contactTitleZh: '联系方式',
  showNewsletter: true,
  newsletterTitleEn: 'Stay in the loop',
  newsletterTitleZh: '订阅资讯',
  newsletterDescriptionEn: 'Product updates and sourcing tips, straight to your inbox.',
  newsletterDescriptionZh: '产品更新与采购技巧，直达您的邮箱。',
  copyrightEn: '© {year} {company} · All rights reserved.',
  copyrightZh: '© {year} {company} · 保留所有权利。',
  legalLinks: [],
}

async function upsertGlobal(payload: Payload, slug: string, data: Record<string, unknown>) {
  // Payload's updateGlobal creates the global document on first write.
  await payload.updateGlobal({ slug: slug as any, data } as any)
}

/** Upserts the `navigation` and `footer` globals without touching any other collection. */
export async function seedSiteChrome(payload: Payload) {
  await upsertGlobal(payload, 'navigation', navigationData)
  await upsertGlobal(payload, 'footer', footerData)
}
