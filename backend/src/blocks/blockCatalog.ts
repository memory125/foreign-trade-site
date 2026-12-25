import { BLOCK_GROUPS, BLOCK_PRESENTATION, type BlockGroupKey } from './blockPresentation'

export interface BlockCatalogEntry {
  slug: string
  group: BlockGroupKey
  nameEn: string
  nameZh: string
  summaryEn: string
  summaryZh: string
  image: string
}

export const BLOCK_GROUP_ORDER: BlockGroupKey[] = [
  'heroes',
  'content',
  'commerce',
  'media',
  'proof',
  'convert',
]

export { BLOCK_GROUPS }

/**
 * Display copy for the Layout Library and the editor palette.
 * Group, English summary and preview image are derived from `BLOCK_PRESENTATION`.
 * Keep the tuple order aligned with the grouped order editors see in the page builder.
 */
const BLOCK_COPY: Array<[slug: string, nameEn: string, nameZh: string, summaryZh: string]> = [
  // Heroes & banners
  ['hero', 'Hero banner', '主视觉横幅', '左文右图的首屏横幅，适合放核心卖点与询盘按钮。'],
  ['hero-carousel', 'Hero carousel', '轮播主视觉', '全宽多图轮播，带左右箭头和分页圆点。'],
  ['image-hero', 'Image hero (Ken Burns)', '大图主视觉', '全幅图片叠加底部标题，带缓慢推近动效。'],
  ['video-hero', 'Video background hero', '视频背景主视觉', '以视频作背景，中央显示播放按钮与标题。'],
  ['collage', 'Image collage hero', '拼贴主视觉', '一张大图配三张小图的拼贴式首屏。'],
  ['announcement', 'Announcement bar', '顶部公告条', '页面顶部的细长通知条，可放促销或展会信息。'],
  ['countdown', 'Countdown banner', '倒计时横幅', '带四个数字格子的活动倒计时横幅。'],
  ['text-marquee', 'Text marquee', '文字跑马灯', '多行超大文字横向滚动，制造视觉节奏。'],
  ['flip-words', 'Rotating headline', '轮换标题', '居中标题中有一个关键词自动翻转轮换。'],
  ['tabbed-hero', 'Tabbed product hero', '标签式主视觉', '顶部标签切换产品主题，主视觉图片、标题、数据与按钮同步切换。'],

  // Content & storytelling
  ['content', 'Content section', '图文内容区', '长文本内容区，可选配图与左右布局，适合介绍与说明。'],
  ['media-text', 'Media + text row', '图文交替行', '图片与文字左右交替的多行内容，适合案例或流程说明。'],
  ['feature-split', 'Feature split', '分栏卖点', '一侧清单、一侧视觉卡片的分栏卖点区。'],
  ['features', 'Feature grid', '卖点网格', '带图标的卖点卡片网格，适合罗列优势与能力。'],
  ['bento', 'Bento grid', 'Bento 便当格', '大小不一的卡片网格，展示多维度亮点。'],
  ['stats', 'Number strip', '数据条', '深色背景的四项关键数据，适合资质与产能展示。'],
  ['counters', 'Animated counters', '数字滚动', '四个滚动计数数字和标签，带入场动画。'],
  ['timeline', 'Timeline', '横向时间轴', '横向时间轴与交替排列的里程碑卡片。'],
  ['timeline-vertical', 'Vertical timeline', '纵向时间轴', '纵向时间轴与交替排列的里程碑卡片。'],
  ['horizontal-timeline', 'Horizontal timeline', '大年份横向时间轴', '大号年份横向排列的里程碑时间轴。'],
  ['steps', 'Process steps', '流程步骤', '四步流程卡片，用轨道线连接。'],
  ['progress', 'Progress bars', '进度条', '带百分比数字的进度条列表。'],
  ['radial-process', 'Process wheel', '环形流程', '五个编号阶段组成的环形流程轮盘。'],
  ['before-after', 'Before / after slider', '前后对比', '可拖动分割线的前后对比图片。'],
  ['feature-tabs', 'Feature tabs', '功能标签页', '顶部标签切换，大图预览面板展示细节。'],
  ['vertical-tabs', 'Vertical tabs', '侧边标签页', '左侧竖向标签配右侧内容面板。'],
  ['scroll-reveal', 'Scroll reveal images', '滚动显现图', '滚动时图片分批出现，旁边配固定文字。'],
  ['sticky-scroll', 'Sticky scroll story', '粘性滚动故事', '左侧固定文字与右侧滚动故事卡片。'],
  ['scroll-highlight-text', 'Scroll highlight text', '滚动高亮文字', '大段声明文字随滚动逐词高亮。'],
  ['reveal-image', 'Expanding image', '展开图片', '滚动时图片在幕布之间展开的展示效果。'],
  ['quote', 'Big quote', '大引用', '居中的超大引用语和署名。'],
  ['quote-parallax', 'Parallax quote', '视差引用', '玻璃质感引用卡片叠在视差图片上。'],
  ['flip-cards', 'Flip cards', '翻转卡片', '三张翻转卡片，其中一张展示背面介绍。'],
  ['spotlight-cards', 'Spotlight cards', '聚光卡片', '深色卡片跟随鼠标的聚光效果。'],

  // Products & trade tools
  ['products', 'Product showcase', '产品展示', '三列产品卡片，直接展示现有产品。'],
  ['product-list', 'CMS product list', '可筛选产品列表', '带搜索和筛选工具栏的产品列表（读取产品库）。'],
  ['product-tabs', 'Product tabs', '产品分类标签', '按分类切换的产品标签页与产品聚焦卡片。'],
  ['product-spotlight', 'Product spotlight', '产品聚焦', '大图产品展示，含规格、价格和双按钮（需上传图片）。'],
  ['product-360', '360° product viewer', '360° 产品查看器', '带旋转箭头和帧缩略图的 360° 产品查看器。'],
  ['product-configurator', 'Spec configurator', '规格配置器', '选项卡片配产品展示台的规格配置器。'],
  ['product-compare', 'Product comparison board', '产品对比板', '并排对比多个产品参数的对比板。'],
  ['container-planner', 'Container loading planner', '装柜计算器', '纸箱尺寸、数量与柜型的装载模拟计算器。'],
  ['trade-markets', 'Global markets explorer', '全球市场地图', '出口市场地图配区域占比列表。'],
  ['qc-dashboard', 'Quality control dashboard', '质检看板', '质检阶段与报告摘要看板。'],
  ['incoterms-guide', 'Incoterms navigator', '贸易术语导航', '常用 Incoterms 费用拆分与责任说明。'],
  ['spec-table', 'Specification table', '规格参数表', '两列技术规格表，可附资料下载链接。'],
  ['comparison', 'Comparison table', '对比表', '多列对比表，可高亮推荐列。'],
  ['pricing', 'Pricing plans', '价格方案', '三档价格方案，中间方案高亮。'],
  ['pricing-toggle', 'Pricing with period toggle', '周期切换价格表', '带月付/年付切换的价格卡片。'],
  ['calculator', 'Price calculator', '价格计算器', '带控件和结果卡片的价格估算器。'],
  ['downloads', 'Resource downloads', '资料下载', '带文件类型的可下载资料列表。'],
  ['industry-cards', 'Industry cards', '行业卡片', '图片背景的行业应用卡片。'],
  ['landed-cost', 'Landed cost estimator', '到岸成本估算器', '输入货值、数量、运输方式与税率，实时拆解运费、保险、关税与增值税，算清单件到岸成本。'],
  ['freight-compare', 'Freight mode comparator', '运输方式对比', '海运 / 空运 / 铁路 / 快递对比时效、相对成本、碳排与准班率，附动态航线与推荐场景。'],
  ['finish-lab', 'Material & finish lab', '材质工艺实验室', '拉丝、抛光、阳极氧化等材质样板切换，配性能评分、规格参数与应用场景。'],
  ['compliance-checker', 'Market compliance checker', '市场合规检查器', '按目标市场切换，查看必备单证、认证标识、标签包装、关税与清关参考。'],
  ['sailing-schedule', 'Sailing schedule board', '船期表', '按航线与开航周筛选船期，展示船名航次、开航/到港、截关与舱位状态。'],

  // Media & galleries
  ['gallery', 'Image gallery', '图片画廊', '三列两行的图片网格。'],
  ['masonry', 'Masonry gallery', '瀑布流画廊', '四列瀑布流图片墙。'],
  ['filterable-gallery', 'Filterable gallery', '可筛选画廊', '带分类筛选胶囊的图片画廊。'],
  ['video', 'Video embed', '视频嵌入', '带控制栏的嵌入视频播放器。'],
  ['video-gallery', 'Video gallery', '视频画廊', '一大两小的视频缩略图网格。'],
  ['image-marquee', 'Image marquee', '图片跑马灯', '两行横向滚动的图片条。'],
  ['image-accordion', 'Image accordion', '图片手风琴', '横向排列的图片折叠面板，一张展开。'],
  ['horizontal-showcase', 'Horizontal showcase', '横向展示', '横向滚动的展示卡片。'],
  ['stacking-cards', 'Stacking cards', '堆叠卡片', '层叠故事卡片，顶部卡片展开。'],
  ['hotspots', 'Image hotspots', '图片热点', '图片上带编号热点与详情弹层。'],
  ['hover-reveal-list', 'Hover reveal list', '悬停显现列表', '鼠标悬停时浮出图片预览的列表。'],
  ['parallax-duo', 'Parallax image duo', '双图视差', '两张交叠图片配浮动徽章。'],
  ['factory-tour', 'Interactive factory tour', '互动工厂参观', '带编号热点的工厂场景参观，切换站点并点击热点查看亮点说明。'],

  // Social proof & company
  ['testimonials', 'Testimonials', '客户评价', '三张带评分的客户评价卡片。'],
  ['testimonial-list', 'CMS testimonial list', '客户评价列表', '评分摘要配纵向评价列表（可读取客户评价库）。'],
  ['testimonial-carousel', 'Testimonial carousel', '评价轮播', '居中显示的客户评价轮播，带左右箭头。'],
  ['testimonial-marquee', 'Testimonial marquee', '评价跑马灯', '两行滚动的小型评价卡片。'],
  ['video-testimonials', 'Video testimonials', '视频评价', '带播放按钮的三张视频评价卡片。'],
  ['logos', 'Partner logo strip', '合作伙伴 Logo 条', '单行合作伙伴 Logo 展示条。'],
  ['logo-cloud', 'Logo cloud', 'Logo 云', '合作伙伴 Logo 平铺网格。'],
  ['logo-orbit', 'Logo orbit', 'Logo 环绕', '围绕中心品牌徽章旋转的 Logo 环。'],
  ['team', 'Team grid', '团队成员', '四列团队成员肖像卡片。'],
  ['news', 'News grid', '新闻动态', '三列新闻文章卡片。'],
  ['cases', 'Case study grid', '客户案例', '带显著成果数字的案例卡片。'],
  ['certificates', 'Certificates wall', '证书墙', '四张证书/认证图片墙。'],
  ['faq', 'FAQ accordion', '常见问题折叠', '展开第一项的常见问题手风琴。'],
  ['faq-tabs', 'FAQ with tabs', '分类 FAQ', '分类标签配常见问题手风琴。'],
  ['faq-search', 'FAQ with search', '可搜索 FAQ', '带搜索框和结果的常见问题。'],
  ['faq-split', 'FAQ with contact card', 'FAQ + 联系卡片', '常见问题旁配联系卡片。'],
  ['global-offices', 'Global offices & clocks', '全球办公室时钟', '各时区办公室实时时钟、昼夜与营业状态，附地址与联系方式。'],
  ['capability-radar', 'Capability radar', '能力雷达图', '多维能力雷达图叠加行业基准，可切换维度查看得分与说明。'],
  ['esg-dashboard', 'Sustainability dashboard', '可持续发展看板', '双碳、循环材料与员工关怀等支柱切换，环形进度、指标条与行动列表联动。'],

  // Conversion & utilities
  ['cta', 'CTA banner', '行动号召横幅', '居中的 CTA 横幅，含两个按钮。'],
  ['cta-split', 'Split CTA', '分栏 CTA', '一侧图片的分栏行动号召面板。'],
  ['inquiry-form', 'Inquiry form', '询盘表单', '带联系说明的询盘表单。'],
  ['quote-wizard', 'Quote wizard', '报价向导', '多步骤选择器，引导访客提交需求。'],
  ['newsletter', 'Newsletter capture', '订阅表单', '邮箱订阅卡片。'],
  ['contact-actions', 'Contact quick actions', '快捷联系方式', '三张快速联系卡片（邮箱/电话/WhatsApp 等）。'],
  ['map', 'Map + contact', '地图与联系信息', '联系信息配地图与位置标记。'],
  ['page-list', 'CMS page list', '页面列表', '两列 CMS 页面卡片列表。'],
  ['language-cards', 'Language cards', '语言切换卡片', 'English / 中文 两个语言入口卡片。'],
  ['cookie-consent', 'Cookie consent', 'Cookie 同意条', '悬浮在页面底部的 Cookie 同意条。'],
  ['sample-kit', 'Sample kit builder', '样品套件构建器', '挑选样品、调整数量，实时汇总件数、重量与备样交期，一键生成样品申请。'],
  ['meeting-scheduler', 'Meeting scheduler', '会议预约器', '选择工作日、时间、时长与时区，生成预约摘要与带参数的确认链接。'],
]

export const BLOCK_CATALOG: BlockCatalogEntry[] = BLOCK_COPY.map(
  ([slug, nameEn, nameZh, summaryZh]) => {
    const presentation = BLOCK_PRESENTATION[slug]
    if (!presentation) {
      throw new Error(`Block catalog copy references unknown block presentation "${slug}"`)
    }
    return {
      slug,
      group: presentation.group,
      nameEn,
      nameZh,
      summaryEn: presentation.alt,
      summaryZh,
      image: `/block-previews/${slug}.svg`,
    }
  },
)

export const BLOCK_CATALOG_BY_SLUG: Record<string, BlockCatalogEntry> = Object.fromEntries(
  BLOCK_CATALOG.map((block) => [block.slug, block]),
)
