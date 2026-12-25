import {
  ArrowRight,
  BadgeCheck,
  Check,
  Cog,
  Download,
  FileText,
  Film,
  Globe2,
  Linkedin,
  Mail,
  MessageCircle,
  Play,
  Phone,
  Plus,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  X,
  Truck,
  Zap,
} from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { AnimatedCounters } from '@/components/animated-counter'
import { BeforeAfter } from '@/components/before-after'
import { BlockInquiryForm } from '@/components/block-inquiry-form'
import { CaseGrid } from '@/components/case-grid'
import { CookieConsent } from '@/components/cookie-consent'
import { Countdown } from '@/components/countdown'
import { FaqSearch } from '@/components/faq-search'
import { FaqTabs } from '@/components/faq-tabs'
import { ImageAccordion } from '@/components/image-accordion'
import { PriceCalculator } from '@/components/price-calculator'
import { ProductTabsGrid } from '@/components/product-tabs-grid'
import { ProgressBars } from '@/components/progress-bars'
import { QuoteWizard } from '@/components/quote-wizard'
import { TestimonialCarousel } from '@/components/testimonial-carousel'
import { FeatureTabs } from '@/components/feature-tabs'
import { HeroCarousel, type CarouselSlide } from '@/components/hero-carousel'
import { ImageHotspots } from '@/components/image-hotspots'
import { CtaSplit } from '@/components/cta-split'
import { CapabilityRadar } from '@/components/capability-radar'
import { FaqSplit } from '@/components/faq-split'
import { FilterableGallery } from '@/components/filterable-gallery'
import { FinishLab } from '@/components/finish-lab'
import { FreightCompare } from '@/components/freight-compare'
import { GlobalOffices } from '@/components/global-offices'
import { LandedCost } from '@/components/landed-cost'
import { SampleKit } from '@/components/sample-kit'
import { TabbedHero } from '@/components/tabbed-hero'
import { FactoryTour } from '@/components/factory-tour'
import { ComplianceChecker } from '@/components/compliance-checker'
import { SailingSchedule } from '@/components/sailing-schedule'
import { EsgDashboard } from '@/components/esg-dashboard'
import { MeetingScheduler } from '@/components/meeting-scheduler'
import { FlipCards } from '@/components/flip-cards'
import { FlipWords } from '@/components/flip-words'
import { HorizontalShowcase } from '@/components/horizontal-showcase'
import { HorizontalTimeline } from '@/components/horizontal-timeline'
import { HoverRevealList } from '@/components/hover-reveal-list'
import { ImageMarquee } from '@/components/image-marquee'
import { IndustryCards } from '@/components/industry-cards'
import { LanguageCards } from '@/components/language-cards'
import { LogoOrbit } from '@/components/logo-orbit'
import { ParallaxDuo } from '@/components/parallax-duo'
import { PricingToggle } from '@/components/pricing-toggle'
import { QuoteParallax } from '@/components/quote-parallax'
import { SpecTable } from '@/components/spec-table'
import { StackingCards } from '@/components/stacking-cards'
import { StickyScroll } from '@/components/sticky-scroll'
import { TestimonialMarquee } from '@/components/testimonial-marquee'
import { TimelineVertical } from '@/components/timeline-vertical'
import { VerticalTabs } from '@/components/vertical-tabs'
import { VideoTestimonials } from '@/components/video-testimonials'
import { NewsletterBlock } from '@/components/newsletter-block'
import { Product360 } from '@/components/product-360'
import { ScrollReveal } from '@/components/scroll-reveal'
import { SpotlightCards } from '@/components/spotlight-cards'
import { VideoGallery } from '@/components/video-gallery'
import { ProductCard } from '@/components/product-card'
import { ProductCompare } from '@/components/product-compare'
import { ProductConfigurator } from '@/components/product-configurator'
import { ProductSpotlight } from '@/components/product-spotlight'
import { ContainerPlanner } from '@/components/container-planner'
import { IncotermsGuide } from '@/components/incoterms-guide'
import { QcDashboard } from '@/components/qc-dashboard'
import { TradeMarkets } from '@/components/trade-markets'
import { Button } from '@/components/ui/button'
import { RadialProcess } from '@/components/radial-process'
import { RevealImage } from '@/components/reveal-image'
import { ScrollHighlightText } from '@/components/scroll-highlight-text'
import { SectionHeading } from '@/components/section-heading'
import { fetchPayload, mediaUrl } from '@/lib/payload'
import {
  isMedia,
  pick,
  type Locale,
  type MediaItem,
  type Page,
  type PageBlock,
  type Product,
  type Testimonial,
} from '@/lib/types'

function field(block: PageBlock, name: string, locale: Locale): string {
  const key = `${name}${locale === 'zh' ? 'Zh' : 'En'}`
  return String(block[key] ?? '')
}

const featureIcons: Record<string, typeof Check> = {
  check: Check,
  shield: ShieldCheck,
  truck: Truck,
  cog: Cog,
  globe: Globe2,
}

const imageShapes: Record<string, string> = {
  rounded: 'shape-rounded',
  square: 'shape-square',
  squircle: 'shape-squircle',
  circle: 'shape-circle',
  arch: 'shape-arch',
  blob: 'shape-blob',
}

const imageRatios: Record<string, string> = {
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '3:4': 'aspect-[3/4]',
  '16:9': 'aspect-video',
}

const sizeColumns: Record<string, { image: string; text: string }> = {
  small: { image: 'lg:col-span-4', text: 'lg:col-span-8' },
  medium: { image: 'lg:col-span-6', text: 'lg:col-span-6' },
  large: { image: 'lg:col-span-7', text: 'lg:col-span-5' },
}

const alignClasses: Record<string, string> = {
  top: 'items-start',
  center: 'items-center',
  bottom: 'items-end',
}

const bentoIcons: Record<string, typeof Sparkles> = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  globe: Globe2,
  cog: Cog,
  chart: TrendingUp,
  bolt: Zap,
}

function videoEmbed(url: string): string {
  const youTubeId =
    url.match(/youtu\.be\/([\w-]+)/)?.[1] ||
    url.match(/youtube\.com\/watch\?v=([\w-]+)/)?.[1] ||
    url.match(/youtube\.com\/embed\/([\w-]+)/)?.[1]
  if (youTubeId) return `https://www.youtube-nocookie.com/embed/${youTubeId}`
  const vimeoId = url.match(/vimeo\.com\/(\d+)/)?.[1]
  if (vimeoId) return `https://player.vimeo.com/video/${vimeoId}`
  return url
}

export async function PageRenderer({
  blocks,
  locale,
  products,
}: {
  blocks: PageBlock[]
  locale: Locale
  products: Product[]
}) {
  // Pre-fetch CMS data only for the dynamic blocks present on this page.
  const needsPages = blocks.some((b) => b.blockType === 'page-list')
  const needsProducts = blocks.some(
    (b) => b.blockType === 'product-list' || b.blockType === 'product-compare',
  )
  const needsTestimonials = blocks.some((b) => b.blockType === 'testimonial-list')

  const [pageRes, productRes, testimonialRes] = await Promise.all([
    needsPages
      ? fetchPayload<{ docs: Page[] }>('pages', locale, { limit: 100, sort: 'sortOrder' }, { docs: [] })
      : Promise.resolve(null),
    needsProducts
      ? fetchPayload<{ docs: Product[] }>('products', locale, { limit: 100, depth: 2, sort: 'sortOrder' }, { docs: [] })
      : Promise.resolve(null),
    needsTestimonials
      ? fetchPayload<{ docs: Testimonial[] }>('testimonials', locale, { limit: 12, depth: 1, sort: 'sortOrder' }, { docs: [] })
      : Promise.resolve(null),
  ])
  const allPages = pageRes?.docs || []
  const allProducts = productRes?.docs || products
  const allTestimonials = testimonialRes?.docs || []

  return (
    <>
      {blocks.map((block, index) => {
        const key = block.id || String(index)

        if (block.blockType === 'hero') {
          return (
            <section key={key} className="relative overflow-hidden bg-navy text-white">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
              <div className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-teal/20 blur-[120px]" />
              <div className="container-shell relative py-20 lg:py-28">
                {field(block, 'eyebrow', locale) && (
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal">
                    <span className="h-px w-7 bg-teal" />
                    {field(block, 'eyebrow', locale)}
                  </div>
                )}
                <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                  {field(block, 'title', locale)}
                </h1>
                {field(block, 'subtitle', locale) && (
                  <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                    {field(block, 'subtitle', locale)}
                  </p>
                )}
                {field(block, 'buttonLabel', locale) && (
                  <Button asChild size="lg" className="mt-8 bg-teal text-white">
                    <Link href={field(block, 'buttonHref', locale) || '/contact'}>
                      {field(block, 'buttonLabel', locale)}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                )}
              </div>
            </section>
          )
        }

        if (block.blockType === 'hero-carousel') {
          const raw = (block.slides as PageBlock[] | undefined) || []
          const slides: CarouselSlide[] = raw.map((slide, i) => ({
            id: slide.id || String(i),
            eyebrow: field(slide, 'eyebrow', locale),
            title: field(slide, 'title', locale),
            subtitle: field(slide, 'subtitle', locale),
            image: isMedia(slide.image as MediaItem) ? mediaUrl(slide.image as MediaItem) : '',
            buttonLabel: field(slide, 'buttonLabel', locale),
            buttonHref: String(slide.buttonHref || '/contact'),
          }))
          return (
            <HeroCarousel
              key={key}
              slides={slides}
              autoplay={Boolean(block.autoplay)}
              interval={Number(block.interval) || 5}
            />
          )
        }

        if (block.blockType === 'image-hero') {
          const image = isMedia(block.image as MediaItem) ? mediaUrl(block.image as MediaItem) : ''
          const tall = block.height !== 'medium'
          return (
            <section
              key={key}
              className={`relative w-full overflow-hidden bg-navy ${tall ? 'h-[84vh] min-h-[620px]' : 'h-[64vh] min-h-[480px]'}`}
            >
              {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover animate-kenburns" />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-navy to-teal" />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              <div className="relative flex h-full items-center">
                <div className="container-shell">
                  <div className="max-w-3xl reveal-up">
                    {field(block, 'eyebrow', locale) && (
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                        {field(block, 'eyebrow', locale)}
                      </div>
                    )}
                    <h1 className="mt-7 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
                      {field(block, 'title', locale)}
                    </h1>
                    {field(block, 'subtitle', locale) && (
                      <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                        {field(block, 'subtitle', locale)}
                      </p>
                    )}
                    {field(block, 'buttonLabel', locale) && (
                      <Button asChild size="lg" className="mt-9 bg-white text-navy hover:bg-slate-100">
                        <Link href={String(block.buttonHref || '/contact')}>
                          {field(block, 'buttonLabel', locale)}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'video-hero') {
          const poster = isMedia(block.poster as MediaItem) ? mediaUrl(block.poster as MediaItem) : ''
          const rawUrl = String(block.url || block.videoUrl || '')
          const embed = videoEmbed(rawUrl)
          const isIframe = embed.startsWith('http')
          const youtubeId = rawUrl.match(/youtu\.be\/([\w-]+)/)?.[1] || rawUrl.match(/v=([\w-]+)/)?.[1]
          const separator = embed.includes('?') ? '&' : '?'
          const backgroundSrc = isIframe
            ? `${embed}${separator}autoplay=1&mute=1&loop=1&controls=0&playsinline=1&modestbranding=1${youtubeId ? `&playlist=${youtubeId}` : ''}`
            : ''
          const overlay = Number(block.overlay) || 60
          return (
            <section key={key} className="relative h-[84vh] min-h-[620px] w-full overflow-hidden bg-navy">
              {poster ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-navy to-teal" />
              )}
              {backgroundSrc ? (
                <iframe
                  src={backgroundSrc}
                  title="Background video"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
                />
              ) : isIframe ? null : (
                <video
                  src={rawUrl}
                  poster={poster || undefined}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-navy" style={{ opacity: overlay / 100 }} />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
              <div className="relative flex h-full items-center">
                <div className="container-shell">
                  <div className="max-w-3xl reveal-up">
                    {field(block, 'eyebrow', locale) && (
                      <div className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal backdrop-blur">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
                        </span>
                        {field(block, 'eyebrow', locale)}
                      </div>
                    )}
                    <h1 className="mt-7 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
                      {field(block, 'title', locale)}
                    </h1>
                    {field(block, 'subtitle', locale) && (
                      <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                        {field(block, 'subtitle', locale)}
                      </p>
                    )}
                    {field(block, 'buttonLabel', locale) && (
                      <Button asChild size="lg" className="mt-9 bg-teal text-white">
                        <Link href={String(block.buttonHref || '/contact')}>
                          {field(block, 'buttonLabel', locale)}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'media-text') {
          const rows = (block.rows as PageBlock[] | undefined) || []
          return (
            <div key={key}>
              {rows.map((row, i) => {
                const image = isMedia(row.image as MediaItem) ? mediaUrl(row.image as MediaItem) : ''
                const layout = String(row.layout || 'image-left')
                const shape = imageShapes[String(row.shape || 'rounded')] || 'shape-rounded'
                const ratio = imageRatios[String(row.ratio || '4:3')] || 'aspect-[4/3]'
                const columns = sizeColumns[String(row.size || 'medium')] || sizeColumns.medium
                const align = alignClasses[String(row.align || 'center')] || 'items-center'
                const dark = row.background === 'dark'
                const soft = row.background === 'soft'
                const points = (row.points as PageBlock[] | undefined) || []
                const horizontal = layout === 'image-left' || layout === 'image-right'
                const imageFirst = layout === 'image-left' || layout === 'image-top'
                const overlay = layout === 'overlay'

                const media = (
                  <div
                    className={`relative overflow-hidden ${shape} ${ratio} ${
                      horizontal ? `col-span-full ${columns.image}` : 'w-full'
                    } ${dark ? 'ring-1 ring-white/10' : 'ring-1 ring-slate-200/60'}`}
                  >
                    {image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={image} alt={field(row, 'heading', locale)} className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-navy to-teal" />
                    )}
                  </div>
                )

                const copy = (
                  <div className={horizontal ? `col-span-full ${columns.text}` : ''}>
                    {field(row, 'eyebrow', locale) && (
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal">
                        <span className="h-px w-6 bg-teal" />
                        {field(row, 'eyebrow', locale)}
                      </div>
                    )}
                    <h2
                      className={`mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
                        dark || overlay ? 'text-white' : 'text-navy'
                      }`}
                    >
                      {field(row, 'heading', locale)}
                    </h2>
                    <p
                      className={`mt-5 text-base leading-[1.85] ${dark || overlay ? 'text-slate-300' : 'text-muted-foreground'}`}
                    >
                      {field(row, 'body', locale)}
                    </p>
                    {points.length > 0 && (
                      <ul className="mt-6 space-y-3">
                        {points.map((point, p) => (
                          <li
                            key={p}
                            className={`flex items-start gap-2.5 text-sm ${dark || overlay ? 'text-slate-200' : 'text-slate-700'}`}
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                              <Check className="h-3 w-3" />
                            </span>
                            {field(point, 'text', locale)}
                          </li>
                        ))}
                      </ul>
                    )}
                    {field(row, 'buttonLabel', locale) && (
                      <Button asChild size="lg" className={`mt-8 ${dark || overlay ? 'bg-teal text-white' : ''}`}>
                        <Link href={String(row.buttonHref || '/contact')}>
                          {field(row, 'buttonLabel', locale)}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                )

                if (overlay) {
                  return (
                    <section key={i} className="relative flex min-h-[70vh] items-center overflow-hidden bg-navy">
                      {image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                      ) : null}
                      <div className="absolute inset-0 bg-navy/70" />
                      <div className="container-shell relative py-20">{copy}</div>
                    </section>
                  )
                }

                return (
                  <section
                    key={i}
                    className={`${dark ? 'bg-navy' : soft ? 'bg-slate-50' : 'bg-white'} ${i > 0 ? 'border-t border-slate-100/10' : ''}`}
                  >
                    <div className="container-shell py-16 lg:py-24">
                      {horizontal ? (
                        <div className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16 ${align}`}>
                          {imageFirst ? (
                            <>
                              {media}
                              {copy}
                            </>
                          ) : (
                            <>
                              {copy}
                              {media}
                            </>
                          )}
                        </div>
                      ) : (
                        <div
                          className={`flex max-w-5xl flex-col gap-10 ${layout === 'image-bottom' ? 'flex-col-reverse' : ''}`}
                        >
                          {media}
                          {copy}
                        </div>
                      )}
                    </div>
                  </section>
                )
              })}
            </div>
          )
        }

        if (block.blockType === 'text-marquee') {
          const text = field(block, 'text', locale)
          const duration = block.speed === 'slow' ? '45s' : block.speed === 'fast' ? '18s' : '30s'
          const outline = block.style !== 'solid'
          return (
            <section key={key} className="overflow-hidden border-y border-slate-100 bg-slate-50 py-10">
              <div className="flex w-max animate-marquee items-center gap-8" style={{ animationDuration: duration }}>
                {[0, 1, 2, 3].map((copy) => (
                  <span
                    key={copy}
                    className={`whitespace-nowrap text-4xl font-black uppercase tracking-tight sm:text-6xl ${
                      outline ? 'text-transparent [-webkit-text-stroke:1px_#0d9488]' : 'text-navy/10'
                    }`}
                  >
                    {text}
                    <span className="mx-8 text-teal">✦</span>
                  </span>
                ))}
              </div>
            </section>
          )
        }

        if (block.blockType === 'feature-tabs') {
          const raw = (block.items as PageBlock[] | undefined) || []
          const items = raw.map((item, i) => ({
            id: item.id || String(i),
            tab: field(item, 'tab', locale),
            heading: field(item, 'heading', locale),
            body: field(item, 'body', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '功能亮点' : 'FEATURES'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12">
                  <FeatureTabs items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'before-after') {
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '效果对比' : 'BEFORE / AFTER'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mx-auto mt-12 max-w-4xl">
                  <BeforeAfter
                    before={isMedia(block.beforeImage as MediaItem) ? mediaUrl(block.beforeImage as MediaItem) : ''}
                    after={isMedia(block.afterImage as MediaItem) ? mediaUrl(block.afterImage as MediaItem) : ''}
                    beforeLabel={field(block, 'beforeLabel', locale)}
                    afterLabel={field(block, 'afterLabel', locale)}
                  />
                  <p className="mt-4 text-center text-xs text-muted-foreground">
                    {locale === 'zh' ? '拖动滑块查看对比' : 'Drag the slider to compare'}
                  </p>
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'counters') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            value: Number(item.value) || 0,
            suffix: String(item.suffix || ''),
            label: field(item, 'label', locale),
          }))
          return (
            <section key={key} className="section-pad relative overflow-hidden bg-gradient-to-r from-navy to-teal text-white">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
              <div className="container-shell relative">
                {field(block, 'heading', locale) && (
                  <h2 className="text-center text-2xl font-extrabold sm:text-3xl">
                    {field(block, 'heading', locale)}
                  </h2>
                )}
                <div className="mt-10">
                  <AnimatedCounters items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'news') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '新闻资讯' : 'INSIGHTS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, i) => {
                    const image = isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : ''
                    return (
                      <Link
                        key={i}
                        href={String(item.href || '#')}
                        className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-teal/40 hover:shadow-xl"
                      >
                        <div className="product-frame aspect-[16/10]">
                          {image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={image} alt="" className="h-full w-full" loading="lazy" />
                          ) : (
                            <div className="h-full w-full bg-gradient-to-br from-navy to-teal" />
                          )}
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-3 text-xs">
                            <span className="font-bold uppercase tracking-wider text-teal">
                              {field(item, 'category', locale)}
                            </span>
                            {Boolean(item.date) && <span className="text-muted-foreground">{String(item.date)}</span>}
                          </div>
                          <h3 className="mt-3 text-lg font-bold leading-snug text-navy transition-colors group-hover:text-teal">
                            {field(item, 'title', locale)}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                            {field(item, 'excerpt', locale)}
                          </p>
                          <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-teal">
                            {locale === 'zh' ? '阅读全文' : 'Read more'}
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'hotspots') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            x: Number(item.x) || 0,
            y: Number(item.y) || 0,
            label: field(item, 'label', locale),
            description: field(item, 'description', locale),
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '产品细节' : 'PRODUCT DETAILS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mx-auto mt-12 max-w-4xl">
                  <ImageHotspots
                    image={isMedia(block.image as MediaItem) ? mediaUrl(block.image as MediaItem) : ''}
                    items={items}
                  />
                  <p className="mt-4 text-center text-xs text-muted-foreground">
                    {locale === 'zh' ? '点击圆点查看产品细节' : 'Click the dots to explore product details'}
                  </p>
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'map') {
          const embed = String(block.embedUrl || 'https://www.openstreetmap.org/export/embed.html?bbox=113.85%2C22.50%2C114.20%2C22.70&layer=mapnik')
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
                <div>
                  <SectionHeading
                    label={locale === 'zh' ? '到访我们' : 'VISIT US'}
                    title={field(block, 'heading', locale)}
                  />
                  <div className="mt-8 space-y-5">
                    {field(block, 'address', locale) && (
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-teal">
                          {locale === 'zh' ? '地址' : 'Address'}
                        </p>
                        <p className="mt-1 text-sm text-slate-700">{field(block, 'address', locale)}</p>
                      </div>
                    )}
                    {Boolean(block.phone) && (
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-teal">
                          {locale === 'zh' ? '电话' : 'Phone'}
                        </p>
                        <a href={`tel:${String(block.phone).replace(/\s/g, '')}`} className="mt-1 block py-1.5 text-sm font-semibold text-navy hover:text-teal">
                          {String(block.phone)}
                        </a>
                      </div>
                    )}
                    {Boolean(block.email) && (
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-teal">
                          {locale === 'zh' ? '邮箱' : 'Email'}
                        </p>
                        <a href={`mailto:${String(block.email)}`} className="mt-1 block break-all py-1.5 text-sm font-semibold text-navy hover:text-teal">
                          {String(block.email)}
                        </a>
                      </div>
                    )}
                    {field(block, 'hours', locale) && (
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-teal">
                          {locale === 'zh' ? '工作时间' : 'Business hours'}
                        </p>
                        <p className="mt-1 text-sm text-slate-700">{field(block, 'hours', locale)}</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-navy/10">
                  <iframe
                    src={embed}
                    title="Location map"
                    className="h-[420px] w-full rounded-2xl"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'announcement') {
          const bg =
            block.style === 'navy'
              ? 'bg-navy'
              : block.style === 'gradient'
                ? 'bg-gradient-to-r from-navy to-teal'
                : 'bg-teal'
          return (
            <div key={key} className={`${bg} text-white`}>
              <div className="container-shell flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-3 text-center text-sm">
                <span className="font-medium">{field(block, 'text', locale)}</span>
                {field(block, 'linkLabel', locale) && (
                  <Link href={String(block.href || '/contact')} className="font-bold underline underline-offset-4 hover:text-white/80">
                    {field(block, 'linkLabel', locale)} →
                  </Link>
                )}
              </div>
            </div>
          )
        }

        if (block.blockType === 'countdown') {
          return (
            <section key={key} className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
              {isMedia(block.image as MediaItem) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={mediaUrl(block.image as MediaItem)}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-10"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
              <div className="container-shell relative text-center">
                {field(block, 'eyebrow', locale) && (
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-teal">
                    {field(block, 'eyebrow', locale)}
                  </p>
                )}
                <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
                  {field(block, 'title', locale)}
                </h2>
                {field(block, 'subtitle', locale) && (
                  <p className="mx-auto mt-5 max-w-2xl text-base text-slate-300">{field(block, 'subtitle', locale)}</p>
                )}
                <div className="mt-10 flex justify-center">
                  <Countdown target={String(block.date || '2027-01-01T00:00:00Z')} />
                </div>
                {field(block, 'buttonLabel', locale) && (
                  <Button asChild size="lg" className="mt-10 bg-teal text-white">
                    <Link href={String(block.buttonHref || '/contact')}>
                      {field(block, 'buttonLabel', locale)}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                )}
              </div>
            </section>
          )
        }

        if (block.blockType === 'cases') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            title: field(item, 'title', locale),
            client: String(item.client || ''),
            category: field(item, 'category', locale),
            summary: field(item, 'summary', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
            href: String(item.href || '#'),
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '客户案例' : 'CASE STUDIES'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-10">
                  <CaseGrid items={items} allLabel={locale === 'zh' ? '全部案例' : 'All cases'} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'downloads') {
          const items = (block.items as PageBlock[] | undefined) || []
          const icons: Record<string, typeof FileText> = {
            file: FileText,
            catalog: FileText,
            certificate: BadgeCheck,
            video: Film,
          }
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '资料下载' : 'RESOURCES'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, i) => {
                    const Icon = icons[String(item.icon || 'file')] || FileText
                    return (
                      <a
                        key={i}
                        href={String(item.fileUrl || '#')}
                        download
                        className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-base font-bold text-navy transition-colors group-hover:text-teal">
                            {field(item, 'title', locale)}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                            {field(item, 'description', locale)}
                          </p>
                          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-teal">
                            <Download className="h-3.5 w-3.5" />
                            {String(item.fileName || 'Download')}
                          </span>
                        </div>
                      </a>
                    )
                  })}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'comparison') {
          const plans = (block.plans as PageBlock[] | undefined) || []
          const features = (block.features as PageBlock[] | undefined) || []
          const renderValue = (raw: unknown) => {
            const value = String(raw || '').trim()
            if (/^(✓|yes|true|支持|有)$/i.test(value)) {
              return <Check className="mx-auto h-5 w-5 text-teal" />
            }
            if (/^(✗|no|false|不支持|无)$/i.test(value)) {
              return <X className="mx-auto h-5 w-5 text-slate-300" />
            }
            return <span className="text-sm font-medium text-slate-700">{value || '—'}</span>
          }
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '方案对比' : 'COMPARE'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12 overflow-x-auto rounded-2xl border border-slate-200/80">
                  <table className="w-full min-w-[560px] border-collapse text-center">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="sticky left-0 z-10 w-1/4 border-r border-slate-100 bg-slate-50 p-5 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          {locale === 'zh' ? '功能' : 'Feature'}
                        </th>
                        {plans.map((plan, i) => (
                          <th
                            key={i}
                            className={`p-5 text-sm font-bold ${plan.featured ? 'bg-teal text-white' : 'text-navy'}`}
                          >
                            {field(plan, 'name', locale)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {features.map((feature, i) => (
                        <tr key={i} className="border-t border-slate-100">
                          <td className="sticky left-0 z-10 border-r border-slate-100 bg-white p-5 text-left text-sm font-medium text-navy">
                            {field(feature, 'label', locale)}
                          </td>
                          {plans.map((_, p) => (
                            <td key={p} className="p-5">
                              {renderValue(feature[`value${p + 1}`])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs font-medium text-slate-500 sm:hidden">
                  {locale === 'zh' ? '左右滑动查看全部方案 →' : 'Swipe sideways to compare all plans →'}
                </p>
              </div>
            </section>
          )
        }

        if (block.blockType === 'inquiry-form') {
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <div>
                  <SectionHeading
                    label={locale === 'zh' ? '索取报价' : 'GET A QUOTE'}
                    title={field(block, 'heading', locale)}
                    description={field(block, 'subheading', locale)}
                  />
                  <div className="mt-9 rounded-2xl border border-teal/20 bg-teal-50/60 p-6">
                    <p className="text-base font-bold text-navy">{field(block, 'sideTitle', locale)}</p>
                    {field(block, 'sideText', locale) && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {field(block, 'sideText', locale)}
                      </p>
                    )}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-navy/5 sm:p-8">
                  <BlockInquiryForm
                    labels={{
                      nameLabel: field(block, 'nameLabel', locale),
                      emailLabel: field(block, 'emailLabel', locale),
                      messageLabel: field(block, 'messageLabel', locale),
                      submitLabel: field(block, 'submitLabel', locale),
                      successTitle: locale === 'zh' ? '谢谢您！' : 'Thank you!',
                      successText: locale === 'zh' ? '我们已收到您的询盘，会尽快回复。' : 'We have received your enquiry and will reply shortly.',
                      errorText: locale === 'zh' ? '提交失败，请重试。' : 'Something went wrong. Please try again.',
                    }}
                  />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'logo-cloud') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '合作伙伴' : 'PARTNERS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                  {items.map((item, i) => {
                    const image = isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : ''
                    return (
                      <div
                        key={i}
                        className="flex h-24 items-center justify-center gap-2 rounded-2xl border border-slate-200/70 bg-white px-4 text-sm font-bold text-slate-500 transition-all duration-300 hover:border-teal/40 hover:shadow-lg"
                      >
                        {image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={image} alt="" className="max-h-10 max-w-[80px] object-contain" />
                        ) : null}
                        <span>{String(item.name ?? '')}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'collage') {
          const images = ((block.images as unknown[] | undefined) || [])
            .map((img) => (isMedia(img as MediaItem) ? mediaUrl(img as MediaItem) : ''))
            .filter(Boolean)
          return (
            <section key={key} className="section-pad overflow-hidden bg-slate-50">
              <div className="container-shell grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                  {field(block, 'eyebrow', locale) && (
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal">
                      <span className="h-px w-6 bg-teal" />
                      {field(block, 'eyebrow', locale)}
                    </div>
                  )}
                  <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-5xl">
                    {field(block, 'title', locale)}
                  </h2>
                  {field(block, 'subtitle', locale) && (
                    <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                      {field(block, 'subtitle', locale)}
                    </p>
                  )}
                  {field(block, 'buttonLabel', locale) && (
                    <Button asChild size="lg" className="mt-8">
                      <Link href={String(block.buttonHref || '/products')}>
                        {field(block, 'buttonLabel', locale)}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3 lg:col-span-7">
                  {images.slice(0, 5).map((src, i) => (
                    <div
                      key={i}
                      className={`product-frame ${i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt="" className="h-full w-full" loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'masonry') {
          const items = (block.items as PageBlock[] | undefined) || []
          const columns = String(block.columns || '3')
          const columnClass = columns === '2' ? 'columns-2' : columns === '4' ? 'columns-2 lg:columns-4' : 'columns-2 lg:columns-3'
          const aspectClasses = ['aspect-[4/3]', 'aspect-[3/4]', 'aspect-square', 'aspect-[4/3]', 'aspect-[3/4]', 'aspect-square']
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '作品展示' : 'GALLERY'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className={`mt-12 ${columnClass} gap-4`}>
                  {items.map((item, i) => {
                    const image = isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : ''
                    return (
                      <a
                        key={i}
                        href={String(item.href || '#')}
                        className="group mb-4 block break-inside-avoid overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 shadow-sm transition-all duration-300 hover:shadow-xl"
                      >
                        <div className={`product-frame ${aspectClasses[i % aspectClasses.length]}`}>
                          {image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={image} alt="" className="h-full w-full" loading="lazy" />
                          ) : null}
                          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/70 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                            <span className="text-sm font-bold text-white">
                              {field(item, 'title', locale)}
                            </span>
                          </div>
                        </div>
                        <div className="p-4">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-teal">
                            {field(item, 'category', locale)}
                          </p>
                          <p className="mt-1 text-sm font-bold text-navy">{field(item, 'title', locale)}</p>
                        </div>
                      </a>
                    )
                  })}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'testimonial-carousel') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            quote: field(item, 'quote', locale),
            author: String(item.author || ''),
            role: field(item, 'role', locale),
            company: String(item.company || ''),
            avatar: isMedia(item.avatar as MediaItem) ? mediaUrl(item.avatar as MediaItem) : '',
          }))
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '客户心声' : 'TESTIMONIALS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-12">
                  <TestimonialCarousel
                    items={items}
                    autoplay={Boolean(block.autoplay)}
                    interval={Number(block.interval) || 6}
                  />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'faq-tabs') {
          const groups = ((block.groups as PageBlock[] | undefined) || []).map((group, i) => ({
            id: group.id || String(i),
            name: field(group, 'name', locale),
            items: ((group.items as PageBlock[] | undefined) || []).map((item, j) => ({
              id: item.id || String(j),
              question: field(item, 'question', locale),
              answer: field(item, 'answer', locale),
            })),
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell max-w-4xl">
                <SectionHeading
                  label={locale === 'zh' ? '常见问题' : 'FAQ'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-10">
                  <FaqTabs groups={groups} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'calculator') {
          const products = ((block.products as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            name: field(item, 'name', locale),
            price: Number(item.price) || 0,
          }))
          const tiers = ((block.tiers as PageBlock[] | undefined) || []).map((tier) => ({
            minQty: Number(tier.minQty) || 0,
            discount: Number(tier.discount) || 0,
          }))
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
                <div>
                  <SectionHeading
                    label={locale === 'zh' ? '价格估算' : 'ESTIMATE'}
                    title={field(block, 'heading', locale)}
                    description={field(block, 'subheading', locale)}
                  />
                  {field(block, 'note', locale) && (
                    <p className="mt-6 rounded-xl border border-teal/20 bg-teal-50/60 p-4 text-sm text-slate-600">
                      {field(block, 'note', locale)}
                    </p>
                  )}
                </div>
                {products.length > 0 && (
                  <PriceCalculator
                    products={products}
                    currency={String(block.currency || '$')}
                    tiers={tiers}
                    note={field(block, 'subheading', locale)}
                    labels={{
                      product: locale === 'zh' ? '选择产品' : 'Select product',
                      quantity: locale === 'zh' ? '数量' : 'Quantity',
                      subtotal: locale === 'zh' ? '小计' : 'Subtotal',
                      discount: locale === 'zh' ? '批量折扣' : 'Volume discount',
                      total: locale === 'zh' ? '预估总价' : 'Estimated total',
                      button: locale === 'zh' ? '获取正式报价' : 'Get a formal quote',
                    }}
                  />
                )}
              </div>
            </section>
          )
        }

        if (block.blockType === 'progress') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            label: field(item, 'label', locale),
            value: Math.min(100, Math.max(0, Number(item.value) || 0)),
            suffix: String(item.suffix || '%'),
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
                <div>
                  <SectionHeading
                    label={locale === 'zh' ? '能力指标' : 'CAPABILITY'}
                    title={field(block, 'heading', locale)}
                    description={field(block, 'subheading', locale)}
                  />
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm">
                  <ProgressBars items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'cookie-consent') {
          return (
            <CookieConsent
              key={key}
              title={field(block, 'title', locale)}
              text={field(block, 'text', locale)}
              acceptLabel={field(block, 'acceptLabel', locale)}
              declineLabel={field(block, 'declineLabel', locale)}
              linkLabel={field(block, 'linkLabel', locale)}
              href={String(block.href || '/contact')}
            />
          )
        }

        if (block.blockType === 'sample-kit') {
          const samples = ((block.samples as PageBlock[] | undefined) || []).map((sample) => ({
            id: sample.id,
            name: field(sample, 'name', locale),
            sku: String(sample.sku || ''),
            category: field(sample, 'category', locale),
            finish: field(sample, 'finish', locale),
            description: field(sample, 'description', locale),
            weight: Number(sample.weight) || 0,
            leadDays: Number(sample.leadDays) || 0,
            icon: String(sample.icon || 'package'),
            tone: String(sample.tone || 'teal'),
            featured: Boolean(sample.featured),
          }))
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <SampleKit
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              kitLabel={field(block, 'kitLabel', locale)}
              kitHint={field(block, 'kitHint', locale)}
              samplesLabel={field(block, 'samplesLabel', locale)}
              samplesUnit={field(block, 'samplesUnit', locale)}
              piecesLabel={field(block, 'piecesLabel', locale)}
              weightLabel={field(block, 'weightLabel', locale)}
              weightUnit={String(block.weightUnit || 'kg')}
              leadLabel={field(block, 'leadLabel', locale)}
              leadDaysUnit={field(block, 'leadDaysUnit', locale)}
              emptyTitle={field(block, 'emptyTitle', locale)}
              emptyText={field(block, 'emptyText', locale)}
              featuredLabel={field(block, 'featuredLabel', locale)}
              maxSamples={Number(block.maxSamples) || 3}
              maxQty={Number(block.maxQty) || 5}
              samples={samples}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'tabbed-hero') {
          const highlights = ((block.highlights as PageBlock[] | undefined) || [])
            .map((item) => ({
              id: item.id,
              text: field(item, 'text', locale),
              icon: String(item.icon || 'check'),
            }))
            .filter((item) => item.text)
          const tabs = ((block.tabs as PageBlock[] | undefined) || [])
            .map((tab) => ({
              id: tab.id,
              label: field(tab, 'label', locale),
              kicker: field(tab, 'kicker', locale),
              title: field(tab, 'title', locale),
              description: field(tab, 'description', locale),
              image: isMedia(tab.image as MediaItem) ? mediaUrl(tab.image as MediaItem) : '',
              statValue: String(tab.statValue || ''),
              statLabel: field(tab, 'statLabel', locale),
              stat2Value: String(tab.stat2Value || ''),
              stat2Label: field(tab, 'stat2Label', locale),
              linkLabel: field(tab, 'linkLabel', locale),
              linkHref: String(tab.linkHref || ''),
            }))
            .filter((tab) => tab.title || tab.label)
          return (
            <TabbedHero
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              autoRotate={Boolean(block.autoRotate)}
              interval={Number(block.interval) || 6}
              highlights={highlights}
              tabs={tabs}
              secondaryLabel={field(block, 'secondaryLabel', locale)}
              secondaryHref={String(block.secondaryHref || '')}
            />
          )
        }

        if (block.blockType === 'factory-tour') {
          const scenes = ((block.scenes as PageBlock[] | undefined) || [])
            .map((scene) => ({
              id: scene.id,
              name: field(scene, 'name', locale),
              caption: field(scene, 'caption', locale),
              image: isMedia(scene.image as MediaItem) ? mediaUrl(scene.image as MediaItem) : '',
              hotspots: ((scene.hotspots as PageBlock[] | undefined) || []).map((hotspot) => ({
                id: hotspot.id,
                x: Number(hotspot.x) || 0,
                y: Number(hotspot.y) || 0,
                label: field(hotspot, 'label', locale),
                detail: field(hotspot, 'detail', locale),
                statValue: String(hotspot.statValue || ''),
                statLabel: field(hotspot, 'statLabel', locale),
              })),
            }))
            .filter((scene) => scene.name || scene.image)
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <FactoryTour
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              tourLabel={field(block, 'tourLabel', locale)}
              sceneLabel={field(block, 'sceneLabel', locale)}
              hotspotHint={field(block, 'hotspotHint', locale)}
              detailLabel={field(block, 'detailLabel', locale)}
              scenes={scenes}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'compliance-checker') {
          const markets = ((block.markets as PageBlock[] | undefined) || [])
            .map((market) => ({
              id: market.id,
              code: String(market.code || ''),
              name: field(market, 'name', locale),
              summary: field(market, 'summary', locale),
              tariff: (locale === 'zh' && String(market.tariffZh || '')) || String(market.tariff || ''),
              clearance: (locale === 'zh' && String(market.clearanceZh || '')) || String(market.clearance || ''),
              labeling: field(market, 'labeling', locale),
              documents: ((market.documents as PageBlock[] | undefined) || [])
                .map((document) => ({
                  id: document.id,
                  doc: field(document, 'doc', locale),
                }))
                .filter((document) => document.doc),
              certifications: ((market.certifications as PageBlock[] | undefined) || [])
                .map((certification) => ({
                  id: certification.id,
                  name: field(certification, 'name', locale),
                  note: field(certification, 'note', locale),
                }))
                .filter((certification) => certification.name),
            }))
            .filter((market) => market.name || market.code)
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <ComplianceChecker
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              marketLabel={field(block, 'marketLabel', locale)}
              documentsLabel={field(block, 'documentsLabel', locale)}
              certsLabel={field(block, 'certsLabel', locale)}
              labelingLabel={field(block, 'labelingLabel', locale)}
              tariffLabel={field(block, 'tariffLabel', locale)}
              clearanceLabel={field(block, 'clearanceLabel', locale)}
              markets={markets}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'sailing-schedule') {
          const routes = ((block.routes as PageBlock[] | undefined) || [])
            .map((route) => ({
              id: route.id,
              code: String(route.code || ''),
              origin: field(route, 'origin', locale),
              destination: field(route, 'destination', locale),
              sailings: ((route.sailings as PageBlock[] | undefined) || []).map((sailing) => ({
                id: sailing.id,
                week: String(sailing.week || ''),
                weekZh: String(sailing.weekZh || ''),
                vessel: String(sailing.vessel || ''),
                voyage: String(sailing.voyage || ''),
                etd: String(sailing.etd || ''),
                eta: String(sailing.eta || ''),
                cutoff: String(sailing.cutoff || ''),
                transitDays: String(sailing.transitDays || ''),
                status: String(sailing.status || 'open'),
                note: field(sailing, 'note', locale),
              })),
            }))
            .filter((route) => route.origin || route.destination)
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <SailingSchedule
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              laneLabel={field(block, 'laneLabel', locale)}
              weekLabel={field(block, 'weekLabel', locale)}
              vesselLabel={field(block, 'vesselLabel', locale)}
              departureLabel={field(block, 'departureLabel', locale)}
              arrivalLabel={field(block, 'arrivalLabel', locale)}
              cutoffLabel={field(block, 'cutoffLabel', locale)}
              transitLabel={field(block, 'transitLabel', locale)}
              openLabel={field(block, 'openLabel', locale)}
              limitedLabel={field(block, 'limitedLabel', locale)}
              waitlistLabel={field(block, 'waitlistLabel', locale)}
              selectedLabel={field(block, 'selectedLabel', locale)}
              routes={routes}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'esg-dashboard') {
          const pillars = ((block.pillars as PageBlock[] | undefined) || [])
            .map((pillar) => ({
              id: pillar.id,
              name: field(pillar, 'name', locale),
              icon: String(pillar.icon || 'leaf'),
              value: String(pillar.value || ''),
              target: (locale === 'zh' && String(pillar.targetZh || '')) || String(pillar.target || ''),
              progress: Number(pillar.progress) || 0,
              targetLabel: field(pillar, 'targetLabel', locale),
              headline: field(pillar, 'headline', locale),
              summary: field(pillar, 'summary', locale),
              metrics: ((pillar.metrics as PageBlock[] | undefined) || []).map((metric) => {
                const rawTarget = metric.targetPercent
                const parsedTarget = Number(rawTarget)
                const hasTarget =
                  rawTarget !== null &&
                  rawTarget !== undefined &&
                  rawTarget !== '' &&
                  Number.isFinite(parsedTarget)
                return {
                  id: metric.id,
                  label: field(metric, 'label', locale),
                  value: String(metric.value || ''),
                  percent: Number(metric.percent) || 0,
                  targetPercent: hasTarget ? parsedTarget : null,
                  note: field(metric, 'note', locale),
                }
              }),
              actions: ((pillar.actions as PageBlock[] | undefined) || []).map((action) => ({
                id: action.id,
                title: field(action, 'title', locale),
                description: field(action, 'description', locale),
                icon: String(action.icon || 'leaf'),
              })),
            }))
            .filter((pillar) => pillar.name || pillar.value)
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <EsgDashboard
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              progressLabel={field(block, 'progressLabel', locale)}
              metricsLabel={field(block, 'metricsLabel', locale)}
              actionsLabel={field(block, 'actionsLabel', locale)}
              pillars={pillars}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'meeting-scheduler') {
          const durations = ((block.durations as PageBlock[] | undefined) || []).map((duration) => ({
            id: duration.id,
            minutes: Number(duration.minutes) || 30,
            label: field(duration, 'label', locale),
          }))
          const timezones = ((block.timezones as PageBlock[] | undefined) || [])
            .map((timezone) => ({
              id: timezone.id,
              label: field(timezone, 'label', locale),
              value: String(timezone.value || ''),
            }))
            .filter((timezone) => timezone.value)
          const slots = ((block.slots as PageBlock[] | undefined) || [])
            .map((slot) => ({
              id: slot.id,
              time: String(slot.time || ''),
              note: field(slot, 'note', locale),
              available: slot.available !== false,
            }))
            .filter((slot) => slot.time)
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <MeetingScheduler
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              hostName={field(block, 'hostName', locale)}
              hostRole={field(block, 'hostRole', locale)}
              hostNote={field(block, 'hostNote', locale)}
              dateLabel={field(block, 'dateLabel', locale)}
              timeLabel={field(block, 'timeLabel', locale)}
              timezoneLabel={field(block, 'timezoneLabel', locale)}
              durationLabel={field(block, 'durationLabel', locale)}
              summaryLabel={field(block, 'summaryLabel', locale)}
              durationUnit={field(block, 'durationUnit', locale)}
              daysToShow={Number(block.daysToShow) || 5}
              durations={durations}
              timezones={timezones}
              slots={slots}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'newsletter') {
          const style = String(block.style || 'light')
          const bg = style === 'dark' ? 'bg-navy' : style === 'gradient' ? 'bg-gradient-to-r from-navy to-teal' : 'bg-slate-50'
          return (
            <section key={key} className={`section-pad ${bg}`}>
              <div className="container-shell grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
                <div>
                  <h2 className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${style === 'light' ? 'text-navy' : 'text-white'}`}>
                    {field(block, 'heading', locale)}
                  </h2>
                  <p className={`mt-4 text-sm leading-relaxed ${style === 'light' ? 'text-muted-foreground' : 'text-slate-300'}`}>
                    {field(block, 'subheading', locale)}
                  </p>
                </div>
                <NewsletterBlock
                  placeholder={field(block, 'placeholder', locale)}
                  buttonLabel={field(block, 'buttonLabel', locale)}
                  success={field(block, 'success', locale)}
                />
              </div>
            </section>
          )
        }

        if (block.blockType === 'product-360') {
          const images = ((block.images as unknown[] | undefined) || [])
            .map((img) => (isMedia(img as MediaItem) ? mediaUrl(img as MediaItem) : ''))
            .filter(Boolean)
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
                <div>
                  <SectionHeading
                    label={locale === 'zh' ? '360° 查看' : '360° VIEW'}
                    title={field(block, 'heading', locale)}
                    description={field(block, 'subheading', locale)}
                  />
                </div>
                {images.length > 0 && (
                  <Product360 images={images} hint={field(block, 'hint', locale)} />
                )}
              </div>
            </section>
          )
        }

        if (block.blockType === 'certificates') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '资质认证' : 'CERTIFICATIONS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((item, i) => {
                    const image = isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : ''
                    return (
                      <div
                        key={i}
                        className="group rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl"
                      >
                        <div className="mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-teal/5 p-3">
                          {image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={image} alt="" className="h-full w-full object-contain" />
                          ) : (
                            <BadgeCheck className="h-9 w-9 text-teal" />
                          )}
                        </div>
                        <h3 className="mt-4 text-sm font-bold text-navy">{field(item, 'title', locale)}</h3>
                        {Boolean(item.issuer) && <p className="mt-1 text-xs text-muted-foreground">{String(item.issuer)}</p>}
                        {Boolean(item.year) && (
                          <p className="mt-2 inline-block rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                            {String(item.year)}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'video-gallery') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            title: field(item, 'title', locale),
            url: String(item.url || ''),
            thumbnail: isMedia(item.thumbnail as MediaItem) ? mediaUrl(item.thumbnail as MediaItem) : '',
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '视频中心' : 'VIDEOS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12">
                  <VideoGallery items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'steps') {
          const items = (block.items as PageBlock[] | undefined) || []
          const icons: Record<string, typeof Check> = {
            check: Check,
            search: Search,
            cog: Cog,
            truck: Truck,
            shield: ShieldCheck,
          }
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '服务流程' : 'HOW IT WORKS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                  {items.map((item, i) => {
                    const Icon = icons[String(item.icon || 'check')] || Check
                    return (
                      <div key={i} className="group relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl">
                        <div className="flex items-center justify-between">
                          <span className="text-3xl font-black text-slate-100 transition-colors group-hover:text-teal/20">
                            {String(item.number || String(i + 1).padStart(2, '0'))}
                          </span>
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>
                        <h3 className="mt-5 text-base font-bold text-navy">{field(item, 'title', locale)}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {field(item, 'description', locale)}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'contact-actions') {
          const items = (block.items as PageBlock[] | undefined) || []
          const icons: Record<string, typeof Mail> = {
            email: Mail,
            phone: Phone,
            whatsapp: MessageCircle,
            wechat: MessageCircle,
            website: Globe2,
          }
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '联系方式' : 'GET IN TOUCH'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((item, i) => {
                    const Icon = icons[String(item.type || 'email')] || Mail
                    return (
                      <a
                        key={i}
                        href={String(item.href || '#')}
                        className="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-5 text-sm font-bold text-navy">{field(item, 'label', locale)}</h3>
                        <p className="mt-1.5 break-all text-xs text-muted-foreground">{String(item.value || '')}</p>
                      </a>
                    )
                  })}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'faq-search') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            question: field(item, 'question', locale),
            answer: field(item, 'answer', locale),
            category: field(item, 'category', locale),
          }))
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell max-w-4xl">
                <SectionHeading
                  label={locale === 'zh' ? '常见问题' : 'FAQ'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-9">
                  <FaqSearch
                    items={items}
                    placeholder={field(block, 'placeholder', locale)}
                    empty={field(block, 'empty', locale)}
                  />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'quote-wizard') {
          const products = ((block.products as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            name: field(item, 'name', locale),
          }))
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
                <div>
                  <SectionHeading
                    label={locale === 'zh' ? '快速报价' : 'QUICK QUOTE'}
                    title={field(block, 'heading', locale)}
                    description={field(block, 'subheading', locale)}
                  />
                  <div className="mt-8 space-y-3 text-sm text-muted-foreground">
                    {[1, 2, 3].map((n) => (
                      <p key={n} className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal/10 text-xs font-bold text-teal">{n}</span>
                        {field(block, `step${n}`, locale)}
                      </p>
                    ))}
                  </div>
                </div>
                {products.length > 0 && (
                  <QuoteWizard
                    products={products}
                    steps={[
                      field(block, 'step1', locale),
                      field(block, 'step2', locale),
                      field(block, 'step3', locale),
                    ]}
                    submitLabel={field(block, 'submit', locale)}
                    success={field(block, 'success', locale)}
                  />
                )}
              </div>
            </section>
          )
        }

        if (block.blockType === 'image-accordion') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            title: field(item, 'title', locale),
            description: field(item, 'description', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '产品系列' : 'COLLECTION'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12">
                  <ImageAccordion items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'spotlight-cards') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            title: field(item, 'title', locale),
            description: field(item, 'description', locale),
            icon: String(item.icon || 'sparkles'),
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '为什么选择我们' : 'WHY US'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12">
                  <SpotlightCards items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'product-tabs') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item, i) => ({
            id: item.id || String(i),
            name: field(item, 'name', locale),
            category: field(item, 'category', locale),
            summary: field(item, 'summary', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
            href: String(item.href || '#'),
          }))
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '产品推荐' : 'PRODUCTS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-10">
                  <ProductTabsGrid
                    items={items}
                    allLabel={field(block, 'allLabel', locale)}
                  />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'page-list') {
          const limit = Number(block.limit) || 3
          const pages = allPages
            .filter((page) => page.slug !== 'component-showcase' && !page.slug.toLowerCase().startsWith('test'))
            .slice(0, limit)
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '最新页面' : 'LATEST PAGES'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
                  {pages.map((page, i) => (
                    <Link
                      key={page.id}
                      href={`/${page.slug}`}
                      className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl"
                    >
                      {Boolean(block.showDate) && page.updatedAt && (
                        <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                          {new Date(String(page.updatedAt)).toLocaleDateString(locale === 'zh' ? 'zh-CN' : 'en-US', {
                            year: 'numeric', month: 'short', day: 'numeric',
                          })}
                        </p>
                      )}
                      <h3 className="mt-3 flex items-start justify-between gap-3 text-lg font-bold text-navy transition-colors group-hover:text-teal">
                        {locale === 'zh' ? page.titleZh || page.titleEn : page.titleEn}
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-teal transition-transform group-hover:translate-x-1" />
                      </h3>
                      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">/{page.slug}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'product-list') {
          const limit = Number(block.limit) || 4
          const slug = String(block.categorySlug || '')
          const items = allProducts
            .filter((item) => !slug || (typeof item.category === 'object' && item.category !== null && item.category.slug === slug))
            .slice(0, limit)
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '推荐产品' : 'PRODUCTS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((item) => (
                    <ProductCard key={item.id} product={item} locale={locale} />
                  ))}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'testimonial-list') {
          const items = allTestimonials.slice(0, Number(block.limit) || 3)
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '客户心声' : 'CLIENTS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, i) => (
                    <figure key={item.id || i} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                      <Quote className="h-7 w-7 text-teal/30" />
                      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                        “{pick(item.quote, locale)}”
                      </blockquote>
                      <figcaption className="mt-5 border-t border-slate-100 pt-4">
                        <p className="text-sm font-bold text-navy">{item.author}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {pick(item.role, locale)}{item.company ? ` · ${item.company}` : ''}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'language-cards') {
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell max-w-4xl">
                <SectionHeading
                  label={locale === 'zh' ? '语言' : 'LANGUAGE'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-12">
                  <LanguageCards />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'pricing-toggle') {
          const price = (value: unknown) => {
            const text = String(value || '')
            return locale === 'zh' && text.toLowerCase() === 'custom' ? '面议' : text
          }
          const plans = ((block.plans as PageBlock[] | undefined) || []).map((plan, i) => ({
            id: plan.id || String(i),
            name: field(plan, 'name', locale),
            monthlyPrice: price(plan.monthlyPrice),
            yearlyPrice: price(plan.yearlyPrice),
            description: field(plan, 'description', locale),
            features: ((plan.features as PageBlock[] | undefined) || []).map((item) => field(item, 'text', locale)),
            featured: Boolean(plan.featured),
            buttonLabel: field(plan, 'buttonLabel', locale),
          }))
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '方案' : 'PLANS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-10">
                  <PricingToggle
                    plans={plans}
                    labels={{
                      monthly: field(block, 'monthlyLabel', locale),
                      yearly: field(block, 'yearlyLabel', locale),
                      save: field(block, 'saveLabel', locale),
                      popular: locale === 'zh' ? '最受欢迎' : 'Popular',
                      monthSuffix: locale === 'zh' ? '月' : 'month',
                      yearSuffix: locale === 'zh' ? '年' : 'year',
                    }}
                  />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'scroll-reveal') {
          const images = ((block.images as unknown[] | undefined) || [])
            .map((img) => (isMedia(img as MediaItem) ? mediaUrl(img as MediaItem) : ''))
            .filter(Boolean)
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '精彩瞬间' : 'MOMENTS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-12">
                  <ScrollReveal images={images} columns={String(block.columns || '3')} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'sticky-scroll') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            eyebrow: field(item, 'eyebrow', locale),
            title: field(item, 'title', locale),
            description: field(item, 'description', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '深入流程' : 'THE PROCESS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-14">
                  <StickyScroll items={items} imageSide={block.imageSide === 'right' ? 'right' : 'left'} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'flip-cards') {
          const href = (value: unknown) => {
            const text = String(value || '')
            return text.startsWith('/') ? `/${locale}${text}` : text
          }
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            title: field(item, 'title', locale),
            front: field(item, 'front', locale),
            back: field(item, 'back', locale),
            icon: String(item.icon || 'check'),
            href: href(item.href),
          }))
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '快速了解' : 'AT A GLANCE'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-12">
                  <FlipCards
                    items={items}
                    columns={String(block.columns || '3')}
                    linkLabel={locale === 'zh' ? '了解详情' : 'Learn more'}
                  />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'filterable-gallery') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            title: field(item, 'title', locale),
            category: field(item, 'category', locale),
            description: field(item, 'description', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '作品集' : 'GALLERY'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-10">
                  <FilterableGallery items={items} allLabel={field(block, 'allLabel', locale) || (locale === 'zh' ? '全部' : 'All')} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'timeline-vertical') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            year: String(item.year || ''),
            title: field(item, 'title', locale),
            description: field(item, 'description', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
          }))
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '发展历程' : 'MILESTONES'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mx-auto mt-14 max-w-4xl">
                  <TimelineVertical items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'video-testimonials') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            name: String(item.name || ''),
            role: field(item, 'role', locale),
            quote: field(item, 'quote', locale),
            embed: videoEmbed(String(item.videoUrl || '')),
            thumbnail: isMedia(item.thumbnail as MediaItem)
              ? mediaUrl(item.thumbnail as MediaItem)
              : isMedia(item.image as MediaItem)
                ? mediaUrl(item.image as MediaItem)
                : '',
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '客户见证' : 'IN THEIR WORDS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12">
                  <VideoTestimonials items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'cta-split') {
          const image = isMedia(block.image as MediaItem) ? mediaUrl(block.image as MediaItem) : ''
          const bullets = ((block.bullets as PageBlock[] | undefined) || [])
            .map((item) => field(item, 'text', locale))
            .filter(Boolean)
          return (
            <CtaSplit
              key={key}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              description={field(block, 'description', locale)}
              bullets={bullets}
              image={image}
              primary={{
                label: field(block, 'primaryLabel', locale),
                href: String(block.primaryHref || '/contact'),
              }}
              secondary={
                field(block, 'secondaryLabel', locale)
                  ? { label: field(block, 'secondaryLabel', locale), href: String(block.secondaryHref || '/contact') }
                  : undefined
              }
              theme={block.theme === 'light' ? 'light' : 'dark'}
              imageSide={block.imageSide === 'left' ? 'left' : 'right'}
            />
          )
        }

        if (block.blockType === 'stacking-cards') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            eyebrow: field(item, 'eyebrow', locale),
            title: field(item, 'title', locale),
            description: field(item, 'description', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
            href: String(item.href || ''),
          }))
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '分步了解' : 'STEP BY STEP'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12">
                  <StackingCards
                    items={items}
                    linkLabel={field(block, 'linkLabel', locale) || (locale === 'zh' ? '了解更多' : 'Read more')}
                  />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'horizontal-showcase') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            category: field(item, 'category', locale),
            title: field(item, 'title', locale),
            description: field(item, 'description', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
            href: String(item.href || ''),
          }))
          return (
            <section key={key} className="relative bg-slate-50">
              <div className="container-shell pt-16 lg:pt-24">
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <SectionHeading
                    label={locale === 'zh' ? '横向浏览' : 'SCROLL SIDEWAYS'}
                    title={field(block, 'heading', locale)}
                    description={field(block, 'subheading', locale)}
                  />
                  <span className="mb-1 hidden text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 sm:block">
                    {String(items.length).padStart(2, '0')} {locale === 'zh' ? '个项目' : 'ITEMS'}
                  </span>
                </div>
              </div>
              <HorizontalShowcase
                items={items}
                hint={field(block, 'hint', locale) || (locale === 'zh' ? '继续滚动' : 'Keep scrolling')}
                linkLabel={locale === 'zh' ? '查看详情' : 'View details'}
              />
            </section>
          )
        }

        if (block.blockType === 'testimonial-marquee') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            quote: field(item, 'quote', locale),
            name: String(item.name || ''),
            role: field(item, 'role', locale),
            company: String(item.company || ''),
            avatar: isMedia(item.avatar as MediaItem) ? mediaUrl(item.avatar as MediaItem) : '',
            rating: Number(item.rating || 5),
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '客户之声' : 'CLIENT VOICES'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                  className="max-w-3xl"
                />
              </div>
              <div className="mt-12">
                <TestimonialMarquee items={items} />
              </div>
            </section>
          )
        }

        if (block.blockType === 'industry-cards') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            title: field(item, 'title', locale),
            description: field(item, 'description', locale),
            tag: field(item, 'tag', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
            href: String(item.href || ''),
          }))
          return (
            <section key={key} className="relative overflow-hidden bg-navy py-16 lg:py-24">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
              <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-teal/15 blur-[130px]" />
              <div className="container-shell relative">
                <SectionHeading
                  label={locale === 'zh' ? '行业方案' : 'INDUSTRIES'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  light
                />
                <div className="mt-12">
                  <IndustryCards items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'landed-cost') {
          const modes = ((block.modes as PageBlock[] | undefined) || []).map((mode) => ({
            id: mode.id,
            name: field(mode, 'name', locale),
            freight: Number(mode.freight) || 0,
            transitDays: field(mode, 'transitDays', locale),
            note: field(mode, 'note', locale),
          }))
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <LandedCost
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              currency={String(block.currency || '$')}
              defaultProductCost={Number(block.defaultProductCost) || 18.5}
              defaultQuantity={Number(block.defaultQuantity) || 500}
              maxQuantity={Number(block.maxQuantity) || 5000}
              defaultInsuranceRate={Number(block.defaultInsuranceRate ?? 0.35)}
              defaultDutyRate={Number(block.defaultDutyRate ?? 6.5)}
              defaultVatRate={Number(block.defaultVatRate ?? 20)}
              defaultHandling={Number(block.defaultHandling ?? 180)}
              costLabel={field(block, 'costLabel', locale)}
              quantityLabel={field(block, 'quantityLabel', locale)}
              modeLabel={field(block, 'modeLabel', locale)}
              freightLabel={field(block, 'freightLabel', locale)}
              insuranceLabel={field(block, 'insuranceLabel', locale)}
              dutyLabel={field(block, 'dutyLabel', locale)}
              vatLabel={field(block, 'vatLabel', locale)}
              handlingLabel={field(block, 'handlingLabel', locale)}
              totalLabel={field(block, 'totalLabel', locale)}
              perUnitLabel={field(block, 'perUnitLabel', locale)}
              breakdownLabel={field(block, 'breakdownLabel', locale)}
              transitLabel={field(block, 'transitLabel', locale)}
              modes={modes}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'freight-compare') {
          const modes = ((block.modes as PageBlock[] | undefined) || []).map((mode) => ({
            id: mode.id,
            name: field(mode, 'name', locale),
            code: String(mode.code || ''),
            mode: String(mode.mode || 'sea'),
            transitDays: field(mode, 'transitDays', locale),
            transitValue: Number(mode.transitValue) || 0,
            costLevel: Number(mode.costLevel) || 3,
            co2Level: Number(mode.co2Level) || 3,
            reliability: Number(mode.reliability) || 0,
            costFrom: field(mode, 'costFrom', locale),
            description: field(mode, 'description', locale),
            bestFor: field(mode, 'bestFor', locale),
          }))
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <FreightCompare
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              origin={field(block, 'origin', locale)}
              destination={field(block, 'destination', locale)}
              originLabel={field(block, 'originLabel', locale)}
              destinationLabel={field(block, 'destinationLabel', locale)}
              transitLabel={field(block, 'transitLabel', locale)}
              costLabel={field(block, 'costLabel', locale)}
              co2Label={field(block, 'co2Label', locale)}
              reliabilityLabel={field(block, 'reliabilityLabel', locale)}
              bestForLabel={field(block, 'bestForLabel', locale)}
              fromLabel={field(block, 'fromLabel', locale)}
              modes={modes}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'finish-lab') {
          const materials = ((block.materials as PageBlock[] | undefined) || []).map((material) => ({
            id: material.id,
            name: field(material, 'name', locale),
            code: String(material.code || ''),
            finish: String(material.finish || 'brushed'),
            tint: String(material.tint || '#cbd5e1'),
            description: field(material, 'description', locale),
            spec: field(material, 'spec', locale),
            durability: Number(material.durability) || 0,
            corrosion: Number(material.corrosion) || 0,
            value: Number(material.value) || 0,
            speed: Number(material.speed) || 0,
            useCases: field(material, 'useCases', locale),
            tags: ((material.tags as PageBlock[] | undefined) || []).map((tag) => ({
              id: tag.id,
              label: field(tag, 'label', locale),
            })),
          }))
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <FinishLab
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              labLabel={field(block, 'labLabel', locale)}
              specLabel={field(block, 'specLabel', locale)}
              propertiesLabel={field(block, 'propertiesLabel', locale)}
              useCasesLabel={field(block, 'useCasesLabel', locale)}
              durabilityLabel={field(block, 'durabilityLabel', locale)}
              corrosionLabel={field(block, 'corrosionLabel', locale)}
              valueLabel={field(block, 'valueLabel', locale)}
              speedLabel={field(block, 'speedLabel', locale)}
              materials={materials}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'vertical-tabs') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            tab: field(item, 'tab', locale),
            title: field(item, 'title', locale),
            body: field(item, 'body', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
            bullets: ((item.bullets as PageBlock[] | undefined) || []).map((entry) => field(entry, 'text', locale)).filter(Boolean),
            href: String(item.href || ''),
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '深入了解' : 'GO DEEPER'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12">
                  <VerticalTabs items={items} linkLabel={locale === 'zh' ? '了解更多' : 'Learn more'} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'image-marquee') {
          const items = ((block.items as PageBlock[] | undefined) || [])
            .map((item) => ({
              id: item.id,
              caption: field(item, 'caption', locale),
              image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
              href: String(item.href || ''),
            }))
            .filter((item) => item.image)
          return (
            <section key={key} className="bg-white pb-16 pt-16 lg:pb-24 lg:pt-24">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '实景一览' : 'A LOOK INSIDE'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
              </div>
              <div className="mt-12">
                <ImageMarquee items={items} />
              </div>
            </section>
          )
        }

        if (block.blockType === 'hover-reveal-list') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            title: field(item, 'title', locale),
            category: field(item, 'category', locale),
            year: String(item.year || ''),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
            href: String(item.href || ''),
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '精选案例' : 'SELECTED WORK'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12">
                  <HoverRevealList items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'horizontal-timeline') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            year: String(item.year || ''),
            title: field(item, 'title', locale),
            description: field(item, 'description', locale),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
          }))
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '发展轨迹' : 'THE JOURNEY'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-12">
                  <HorizontalTimeline items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'quote-parallax') {
          return (
            <QuoteParallax
              key={key}
              quote={field(block, 'quote', locale)}
              author={String(block.author || '')}
              role={field(block, 'role', locale)}
              company={String(block.company || '')}
              avatar={isMedia(block.avatar as MediaItem) ? mediaUrl(block.avatar as MediaItem) : ''}
              image={isMedia(block.image as MediaItem) ? mediaUrl(block.image as MediaItem) : ''}
            />
          )
        }

        if (block.blockType === 'spec-table') {
          const rows = ((block.rows as PageBlock[] | undefined) || []).map((row) => ({
            id: row.id,
            label: field(row, 'label', locale),
            value: field(row, 'value', locale),
            highlight: Boolean(row.highlight),
          }))
          const downloadLabel = field(block, 'downloadLabel', locale)
          const rawDownloadHref = String(block.downloadHref || '')
          const downloadHref = rawDownloadHref.startsWith('/')
            ? `/${locale}${rawDownloadHref}`
            : rawDownloadHref
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
                  <div className="lg:sticky lg:top-28 lg:self-start">
                    <SectionHeading
                      label={locale === 'zh' ? '技术规格' : 'SPECIFICATIONS'}
                      title={field(block, 'heading', locale)}
                      description={field(block, 'subheading', locale)}
                    />
                  </div>
                  <SpecTable
                    rows={rows}
                    download={
                      downloadLabel && downloadHref ? { label: downloadLabel, href: downloadHref } : undefined
                    }
                  />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'parallax-duo') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
            caption: field(item, 'caption', locale),
            column: item.column === 'right' ? ('right' as const) : ('left' as const),
          }))
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '现场实拍' : 'IN THE FIELD'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mx-auto mt-14 max-w-4xl">
                  <ParallaxDuo items={items} />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'logo-orbit') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            name: String(item.name || ''),
            image: isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : '',
            ring: item.ring === 'inner' ? ('inner' as const) : ('outer' as const),
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '认证与资质' : 'CERTIFIED & TRUSTED'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-14">
                  <LogoOrbit
                    centerLabel={field(block, 'centerLabel', locale)}
                    centerSub={field(block, 'centerSub', locale)}
                    items={items}
                  />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'scroll-highlight-text') {
          return (
            <ScrollHighlightText
              key={key}
              label={field(block, 'label', locale)}
              text={field(block, 'text', locale)}
              theme={block.theme === 'dark' ? 'dark' : 'light'}
            />
          )
        }

        if (block.blockType === 'product-spotlight') {
          const images = ((block.images as PageBlock[] | undefined) || [])
            .map((item) => (isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : ''))
            .filter(Boolean)
          const features = ((block.features as PageBlock[] | undefined) || [])
            .map((item) => field(item, 'text', locale))
            .filter(Boolean)
          const specs = ((block.specs as PageBlock[] | undefined) || []).map((item) => ({
            label: field(item, 'label', locale),
            value: field(item, 'value', locale),
          }))
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          const secondaryLabel = field(block, 'secondaryLabel', locale)
          const secondaryHref = String(block.secondaryHref || '')
          return (
            <ProductSpotlight
              key={key}
              locale={locale}
              badge={field(block, 'badge', locale)}
              name={field(block, 'name', locale)}
              tagline={field(block, 'tagline', locale)}
              price={field(block, 'price', locale)}
              priceNote={field(block, 'priceNote', locale)}
              images={images}
              features={features}
              specs={specs}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              secondary={
                secondaryLabel && secondaryHref ? { label: secondaryLabel, href: secondaryHref } : undefined
              }
            />
          )
        }

        if (block.blockType === 'flip-words') {
          const words = ((block.words as PageBlock[] | undefined) || [])
            .map((item) => field(item, 'word', locale))
            .filter(Boolean)
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <FlipWords
              key={key}
              label={field(block, 'label', locale)}
              prefix={field(block, 'prefix', locale)}
              words={words}
              suffix={field(block, 'suffix', locale)}
              description={field(block, 'description', locale)}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              theme={block.theme === 'light' ? 'light' : 'dark'}
            />
          )
        }

        if (block.blockType === 'reveal-image') {
          return (
            <RevealImage
              key={key}
              image={isMedia(block.image as MediaItem) ? mediaUrl(block.image as MediaItem) : ''}
              eyebrow={field(block, 'eyebrow', locale)}
              title={field(block, 'title', locale)}
              description={field(block, 'description', locale)}
            />
          )
        }

        if (block.blockType === 'faq-split') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            question: field(item, 'question', locale),
            answer: field(item, 'answer', locale),
          }))
          const contactLabel = field(block, 'contactLabel', locale)
          const contactHref = String(block.contactHref || '')
          return (
            <FaqSplit
              key={key}
              label={locale === 'zh' ? '常见问题' : 'FAQ'}
              heading={field(block, 'heading', locale)}
              description={field(block, 'subheading', locale)}
              note={field(block, 'contactNote', locale)}
              contactLabel={contactLabel}
              contactHref={contactHref}
              items={items}
            />
          )
        }

        if (block.blockType === 'global-offices') {
          const offices = ((block.offices as PageBlock[] | undefined) || []).map((office) => ({
            id: office.id,
            city: field(office, 'city', locale),
            country: field(office, 'country', locale),
            code: String(office.code || ''),
            timezone: String(office.timezone || 'UTC'),
            role: field(office, 'role', locale),
            address: field(office, 'address', locale),
            phone: String(office.phone || ''),
            email: String(office.email || ''),
            openHour: Number(office.openHour ?? 9),
            closeHour: Number(office.closeHour ?? 18),
            isHq: Boolean(office.isHq),
          }))
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <GlobalOffices
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              hqLabel={field(block, 'hqLabel', locale)}
              localTimeLabel={field(block, 'localTimeLabel', locale)}
              openLabel={field(block, 'openLabel', locale)}
              closedLabel={field(block, 'closedLabel', locale)}
              yourTimeLabel={field(block, 'yourTimeLabel', locale)}
              offices={offices}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'capability-radar') {
          const axes = ((block.axes as PageBlock[] | undefined) || []).map((axis) => ({
            id: axis.id,
            label: field(axis, 'label', locale),
            score: Number(axis.score) || 0,
            benchmark: Number(axis.benchmark) || 0,
            note: field(axis, 'note', locale),
          }))
          const metrics = ((block.metrics as PageBlock[] | undefined) || []).map((metric) => ({
            id: metric.id,
            value: String(metric.value || ''),
            label: field(metric, 'label', locale),
          }))
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <CapabilityRadar
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              companyLabel={field(block, 'companyLabel', locale)}
              benchmarkLabel={field(block, 'benchmarkLabel', locale)}
              scoreSuffix={String(block.scoreSuffix || '/ 100')}
              capabilitiesLabel={field(block, 'capabilitiesLabel', locale)}
              focusLabel={field(block, 'focusLabel', locale)}
              compareLabel={field(block, 'compareLabel', locale)}
              axes={axes}
              metrics={metrics}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'radial-process') {
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            title: field(item, 'title', locale),
            description: field(item, 'description', locale),
            icon: String(item.icon || 'check'),
          }))
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '合作流程' : 'HOW WE WORK'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-14">
                  <RadialProcess
                    items={items}
                    centerLabel={field(block, 'centerLabel', locale)}
                    locale={locale}
                  />
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'product-configurator') {
          const groups = ((block.groups as PageBlock[] | undefined) || []).map((group) => ({
            id: group.id,
            name: field(group, 'name', locale),
            options: ((group.options as PageBlock[] | undefined) || []).map((option) => ({
              id: option.id,
              label: field(option, 'label', locale),
              code: String(option.code || ''),
              note: field(option, 'note', locale),
              priceDelta: Number(option.priceDelta) || 0,
              leadDelta: Number(option.leadDelta) || 0,
            })),
          }))
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <ProductConfigurator
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              badge={field(block, 'badge', locale)}
              productName={field(block, 'productName', locale)}
              baseSku={String(block.baseSku || '')}
              image={isMedia(block.image as MediaItem) ? mediaUrl(block.image as MediaItem) : ''}
              summary={field(block, 'summary', locale)}
              basePrice={Number(block.basePrice) || 0}
              currency={String(block.currency || '$')}
              priceUnit={field(block, 'priceUnit', locale)}
              baseMoq={Number(block.baseMoq) || 0}
              moqUnit={field(block, 'moqUnit', locale)}
              baseLeadTime={Number(block.baseLeadTime) || 0}
              leadUnit={field(block, 'leadUnit', locale) || (locale === 'zh' ? '天' : 'days')}
              modelLabel={field(block, 'modelLabel', locale)}
              summaryTitle={field(block, 'summaryTitle', locale)}
              groups={groups}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'container-planner') {
          const presets = ((block.presets as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            name: field(item, 'name', locale),
            length: Number(item.length) || 0,
            width: Number(item.width) || 0,
            height: Number(item.height) || 0,
            weight: Number(item.weight) || 0,
          }))
          const containers = ((block.containers as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            name: String(item.name || ''),
            label: field(item, 'label', locale),
            length: Number(item.length) || 0,
            width: Number(item.width) || 0,
            height: Number(item.height) || 0,
            payload: Number(item.payload) || 0,
          }))
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <ContainerPlanner
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              presetLabel={field(block, 'presetLabel', locale)}
              quantityLabel={field(block, 'quantityLabel', locale)}
              containerLabel={field(block, 'containerLabel', locale)}
              resultsTitle={field(block, 'resultsTitle', locale)}
              defaultQuantity={Number(block.defaultQuantity) || 2000}
              maxQuantity={Number(block.maxQuantity) || 12000}
              presets={presets}
              containers={containers}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'trade-markets') {
          const regions = ((block.regions as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            name: field(item, 'name', locale),
            share: Number(item.share) || 0,
            transitDays: field(item, 'transitDays', locale),
            ports: field(item, 'ports', locale),
            products: field(item, 'products', locale),
            docs: field(item, 'docs', locale),
            quote: field(item, 'quote', locale),
            author: String(item.author || ''),
            role: field(item, 'role', locale),
            x: Number(item.x) || 0,
            y: Number(item.y) || 0,
          }))
          return (
            <TradeMarkets
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              hubName={field(block, 'hubName', locale)}
              hubLabel={field(block, 'hubLabel', locale)}
              marketsLabel={field(block, 'marketsLabel', locale)}
              shareLabel={field(block, 'shareLabel', locale)}
              transitLabel={field(block, 'transitLabel', locale)}
              daysUnit={field(block, 'daysUnit', locale)}
              portsLabel={field(block, 'portsLabel', locale)}
              productsLabel={field(block, 'productsLabel', locale)}
              docsLabel={field(block, 'docsLabel', locale)}
              regions={regions}
            />
          )
        }

        if (block.blockType === 'qc-dashboard') {
          const stages = ((block.stages as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            title: field(item, 'title', locale),
            subtitle: field(item, 'subtitle', locale),
            status: item.status === 'flagged' ? ('flagged' as const) : ('passed' as const),
            passRate: Number(item.passRate) || 0,
            inspected: String(item.inspected || ''),
            defects: Number(item.defects) || 0,
            description: field(item, 'description', locale),
            defectItems: ((item.defectItems as PageBlock[] | undefined) || []).map((defect) => ({
              id: defect.id,
              label: field(defect, 'label', locale),
              count: Number(defect.count) || 0,
            })),
          }))
          const highlights = ((block.highlights as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            value: String(item.value || ''),
            label: field(item, 'label', locale),
          }))
          const buttonLabel = field(block, 'buttonLabel', locale)
          const buttonHref = String(block.buttonHref || '')
          return (
            <QcDashboard
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              reportLabel={field(block, 'reportLabel', locale)}
              reportId={String(block.reportId || '')}
              inspectorName={String(block.inspectorName || '')}
              inspectorRole={field(block, 'inspectorRole', locale)}
              passLabel={field(block, 'passLabel', locale)}
              inspectedLabel={field(block, 'inspectedLabel', locale)}
              defectsLabel={field(block, 'defectsLabel', locale)}
              statusLabel={field(block, 'statusLabel', locale)}
              defectTitle={field(block, 'defectTitle', locale)}
              noDefects={field(block, 'noDefects', locale)}
              passedLabel={field(block, 'passedLabel', locale)}
              flaggedLabel={field(block, 'flaggedLabel', locale)}
              stages={stages}
              highlights={highlights}
              button={buttonLabel && buttonHref ? { label: buttonLabel, href: buttonHref } : undefined}
            />
          )
        }

        if (block.blockType === 'product-compare') {
          const defaultSlugs = String(block.defaultSlugs || '')
            .split(/[,，]/)
            .map((slug) => slug.trim())
            .filter(Boolean)
          return (
            <ProductCompare
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              pickerLabel={field(block, 'pickerLabel', locale)}
              defaultSlugs={defaultSlugs}
              maxItems={Number(block.maxItems) || 3}
              categorySlug={String(block.categorySlug || '')}
              moqLabel={field(block, 'moqLabel', locale)}
              leadLabel={field(block, 'leadLabel', locale)}
              certLabel={field(block, 'certLabel', locale)}
              categoryLabel={field(block, 'categoryLabel', locale)}
              summaryLabel={field(block, 'summaryLabel', locale)}
              specsLabel={field(block, 'specsLabel', locale)}
              quoteLabel={field(block, 'quoteLabel', locale)}
              viewLabel={field(block, 'viewLabel', locale)}
              quoteHref={String(block.quoteHref || '/contact')}
              products={allProducts}
            />
          )
        }

        if (block.blockType === 'incoterms-guide') {
          const phases = ((block.phases as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            label: field(item, 'label', locale),
          }))
          const items = ((block.items as PageBlock[] | undefined) || []).map((item) => ({
            id: item.id,
            code: String(item.code || ''),
            name: field(item, 'name', locale),
            description: field(item, 'description', locale),
            sellerCostTo: Number(item.sellerCostTo) || 0,
            riskAt: Number(item.riskAt) || 0,
            costs: ((item.costs as PageBlock[] | undefined) || []).map((cost) => ({
              id: cost.id,
              label: field(cost, 'label', locale),
              sellerPays: Boolean(cost.sellerPays),
            })),
          }))
          return (
            <IncotermsGuide
              key={key}
              locale={locale}
              eyebrow={field(block, 'eyebrow', locale)}
              heading={field(block, 'heading', locale)}
              subheading={field(block, 'subheading', locale)}
              sellerLabel={field(block, 'sellerLabel', locale)}
              buyerLabel={field(block, 'buyerLabel', locale)}
              costTitle={field(block, 'costTitle', locale)}
              riskTitle={field(block, 'riskTitle', locale)}
              handlesTitle={field(block, 'handlesTitle', locale)}
              sellerPays={field(block, 'sellerPays', locale)}
              buyerPays={field(block, 'buyerPays', locale)}
              phases={phases}
              items={items}
              note={field(block, 'note', locale)}
            />
          )
        }

        if (block.blockType === 'content') {
          const image = isMedia(block.image as never) ? mediaUrl(block.image as never) : ''
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <div className={block.imagePosition === 'left' ? 'lg:order-2' : ''}>
                  {field(block, 'heading', locale) && (
                    <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                      {field(block, 'heading', locale)}
                    </h2>
                  )}
                  <p className="mt-6 whitespace-pre-line text-base leading-[1.9] text-slate-600">
                    {field(block, 'body', locale)}
                  </p>
                </div>
                {image ? (
                  <div className={`product-frame aspect-[4/3] ${block.imagePosition === 'left' ? 'lg:order-1' : ''}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image} alt={field(block, 'heading', locale)} className="h-full w-full" />
                  </div>
                ) : (
                  <div className={`hidden h-full lg:block ${block.imagePosition === 'left' ? 'lg:order-1' : ''}`} />
                )}
              </div>
            </section>
          )
        }

        if (block.blockType === 'features') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '核心优势' : 'WHY CHOOSE US'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((item, i) => {
                    const Icon = featureIcons[String(item.icon || 'check')] || Check
                    return (
                      <div key={i} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-5 text-lg font-bold text-navy">
                          {field(item, 'title', locale)}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {field(item, 'description', locale)}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'products') {
          const refs = (block.products as (string | number | Product)[] | undefined) || []
          const selected = refs
            .map((ref) => (typeof ref === 'object' ? ref : products.find((p) => String(p.id) === String(ref))))
            .filter(Boolean) as Product[]
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '产品推荐' : 'FEATURED PRODUCTS'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                />
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {selected.map((product) => (
                    <ProductCard key={product.id} product={product} locale={locale} />
                  ))}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'cta') {
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy via-[#0d3a4f] to-teal px-6 py-16 text-center text-white">
                  <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
                  <div className="relative mx-auto max-w-3xl">
                    <h2 className="text-3xl font-extrabold sm:text-4xl">{field(block, 'title', locale)}</h2>
                    {field(block, 'description', locale) && (
                      <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200">
                        {field(block, 'description', locale)}
                      </p>
                    )}
                    <Button asChild size="lg" className="mt-8 bg-white text-navy hover:bg-slate-100">
                      <Link href={field(block, 'buttonHref', locale) || '/contact'}>
                        {field(block, 'buttonLabel', locale)}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'stats') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="section-pad relative overflow-hidden bg-gradient-to-r from-navy via-[#0d3a4f] to-teal text-white">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
              <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-teal/20 blur-3xl" />
              <div className="container-shell relative">
                {field(block, 'heading', locale) && (
                  <h2 className="text-center text-2xl font-extrabold sm:text-3xl">
                    {field(block, 'heading', locale)}
                  </h2>
                )}
                <div className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
                  {items.map((item, i) => (
                    <div key={i} className="text-center">
                      <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                        {String(item.value ?? '')}
                      </p>
                      <p className="mt-2 text-sm font-medium text-teal-100">
                        {field(item, 'label', locale)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'timeline') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '发展历程' : 'OUR JOURNEY'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="relative mt-14 grid grid-cols-1 gap-10 md:grid-cols-4">
                  <div className="absolute left-0 right-0 top-5 hidden h-px bg-teal/30 md:block" />
                  {items.map((item, i) => (
                    <div key={i} className="relative pl-6 md:pl-0">
                      <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-slate-50 bg-teal text-xs font-bold text-white shadow-md md:static">
                        {String(item.year ?? '')}
                      </div>
                      <div className="md:pt-12">
                        <h3 className="text-base font-bold text-navy">{field(item, 'title', locale)}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {field(item, 'description', locale)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'gallery') {
          const images = ((block.images as unknown[] | undefined) || [])
            .map((img) => (isMedia(img as MediaItem) ? mediaUrl(img as MediaItem) : ''))
            .filter(Boolean)
          const columns = String(block.columns || '3')
          const columnClass =
            columns === '2'
              ? 'sm:grid-cols-2'
              : columns === '4'
                ? 'sm:grid-cols-2 lg:grid-cols-4'
                : 'sm:grid-cols-2 lg:grid-cols-3'
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '图片画廊' : 'GALLERY'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className={`mt-12 grid grid-cols-1 gap-4 ${columnClass}`}>
                  {images.map((src, i) => (
                    <div key={i} className="product-frame group relative aspect-[4/3]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={`Gallery ${i + 1}`} className="h-full w-full" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'testimonials') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '客户心声' : 'CLIENT VOICES'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, i) => (
                    <figure
                      key={i}
                      className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
                    >
                      <Quote className="h-8 w-8 text-teal/30" />
                      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                        “{field(item, 'quote', locale)}”
                      </blockquote>
                      <div className="mt-5 flex gap-0.5 text-amber-400">
                        {Array.from({ length: Math.min(5, Number(item.rating) || 5) }).map((_, s) => (
                          <Star key={s} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <figcaption className="mt-4 border-t border-slate-100 pt-4">
                        <p className="text-sm font-bold text-navy">{String(item.author ?? '')}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {field(item, 'role', locale)}
                          {item.company ? ` · ${String(item.company)}` : ''}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'faq') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell max-w-4xl">
                <SectionHeading
                  label={locale === 'zh' ? '常见问题' : 'FAQ'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-10 space-y-3">
                  {items.map((item, i) => (
                    <details
                      key={i}
                      className="group rounded-xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm transition hover:border-teal/40"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-navy marker:hidden">
                        {field(item, 'question', locale)}
                        <Plus className="h-4 w-4 shrink-0 text-teal transition-transform duration-200 group-open:rotate-45" />
                      </summary>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                        {field(item, 'answer', locale)}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'logos') {
          const items = (block.items as PageBlock[] | undefined) || []
          const loop = [...items, ...items]
          return (
            <section key={key} className="overflow-hidden border-y border-slate-100 bg-white py-10">
              {field(block, 'label', locale) && (
                <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  {field(block, 'label', locale)}
                </p>
              )}
              <div className="mt-6 flex w-max animate-marquee gap-4">
                {loop.map((item, i) => {
                  const image = isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : ''
                  return (
                    <div
                      key={i}
                      className="flex h-16 min-w-[180px] items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50/60 px-6 text-sm font-bold text-slate-500"
                    >
                      {image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={image} alt="" className="max-h-8 max-w-[70px] object-contain" />
                      )}
                      <span>{String(item.name ?? '')}</span>
                    </div>
                  )
                })}
              </div>
            </section>
          )
        }

        if (block.blockType === 'bento') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '核心能力' : 'CAPABILITIES'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {items.map((item, i) => {
                    const large = item.size === 'large'
                    const Icon = bentoIcons[String(item.icon || 'sparkles')] || Sparkles
                    const image = isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : ''
                    return (
                      <div
                        key={i}
                        className={`group relative overflow-hidden rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                          large
                            ? 'border-navy bg-navy text-white shadow-xl shadow-navy/15 md:col-span-2 md:row-span-2'
                            : 'border-slate-200/70 bg-white hover:border-teal/40 hover:shadow-xl hover:shadow-navy/10'
                        }`}
                      >
                        {image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={image}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover opacity-10 transition-transform duration-700 group-hover:scale-105"
                          />
                        )}
                        <div className="relative flex h-full flex-col">
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                              large ? 'bg-white/10 text-teal' : 'bg-teal/10 text-teal'
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className={large ? 'mt-auto pt-24' : 'mt-6'}>
                            <h3 className={`text-lg font-bold ${large ? 'text-white' : 'text-navy'}`}>
                              {field(item, 'title', locale)}
                            </h3>
                            <p
                              className={`mt-2 text-sm leading-relaxed ${large ? 'text-slate-300' : 'text-muted-foreground'}`}
                            >
                              {field(item, 'description', locale)}
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'feature-split') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="bg-white">
              <div className="container-shell">
                {items.map((item, i) => {
                  const points = (item.points as PageBlock[] | undefined) || []
                  const image = isMedia(item.image as MediaItem) ? mediaUrl(item.image as MediaItem) : ''
                  return (
                    <div
                      key={i}
                      className={`grid grid-cols-1 items-center gap-12 border-t border-slate-100 py-20 lg:grid-cols-2 lg:gap-20 ${i === 0 ? 'border-t-0' : ''}`}
                    >
                      <div className={item.reverse ? 'lg:order-2' : ''}>
                        {Boolean(item.number) && (
                          <span className="text-xs font-bold tracking-[0.25em] text-teal">
                            {String(item.number)}
                          </span>
                        )}
                        <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl">
                          {field(item, 'heading', locale)}
                        </h3>
                        <p className="mt-5 text-base leading-[1.85] text-muted-foreground">
                          {field(item, 'body', locale)}
                        </p>
                        <ul className="mt-7 space-y-3">
                          {points.map((point, p) => (
                            <li key={p} className="flex items-start gap-3 text-sm text-slate-700">
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                                <Check className="h-3 w-3" />
                              </span>
                              {field(point, 'text', locale)}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className={item.reverse ? 'lg:order-1' : ''}>
                        {image ? (
                          <div className="product-frame aspect-[4/3]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={image} alt="" className="h-full w-full" loading="lazy" />
                          </div>
                        ) : (
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-slate-100 to-teal-50 p-10">
                            <div className="absolute inset-0 bg-grid opacity-40" />
                            <span className="relative text-8xl font-black text-teal/15">
                              {String(item.number || '01')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )
        }

        if (block.blockType === 'pricing') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '合作方案' : 'PRICING'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-center">
                  {items.map((item, i) => {
                    const features = (item.features as PageBlock[] | undefined) || []
                    const featured = Boolean(item.featured)
                    return (
                      <div
                        key={i}
                        className={`relative rounded-3xl border p-8 transition-all duration-300 ${
                          featured
                            ? 'border-teal bg-navy text-white shadow-2xl shadow-navy/20 lg:-translate-y-4'
                            : 'border-slate-200/80 bg-white hover:border-teal/40 hover:shadow-xl'
                        }`}
                      >
                        {featured && (
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal px-4 py-1 text-xs font-bold text-white">
                            {locale === 'zh' ? '最受欢迎' : 'Most popular'}
                          </span>
                        )}
                        <h3 className={`text-lg font-bold ${featured ? 'text-white' : 'text-navy'}`}>
                          {field(item, 'name', locale)}
                        </h3>
                        <p className={`mt-2 text-sm ${featured ? 'text-slate-300' : 'text-muted-foreground'}`}>
                          {field(item, 'description', locale)}
                        </p>
                        <div className="mt-7 flex items-end gap-1">
                          <span className={`text-4xl font-extrabold ${featured ? 'text-white' : 'text-navy'}`}>
                            {String(item.price ?? '')}
                          </span>
                          <span className={`mb-1 text-sm ${featured ? 'text-slate-300' : 'text-muted-foreground'}`}>
                            {field(item, 'period', locale)}
                          </span>
                        </div>
                        <div className={`my-7 h-px ${featured ? 'bg-white/15' : 'bg-slate-100'}`} />
                        <ul className="space-y-3">
                          {features.map((feature, f) => (
                            <li
                              key={f}
                              className={`flex items-start gap-2.5 text-sm ${featured ? 'text-slate-200' : 'text-slate-700'}`}
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                              {field(feature, 'text', locale)}
                            </li>
                          ))}
                        </ul>
                        <Button
                          asChild
                          className={`mt-8 w-full ${featured ? 'bg-teal text-white' : 'bg-navy text-white'}`}
                        >
                          <Link href={String(item.buttonHref || '/contact')}>
                            {field(item, 'buttonLabel', locale) || 'Contact us'}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'team') {
          const items = (block.items as PageBlock[] | undefined) || []
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '我们的团队' : 'OUR TEAM'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((item, i) => {
                    const avatar = isMedia(item.avatar as MediaItem) ? mediaUrl(item.avatar as MediaItem) : ''
                    return (
                      <div key={i} className="group text-center">
                        <div className="relative mx-auto aspect-square w-full max-w-[220px] overflow-hidden rounded-full bg-gradient-to-br from-teal/15 to-navy/10">
                          {avatar ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={avatar}
                              alt={String(item.name ?? '')}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <span className="flex h-full items-center justify-center text-4xl font-black text-navy/20">
                              {String(item.name ?? '').slice(0, 1)}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-5 text-base font-bold text-navy">{String(item.name ?? '')}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{field(item, 'role', locale)}</p>
                        <div className="mt-3 flex justify-center gap-2">
                          {Boolean(item.email) && (
                            <a
                              href={`mailto:${String(item.email)}`}
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-muted-foreground transition hover:border-teal hover:text-teal"
                            >
                              <Mail className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {Boolean(item.linkedin) && (
                            <a
                              href={String(item.linkedin)}
                              target="_blank"
                              rel="noreferrer"
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-muted-foreground transition hover:border-teal hover:text-teal"
                            >
                              <Linkedin className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'quote') {
          const avatar = isMedia(block.avatar as MediaItem) ? mediaUrl(block.avatar as MediaItem) : ''
          return (
            <section key={key} className="section-pad bg-slate-50">
              <div className="container-shell max-w-4xl text-center">
                <Quote className="mx-auto h-12 w-12 text-teal/25" />
                <blockquote className="mt-8 text-2xl font-medium leading-[1.6] tracking-tight text-navy sm:text-4xl">
                  “{field(block, 'quote', locale)}”
                </blockquote>
                <div className="mt-10 flex items-center justify-center gap-3">
                  {avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal/10 text-sm font-bold text-teal">
                      {String(block.author ?? '').slice(0, 1)}
                    </span>
                  )}
                  <div className="text-left">
                    <p className="text-sm font-bold text-navy">{String(block.author ?? '')}</p>
                    <p className="text-xs text-muted-foreground">
                      {field(block, 'role', locale)}
                      {block.company ? ` · ${String(block.company)}` : ''}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )
        }

        if (block.blockType === 'video') {
          return (
            <section key={key} className="section-pad bg-white">
              <div className="container-shell">
                <SectionHeading
                  label={locale === 'zh' ? '视频介绍' : 'WATCH'}
                  title={field(block, 'heading', locale)}
                  description={field(block, 'subheading', locale)}
                  align="center"
                />
                <div className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-[1.75rem] bg-navy shadow-2xl shadow-navy/20">
                  <div className="aspect-video w-full">
                    <iframe
                      src={videoEmbed(String(block.url ?? ''))}
                      title={field(block, 'heading', locale) || 'Video'}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
                <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Play className="h-3.5 w-3.5 text-teal" />
                  {locale === 'zh' ? '点击播放，了解我们的工厂与服务' : 'Press play to see our factory and services'}
                </p>
              </div>
            </section>
          )
        }

        return null
      })}
    </>
  )
}
