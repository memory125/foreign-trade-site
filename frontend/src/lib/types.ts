export type Locale = 'en' | 'zh'

export interface Localized {
  en: string
  zh?: string | null
}

export interface MediaItem {
  id: string | number
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
}

export interface Category {
  id: string | number
  slug: string
  name: Localized
  description?: Localized | null
  icon?: string | null
  sortOrder?: number | null
}

export interface Spec {
  id?: string
  labelEn: string
  labelZh?: string | null
  valueEn: string
  valueZh?: string | null
}

export interface Feature {
  id?: string
  textEn: string
  textZh?: string | null
}

export interface Product {
  id: string | number
  slug: string
  sku: string
  name: Localized
  category: Category | string
  summary: Localized
  description?: unknown
  image?: MediaItem | string | null
  gallery?: (MediaItem | string)[] | null
  specs?: Spec[] | null
  features?: Feature[] | null
  moq?: string | null
  leadTime?: Localized | null
  certifications?: string | null
  featured?: boolean | null
  sortOrder?: number | null
}

export interface Testimonial {
  id?: string | number
  quote: Localized
  author: string
  role?: Localized | null
  company?: string | null
  country?: string | null
  rating?: number | null
  featured?: boolean | null
}

export interface SiteSettings {
  companyName: Localized
  tagline?: Localized | null
  aboutTitle?: Localized | null
  aboutText?: Localized | null
  mission?: Localized | null
  vision?: Localized | null
  stats?: { value: string; labelEn: string; labelZh?: string | null }[] | null
  milestones?: {
    year: string
    titleEn: string
    titleZh?: string | null
    descriptionEn?: string | null
    descriptionZh?: string | null
  }[] | null
  email?: string | null
  phone?: string | null
  whatsapp?: string | null
  address?: Localized | null
  socialLinks?: { platform: string; url: string }[] | null
}

/** A header menu item. When `children` is non-empty the item renders as a dropdown. */
export interface MenuLink {
  id?: string
  labelEn: string
  labelZh?: string | null
  url?: string | null
  newTab?: boolean | null
  children?: MenuLink[] | null
}

export interface NavigationSettings {
  id?: string | number | null
  menuItems?: MenuLink[] | null
  cta?: {
    showCta?: boolean | null
    labelEn?: string | null
    labelZh?: string | null
    url?: string | null
    newTab?: boolean | null
  } | null
  updatedAt?: string | null
  createdAt?: string | null
}

export interface FooterLink {
  id?: string
  labelEn: string
  labelZh?: string | null
  url: string
  newTab?: boolean | null
}

export interface FooterColumn {
  id?: string
  titleEn: string
  titleZh?: string | null
  links?: FooterLink[] | null
}

export interface FooterSettings {
  id?: string | number | null
  taglineEn?: string | null
  taglineZh?: string | null
  showSocialLinks?: boolean | null
  columns?: FooterColumn[] | null
  showCategories?: boolean | null
  categoriesTitleEn?: string | null
  categoriesTitleZh?: string | null
  showContact?: boolean | null
  contactTitleEn?: string | null
  contactTitleZh?: string | null
  showNewsletter?: boolean | null
  newsletterTitleEn?: string | null
  newsletterTitleZh?: string | null
  newsletterDescriptionEn?: string | null
  newsletterDescriptionZh?: string | null
  copyrightEn?: string | null
  copyrightZh?: string | null
  legalLinks?: FooterLink[] | null
  updatedAt?: string | null
  createdAt?: string | null
}

export interface PageBlock {
  id?: string
  blockType:
    | 'hero'
    | 'page-list'
    | 'product-list'
    | 'testimonial-list'
    | 'language-cards'
    | 'pricing-toggle'
    | 'scroll-reveal'
    | 'sticky-scroll'
    | 'flip-cards'
    | 'filterable-gallery'
    | 'timeline-vertical'
    | 'video-testimonials'
    | 'cta-split'
    | 'stacking-cards'
    | 'horizontal-showcase'
    | 'testimonial-marquee'
    | 'industry-cards'
    | 'landed-cost'
    | 'freight-compare'
    | 'finish-lab'
    | 'vertical-tabs'
    | 'image-marquee'
    | 'hover-reveal-list'
    | 'horizontal-timeline'
    | 'quote-parallax'
    | 'spec-table'
    | 'parallax-duo'
    | 'logo-orbit'
    | 'scroll-highlight-text'
    | 'product-spotlight'
    | 'product-configurator'
    | 'container-planner'
    | 'trade-markets'
    | 'qc-dashboard'
    | 'product-compare'
    | 'incoterms-guide'
    | 'flip-words'
    | 'reveal-image'
    | 'faq-split'
    | 'global-offices'
    | 'capability-radar'
    | 'radial-process'
    | 'cookie-consent'
    | 'sample-kit'
    | 'tabbed-hero'
    | 'compliance-checker'
    | 'sailing-schedule'
    | 'factory-tour'
    | 'esg-dashboard'
    | 'meeting-scheduler'
    | 'contact-actions'
    | 'collage'
    | 'announcement'
    | 'countdown'
    | 'hero-carousel'
    | 'video-hero'
    | 'image-hero'
    | 'text-marquee'
    | 'media-text'
    | 'feature-tabs'
    | 'faq-search'
    | 'quote-wizard'
    | 'image-accordion'
    | 'spotlight-cards'
    | 'product-tabs'
    | 'testimonial-carousel'
    | 'faq-tabs'
    | 'calculator'
    | 'progress'
    | 'before-after'
    | 'counters'
    | 'content'
    | 'features'
    | 'bento'
    | 'feature-split'
    | 'stats'
    | 'timeline'
    | 'gallery'
    | 'testimonials'
    | 'quote'
    | 'pricing'
    | 'team'
    | 'video'
    | 'news'
    | 'cases'
    | 'newsletter'
    | 'product-360'
    | 'certificates'
    | 'video-gallery'
    | 'steps'
    | 'masonry'
    | 'downloads'
    | 'comparison'
    | 'inquiry-form'
    | 'hotspots'
    | 'logo-cloud'
    | 'map'
    | 'faq'
    | 'logos'
    | 'products'
    | 'cta'
  [key: string]: unknown
}

export interface Page {
  id: string | number
  titleEn: string
  titleZh?: string | null
  slug: string
  layout: PageBlock[]
  showInNavigation?: boolean | null
  sortOrder?: number | null
  updatedAt?: string | null
  createdAt?: string | null
}

export function pick(value: Localized | null | undefined, locale: string): string {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[locale as keyof Localized] || value.en || value.zh || ''
}

export function isCategory(value: Category | string): value is Category {
  return typeof value !== 'string' && value !== null && typeof value === 'object'
}

export function isMedia(value: MediaItem | string | null | undefined): value is MediaItem {
  return Boolean(value) && typeof value !== 'string' && typeof value === 'object'
}
