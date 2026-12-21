export interface PageTemplateBlock {
  blockType: string
  [key: string]: unknown
}

export interface PageTemplate {
  id: string
  nameEn: string
  nameZh: string
  descriptionEn: string
  descriptionZh: string
  /** Short label shown on template cards. */
  tagZh: string
  blocks: PageTemplateBlock[]
}

/**
 * Ready-to-use page templates for the guided "Create page" flow.
 * Every block payload below satisfies the required fields of its block config,
 * so a template page can be created (and saved) without any extra editing.
 * `layout` previews are derived from `blockType` at runtime.
 */
export const PAGE_TEMPLATES: PageTemplate[] = [
  {
    id: 'blank',
    nameEn: 'Blank starter',
    nameZh: '空白起步页',
    descriptionEn: 'One hero banner with placeholder copy. Add the rest from the Layout palette.',
    descriptionZh: '只含一个主视觉横幅，其余内容用布局面板按需添加，适合完全自由搭建。',
    tagZh: '最自由',
    blocks: [
      {
        blockType: 'hero',
        eyebrowEn: 'NEW PAGE',
        eyebrowZh: '新页面',
        titleEn: 'Your headline here',
        titleZh: '在这里填写主标题',
        subtitleEn: 'Replace this text with a short introduction to your page.',
        subtitleZh: '用一两句话介绍这个页面的内容，访客会先看到这里。',
        buttonLabelEn: 'Contact us',
        buttonLabelZh: '联系我们',
        buttonHref: '/contact',
      },
    ],
  },
  {
    id: 'landing',
    nameEn: 'Landing page',
    nameZh: '产品 / 服务落地页',
    descriptionEn: 'Hero + four selling points + closing call to action. Best for campaigns and services.',
    descriptionZh: '主视觉 + 四个卖点 + 结尾行动号召，适合推广单条产品线或服务。',
    tagZh: '最常用',
    blocks: [
      {
        blockType: 'hero',
        eyebrowEn: 'INDUSTRIAL SUPPLY',
        eyebrowZh: '工业品供应',
        titleEn: 'Reliable supply, engineered for your production line',
        titleZh: '稳定供应，为您的产线量身定制',
        subtitleEn:
          'Share your specifications and target quantity — we will reply with a sourcing plan and quotation.',
        subtitleZh: '告诉我们规格与目标数量，我们会给出采购方案与报价。',
        buttonLabelEn: 'Get a quote',
        buttonLabelZh: '获取报价',
        buttonHref: '/contact',
      },
      {
        blockType: 'features',
        headingEn: 'Why buyers choose us',
        headingZh: '客户为什么选择我们',
        subheadingEn: 'Four practical advantages, from sourcing to delivery.',
        subheadingZh: '从选品到交付，四个实实在在的优势。',
        items: [
          {
            titleEn: 'Verified supplier network',
            titleZh: '严选供应网络',
            descriptionEn: 'Every factory is audited before it joins our approved list.',
            descriptionZh: '每家工厂进入合作名单前都会完成资质审核。',
            icon: 'shield',
          },
          {
            titleEn: 'Flexible order quantities',
            titleZh: '灵活起订量',
            descriptionEn: 'Start with a trial order and scale as your demand grows.',
            descriptionZh: '支持试单，随着需求增长再逐步放量。',
            icon: 'check',
          },
          {
            titleEn: 'Global shipping experience',
            titleZh: '全球物流经验',
            descriptionEn: 'Export packing and shipping options for every major market.',
            descriptionZh: '熟悉主要出口市场的包装与运输方式。',
            icon: 'truck',
          },
          {
            titleEn: 'Quality documentation',
            titleZh: '质量文件齐全',
            descriptionEn: 'Inspection reports and certificates issued per order when required.',
            descriptionZh: '按订单提供检验报告与相关证书。',
            icon: 'globe',
          },
        ],
      },
      {
        blockType: 'cta',
        titleEn: 'Ready to discuss your project?',
        titleZh: '准备好聊聊您的项目了吗？',
        descriptionEn: 'Send your drawings or specifications and we will get back within one business day.',
        descriptionZh: '发送图纸或规格要求，我们将在一个工作日内回复。',
        buttonLabelEn: 'Contact us',
        buttonLabelZh: '联系我们',
        buttonHref: '/contact',
      },
    ],
  },
  {
    id: 'company',
    nameEn: 'About us',
    nameZh: '公司介绍',
    descriptionEn: 'Company hero + story + key numbers + call to action.',
    descriptionZh: '公司主视觉 + 品牌故事 + 关键数据 + 结尾行动号召，适合 About 页面。',
    tagZh: '企业背书',
    blocks: [
      {
        blockType: 'hero',
        eyebrowEn: 'ABOUT US',
        eyebrowZh: '关于我们',
        titleEn: 'Built for industry, driven by partnership',
        titleZh: '立足工业，与客户共同成长',
        subtitleEn: 'A trusted export partner connecting global buyers with dependable manufacturers.',
        subtitleZh: '值得信赖的外贸伙伴，连接全球买家与可靠工厂。',
        buttonLabelEn: 'Work with us',
        buttonLabelZh: '开始合作',
        buttonHref: '/contact',
      },
      {
        blockType: 'content',
        headingEn: 'Who we are',
        headingZh: '我们是谁',
        bodyEn:
          'We combine carefully selected factories with hands-on engineering support, so buyers receive consistent quality, clear communication and on-time delivery. From the first enquiry to the final shipment, one team stays accountable for your order.',
        bodyZh:
          '我们将严选工厂与工程支持结合在一起，让买家获得稳定的品质、清晰的沟通与准时的交付。从第一次询盘到最终出货，始终由同一个团队对您的订单负责。',
        imagePosition: 'right',
      },
      {
        blockType: 'stats',
        headingEn: 'Our track record',
        headingZh: '我们的成绩',
        items: [
          { value: '15+', labelEn: 'Years in export', labelZh: '年出口经验' },
          { value: '40+', labelEn: 'Export markets', labelZh: '出口市场' },
          { value: '2,500+', labelEn: 'Products supplied', labelZh: '供应产品' },
          { value: '98%', labelEn: 'Client retention', labelZh: '客户续单率' },
        ],
      },
      {
        blockType: 'cta',
        titleEn: 'Let us build a long-term partnership',
        titleZh: '期待与您建立长期合作',
        descriptionEn: 'Tell us what you source today and where you want to grow next.',
        descriptionZh: '告诉我们您目前采购的产品，以及下一步的业务计划。',
        buttonLabelEn: 'Talk to our team',
        buttonLabelZh: '联系团队',
        buttonHref: '/contact',
      },
    ],
  },
  {
    id: 'product',
    nameEn: 'Product detail',
    nameZh: '产品详情页',
    descriptionEn: 'Product hero + specification table + inquiry form + CTA. No images required.',
    descriptionZh: '产品主视觉 + 规格参数表 + 询盘表单 + 行动号召，无需先准备图片。',
    tagZh: '产品展示',
    blocks: [
      {
        blockType: 'hero',
        eyebrowEn: 'PRODUCT',
        eyebrowZh: '产品详情',
        titleEn: 'Product name',
        titleZh: '产品名称',
        subtitleEn: 'One sentence that explains the product and who it is for.',
        subtitleZh: '用一句话说明产品是什么，以及适合哪些客户。',
        buttonLabelEn: 'Request a quote',
        buttonLabelZh: '获取报价',
        buttonHref: '/contact',
      },
      {
        blockType: 'spec-table',
        headingEn: 'Key specifications',
        headingZh: '主要规格参数',
        subheadingEn: 'Replace these example values with your real product data.',
        subheadingZh: '请把示例数据替换为真实的产品参数。',
        downloadLabelEn: 'Download data sheet',
        downloadLabelZh: '下载资料表',
        rows: [
          { labelEn: 'Model', labelZh: '型号', valueEn: 'NT-100', valueZh: 'NT-100', highlight: true },
          { labelEn: 'Material', labelZh: '材质', valueEn: 'Aluminum alloy', valueZh: '铝合金' },
          { labelEn: 'Lead time', labelZh: '交期', valueEn: '15–25 days', valueZh: '15–25 天' },
          { labelEn: 'Customization', labelZh: '定制', valueEn: 'OEM / ODM available', valueZh: '支持 OEM / ODM' },
        ],
      },
      {
        blockType: 'inquiry-form',
        headingEn: 'Request a quotation',
        headingZh: '获取产品报价',
        subheadingEn: 'Tell us the quantity and destination port, and we will send a detailed offer.',
        subheadingZh: '告诉我们数量和目的港，我们会发送详细报价。',
        sideTitleEn: 'We reply within one business day',
        sideTitleZh: '我们会在一个工作日内回复',
        sideTextEn: 'You can also email us directly with your drawings or specifications.',
        sideTextZh: '您也可以直接发送图纸或规格到我们的邮箱。',
      },
      {
        blockType: 'cta',
        titleEn: 'Need samples before ordering?',
        titleZh: '下单前需要样品？',
        descriptionEn: 'Ask for sample availability and lead time — we will arrange it with the factory.',
        descriptionZh: '欢迎询问样品库存与打样时间，我们会与工厂协调安排。',
        buttonLabelEn: 'Request a sample',
        buttonLabelZh: '申请样品',
        buttonHref: '/contact',
      },
    ],
  },
  {
    id: 'contact',
    nameEn: 'Contact & inquiry',
    nameZh: '联系与询盘',
    descriptionEn: 'Hero + quick contact methods + inquiry form + map block.',
    descriptionZh: '主视觉 + 快捷联系方式 + 询盘表单 + 地图与地址，适合 Contact 页面。',
    tagZh: '转化必备',
    blocks: [
      {
        blockType: 'hero',
        eyebrowEn: 'CONTACT',
        eyebrowZh: '联系我们',
        titleEn: 'Talk to our export team',
        titleZh: '联系我们的外贸团队',
        subtitleEn: 'Send an inquiry and we will reply within one business day.',
        subtitleZh: '提交询盘，我们会在一个工作日内回复。',
        buttonLabelEn: 'Send an inquiry',
        buttonLabelZh: '提交询盘',
        buttonHref: '#inquiry',
      },
      {
        blockType: 'contact-actions',
        headingEn: 'How can we help?',
        headingZh: '我们能为您做什么？',
        subheadingEn: 'Choose the channel that suits you best.',
        subheadingZh: '选择最方便的方式联系我们。',
        items: [
          {
            type: 'email',
            labelEn: 'Email',
            labelZh: '邮箱',
            value: 'sales@novatrade.example',
            href: 'mailto:sales@novatrade.example',
          },
          {
            type: 'phone',
            labelEn: 'Phone',
            labelZh: '电话',
            value: '+86 755 0000 0000',
            href: 'tel:+8675500000000',
          },
          {
            type: 'whatsapp',
            labelEn: 'WhatsApp',
            labelZh: 'WhatsApp',
            value: '+86 138 0000 0000',
            href: 'https://wa.me/8613800000000',
          },
        ],
      },
      {
        blockType: 'inquiry-form',
        headingEn: 'Send us a message',
        headingZh: '给我们留言',
        subheadingEn: 'Share your product, quantity and destination — the more detail, the faster we can quote.',
        subheadingZh: '请写明产品、数量与目的地，信息越完整，报价越快。',
        sideTitleEn: 'We reply within one business day',
        sideTitleZh: '我们会在一个工作日内回复',
        sideTextEn: 'For urgent requests, call or message us on WhatsApp.',
        sideTextZh: '如有紧急需求，请直接电话或 WhatsApp 联系我们。',
      },
      {
        blockType: 'map',
        headingEn: 'Visit our office',
        headingZh: '到访我们',
        addressEn: 'Block B, 18th Floor, Trade Tower, Shenzhen, Guangdong, China',
        addressZh: '中国广东省深圳市贸易大厦 B 座 18 楼',
        phone: '+86 755 0000 0000',
        email: 'sales@novatrade.example',
        hoursEn: 'Mon–Fri, 9:00–18:00 (GMT+8)',
        hoursZh: '周一至周五 9:00–18:00（北京时间）',
      },
    ],
  },
  {
    id: 'faq',
    nameEn: 'FAQ page',
    nameZh: '常见问题页',
    descriptionEn: 'Hero + FAQ accordion + closing CTA. Replace the sample questions with your own.',
    descriptionZh: '主视觉 + 常见问题折叠 + 行动号召，把示例问答替换成您的真实问题即可。',
    tagZh: '答疑转化',
    blocks: [
      {
        blockType: 'hero',
        eyebrowEn: 'SUPPORT',
        eyebrowZh: '客户支持',
        titleEn: 'Frequently asked questions',
        titleZh: '常见问题',
        subtitleEn: 'Answers about ordering, samples, payment and shipping.',
        subtitleZh: '关于下单、样品、付款与运输的常见解答。',
      },
      {
        blockType: 'faq',
        headingEn: 'Before you order',
        headingZh: '下单前常见问题',
        subheadingEn: 'Still unsure about something? Contact us and we will answer directly.',
        subheadingZh: '还有疑问？欢迎直接联系我们。',
        items: [
          {
            questionEn: 'What is the minimum order quantity?',
            questionZh: '最小起订量是多少？',
            answerEn:
              'It depends on the product and customization level. Trial orders are available for most items — tell us your target quantity and we will confirm the details.',
            answerZh:
              '起订量取决于产品和定制程度。大部分产品支持试单，告诉我们您的目标数量，我们会确认具体要求。',
          },
          {
            questionEn: 'Can I request samples before ordering?',
            questionZh: '下单前可以申请样品吗？',
            answerEn:
              'Yes. Samples are available for most products. Sampling time and courier cost depend on the item and are confirmed before we proceed.',
            answerZh: '可以，大部分产品都支持打样。打样时间和快递费用视产品而定，会在开始前与您确认。',
          },
          {
            questionEn: 'Which payment terms do you accept?',
            questionZh: '支持哪些付款方式？',
            answerEn:
              'We typically start with a deposit and balance before shipment. Exact terms are agreed in the quotation according to the order value and cooperation stage.',
            answerZh:
              '通常采用“订金 + 发货前尾款”的方式。具体条款会根据订单金额与合作阶段在报价中确认。',
          },
          {
            questionEn: 'How do you arrange shipping?',
            questionZh: '运输如何安排？',
            answerEn:
              'We can quote EXW, FOB, CIF or door-to-door delivery depending on your preference, and prepare export packing and documents for the destination market.',
            answerZh:
              '可根据您的需要报 EXW、FOB、CIF 或门到门价格，并按目的市场要求准备出口包装与单据。',
          },
        ],
      },
      {
        blockType: 'cta',
        titleEn: 'Still have questions?',
        titleZh: '还有其他问题？',
        descriptionEn: 'Send us a message and a real person will get back to you.',
        descriptionZh: '给我们留言，会有专人与您联系。',
        buttonLabelEn: 'Ask a question',
        buttonLabelZh: '提交问题',
        buttonHref: '/contact',
      },
    ],
  },
]

export const PAGE_TEMPLATE_BY_ID: Record<string, PageTemplate> = Object.fromEntries(
  PAGE_TEMPLATES.map((template) => [template.id, template]),
)
