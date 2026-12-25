import type { CollectionConfig } from 'payload'

import { withBlockPresentation } from '../blocks/blockPresentation'
import { pagePreviewUrl, previewButtonComponent } from '../components/admin/preview'
import { AnnouncementBlock } from '../blocks/AnnouncementBlock'
import { BeforeAfterBlock } from '../blocks/BeforeAfterBlock'
import { BentoBlock } from '../blocks/BentoBlock'
import { CalculatorBlock } from '../blocks/CalculatorBlock'
import { CapabilityRadarBlock } from '../blocks/CapabilityRadarBlock'
import { CaseStudyBlock } from '../blocks/CaseStudyBlock'
import { CertificatesBlock } from '../blocks/CertificatesBlock'
import { CollageBlock } from '../blocks/CollageBlock'
import { ContainerPlannerBlock } from '../blocks/ContainerPlannerBlock'
import { CookieConsentBlock } from '../blocks/CookieConsentBlock'
import { ComparisonBlock } from '../blocks/ComparisonBlock'
import { ContactActionsBlock } from '../blocks/ContactActionsBlock'
import { ContentBlock } from '../blocks/ContentBlock'
import { CountdownBlock } from '../blocks/CountdownBlock'
import { CounterBlock } from '../blocks/CounterBlock'
import { CtaBlock } from '../blocks/CtaBlock'
import { CtaSplitBlock } from '../blocks/CtaSplitBlock'
import { DownloadBlock } from '../blocks/DownloadBlock'
import { FeatureSplitBlock } from '../blocks/FeatureSplitBlock'
import { LanguageCardsBlock } from '../blocks/LanguageCardsBlock'
import { LandedCostBlock } from '../blocks/LandedCostBlock'
import { FaqSearchBlock } from '../blocks/FaqSearchBlock'
import { FaqTabsBlock } from '../blocks/FaqTabsBlock'
import { FeatureTabsBlock } from '../blocks/FeatureTabsBlock'
import { FaqBlock } from '../blocks/FaqBlock'
import { FeatureBlock } from '../blocks/FeatureBlock'
import { FilterableGalleryBlock } from '../blocks/FilterableGalleryBlock'
import { FinishLabBlock } from '../blocks/FinishLabBlock'
import { FreightCompareBlock } from '../blocks/FreightCompareBlock'
import { GlobalOfficesBlock } from '../blocks/GlobalOfficesBlock'
import { FlipCardsBlock } from '../blocks/FlipCardsBlock'
import { GalleryBlock } from '../blocks/GalleryBlock'
import { HeroBlock } from '../blocks/HeroBlock'
import { ImageAccordionBlock } from '../blocks/ImageAccordionBlock'
import { HotspotBlock } from '../blocks/HotspotBlock'
import { HeroCarouselBlock } from '../blocks/HeroCarouselBlock'
import { ImageHeroBlock } from '../blocks/ImageHeroBlock'
import { ImageMarqueeBlock } from '../blocks/ImageMarqueeBlock'
import { IndustryCardsBlock } from '../blocks/IndustryCardsBlock'
import { InquiryFormBlock } from '../blocks/InquiryFormBlock'
import { HorizontalShowcaseBlock } from '../blocks/HorizontalShowcaseBlock'
import { HorizontalTimelineBlock } from '../blocks/HorizontalTimelineBlock'
import { HoverRevealListBlock } from '../blocks/HoverRevealListBlock'
import { IncotermsGuideBlock } from '../blocks/IncotermsGuideBlock'
import { LogoOrbitBlock } from '../blocks/LogoOrbitBlock'
import { ParallaxDuoBlock } from '../blocks/ParallaxDuoBlock'
import { QuoteParallaxBlock } from '../blocks/QuoteParallaxBlock'
import { SpecTableBlock } from '../blocks/SpecTableBlock'
import { SampleKitBlock } from '../blocks/SampleKitBlock'
import { StackingCardsBlock } from '../blocks/StackingCardsBlock'
import { FaqSplitBlock } from '../blocks/FaqSplitBlock'
import { FlipWordsBlock } from '../blocks/FlipWordsBlock'
import { ProductSpotlightBlock } from '../blocks/ProductSpotlightBlock'
import { RadialProcessBlock } from '../blocks/RadialProcessBlock'
import { RevealImageBlock } from '../blocks/RevealImageBlock'
import { ScrollHighlightTextBlock } from '../blocks/ScrollHighlightTextBlock'
import { TestimonialMarqueeBlock } from '../blocks/TestimonialMarqueeBlock'
import { VerticalTabsBlock } from '../blocks/VerticalTabsBlock'
import { LogoCloudBlock } from '../blocks/LogoCloudBlock'
import { LogoStripBlock } from '../blocks/LogoStripBlock'
import { MapBlock } from '../blocks/MapBlock'
import { PageListBlock } from '../blocks/PageListBlock'
import { MasonryBlock } from '../blocks/MasonryBlock'
import { MediaTextBlock } from '../blocks/MediaTextBlock'
import { NewsletterBlock } from '../blocks/NewsletterBlock'
import { NewsBlock } from '../blocks/NewsBlock'
import { PricingBlock } from '../blocks/PricingBlock'
import { PricingToggleBlock } from '../blocks/PricingToggleBlock'
import { Product360Block } from '../blocks/Product360Block'
import { ProductCompareBlock } from '../blocks/ProductCompareBlock'
import { ProductConfiguratorBlock } from '../blocks/ProductConfiguratorBlock'
import { ProductListBlock } from '../blocks/ProductListBlock'
import { ProgressBlock } from '../blocks/ProgressBlock'
import { ProductBlock } from '../blocks/ProductBlock'
import { ProductTabsBlock } from '../blocks/ProductTabsBlock'
import { QcDashboardBlock } from '../blocks/QcDashboardBlock'
import { QuoteBlock } from '../blocks/QuoteBlock'
import { QuoteWizardBlock } from '../blocks/QuoteWizardBlock'
import { ScrollRevealBlock } from '../blocks/ScrollRevealBlock'
import { TestimonialListBlock } from '../blocks/TestimonialListBlock'
import { SpotlightCardsBlock } from '../blocks/SpotlightCardsBlock'
import { StatsBlock } from '../blocks/StatsBlock'
import { TeamBlock } from '../blocks/TeamBlock'
import { TradeMarketsBlock } from '../blocks/TradeMarketsBlock'
import { StepsBlock } from '../blocks/StepsBlock'
import { StickyScrollBlock } from '../blocks/StickyScrollBlock'
import { TestimonialCarouselBlock } from '../blocks/TestimonialCarouselBlock'
import { VideoGalleryBlock } from '../blocks/VideoGalleryBlock'
import { TextMarqueeBlock } from '../blocks/TextMarqueeBlock'
import { VideoBlock } from '../blocks/VideoBlock'
import { VideoHeroBlock } from '../blocks/VideoHeroBlock'
import { TestimonialsBlock } from '../blocks/TestimonialsBlock'
import { TimelineBlock } from '../blocks/TimelineBlock'
import { TimelineVerticalBlock } from '../blocks/TimelineVerticalBlock'
import { VideoTestimonialsBlock } from '../blocks/VideoTestimonialsBlock'
import { TabbedHeroBlock } from '../blocks/TabbedHeroBlock'
import { FactoryTourBlock } from '../blocks/FactoryTourBlock'
import { ComplianceCheckerBlock } from '../blocks/ComplianceCheckerBlock'
import { SailingScheduleBlock } from '../blocks/SailingScheduleBlock'
import { EsgDashboardBlock } from '../blocks/EsgDashboardBlock'
import { MeetingSchedulerBlock } from '../blocks/MeetingSchedulerBlock'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'titleEn',
    defaultColumns: ['titleEn', 'slug', 'showInNavigation', 'sortOrder'],
    description: 'Create custom pages from reusable content blocks.',
    preview: pagePreviewUrl,
    components: {
      beforeList: ['/components/admin/PagesListBanner#PagesListBanner'],
      edit: {
        PreviewButton: previewButtonComponent,
      },
    },
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'titleEn', type: 'text', required: true, label: 'Title (EN)' },
        { name: 'titleZh', type: 'text', required: true, label: 'Title (ZH)' },
      ],
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'URL path, e.g. quality-control (renders at /en/quality-control)' },
    },
    {
      name: 'layout',
      type: 'blocks',
      label: { en: 'Page layout', zh: '页面内容' },
      admin: {
        initCollapsed: true,
        description: {
          en: 'Add sections from the Layout palette above — click a card to append it, or drag it into the layout to insert it anywhere. Rows start collapsed with a summary; expand a row to edit its content.',
          zh: '通过上方的「布局面板」添加区块：点击卡片追加到末尾，或拖入布局中的指定位置。每行默认折叠并显示摘要，展开即可编辑内容。',
        },
        components: {
          beforeInput: ['/components/admin/BlockPalette#BlockPalette'],
        },
      },
      blocks: withBlockPresentation([
        // Heroes & banners
        HeroBlock,
        HeroCarouselBlock,
        ImageHeroBlock,
        VideoHeroBlock,
        CollageBlock,
        AnnouncementBlock,
        CountdownBlock,
        TextMarqueeBlock,
        FlipWordsBlock,
        TabbedHeroBlock,
        // Content & storytelling
        ContentBlock,
        MediaTextBlock,
        FeatureSplitBlock,
        FeatureBlock,
        BentoBlock,
        StatsBlock,
        CounterBlock,
        TimelineBlock,
        TimelineVerticalBlock,
        HorizontalTimelineBlock,
        StepsBlock,
        ProgressBlock,
        RadialProcessBlock,
        BeforeAfterBlock,
        FeatureTabsBlock,
        VerticalTabsBlock,
        ScrollRevealBlock,
        StickyScrollBlock,
        ScrollHighlightTextBlock,
        RevealImageBlock,
        QuoteBlock,
        QuoteParallaxBlock,
        FlipCardsBlock,
        SpotlightCardsBlock,
        // Products & trade tools
        ProductBlock,
        ProductListBlock,
        ProductTabsBlock,
        ProductSpotlightBlock,
        Product360Block,
        ProductConfiguratorBlock,
        ProductCompareBlock,
        ContainerPlannerBlock,
        TradeMarketsBlock,
        QcDashboardBlock,
        IncotermsGuideBlock,
        SpecTableBlock,
        ComparisonBlock,
        PricingBlock,
        PricingToggleBlock,
        CalculatorBlock,
        DownloadBlock,
        IndustryCardsBlock,
        LandedCostBlock,
        FreightCompareBlock,
        FinishLabBlock,
        ComplianceCheckerBlock,
        SailingScheduleBlock,
        // Media & galleries
        GalleryBlock,
        MasonryBlock,
        FilterableGalleryBlock,
        VideoBlock,
        VideoGalleryBlock,
        ImageMarqueeBlock,
        ImageAccordionBlock,
        HorizontalShowcaseBlock,
        StackingCardsBlock,
        HotspotBlock,
        HoverRevealListBlock,
        ParallaxDuoBlock,
        FactoryTourBlock,
        // Social proof & company
        TestimonialsBlock,
        TestimonialListBlock,
        TestimonialCarouselBlock,
        TestimonialMarqueeBlock,
        VideoTestimonialsBlock,
        LogoCloudBlock,
        LogoStripBlock,
        LogoOrbitBlock,
        TeamBlock,
        NewsBlock,
        CaseStudyBlock,
        CertificatesBlock,
        FaqBlock,
        FaqTabsBlock,
        FaqSearchBlock,
        FaqSplitBlock,
        GlobalOfficesBlock,
        CapabilityRadarBlock,
        EsgDashboardBlock,
        // Conversion & utilities
        CtaBlock,
        CtaSplitBlock,
        InquiryFormBlock,
        QuoteWizardBlock,
        NewsletterBlock,
        ContactActionsBlock,
        MapBlock,
        PageListBlock,
        LanguageCardsBlock,
        CookieConsentBlock,
        SampleKitBlock,
        MeetingSchedulerBlock,
      ]),
      minRows: 1,
    },
    {
      name: 'showInNavigation',
      type: 'checkbox',
      defaultValue: false,
      label: 'Show in fallback navigation',
      admin: {
        description:
          'Only used when the Header Menu global has not been configured yet. Once the menu is managed in Globals → Header Menu, add pages there instead.',
      },
    },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
  ],
}
