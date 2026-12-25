# 页面区块目录 · Block Catalog

NovaTrade 页面构建器内置 **101 个可复用区块**，在后台 **Pages → Page layout → Add Layout** 抽屉中按下列 6 个分组展示；每个区块卡片都带一张 3:2 的布局预览图（`backend/public/block-previews/<slug>.svg`），可直观判断版式是否适合当前页面。

> 预览图为统一的品牌色（navy / teal / sky / amber）示意线框 + 迷你插画，用于传达版式结构，并非真实页面截图。修改区块后如需更新预览，请运行 `cd backend && npm run generate:previews`（详见 [README](../README.md#layout-布局预览图)）。

## 分组速览

| 分组 | Group | 区块数 | 文件 |
|---|---|---:|---|
| 首屏与横幅 | Heroes & banners | 10 | `heroes` |
| 内容与叙事 | Content & storytelling | 24 | `content` |
| 产品与外贸工具 | Products & trade tools | 23 | `commerce` |
| 图片与视频 | Media & galleries | 13 | `media` |
| 口碑与公司 | Social proof & company | 19 | `proof` |
| 转化与工具 | Conversion & utilities | 12 | `convert` |
| **合计** | | **101** | |

---

## 首屏与横幅 · Heroes & banners（10）

| 预览 | 区块 / slug | 说明 |
|:---:|---|---|
| <img src="../backend/public/block-previews/hero.svg" width="200" alt="Hero banner layout preview"> | **Hero banner**<br>`hero` | 头图标题、副标题、按钮<br><sub>Split hero with headline and product image</sub> |
| <img src="../backend/public/block-previews/hero-carousel.svg" width="200" alt="Hero carousel layout preview"> | **Hero carousel**<br>`hero-carousel` | 自动轮播 Banner（多张幻灯片、圆点/箭头、可设间隔）<br><sub>Full-bleed hero carousel with arrows and pagination dots</sub> |
| <img src="../backend/public/block-previews/image-hero.svg" width="200" alt="Image hero (Ken Burns) layout preview"> | **Image hero (Ken Burns)**<br>`image-hero` | 全幅大图 Banner（缓慢镜头推进 + 渐变遮罩）<br><sub>Full-bleed image hero with bottom headline overlay</sub> |
| <img src="../backend/public/block-previews/video-hero.svg" width="200" alt="Video background hero layout preview"> | **Video background hero**<br>`video-hero` | 全屏视频背景 Banner（YouTube/Vimeo 或 mp4，海报图 + 暗角遮罩）<br><sub>Video background hero with centred play button</sub> |
| <img src="../backend/public/block-previews/collage.svg" width="200" alt="Image collage hero layout preview"> | **Image collage hero**<br>`collage` | 图片拼贴横幅（1 大图 + 多小图，编辑式排版）<br><sub>Image collage hero with one large and three small frames</sub> |
| <img src="../backend/public/block-previews/announcement.svg" width="200" alt="Announcement bar layout preview"> | **Announcement bar**<br>`announcement` | 顶部公告条（三色，带链接）<br><sub>Top announcement bar above a page</sub> |
| <img src="../backend/public/block-previews/countdown.svg" width="200" alt="Countdown banner layout preview"> | **Countdown banner**<br>`countdown` | 倒计时活动 Banner（实时天/时/分/秒）<br><sub>Countdown banner with four number tiles</sub> |
| <img src="../backend/public/block-previews/text-marquee.svg" width="200" alt="Text marquee layout preview"> | **Text marquee**<br>`text-marquee` | 超大字滚动跑马灯（描边/实心，三档速度）<br><sub>Scrolling oversized text marquee rows</sub> |
| <img src="../backend/public/block-previews/flip-words.svg" width="200" alt="Rotating headline layout preview"> | **Rotating headline**<br>`flip-words` | 轮播翻转词大标题（自动切换关键词 + 说明 + 按钮，明/暗主题）<br><sub>Centred headline with a rotating highlighted word</sub> |
| <img src="../backend/public/block-previews/tabbed-hero.svg" width="200" alt="Tabbed product hero layout preview"> | **Tabbed hero**<br>`tabbed-hero` | 多标签首屏 Banner（主题 Tab 切换主图/标题/数据/双按钮，支持圆点、方向键与自动轮播，尊重减弱动画偏好）<br><sub>Tabbed product hero with switching stage image, stats and calls to action</sub> |

## 内容与叙事 · Content & storytelling（24）

| 预览 | 区块 / slug | 说明 |
|:---:|---|---|
| <img src="../backend/public/block-previews/content.svg" width="200" alt="Content section layout preview"> | **Content section**<br>`content` | 图文段落（可指定图片左右）<br><sub>Long-form rich text content section</sub> |
| <img src="../backend/public/block-previews/media-text.svg" width="200" alt="Media + text row layout preview"> | **Media + text row**<br>`media-text` | ★ 自由图文组合（每行独立设置：图左/右/上/下/全屏叠加；圆形/拱形/水滴/方形/圆角/ squircle；大中小图片；上中下对齐；白/浅灰/深色背景）<br><sub>Alternating image and text rows</sub> |
| <img src="../backend/public/block-previews/feature-split.svg" width="200" alt="Feature split layout preview"> | **Feature split**<br>`feature-split` | 交错图文特性（编号 + 勾选清单 + 图片左右切换）<br><sub>Split feature section with checklist and visual card</sub> |
| <img src="../backend/public/block-previews/features.svg" width="200" alt="Feature grid layout preview"> | **Feature grid**<br>`features` | 特点卡片网格（含图标）<br><sub>Feature grid with six icon cards</sub> |
| <img src="../backend/public/block-previews/bento.svg" width="200" alt="Bento grid layout preview"> | **Bento grid**<br>`bento` | 现代 Bento 布局（1 大卡 + 小卡，支持背景图）<br><sub>Asymmetric bento grid of feature tiles</sub> |
| <img src="../backend/public/block-previews/stats.svg" width="200" alt="Number strip layout preview"> | **Number strip**<br>`stats` | 渐变数据指标条<br><sub>Dark number strip with four key metrics</sub> |
| <img src="../backend/public/block-previews/counters.svg" width="200" alt="Animated counters layout preview"> | **Animated counters**<br>`counters` | 滚动进入视口后递增的数字动画<br><sub>Four animated counters with labels</sub> |
| <img src="../backend/public/block-previews/timeline.svg" width="200" alt="Timeline layout preview"> | **Timeline**<br>`timeline` | 横向发展历程时间线<br><sub>Horizontal timeline with alternating milestone cards</sub> |
| <img src="../backend/public/block-previews/timeline-vertical.svg" width="200" alt="Vertical timeline layout preview"> | **Vertical timeline**<br>`timeline-vertical` | 左右交错的垂直时间线（年份节点 + 可选配图）<br><sub>Vertical timeline with alternating milestone cards</sub> |
| <img src="../backend/public/block-previews/horizontal-timeline.svg" width="200" alt="Horizontal timeline layout preview"> | **Horizontal timeline**<br>`horizontal-timeline` | 横向滚动时间线（滚动吸附 + 进度条 + 左右切换按钮）<br><sub>Horizontal milestone timeline with large years</sub> |
| <img src="../backend/public/block-previews/steps.svg" width="200" alt="Process steps layout preview"> | **Process steps**<br>`steps` | 流程步骤卡（编号 + 图标）<br><sub>Four-step process cards connected by a track</sub> |
| <img src="../backend/public/block-previews/progress.svg" width="200" alt="Progress bars layout preview"> | **Progress bars**<br>`progress` | 滚动进入视口后生长的进度条<br><sub>Progress bars with percentage indicators</sub> |
| <img src="../backend/public/block-previews/radial-process.svg" width="200" alt="Process wheel layout preview"> | **Process wheel**<br>`radial-process` | 环形流程转盘（节点可悬停/点击切换，中心步骤编号 + 右侧详情与上下步）<br><sub>Circular process wheel with five numbered stages</sub> |
| <img src="../backend/public/block-previews/before-after.svg" width="200" alt="Before / after slider layout preview"> | **Before / after slider**<br>`before-after` | 可拖拽的前后对比滑块<br><sub>Before and after image comparison with drag handle</sub> |
| <img src="../backend/public/block-previews/feature-tabs.svg" width="200" alt="Feature tabs layout preview"> | **Feature tabs**<br>`feature-tabs` | 图文 Tab（切换标签同步切换文案与图片）<br><sub>Feature tabs with a large preview panel</sub> |
| <img src="../backend/public/block-previews/vertical-tabs.svg" width="200" alt="Vertical tabs layout preview"> | **Vertical tabs**<br>`vertical-tabs` | 左侧竖向选项卡 + 右侧图文详情（含要点清单）<br><sub>Vertical tabs beside a content panel</sub> |
| <img src="../backend/public/block-previews/scroll-reveal.svg" width="200" alt="Scroll reveal images layout preview"> | **Scroll reveal images**<br>`scroll-reveal` | 滚动进入视口渐显上浮的图片网格<br><sub>Staggered images revealed beside sticky copy</sub> |
| <img src="../backend/public/block-previews/sticky-scroll.svg" width="200" alt="Sticky scroll story layout preview"> | **Sticky scroll story**<br>`sticky-scroll` | 左侧吸顶图片随右侧步骤滚动切换的叙事区块<br><sub>Sticky text panel beside scrolling story cards</sub> |
| <img src="../backend/public/block-previews/scroll-highlight-text.svg" width="200" alt="Scroll highlight text layout preview"> | **Scroll highlight text**<br>`scroll-highlight-text` | 滚动逐词点亮的大字段落（明/暗主题，中文逐字点亮）<br><sub>Large statement with highlighted words</sub> |
| <img src="../backend/public/block-previews/reveal-image.svg" width="200" alt="Expanding image layout preview"> | **Expanding image**<br>`reveal-image` | 滚动展开大图（图片从居中卡片随滚动放大为全屏，附视差与渐显文案）<br><sub>Expanding image plate between reveal curtains</sub> |
| <img src="../backend/public/block-previews/quote.svg" width="200" alt="Big quote layout preview"> | **Big quote**<br>`quote` | 大幅极简引言（居中 + 作者头像）<br><sub>Centred oversized quotation with author</sub> |
| <img src="../backend/public/block-previews/quote-parallax.svg" width="200" alt="Parallax quote layout preview"> | **Parallax quote**<br>`quote-parallax` | 背景固定（视差）的大幅客户/创始人引言<br><sub>Glass quote card overlapping a parallax image</sub> |
| <img src="../backend/public/block-previews/flip-cards.svg" width="200" alt="Flip cards layout preview"> | **Flip cards**<br>`flip-cards` | 悬停/点击 3D 翻转卡片（正面图标标题，背面详情与链接）<br><sub>Three flip cards with one card showing its back</sub> |
| <img src="../backend/public/block-previews/spotlight-cards.svg" width="200" alt="Spotlight cards layout preview"> | **Spotlight cards**<br>`spotlight-cards` | 鼠标聚光效果的特性卡<br><sub>Dark cards with a pointer spotlight effect</sub> |

## 产品与外贸工具 · Products & trade tools（23）

| 预览 | 区块 / slug | 说明 |
|:---:|---|---|
| <img src="../backend/public/block-previews/products.svg" width="200" alt="Product showcase layout preview"> | **Product showcase**<br>`products` | 从已有产品中选择展示<br><sub>Three-column product showcase cards</sub> |
| <img src="../backend/public/block-previews/product-list.svg" width="200" alt="CMS product list layout preview"> | **CMS product list**<br>`product-list` | 自动读取 Products 集合并可按分类 slug 过滤<br><sub>Filterable CMS product list with search toolbar</sub> |
| <img src="../backend/public/block-previews/product-tabs.svg" width="200" alt="Product tabs layout preview"> | **Product tabs**<br>`product-tabs` | 产品分类 Tab 网格（前端筛选）<br><sub>Product category tabs with product spotlight</sub> |
| <img src="../backend/public/block-previews/product-spotlight.svg" width="200" alt="Product spotlight layout preview"> | **Product spotlight**<br>`product-spotlight` | 产品聚光展示（缩略图切换 + 悬停放大镜 + 价格/要点/规格 + 双按钮）<br><sub>Large product spotlight with specs and price</sub> |
| <img src="../backend/public/block-previews/product-360.svg" width="200" alt="360° product viewer layout preview"> | **360° product viewer**<br>`product-360` | 拖动旋转的产品 360° 查看器<br><sub>360 degree product viewer with rotation arrows and frames</sub> |
| <img src="../backend/public/block-previews/product-configurator.svg" width="200" alt="Spec configurator layout preview"> | **Spec configurator**<br>`product-configurator` | 产品规格配置器（选项组切换，型号编码 / 单价 / 交期实时联动，CTA 自动附带配置参数）<br><sub>Spec configurator with product stage and option cards</sub> |
| <img src="../backend/public/block-previews/product-compare.svg" width="200" alt="Product comparison board layout preview"> | **Product comparison board**<br>`product-compare` | 产品对比板（从 CMS 产品中最多选 3 款并排对比起订量/交期/认证/规格，可增删产品）<br><sub>Side-by-side product comparison board</sub> |
| <img src="../backend/public/block-previews/container-planner.svg" width="200" alt="Container loading planner layout preview"> | **Container loading planner**<br>`container-planner` | 装柜测算器（纸箱预设 + 数量滑块 + 柜型切换，正交堆码计算 + 重量上限 + SVG 侧视装载图）<br><sub>Container loading planner with carton grid and summary</sub> |
| <img src="../backend/public/block-previews/trade-markets.svg" width="200" alt="Global markets explorer layout preview"> | **Global markets explorer**<br>`trade-markets` | 全球市场地图（深色主题，区域列表 + SVG 弧形航线动画 + 港口/品类/单证与客户引言）<br><sub>Global export markets map with region share list</sub> |
| <img src="../backend/public/block-previews/qc-dashboard.svg" width="200" alt="Quality control dashboard layout preview"> | **Quality control dashboard**<br>`qc-dashboard` | 质检驾驶舱（环节清单切换 + 合格率环形图 + 缺陷分布条 + 验货报告抬头）<br><sub>Quality control dashboard with inspection stages and report</sub> |
| <img src="../backend/public/block-previews/incoterms-guide.svg" width="200" alt="Incoterms navigator layout preview"> | **Incoterms navigator**<br>`incoterms-guide` | 贸易术语导航（EXW/FOB/CIF/DDP 切换，五阶段费用泳道 + 风险转移标记 + 责任分工清单）<br><sub>Incoterms navigator with cost split bars</sub> |
| <img src="../backend/public/block-previews/spec-table.svg" width="200" alt="Specification table layout preview"> | **Specification table**<br>`spec-table` | 技术规格表（斑马纹 + 高亮行 + 下载/索取按钮）<br><sub>Technical specification table</sub> |
| <img src="../backend/public/block-previews/comparison.svg" width="200" alt="Comparison table layout preview"> | **Comparison table**<br>`comparison` | 功能对比表（2–3 方案，✓/✗ 图标）<br><sub>Comparison table with highlighted column</sub> |
| <img src="../backend/public/block-previews/pricing.svg" width="200" alt="Pricing plans layout preview"> | **Pricing plans**<br>`pricing` | 三档价格方案（中间高亮 "Most popular"）<br><sub>Three pricing plans with highlighted middle plan</sub> |
| <img src="../backend/public/block-previews/pricing-toggle.svg" width="200" alt="Pricing with period toggle layout preview"> | **Pricing with period toggle**<br>`pricing-toggle` | 按月/按年切换的价格方案（价格与标签实时变化）<br><sub>Pricing cards with billing period toggle</sub> |
| <img src="../backend/public/block-previews/calculator.svg" width="200" alt="Price calculator layout preview"> | **Price calculator**<br>`calculator` | 价格计算器（选产品 + 数量 + 阶梯折扣，实时算总价）<br><sub>Price calculator with controls and result card</sub> |
| <img src="../backend/public/block-previews/downloads.svg" width="200" alt="Resource downloads layout preview"> | **Resource downloads**<br>`downloads` | 资料下载卡片<br><sub>Downloadable resource list with file types</sub> |
| <img src="../backend/public/block-previews/industry-cards.svg" width="200" alt="Industry cards layout preview"> | **Industry cards**<br>`industry-cards` | 行业方案卡片（深色底 + 悬停放大配图 + 序号与标签）<br><sub>Image-backed industry cards</sub> |
| <img src="../backend/public/block-previews/landed-cost.svg" width="200" alt="Landed cost estimator layout preview"> | **Landed cost estimator**<br>`landed-cost` | 到岸成本估算器（货值/数量/关税/VAT 滑块 + 海运/空运/铁路切换，实时计算总成本、单件成本与构成条）<br><sub>Landed cost estimator with controls and stacked cost breakdown</sub> |
| <img src="../backend/public/block-previews/freight-compare.svg" width="200" alt="Freight mode comparator layout preview"> | **Freight mode comparator**<br>`freight-compare` | 运输方式对比（海运/空运/铁路/快递切换，航线动画 + 时效/成本/碳排/准班率对比与推荐场景）<br><sub>Freight mode comparator with route strip and transit, cost and CO2 bars</sub> |
| <img src="../backend/public/block-previews/finish-lab.svg" width="200" alt="Material and finish lab layout preview"> | **Material & finish lab**<br>`finish-lab` | 材质与表面工艺实验室（拉丝/抛光/阳极氧化/哑光/铜/粉末/木纹/碳纤维样板切换，性能评分、规格与用途）<br><sub>Material and finish lab with swatches, sample plate and performance bars</sub> |
| <img src="../backend/public/block-previews/compliance-checker.svg" width="200" alt="Market compliance checker layout preview"> | **Compliance checker**<br>`compliance-checker` | 目标市场合规查询（市场 Tab 切换所需单证、认证、参考关税、清关时效与标签包装要求）<br><sub>Market compliance checker with destination tabs, documents and certification lists</sub> |
| <img src="../backend/public/block-previews/sailing-schedule.svg" width="200" alt="Sailing schedule board layout preview"> | **Sailing schedule**<br>`sailing-schedule` | 船期表（航线 Tab + 周次切换，出发/到港/船名航次/截关时间，选中航次后 CTA 自动附带航线与周次参数）<br><sub>Sailing schedule board with lane tabs, week chips and departure rows</sub> |

## 图片与视频 · Media & galleries（13）

| 预览 | 区块 / slug | 说明 |
|:---:|---|---|
| <img src="../backend/public/block-previews/gallery.svg" width="200" alt="Image gallery layout preview"> | **Image gallery**<br>`gallery` | 图片画廊（2/3/4 列）<br><sub>Three by two image gallery grid</sub> |
| <img src="../backend/public/block-previews/masonry.svg" width="200" alt="Masonry gallery layout preview"> | **Masonry gallery**<br>`masonry` | 瀑布流图片墙（2/3/4 列，混排比例）<br><sub>Four-column masonry image gallery</sub> |
| <img src="../backend/public/block-previews/filterable-gallery.svg" width="200" alt="Filterable gallery layout preview"> | **Filterable gallery**<br>`filterable-gallery` | 分类筛选 + 灯箱预览（键盘左右切换 / Esc 关闭）<br><sub>Gallery grid with category filter pills</sub> |
| <img src="../backend/public/block-previews/video.svg" width="200" alt="Video embed layout preview"> | **Video embed**<br>`video` | YouTube / Vimeo 视频嵌入<br><sub>Embedded video player with controls</sub> |
| <img src="../backend/public/block-previews/video-gallery.svg" width="200" alt="Video gallery layout preview"> | **Video gallery**<br>`video-gallery` | 视频画廊（缩略图切换主视频）<br><sub>Video gallery with one large and two small tiles</sub> |
| <img src="../backend/public/block-previews/image-marquee.svg" width="200" alt="Image marquee layout preview"> | **Image marquee**<br>`image-marquee` | 双行反向滚动的图片走马灯（悬停显示说明，悬停暂停）<br><sub>Two scrolling rows of image tiles</sub> |
| <img src="../backend/public/block-previews/image-accordion.svg" width="200" alt="Image accordion layout preview"> | **Image accordion**<br>`image-accordion` | 图片手风琴（点击展开面板）<br><sub>Horizontal image accordion with one expanded panel</sub> |
| <img src="../backend/public/block-previews/horizontal-showcase.svg" width="200" alt="Horizontal showcase layout preview"> | **Horizontal showcase**<br>`horizontal-showcase` | 横向滚动产品展示（滚动时图库横向移动 + 进度条）<br><sub>Horizontally scrolling showcase cards</sub> |
| <img src="../backend/public/block-previews/stacking-cards.svg" width="200" alt="Stacking cards layout preview"> | **Stacking cards**<br>`stacking-cards` | 滚动堆叠卡片（每张卡片吸顶叠放，编号 + 配图）<br><sub>Stacked story cards with the top card open</sub> |
| <img src="../backend/public/block-previews/hotspots.svg" width="200" alt="Image hotspots layout preview"> | **Image hotspots**<br>`hotspots` | 图片热点标注（点击圆点弹出说明）<br><sub>Image with numbered hotspots and detail popup</sub> |
| <img src="../backend/public/block-previews/hover-reveal-list.svg" width="200" alt="Hover reveal list layout preview"> | **Hover reveal list**<br>`hover-reveal-list` | 悬停跟随光标的图片预览列表（大标题 + 分类年份 + 箭头）<br><sub>Hover reveal list with floating image preview</sub> |
| <img src="../backend/public/block-previews/parallax-duo.svg" width="200" alt="Parallax image duo layout preview"> | **Parallax image duo**<br>`parallax-duo` | 双列视差图片墙（两列随滚动反向平移，底部渐变说明）<br><sub>Two overlapping images with floating badge</sub> |
| <img src="../backend/public/block-previews/factory-tour.svg" width="200" alt="Interactive factory tour layout preview"> | **Factory tour**<br>`factory-tour` | 互动工厂参观（场景缩略图切换、可点击编号热点 + 亮点浮卡、左右翻页与预约参观 CTA）<br><sub>Interactive factory tour with numbered hotspots and scene list</sub> |

## 口碑与公司 · Social proof & company（19）

| 预览 | 区块 / slug | 说明 |
|:---:|---|---|
| <img src="../backend/public/block-previews/testimonials.svg" width="200" alt="Testimonials layout preview"> | **Testimonials**<br>`testimonials` | 客户评价卡片（星级）<br><sub>Three testimonial cards with ratings</sub> |
| <img src="../backend/public/block-previews/testimonial-list.svg" width="200" alt="CMS testimonial list layout preview"> | **CMS testimonial list**<br>`testimonial-list` | 自动读取 Testimonials 集合的评价卡片<br><sub>Rating summary beside a vertical testimonial list</sub> |
| <img src="../backend/public/block-previews/testimonial-carousel.svg" width="200" alt="Testimonial carousel layout preview"> | **Testimonial carousel**<br>`testimonial-carousel` | 客户评价轮播（单引言自动播放 + 箭头/圆点）<br><sub>Centred testimonial carousel with side arrows</sub> |
| <img src="../backend/public/block-previews/testimonial-marquee.svg" width="200" alt="Testimonial marquee layout preview"> | **Testimonial marquee**<br>`testimonial-marquee` | 双行滚动的客户评价墙（悬停暂停）<br><sub>Two scrolling rows of compact testimonial cards</sub> |
| <img src="../backend/public/block-previews/video-testimonials.svg" width="200" alt="Video testimonials layout preview"> | **Video testimonials**<br>`video-testimonials` | 视频客户见证（播放器 + 客户列表切换）<br><sub>Three video testimonial cards with play buttons</sub> |
| <img src="../backend/public/block-previews/logo-cloud.svg" width="200" alt="Logo cloud layout preview"> | **Logo cloud**<br>`logo-cloud` | 合作伙伴/认证 Logo 网格<br><sub>Grid of partner logo tiles</sub> |
| <img src="../backend/public/block-previews/logos.svg" width="200" alt="Partner logo strip layout preview"> | **Partner logo strip**<br>`logos` | 合作伙伴跑马灯<br><sub>Single-row partner logo strip</sub> |
| <img src="../backend/public/block-previews/logo-orbit.svg" width="200" alt="Logo orbit layout preview"> | **Logo orbit**<br>`logo-orbit` | 认证/伙伴 logo 双环轨道（内外环反向缓慢旋转，中心徽章）<br><sub>Partner logos orbiting a central brand badge</sub> |
| <img src="../backend/public/block-previews/team.svg" width="200" alt="Team grid layout preview"> | **Team grid**<br>`team` | 团队头像网格（邮箱 / LinkedIn）<br><sub>Four team member portrait cards</sub> |
| <img src="../backend/public/block-previews/news.svg" width="200" alt="News grid layout preview"> | **News grid**<br>`news` | 新闻/文章卡片（日期、分类、封面）<br><sub>Three news article cards</sub> |
| <img src="../backend/public/block-previews/cases.svg" width="200" alt="Case study grid layout preview"> | **Case study grid**<br>`cases` | 案例网格（按类别筛选）<br><sub>Two case study cards with large result metrics</sub> |
| <img src="../backend/public/block-previews/certificates.svg" width="200" alt="Certificates wall layout preview"> | **Certificates wall**<br>`certificates` | 证书墙（Logo/图标 + 颁发机构 + 年份）<br><sub>Certificates wall with four sealed documents</sub> |
| <img src="../backend/public/block-previews/faq.svg" width="200" alt="FAQ accordion layout preview"> | **FAQ accordion**<br>`faq` | 常见问题折叠面板<br><sub>FAQ accordion with expanded first answer</sub> |
| <img src="../backend/public/block-previews/faq-tabs.svg" width="200" alt="FAQ with tabs layout preview"> | **FAQ with tabs**<br>`faq-tabs` | 按主题分组的 FAQ 折叠面板<br><sub>FAQ category tabs beside accordion</sub> |
| <img src="../backend/public/block-previews/faq-search.svg" width="200" alt="FAQ with search layout preview"> | **FAQ with search**<br>`faq-search` | 带实时搜索的 FAQ 列表<br><sub>Searchable FAQ with query bar and results</sub> |
| <img src="../backend/public/block-previews/faq-split.svg" width="200" alt="FAQ with contact card layout preview"> | **FAQ with contact card**<br>`faq-split` | 左侧吸顶标题 + 联系卡片，右侧手风琴问答<br><sub>FAQ accordion beside a contact card</sub> |
| <img src="../backend/public/block-previews/global-offices.svg" width="200" alt="Global offices and clocks layout preview"> | **Global offices & clocks**<br>`global-offices` | 全球办公室实时时钟（IANA 时区本地时间、UTC 偏移、昼夜与营业状态、地址与联系方式）<br><sub>Global office cards with live local clocks and open status</sub> |
| <img src="../backend/public/block-previews/capability-radar.svg" width="200" alt="Capability radar layout preview"> | **Capability radar**<br>`capability-radar` | 能力雷达图（3–6 维 SVG 雷达图叠加行业基准，维度切换高亮 + 得分对比与说明）<br><sub>Capability radar chart compared against an industry benchmark</sub> |
| <img src="../backend/public/block-previews/esg-dashboard.svg" width="200" alt="Sustainability dashboard layout preview"> | **ESG dashboard**<br>`esg-dashboard` | 可持续发展仪表盘（环境/社会/治理支柱 Tab + 环形进度 + 指标进度条与目标线 + 行动卡片）<br><sub>Sustainability dashboard with pillar tabs, progress ring and indicator bars</sub> |

## 转化与工具 · Conversion & utilities（12）

| 预览 | 区块 / slug | 说明 |
|:---:|---|---|
| <img src="../backend/public/block-previews/cta.svg" width="200" alt="CTA banner layout preview"> | **CTA banner**<br>`cta` | 底部行动号召<br><sub>Centred call-to-action banner with two buttons</sub> |
| <img src="../backend/public/block-previews/cta-split.svg" width="200" alt="Split CTA layout preview"> | **Split CTA**<br>`cta-split` | 双栏行动号召（图片 + 勾选清单 + 双按钮，明/暗主题可切换）<br><sub>Split call-to-action panel with photo</sub> |
| <img src="../backend/public/block-previews/inquiry-form.svg" width="200" alt="Inquiry form layout preview"> | **Inquiry form**<br>`inquiry-form` | 询盘表单区块（直接写入 Payload `inquiries`）<br><sub>Inquiry form with contact copy beside it</sub> |
| <img src="../backend/public/block-previews/quote-wizard.svg" width="200" alt="Quote wizard layout preview"> | **Quote wizard**<br>`quote-wizard` | 三步报价向导（选产品 → 数量 → 联系信息，写入 CMS）<br><sub>Multi-step quote wizard with option cards</sub> |
| <img src="../backend/public/block-previews/newsletter.svg" width="200" alt="Newsletter capture layout preview"> | **Newsletter capture**<br>`newsletter` | 邮件订阅捕获（写入 CMS `inquiries`）<br><sub>Newsletter signup card with email field</sub> |
| <img src="../backend/public/block-previews/contact-actions.svg" width="200" alt="Contact quick actions layout preview"> | **Contact quick actions**<br>`contact-actions` | 联系方式快捷卡（邮箱/电话/WhatsApp/微信）<br><sub>Three quick contact action cards</sub> |
| <img src="../backend/public/block-previews/map.svg" width="200" alt="Map + contact layout preview"> | **Map + contact**<br>`map` | 地图 + 地址/电话/邮箱/营业时间<br><sub>Contact details beside a map with location pin</sub> |
| <img src="../backend/public/block-previews/page-list.svg" width="200" alt="CMS page list layout preview"> | **CMS page list**<br>`page-list` | 自动读取 Pages 集合生成页面卡片（可选显示更新日期）<br><sub>Two-column grid of CMS page cards</sub> |
| <img src="../backend/public/block-previews/language-cards.svg" width="200" alt="Language cards layout preview"> | **Language cards**<br>`language-cards` | 中英切换卡片（保持当前页面路径）<br><sub>English and Chinese language cards</sub> |
| <img src="../backend/public/block-previews/cookie-consent.svg" width="200" alt="Cookie consent layout preview"> | **Cookie consent**<br>`cookie-consent` | Cookie 同意条（localStorage 记忆，接受/拒绝）<br><sub>Cookie consent bar floating over a page</sub> |
| <img src="../backend/public/block-previews/sample-kit.svg" width="200" alt="Sample kit builder layout preview"> | **Sample kit builder**<br>`sample-kit` | 样品套件构建器（最多选 N 款、数量步进、件数/重量/交期汇总、套件托盘可视化，CTA 自动附带所选样品参数）<br><sub>Sample kit builder with selectable samples and a kit summary tray</sub> |
| <img src="../backend/public/block-previews/meeting-scheduler.svg" width="200" alt="Meeting scheduler layout preview"> | **Meeting scheduler**<br>`meeting-scheduler` | 会议预约器（工作日日期 chips + 时区换算时段 + 时长选择 + 摘要卡，CTA 自动附带日期/时间/时区/时长）<br><sub>Meeting scheduler with date chips, time slots and a confirmation summary card</sub> |

---

## 新增区块时如何同步预览与分组

1. 在 `backend/src/blocks/` 新建 Payload Block 配置，并在 `backend/src/collections/Pages.ts` 中注册。
2. 在 `backend/src/blocks/blockPresentation.ts` 的 `BLOCK_PRESENTATION` 中登记该区块的 `group` 与 `alt`（`withBlockPresentation` 对缺失元数据会直接报错，避免漏配）。
3. 在 `backend/scripts/art/` 对应分组的文件中补充该区块的 SVG 预览绘制函数，并接入 `backend/scripts/preview-art.ts`。
4. 运行 `cd backend && npm run generate:previews`：脚本会校验组件目录与画面目录的 slug 是否一一对应，写入 `backend/public/block-previews/<slug>.svg` 并清理过期文件。
5. 在 `frontend/src/components/page-renderer.tsx` 中为该区块补充前端渲染（如需双语内容，沿用成对的 `xxxEn` / `xxxZh` 字段约定）。
