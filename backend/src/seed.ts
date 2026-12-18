// @ts-nocheck
import 'dotenv/config'
import sharp from 'sharp'
import { getPayload } from 'payload'
import config from './payload.config'
import { createShowcasePage } from './seed-showcase'
import { seedSiteChrome } from './seed-site-chrome'

type Locale = 'en' | 'zh'
type L = { en: string; zh: string }

const l = (en: string, zh: string): L => ({ en, zh })

/* ------------------------------------------------------------------ */
/* Product catalogue (fictional demo data — replace with your own)     */
/* ------------------------------------------------------------------ */

const categoryData = [
  {
    slug: 'industrial-machinery',
    name: l('Industrial Machinery', '工业机械'),
    description: l(
      'Production lines, machine tools and material handling equipment for factories worldwide.',
      '面向全球工厂的生产线、机床与物料搬运设备。',
    ),
    icon: 'factory',
    sortOrder: 1,
  },
  {
    slug: 'electronic-components',
    name: l('Electronic Components', '电子元器件'),
    description: l(
      'Connectors, power modules and sensing devices engineered for industrial environments.',
      '为工业环境打造的连接器、电源模块与传感设备。',
    ),
    icon: 'cpu',
    sortOrder: 2,
  },
  {
    slug: 'packaging-materials',
    name: l('Packaging Materials', '包装材料'),
    description: l(
      'Reliable, cost-effective packaging consumables for shipping and retail.',
      '适用于运输与零售的可靠、高性价比包装耗材。',
    ),
    icon: 'package',
    sortOrder: 3,
  },
  {
    slug: 'precision-parts',
    name: l('Precision Parts', '精密零件'),
    description: l(
      'Custom-machined components, fasteners and sheet metal fabricated to your drawings.',
      '按图纸定制的加工件、紧固件与钣金件。',
    ),
    icon: 'cog',
    sortOrder: 4,
  },
]

const productData: any[] = [
  {
    slug: 'automatic-packaging-line',
    sku: 'NT-MC-100',
    category: 'industrial-machinery',
    name: l('Automatic Packaging Line', '自动化包装生产线'),
    summary: l(
      'A fully automated flow-wrapping line with servo drives, quick-change tooling and HMI control for high-volume output.',
      '全自动枕式包装线，配备伺服驱动、快速换模与人机界面控制，适合大批量生产。',
    ),
    specs: [
      { label: l('Capacity', '产能'), value: l('60–120 packs/min', '60–120 包/分钟') },
      { label: l('Power', '功率'), value: l('8.5 kW', '8.5 千瓦') },
      { label: l('Film width', '膜宽'), value: l('250–600 mm', '250–600 毫米') },
      { label: l('Control', '控制系统'), value: l('PLC + 10" HMI', 'PLC + 10 英寸触摸屏') },
    ],
    features: [
      l('Servo-driven film transport for precise registration', '伺服驱动膜传输，定位精准'),
      l('Tool-less format changeover in under 10 minutes', '无需工具，10 分钟内完成规格切换'),
      l('CE-compliant safety guarding and emergency stop', '符合 CE 标准的安全防护与急停'),
    ],
    moq: '1 set',
    leadTime: l('25–30 days', '25–30 天'),
    certifications: 'CE, ISO 9001',
    featured: true,
    sortOrder: 1,
  },
  {
    slug: 'cnc-milling-machine',
    sku: 'NT-MC-110',
    category: 'industrial-machinery',
    name: l('CNC Milling Machine', '数控铣床'),
    summary: l(
      'Rigid 3-axis vertical machining centre with a high-speed spindle and automatic tool changer for precision metalworking.',
      '高刚性三轴立式加工中心，配备高速主轴与自动换刀装置，适用于精密金属加工。',
    ),
    specs: [
      { label: l('Travel (X/Y/Z)', '行程 (X/Y/Z)'), value: l('800 / 500 / 500 mm', '800 / 500 / 500 毫米') },
      { label: l('Spindle', '主轴'), value: l('12,000 rpm BT40', '12,000 转/分 BT40') },
      { label: l('Tool magazine', '刀库'), value: l('24 tools', '24 把') },
      { label: l('Accuracy', '精度'), value: l('±0.005 mm', '±0.005 毫米') },
    ],
    features: [
      l('Cast-iron structure for vibration damping', '铸铁结构，减震性能优异'),
      l('Linear guideways on all axes', '三轴均配备直线导轨'),
      l('Fanuc or Siemens control options', '可选发那科或西门子控制系统'),
    ],
    moq: '1 set',
    leadTime: l('35–40 days', '35–40 天'),
    certifications: 'CE, ISO 9001',
    featured: true,
    sortOrder: 2,
  },
  {
    slug: 'industrial-conveyor-system',
    sku: 'NT-MC-120',
    category: 'industrial-machinery',
    name: l('Industrial Conveyor System', '工业输送系统'),
    summary: l(
      'Modular belt and roller conveyors engineered to move products safely and efficiently through every stage of production.',
      '模块化皮带与滚筒输送线，让产品在每一道生产环节中安全高效地流转。',
    ),
    specs: [
      { label: l('Belt width', '带宽'), value: l('300–1200 mm', '300–1200 毫米') },
      { label: l('Speed', '速度'), value: l('0.1–1.5 m/s', '0.1–1.5 米/秒') },
      { label: l('Frame', '机架'), value: l('Anodized aluminium', '阳极氧化铝') },
      { label: l('Load', '负载'), value: l('Up to 80 kg/m', '最高 80 千克/米') },
    ],
    features: [
      l('Tool-free modular assembly', '免工具模块化组装'),
      l('Adjustable feet and side guides', '可调地脚与侧导板'),
      l('Low-noise operation', '低噪音运行'),
    ],
    moq: '5 m',
    leadTime: l('15–20 days', '15–20 天'),
    certifications: 'ISO 9001',
    featured: false,
    sortOrder: 3,
  },
  {
    slug: 'industrial-connector-series',
    sku: 'NT-EC-210',
    category: 'electronic-components',
    name: l('Industrial Connector Series', '工业连接器系列'),
    summary: l(
      'IP67-rated circular and rectangular connectors built for reliable signal and power transmission in harsh environments.',
      'IP67 防护等级圆形与矩形连接器，在恶劣环境中仍能稳定传输信号与电力。',
    ),
    specs: [
      { label: l('Rating', '防护等级'), value: l('IP67', 'IP67') },
      { label: l('Current', '电流'), value: l('5–20 A', '5–20 安') },
      { label: l('Contacts', '芯数'), value: l('2–24 pins', '2–24 芯') },
      { label: l('Temperature', '温度'), value: l('-40 to +105 °C', '-40 至 +105 °C') },
    ],
    features: [
      l('Gold-plated contacts for low resistance', '镀金触点，接触电阻低'),
      l('Quick-lock bayonet coupling', '卡口式快速锁紧'),
      l('UV and oil resistant housing', '抗紫外线、耐油外壳'),
    ],
    moq: '100 pcs',
    leadTime: l('10–15 days', '10–15 天'),
    certifications: 'RoHS, REACH, UL',
    featured: true,
    sortOrder: 4,
  },
  {
    slug: 'power-module-48v',
    sku: 'NT-EC-220',
    category: 'electronic-components',
    name: l('48V Industrial Power Module', '48V 工业电源模块'),
    summary: l(
      'High-efficiency DIN-rail power supply with wide input range, active PFC and complete protection functions.',
      '高效率导轨式电源，宽电压输入、主动式 PFC，具备完整保护功能。',
    ),
    specs: [
      { label: l('Output', '输出'), value: l('48 V DC / 10 A', '48V 直流 / 10A') },
      { label: l('Input', '输入'), value: l('88–264 V AC', '88–264V 交流') },
      { label: l('Efficiency', '效率'), value: l('Up to 94%', '最高 94%') },
      { label: l('Mounting', '安装'), value: l('DIN rail TS-35', 'DIN 导轨 TS-35') },
    ],
    features: [
      l('Active power factor correction', '主动式功率因数校正'),
      l('Overload, over-voltage and short-circuit protection', '过载、过压与短路保护'),
      l('Wide operating temperature range', '宽工作温度范围'),
    ],
    moq: '50 pcs',
    leadTime: l('12–18 days', '12–18 天'),
    certifications: 'CE, UL, RoHS',
    featured: false,
    sortOrder: 5,
  },
  {
    slug: 'sensor-switch-kit',
    sku: 'NT-EC-230',
    category: 'electronic-components',
    name: l('Sensor & Switch Kit', '传感器与开关套件'),
    summary: l(
      'A curated kit of proximity, photoelectric and level sensors plus industrial switches for automation retrofits.',
      '专为自动化改造设计，包含接近、光电、液位传感器及工业开关的组合套件。',
    ),
    specs: [
      { label: l('Sensing range', '感应距离'), value: l('2–30 mm', '2–30 毫米') },
      { label: l('Output', '输出'), value: l('PNP / NPN', 'PNP / NPN') },
      { label: l('Supply', '供电'), value: l('12–24 V DC', '12–24V 直流') },
      { label: l('Housing', '外壳'), value: l('Nickel-plated brass', '镀镍黄铜') },
    ],
    features: [
      l('Pre-wired for fast installation', '预接线，安装快捷'),
      l('LED status indication', 'LED 状态指示'),
      l('Shock and vibration resistant', '抗冲击与振动'),
    ],
    moq: '50 kits',
    leadTime: l('10–15 days', '10–15 天'),
    certifications: 'CE, RoHS',
    featured: false,
    sortOrder: 6,
  },
  {
    slug: 'corrugated-carton',
    sku: 'NT-PK-310',
    category: 'packaging-materials',
    name: l('Custom Corrugated Carton', '定制瓦楞纸箱'),
    summary: l(
      'Printed double-wall cartons with custom sizing and full-colour branding for safe, attractive product shipping.',
      '可定制尺寸与全彩印刷的双瓦楞纸箱，让产品运输既安全又醒目。',
    ),
    specs: [
      { label: l('Flute', '楞型'), value: l('B / C / BC', 'B / C / BC 楞') },
      { label: l('Board', '纸板'), value: l('250–400 gsm', '250–400 克') },
      { label: l('Printing', '印刷'), value: l('Offset / flexo up to 4C', '胶印 / 柔印最多 4 色') },
      { label: l('Finish', '表面处理'), value: l('Matt / gloss lamination', '哑光 / 亮光覆膜') },
    ],
    features: [
      l('Custom sizes and die-cut shapes', '定制尺寸与模切形状'),
      l('High-strength stacking performance', '高强度堆码性能'),
      l('FSC-certified paper options', '可选 FSC 认证纸张'),
    ],
    moq: '1,000 pcs',
    leadTime: l('12–18 days', '12–18 天'),
    certifications: 'FSC, ISO 9001',
    featured: false,
    sortOrder: 7,
  },
  {
    slug: 'stretch-film-roll',
    sku: 'NT-PK-320',
    category: 'packaging-materials',
    name: l('Stretch Film Roll', '缠绕膜卷'),
    summary: l(
      'High-clarity, high-stretch pallet wrap film with excellent puncture resistance for secure unitised loads.',
      '高透明、高拉伸托盘缠绕膜，抗穿刺性能优异，稳固集装货物。',
    ),
    specs: [
      { label: l('Thickness', '厚度'), value: l('12–30 µm', '12–30 微米') },
      { label: l('Width', '宽度'), value: l('450 / 500 mm', '450 / 500 毫米') },
      { label: l('Elongation', '拉伸率'), value: l('Up to 300%', '最高 300%') },
      { label: l('Core', '纸芯'), value: l('50 mm', '50 毫米') },
    ],
    features: [
      l('Strong cling and load retention', '强自粘性与货物固定力'),
      l('Puncture and tear resistant', '抗穿刺、抗撕裂'),
      l('Available in machine and hand grades', '机用与手用规格可选'),
    ],
    moq: '100 rolls',
    leadTime: l('7–12 days', '7–12 天'),
    certifications: 'REACH, ISO 9001',
    featured: false,
    sortOrder: 8,
  },
  {
    slug: 'aluminum-foil-container',
    sku: 'NT-PK-330',
    category: 'packaging-materials',
    name: l('Aluminium Foil Container', '铝箔容器'),
    summary: l(
      'Food-grade disposable foil trays and lids in multiple sizes, ideal for baking, takeaway and catering.',
      '食品级一次性铝箔餐盒与盖，多种规格，适用于烘焙、外卖与团餐。',
    ),
    specs: [
      { label: l('Material', '材质'), value: l('8011 aluminium', '8011 铝合金') },
      { label: l('Thickness', '厚度'), value: l('0.06–0.12 mm', '0.06–0.12 毫米') },
      { label: l('Capacity', '容量'), value: l('200–2000 ml', '200–2000 毫升') },
      { label: l('Lid', '盖子'), value: l('Foil / PP / PET', '铝箔 / PP / PET') },
    ],
    features: [
      l('Food-safe and recyclable', '食品级且可回收'),
      l('Oven and freezer safe', '适用于烤箱与冷冻'),
      l('Custom embossing and printing', '可定制压花与印刷'),
    ],
    moq: '5,000 pcs',
    leadTime: l('15–20 days', '15–20 天'),
    certifications: 'FDA, LFGB, ISO 9001',
    featured: false,
    sortOrder: 9,
  },
  {
    slug: 'cnc-turning-parts',
    sku: 'NT-PR-410',
    category: 'precision-parts',
    name: l('CNC Turning Parts', '数控车削件'),
    summary: l(
      'Precision turned components in steel, aluminium and brass, manufactured to tight tolerances from your drawings.',
      '按图纸加工的钢、铝、铜精密车削件，公差控制严格。',
    ),
    specs: [
      { label: l('Materials', '材料'), value: l('Steel, Al, brass, SS304/316', '钢、铝、铜、不锈钢 304/316') },
      { label: l('Tolerance', '公差'), value: l('±0.01 mm', '±0.01 毫米') },
      { label: l('Diameter', '直径'), value: l('1–300 mm', '1–300 毫米') },
      { label: l('Surface', '表面处理'), value: l('Anodising, plating, polishing', '阳极氧化、电镀、抛光') },
    ],
    features: [
      l('Multi-axis CNC turning and milling', '多轴数控车铣复合加工'),
      l('100% dimensional inspection', '100% 尺寸检测'),
      l('Full material traceability', '完整材料可追溯'),
    ],
    moq: '100 pcs',
    leadTime: l('12–20 days', '12–20 天'),
    certifications: 'ISO 9001, IATF 16949',
    featured: true,
    sortOrder: 10,
  },
  {
    slug: 'precision-fasteners',
    sku: 'NT-PR-420',
    category: 'precision-parts',
    name: l('Precision Fasteners', '精密紧固件'),
    summary: l(
      'High-strength bolts, screws and nuts in metric and imperial sizes, with plating and coating options for every industry.',
      '高强度螺栓、螺钉与螺母，公制英制规格齐全，提供多种镀层与涂层选择。',
    ),
    specs: [
      { label: l('Standards', '标准'), value: l('DIN / ISO / ANSI / JIS', 'DIN / ISO / ANSI / JIS') },
      { label: l('Grade', '等级'), value: l('4.8 – 12.9', '4.8 – 12.9 级') },
      { label: l('Size', '规格'), value: l('M2 – M36', 'M2 – M36') },
      { label: l('Coating', '涂层'), value: l('Zinc, Dacromet, PTFE', '镀锌、达克罗、PTFE') },
    ],
    features: [
      l('Consistent thread accuracy', '螺纹精度稳定'),
      l('Salt-spray tested coatings', '经过盐雾测试的涂层'),
      l('Bulk and small-pack options', '散装与小包装可选'),
    ],
    moq: '1,000 pcs',
    leadTime: l('10–15 days', '10–15 天'),
    certifications: 'ISO 9001, RoHS',
    featured: false,
    sortOrder: 11,
  },
  {
    slug: 'custom-sheet-metal',
    sku: 'NT-PR-430',
    category: 'precision-parts',
    name: l('Custom Sheet Metal Fabrication', '定制钣金加工'),
    summary: l(
      'Laser-cut, bent and welded sheet metal enclosures and brackets, finished and assembled to your specification.',
      '激光切割、折弯与焊接的钣金机箱与支架，按您的要求完成表面处理与装配。',
    ),
    specs: [
      { label: l('Thickness', '板厚'), value: l('0.5–6 mm', '0.5–6 毫米') },
      { label: l('Materials', '材料'), value: l('Steel, SS, aluminium, copper', '钢、不锈钢、铝、铜') },
      { label: l('Processes', '工艺'), value: l('Laser, press brake, welding', '激光、折弯、焊接') },
      { label: l('Finish', '表面处理'), value: l('Powder coat, anodise', '喷粉、阳极氧化') },
    ],
    features: [
      l('Rapid prototyping from CAD files', '根据 CAD 文件快速打样'),
      l('Tight bend and weld tolerances', '折弯与焊接公差严格'),
      l('Assembly and packaging service', '提供装配与包装服务'),
    ],
    moq: '50 pcs',
    leadTime: l('15–25 days', '15–25 天'),
    certifications: 'ISO 9001',
    featured: true,
    sortOrder: 12,
  },
]

const testimonialData = [
  {
    quote: l(
      'NovaTrade delivered our packaging line on schedule and the quality exceeded expectations. Communication was clear at every stage.',
      'NovaTrade 按时交付了包装线，质量超出预期。每个阶段的沟通都非常清晰。',
    ),
    author: 'Daniel Weber',
    role: l('Operations Director', '运营总监'),
    company: 'Weber Pack GmbH',
    country: 'Germany',
    rating: 5,
  },
  {
    quote: l(
      'We have been sourcing connectors from NovaTrade for three years. Consistent quality and very competitive pricing.',
      '我们向 NovaTrade 采购连接器已经三年了，品质稳定，价格很有竞争力。',
    ),
    author: 'Sarah Mitchell',
    role: l('Purchasing Manager', '采购经理'),
    company: 'Northline Electronics',
    country: 'United Kingdom',
    rating: 5,
  },
  {
    quote: l(
      'Custom sheet metal parts arrived exactly to drawing. Their engineering team solved a tolerance issue for us quickly.',
      '定制钣金件完全按图纸交付。他们的工程团队很快帮我们解决了一个公差问题。',
    ),
    author: 'Ahmed Al-Farsi',
    role: l('Procurement Lead', '采购负责人'),
    company: 'Gulf Industrial Supply',
    country: 'UAE',
    rating: 5,
  },
  {
    quote: l(
      'Responsive, professional and reliable. NovaTrade has become our go-to partner for precision components in Asia.',
      '响应迅速、专业可靠。NovaTrade 已成为我们在亚洲精密零部件的首选合作伙伴。',
    ),
    author: 'Linda Chen',
    role: l('Supply Chain Manager', '供应链经理'),
    company: 'Pacific Motion Inc.',
    country: 'United States',
    rating: 5,
  },
]

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const palette: Record<string, [string, string]> = {
  'industrial-machinery': ['#0e3a5c', '#0d9488'],
  'electronic-components': ['#312e81', '#0ea5e9'],
  'packaging-materials': ['#7c2d12', '#f59e0b'],
  'precision-parts': ['#134e4a', '#14b8a6'],
}

function makeSvg(sku: string, category: string, variant: number): string {
  const [c1, c2] = palette[category] || ['#0f172a', '#0ea5e9']
  const shapes =
    variant === 0
      ? `<circle cx="600" cy="170" r="150" fill="#ffffff" opacity="0.07"/>
         <rect x="100" y="330" width="360" height="150" rx="18" fill="#ffffff" opacity="0.10"/>
         <circle cx="560" cy="430" r="80" fill="none" stroke="#ffffff" stroke-width="16" opacity="0.16"/>`
      : variant === 1
        ? `<rect x="480" y="90" width="250" height="250" rx="28" fill="#ffffff" opacity="0.08" transform="rotate(12 605 215)"/>
           <circle cx="220" cy="450" r="120" fill="#ffffff" opacity="0.07"/>
           <path d="M80 150 L330 150 L330 270 L80 270 Z" fill="none" stroke="#ffffff" stroke-width="12" opacity="0.14"/>`
        : `<circle cx="400" cy="300" r="190" fill="none" stroke="#ffffff" stroke-width="24" opacity="0.10"/>
           <rect x="520" y="360" width="220" height="160" rx="16" fill="#ffffff" opacity="0.09"/>
           <circle cx="180" cy="180" r="70" fill="#ffffff" opacity="0.08"/>`

  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="675" viewBox="0 0 900 675">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0 L0 0 0 48" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.06"/>
    </pattern>
  </defs>
  <rect width="900" height="675" fill="url(#bg)"/>
  <rect width="900" height="675" fill="url(#grid)"/>
  ${shapes}
  <text x="60" y="610" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" letter-spacing="4" opacity="0.9">${sku}</text>
  <text x="60" y="650" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="18" letter-spacing="2" opacity="0.55">NOVATRADE · INDUSTRIAL SUPPLY</text>
</svg>`
}

const rich = (text: string) => ({
  root: {
    type: 'root',
    children: [
      {
        type: 'paragraph',
        version: 2,
        children: [{ type: 'text', version: 1, text, detail: 0, format: 0, mode: 'normal', style: '' }],
        direction: 'ltr',
        format: '',
        indent: 0,
        textFormat: 0,
      },
    ],
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
  },
})

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

async function main() {
  const payload = await getPayload({ config })

  for (const slug of ['products', 'categories', 'testimonials', 'pages', 'media']) {
    const found = await payload.find({ collection: slug as any, limit: 1000, depth: 0 })
    for (const doc of found.docs) {
      await payload.delete({ collection: slug as any, id: doc.id })
    }
  }

  // Admin user (idempotent)
  const users = await payload.find({ collection: 'users', where: { email: { equals: 'admin@novatrade.example' } } })
  if (users.docs.length === 0) {
    await payload.create({
      collection: 'users',
      data: {
        email: 'admin@novatrade.example',
        password: 'Admin@123456',
      },
    })
  }

  const categoryMap: Record<string, any> = {}
  for (const cat of categoryData) {
    const doc = await payload.create({
      collection: 'categories',
      locale: 'en',
      data: {
        name: cat.name.en,
        slug: cat.slug,
        description: cat.description.en,
        icon: cat.icon,
        sortOrder: cat.sortOrder,
      },
    })
    await payload.update({
      collection: 'categories',
      id: doc.id,
      locale: 'zh',
      data: { name: cat.name.zh, description: cat.description.zh },
    })
    categoryMap[cat.slug] = doc.id
  }

  const productIds: any[] = []
  const mediaIds: any[] = []
  for (const product of productData) {
    const makeMedia = async (variant: number) => {
      const svg = makeSvg(product.sku, product.category, variant)
      const png = await sharp(Buffer.from(svg)).png().toBuffer()
      const mediaDoc = await payload.create({
        collection: 'media',
        data: { alt: `${product.sku} image ${variant + 1}` },
        file: {
          name: `${product.sku.toLowerCase()}-${variant + 1}.png`,
          data: png,
          mimetype: 'image/png',
          size: png.length,
        },
      })
      mediaIds.push(mediaDoc.id)
      return mediaDoc
    }

    const mainImage = await makeMedia(0)
    const gallery = [await makeMedia(1), await makeMedia(2)]

    const created = await payload.create({
      collection: 'products',
      locale: 'en',
      data: {
        name: product.name.en,
        slug: product.slug,
        sku: product.sku,
        category: categoryMap[product.category],
        summary: product.summary.en,
        description: rich(product.summary.en),
        image: mainImage.id,
        gallery: gallery.map((g: any) => g.id),
        specs: product.specs.map((s: any) => ({
          labelEn: s.label.en,
          labelZh: s.label.zh,
          valueEn: s.value.en,
          valueZh: s.value.zh,
        })),
        features: product.features.map((f: any) => ({
          textEn: f.en,
          textZh: f.zh,
        })),
        moq: product.moq,
        leadTime: product.leadTime.en,
        certifications: product.certifications,
        featured: product.featured,
        sortOrder: product.sortOrder,
      },
    })
    await payload.update({
      collection: 'products',
      id: created.id,
      locale: 'zh',
      data: {
        name: product.name.zh,
        summary: product.summary.zh,
        description: rich(product.summary.zh),
        leadTime: product.leadTime.zh,
      },
    })
    productIds.push(created.id)
    console.log(`Created product: ${product.sku}`)
  }

  for (const t of testimonialData) {
    const created = await payload.create({
      collection: 'testimonials',
      locale: 'en',
      data: {
        quote: t.quote.en,
        author: t.author,
        role: t.role.en,
        company: t.company,
        country: t.country,
        rating: t.rating,
        featured: true,
      },
    })
    await payload.update({
      collection: 'testimonials',
      id: created.id,
      locale: 'zh',
      data: { quote: t.quote.zh, role: t.role.zh },
    })
  }

  // Demo CMS pages built with the block editor
  await payload.create({
    collection: 'pages',
    data: {
      titleEn: 'Quality Control',
      titleZh: '品质管控',
      slug: 'quality-control',
      showInNavigation: true,
      sortOrder: 1,
      layout: [
        {
          blockType: 'hero',
          eyebrowEn: 'OUR PROCESS',
          eyebrowZh: '我们的流程',
          titleEn: 'Quality you can trace',
          titleZh: '每一步都可追溯',
          subtitleEn: 'A documented quality process from supplier selection to final shipment.',
          subtitleZh: '从供应商筛选到最终发货，全程记录的品质流程。',
          buttonLabelEn: 'Request a quote',
          buttonLabelZh: '索取报价',
          buttonHref: '/contact',
        },
        {
          blockType: 'content',
          headingEn: 'How we protect your order',
          headingZh: '我们如何保障您的订单',
          bodyEn: 'Every supplier is audited before they enter our approved list. Incoming goods are sampled and tested, and a pre-shipment inspection report is issued for every order. Batch records and certificates are archived so you always have documentation for customs and compliance.',
          bodyZh: '每家供应商在进入合格名录前都经过审核。来料抽样检测，每笔订单均出具出货前检验报告。批次记录与证书归档保存，让您始终拥有清关与合规所需的文件。',
          imagePosition: 'right',
        },
        {
          blockType: 'features',
          headingEn: 'Our quality checkpoints',
          headingZh: '品质控制节点',
          subheadingEn: 'Four stages, zero surprises.',
          subheadingZh: '四个阶段，没有意外。',
          items: [
            { titleEn: 'Supplier audit', titleZh: '供应商审核', descriptionEn: 'Factory capability and compliance review.', descriptionZh: '工厂能力与合规审查。', icon: 'shield' },
            { titleEn: 'Incoming inspection', titleZh: '来料检验', descriptionEn: 'Sampling and dimensional checks on arrival.', descriptionZh: '到货抽样与尺寸检查。', icon: 'check' },
            { titleEn: 'Pre-shipment test', titleZh: '出货前测试', descriptionEn: 'Function, packing and label verification.', descriptionZh: '功能、包装与标签核对。', icon: 'cog' },
            { titleEn: 'Full documentation', titleZh: '完整单证', descriptionEn: 'Certificates, batch records and tracking.', descriptionZh: '证书、批次记录与物流追踪。', icon: 'globe' },
          ],
        },
        { blockType: 'cta', titleEn: 'Need a quality dossier?', titleZh: '需要品质资料？', descriptionEn: 'We will send inspection samples and certificates with your quotation.', descriptionZh: '我们将随报价提供检验报告样本与证书。', buttonLabelEn: 'Contact us', buttonLabelZh: '联系我们', buttonHref: '/contact' },
      ],
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      titleEn: 'Packing & Shipping',
      titleZh: '包装与运输',
      slug: 'packing-shipping',
      showInNavigation: true,
      sortOrder: 2,
      layout: [
        {
          blockType: 'hero',
          eyebrowEn: 'LOGISTICS',
          eyebrowZh: '物流服务',
          titleEn: 'From our warehouse to your door',
          titleZh: '从我们的仓库到您的门口',
          subtitleEn: 'Export-grade packing and flexible shipping terms for every market.',
          subtitleZh: '符合出口标准的包装，以及适配各市场的灵活运输方式。',
        },
        {
          blockType: 'products',
          headingEn: 'Popular items we ship daily',
          headingZh: '每日出运的热门产品',
          subheadingEn: 'Packed to international standards.',
          subheadingZh: '按国际标准包装。',
          products: productIds.slice(0, 4),
        },
        {
          blockType: 'cta',
          titleEn: 'Get a shipping quote',
          titleZh: '获取运输报价',
          descriptionEn: 'Tell us your destination and volume — we will propose the best route.',
          descriptionZh: '告诉我们目的地与数量 —— 我们将推荐最优路线。',
          buttonLabelEn: 'Get a quote',
          buttonLabelZh: '获取报价',
          buttonHref: '/contact',
        },
      ],
    },
  })

  await createShowcasePage(payload, productIds, mediaIds)

  const settingsEn = {
    companyName: 'NovaTrade Industrial Co., Ltd.',
    tagline: 'Your trusted partner for industrial sourcing — quality products, competitive pricing, global delivery.',
    aboutTitle: 'Built for industry, driven by partnership',
    aboutText: 'With over 15 years of experience in international trade, NovaTrade connects manufacturers around the world with reliable industrial products. We combine a carefully curated product catalogue with hands-on engineering support to help our customers source smarter and grow faster.',
    mission: 'To make cross-border industrial sourcing simple, transparent and dependable for businesses of every size.',
    vision: 'To be the most trusted industrial supply partner in the markets we serve.',
    address: 'Block B, 18th Floor, Trade Tower, Shenzhen, Guangdong, China',
    stats: [
      { value: '15+', labelEn: 'Years in trade', labelZh: '年贸易经验' },
      { value: '40+', labelEn: 'Export countries', labelZh: '出口国家' },
      { value: '2,500+', labelEn: 'Products supplied', labelZh: '供应产品' },
      { value: '98%', labelEn: 'Client retention', labelZh: '客户留存率' },
    ],
    milestones: [
      { year: '2009', titleEn: 'Company founded', titleZh: '公司成立', descriptionEn: 'Started as a small trading office in Shenzhen.', descriptionZh: '在深圳成立小型贸易办事处。' },
      { year: '2013', titleEn: 'First overseas office', titleZh: '首个海外办事处', descriptionEn: 'Opened a sourcing hub in Singapore.', descriptionZh: '在新加坡设立采购中心。' },
      { year: '2018', titleEn: 'ISO 9001 certified', titleZh: '通过 ISO 9001 认证', descriptionEn: 'Formalised our quality management system.', descriptionZh: '正式建立质量管理体系。' },
      { year: '2022', titleEn: 'Global expansion', titleZh: '全球扩张', descriptionEn: 'Reached customers in over 40 countries.', descriptionZh: '业务覆盖 40 多个国家。' },
    ],
    email: 'sales@novatrade.example',
    phone: '+86 755 8888 6600',
    whatsapp: '+86 138 0000 6600',
    socialLinks: [
      { platform: 'LinkedIn', url: 'https://www.linkedin.com/' },
      { platform: 'YouTube', url: 'https://www.youtube.com/' },
      { platform: 'Facebook', url: 'https://www.facebook.com/' },
    ],
  }

  const settingsZh = {
    companyName: '诺威特实业有限公司',
    tagline: '您值得信赖的工业采购伙伴 —— 优质产品、有竞争力的价格、全球交付。',
    aboutTitle: '扎根工业，以伙伴关系为驱动',
    aboutText: 'NovaTrade 拥有超过 15 年的国际贸易经验，为全球制造商提供可靠的工业产品。我们将精选产品目录与专业的工程支持相结合，帮助客户更聪明地采购、更快地成长。',
    mission: '让各种规模的企业都能简单、透明、可靠地完成跨境工业采购。',
    vision: '成为我们所服务市场中最受信赖的工业供应合作伙伴。',
    address: '中国广东省深圳市贸易大厦 18 层 B 座',
  }

  try {
    await payload.createGlobal({ slug: 'site-settings', locale: 'en', data: settingsEn })
  } catch {
    await payload.updateGlobal({ slug: 'site-settings', locale: 'en', data: settingsEn })
  }
  await payload.updateGlobal({ slug: 'site-settings', locale: 'zh', data: settingsZh })

  // Custom header menu and footer globals
  await seedSiteChrome(payload)

  console.log('\nSeed complete.')
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
