import type { Block } from 'payload'

export type BlockGroupKey = 'heroes' | 'content' | 'commerce' | 'media' | 'proof' | 'convert'

export const BLOCK_GROUPS: Record<BlockGroupKey, { en: string; zh: string }> = {
  heroes: { en: 'Heroes & banners', zh: '首屏与横幅' },
  content: { en: 'Content & storytelling', zh: '内容与叙事' },
  commerce: { en: 'Products & trade tools', zh: '产品与外贸工具' },
  media: { en: 'Media & galleries', zh: '图片与视频' },
  proof: { en: 'Social proof & company', zh: '口碑与公司' },
  convert: { en: 'Conversion & utilities', zh: '转化与工具' },
}

export interface BlockPresentation {
  group: BlockGroupKey
  alt: string
}

/**
 * Presentation metadata for every reusable layout block.
 * `scripts/generate-block-previews.ts` reads this catalog to render the 3:2
 * layout previews in `public/block-previews/<slug>.svg`.
 */
export const BLOCK_PRESENTATION: Record<string, BlockPresentation> = {
  // Heroes & banners
  hero: { group: 'heroes', alt: 'Split hero with headline and product image' },
  'hero-carousel': { group: 'heroes', alt: 'Full-bleed hero carousel with arrows and pagination dots' },
  'image-hero': { group: 'heroes', alt: 'Full-bleed image hero with bottom headline overlay' },
  'video-hero': { group: 'heroes', alt: 'Video background hero with centred play button' },
  collage: { group: 'heroes', alt: 'Image collage hero with one large and three small frames' },
  announcement: { group: 'heroes', alt: 'Top announcement bar above a page' },
  countdown: { group: 'heroes', alt: 'Countdown banner with four number tiles' },
  'text-marquee': { group: 'heroes', alt: 'Scrolling oversized text marquee rows' },
  'flip-words': { group: 'heroes', alt: 'Centred headline with a rotating highlighted word' },
  'tabbed-hero': { group: 'heroes', alt: 'Tabbed product hero with switching stage image, stats and calls to action' },

  // Content & storytelling
  content: { group: 'content', alt: 'Long-form rich text content section' },
  'media-text': { group: 'content', alt: 'Alternating image and text rows' },
  'feature-split': { group: 'content', alt: 'Split feature section with checklist and visual card' },
  features: { group: 'content', alt: 'Feature grid with six icon cards' },
  bento: { group: 'content', alt: 'Asymmetric bento grid of feature tiles' },
  stats: { group: 'content', alt: 'Dark number strip with four key metrics' },
  counters: { group: 'content', alt: 'Four animated counters with labels' },
  timeline: { group: 'content', alt: 'Horizontal timeline with alternating milestone cards' },
  'timeline-vertical': { group: 'content', alt: 'Vertical timeline with alternating milestone cards' },
  'horizontal-timeline': { group: 'content', alt: 'Horizontal milestone timeline with large years' },
  steps: { group: 'content', alt: 'Four-step process cards connected by a track' },
  progress: { group: 'content', alt: 'Progress bars with percentage indicators' },
  'radial-process': { group: 'content', alt: 'Circular process wheel with five numbered stages' },
  'before-after': { group: 'content', alt: 'Before and after image comparison with drag handle' },
  'feature-tabs': { group: 'content', alt: 'Feature tabs with a large preview panel' },
  'vertical-tabs': { group: 'content', alt: 'Vertical tabs beside a content panel' },
  'scroll-reveal': { group: 'content', alt: 'Staggered images revealed beside sticky copy' },
  'sticky-scroll': { group: 'content', alt: 'Sticky text panel beside scrolling story cards' },
  'scroll-highlight-text': { group: 'content', alt: 'Large statement with highlighted words' },
  'reveal-image': { group: 'content', alt: 'Expanding image plate between reveal curtains' },
  quote: { group: 'content', alt: 'Centred oversized quotation with author' },
  'quote-parallax': { group: 'content', alt: 'Glass quote card overlapping a parallax image' },
  'flip-cards': { group: 'content', alt: 'Three flip cards with one card showing its back' },
  'spotlight-cards': { group: 'content', alt: 'Dark cards with a pointer spotlight effect' },

  // Products & trade tools
  products: { group: 'commerce', alt: 'Three-column product showcase cards' },
  'product-list': { group: 'commerce', alt: 'Filterable CMS product list with search toolbar' },
  'product-tabs': { group: 'commerce', alt: 'Product category tabs with product spotlight' },
  'product-spotlight': { group: 'commerce', alt: 'Large product spotlight with specs and price' },
  'product-360': { group: 'commerce', alt: '360 degree product viewer with rotation arrows and frames' },
  'product-configurator': { group: 'commerce', alt: 'Spec configurator with product stage and option cards' },
  'product-compare': { group: 'commerce', alt: 'Side-by-side product comparison board' },
  'container-planner': { group: 'commerce', alt: 'Container loading planner with carton grid and summary' },
  'trade-markets': { group: 'commerce', alt: 'Global export markets map with region share list' },
  'qc-dashboard': { group: 'commerce', alt: 'Quality control dashboard with inspection stages and report' },
  'incoterms-guide': { group: 'commerce', alt: 'Incoterms navigator with cost split bars' },
  'spec-table': { group: 'commerce', alt: 'Technical specification table' },
  comparison: { group: 'commerce', alt: 'Comparison table with highlighted column' },
  pricing: { group: 'commerce', alt: 'Three pricing plans with highlighted middle plan' },
  'pricing-toggle': { group: 'commerce', alt: 'Pricing cards with billing period toggle' },
  calculator: { group: 'commerce', alt: 'Price calculator with controls and result card' },
  downloads: { group: 'commerce', alt: 'Downloadable resource list with file types' },
  'industry-cards': { group: 'commerce', alt: 'Image-backed industry cards' },
  'landed-cost': { group: 'commerce', alt: 'Landed cost estimator with controls and stacked cost breakdown' },
  'freight-compare': { group: 'commerce', alt: 'Freight mode comparator with route strip and transit, cost and CO2 bars' },
  'finish-lab': { group: 'commerce', alt: 'Material and finish lab with swatches, sample plate and performance bars' },
  'compliance-checker': { group: 'commerce', alt: 'Market compliance checker with destination tabs, documents and certification lists' },
  'sailing-schedule': { group: 'commerce', alt: 'Sailing schedule board with lane tabs, week chips and departure rows' },

  // Media & galleries
  gallery: { group: 'media', alt: 'Three by two image gallery grid' },
  masonry: { group: 'media', alt: 'Four-column masonry image gallery' },
  'filterable-gallery': { group: 'media', alt: 'Gallery grid with category filter pills' },
  video: { group: 'media', alt: 'Embedded video player with controls' },
  'video-gallery': { group: 'media', alt: 'Video gallery with one large and two small tiles' },
  'image-marquee': { group: 'media', alt: 'Two scrolling rows of image tiles' },
  'image-accordion': { group: 'media', alt: 'Horizontal image accordion with one expanded panel' },
  'horizontal-showcase': { group: 'media', alt: 'Horizontally scrolling showcase cards' },
  'stacking-cards': { group: 'media', alt: 'Stacked story cards with the top card open' },
  hotspots: { group: 'media', alt: 'Image with numbered hotspots and detail popup' },
  'hover-reveal-list': { group: 'media', alt: 'Hover reveal list with floating image preview' },
  'parallax-duo': { group: 'media', alt: 'Two overlapping images with floating badge' },
  'factory-tour': { group: 'media', alt: 'Interactive factory tour with numbered hotspots and scene list' },

  // Social proof & company
  testimonials: { group: 'proof', alt: 'Three testimonial cards with ratings' },
  'testimonial-list': { group: 'proof', alt: 'Rating summary beside a vertical testimonial list' },
  'testimonial-carousel': { group: 'proof', alt: 'Centred testimonial carousel with side arrows' },
  'testimonial-marquee': { group: 'proof', alt: 'Two scrolling rows of compact testimonial cards' },
  'video-testimonials': { group: 'proof', alt: 'Three video testimonial cards with play buttons' },
  logos: { group: 'proof', alt: 'Single-row partner logo strip' },
  'logo-cloud': { group: 'proof', alt: 'Grid of partner logo tiles' },
  'logo-orbit': { group: 'proof', alt: 'Partner logos orbiting a central brand badge' },
  team: { group: 'proof', alt: 'Four team member portrait cards' },
  news: { group: 'proof', alt: 'Three news article cards' },
  cases: { group: 'proof', alt: 'Two case study cards with large result metrics' },
  certificates: { group: 'proof', alt: 'Certificates wall with four sealed documents' },
  faq: { group: 'proof', alt: 'FAQ accordion with expanded first answer' },
  'faq-tabs': { group: 'proof', alt: 'FAQ category tabs beside accordion' },
  'faq-search': { group: 'proof', alt: 'Searchable FAQ with query bar and results' },
  'faq-split': { group: 'proof', alt: 'FAQ accordion beside a contact card' },
  'global-offices': { group: 'proof', alt: 'Global office cards with live local clocks and open status' },
  'capability-radar': { group: 'proof', alt: 'Capability radar chart compared against an industry benchmark' },
  'esg-dashboard': { group: 'proof', alt: 'Sustainability dashboard with pillar tabs, progress ring and indicator bars' },

  // Conversion & utilities
  cta: { group: 'convert', alt: 'Centred call-to-action banner with two buttons' },
  'cta-split': { group: 'convert', alt: 'Split call-to-action panel with photo' },
  'inquiry-form': { group: 'convert', alt: 'Inquiry form with contact copy beside it' },
  'quote-wizard': { group: 'convert', alt: 'Multi-step quote wizard with option cards' },
  newsletter: { group: 'convert', alt: 'Newsletter signup card with email field' },
  'contact-actions': { group: 'convert', alt: 'Three quick contact action cards' },
  map: { group: 'convert', alt: 'Contact details beside a map with location pin' },
  'page-list': { group: 'convert', alt: 'Two-column grid of CMS page cards' },
  'language-cards': { group: 'convert', alt: 'English and Chinese language cards' },
  'cookie-consent': { group: 'convert', alt: 'Cookie consent bar floating over a page' },
  'sample-kit': { group: 'convert', alt: 'Sample kit builder with selectable samples and a kit summary tray' },
  'meeting-scheduler': { group: 'convert', alt: 'Meeting scheduler with date chips, time slots and a confirmation summary card' },
}

/** Adds admin grouping and 3:2 layout preview thumbnails to block definitions. */
export function withBlockPresentation(blocks: Block[]): Block[] {
  return blocks.map((block) => {
    const presentation = BLOCK_PRESENTATION[block.slug]
    if (!presentation) {
      throw new Error(`Missing block presentation metadata for "${block.slug}"`)
    }
    const admin = block.admin || {}
    return {
      ...block,
      admin: {
        ...admin,
        group: BLOCK_GROUPS[presentation.group],
        images: {
          ...admin.images,
          thumbnail: {
            url: `/block-previews/${block.slug}.svg`,
            alt: presentation.alt,
          },
        },
        components: {
          ...admin.components,
          // Blocks read their custom row header from `admin.components.Label`
          // (arrays use `RowLabel`); see renderField.js in @payloadcms/ui.
          Label: '/components/admin/BlockRowLabel#BlockRowLabel',
        },
      },
    }
  })
}
