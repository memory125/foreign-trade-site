import {
  avatar,
  button,
  C,
  Cc,
  card,
  chevron,
  eyebrow,
  eyebrowCentered,
  gridLines,
  icon,
  iconBadge,
  lines,
  Ln,
  logoMark,
  logoWordmark,
  P,
  photo,
  photoShade,
  pill,
  playButton,
  R,
  stars,
  T,
  TextCentered,
} from '../preview-kit'
import type { ArtFn } from './types'

const quoteLines = (x: number, y: number, widths: number[], fill = C.slate600, o = 0.62): string =>
  lines(x, y, widths, { gap: 8, h: 5, fill, o })

const testimonials: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 54) + R(188, 48, 224, 15, C.navy, 5)
  const cards = [
    { x: 34, dark: false, w1: 102, w2: 86, lines: [130, 112, 98, 82], tone: 'teal' as const },
    { x: 213, dark: true, w1: 112, w2: 94, lines: [134, 120, 106, 90, 64], tone: 'amber' as const },
    { x: 396, dark: false, w1: 96, w2: 82, lines: [130, 116, 96, 84], tone: 'sky' as const },
  ]
  cards.forEach((c, i) => {
    const y = i === 1 ? 86 : 98
    const h = i === 1 ? 270 : 250
    const w = 170
    if (c.dark) {
      s += `<g filter="url(#lift)">${R(c.x, y, w, h, 'url(#gNavy)', 20)}</g>`
      s += ctx.clip(c.x, y, w, h, 20, gridLines(c.x, y, w, h, 22, '#fff', 0.05) + Cc(c.x + 150, y + 30, 74, 'url(#rTeal)'))
      s += R(c.x + 18, y + 20, 26, 20, '#ffffff', 6, 0.12)
      s += T(c.x + 27, y + 35, 20, C.mint, '“', 800)
      s += stars(c.x + 24, y + 58, { n: 5, size: 4.5, gap: 12 })
      s += quoteLines(c.x + 18, y + 78, c.lines, '#ffffff', 0.72)
      s += Ln(c.x + 18, y + h - 62, c.x + w - 18, y + h - 62, '#ffffff', 1, 0.16)
      s += avatar(ctx, c.x + 34, y + h - 34, 15, c.tone)
      s += R(c.x + 58, y + h - 42, c.w1, 7, '#ffffff', 3.5, 0.92) + R(c.x + 58, y + h - 28, c.w2, 5, C.slate400, 2.5, 0.85)
    } else {
      s += `<g filter="url(#liftSm)">${R(c.x, y, w, h, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)}</g>`
      s += R(c.x + 18, y + 20, 26, 20, '#e6f7f5', 6) + T(c.x + 31, y + 35, 20, C.teal, '“', 800, 'text-anchor="middle"')
      s += stars(c.x + 24, y + 58, { n: 5, size: 4.5, gap: 12 })
      s += quoteLines(c.x + 18, y + 78, c.lines)
      s += Ln(c.x + 18, y + h - 62, c.x + w - 18, y + h - 62, C.slate200, 1)
      s += avatar(ctx, c.x + 34, y + h - 34, 15, c.tone)
      s += R(c.x + 58, y + h - 42, c.w1, 7, C.navy, 3.5, 0.88) + R(c.x + 58, y + h - 28, c.w2, 5, C.slate400, 2.5, 0.8)
    }
  })
  return s
}

const testimonialList: ArtFn = (ctx) => {
  let s = ''
  // left summary panel
  s += `<g filter="url(#liftSm)">${R(34, 44, 178, 312, 'url(#gNavy)', 22)}</g>`
  s += ctx.clip(34, 44, 178, 312, 22, gridLines(34, 44, 178, 312, 24, '#fff', 0.05) + Cc(180, 80, 100, 'url(#rTeal)'))
  s += R(54, 68, 74, 6, C.slate400, 3, 0.9) + T(54, 138, 46, '#ffffff', '4.9', 800) + R(146, 122, 22, 6, C.slate400, 3, 0.85)
  s += stars(58, 162, { n: 5, size: 6, gap: 15 })
  ;[0.88, 0.08, 0.04].forEach((pct, i) => {
    const y = 194 + i * 22
    s += T(54, y + 5, 8.5, C.slate400, `${5 - i}★`, 700) + R(80, y, 96, 6, '#ffffff', 3, 0.16) + R(80, y, 96 * pct, 6, i === 0 ? 'url(#gMint)' : '#ffffff', 3, i === 0 ? 1 : 0.4)
    s += T(182, y + 5, 8, C.slate400, `${Math.round(pct * 100)}%`, 700, 'text-anchor="end"')
  })
  s += Ln(54, 268, 192, 268, '#ffffff', 1, 0.16)
  s += Cc(62, 290, 4, C.mint) + R(72, 287, 108, 6, '#ffffff', 3, 0.78) + R(54, 308, 86, 5, C.slate400, 2.5, 0.85) + R(54, 326, 116, 5, '#ffffff', 2.5, 0.2)
  // right list
  s += R(234, 52, 86, 7, C.slate500, 3.5, 0.85) + R(500, 52, 66, 6, C.teal, 3, 0.85)
  const rows = [
    { tone: 'teal' as const, n1: 78, n2: 52, ls: [272, 248, 196] },
    { tone: 'amber' as const, n1: 92, n2: 58, ls: [260, 280, 212] },
    { tone: 'sky' as const, n1: 70, n2: 48, ls: [276, 236, 180] },
  ]
  rows.forEach((r, i) => {
    const y = 76 + i * 98
    s += `<g filter="url(#liftSm)">${R(234, y, 332, 86, '#ffffff', 16, 1, `stroke=\"${C.slate200}\"`)}</g>`
    s += ctx.clip(234, y, 332, 86, 16, R(234, y, 5, 86, i === 0 ? 'url(#gTeal)' : i === 1 ? C.amber : C.sky, 0))
    s += avatar(ctx, 268, y + 30, 15, r.tone)
    s += R(292, y + 20, r.n1, 7, C.navy, 3.5, 0.9) + R(292, y + 34, r.n2, 5, C.slate400, 2.5, 0.8)
    s += stars(500, y + 26, { n: 5, size: 3.6, gap: 9 })
    s += quoteLines(258, y + 54, [r.ls[0], r.ls[1]], C.slate500, 0.6)
    s += quoteLines(258, y + 68, [r.ls[2]], C.slate500, 0.6)
  })
  return { bg: '#f4f7fa', body: s }
}

const testimonialCarousel: ArtFn = (ctx) => {
  let s = ''
  // peek cards
  s += `<g filter="url(#liftSm)">${R(20, 122, 86, 214, '#ffffff', 18, 1, `stroke=\"${C.slate200}\"`)}</g>`
  s += `<g filter="url(#liftSm)">${R(494, 122, 86, 214, '#ffffff', 18, 1, `stroke=\"${C.slate200}\"`)}</g>`
  s += Cc(56, 150, 13, '#e6f7f5') + avatar(ctx, 56, 150, 11, 'sky')
  s += R(36, 174, 48, 6, C.slate300, 3, 0.85) + stars(36, 192, { n: 5, size: 3.5, gap: 8 }) + R(36, 210, 52, 5, C.slate200, 2.5) + R(36, 222, 40, 5, C.slate200, 2.5)
  s += avatar(ctx, 544, 150, 11, 'amber') + R(524, 174, 48, 6, C.slate300, 3, 0.85) + stars(524, 192, { n: 5, size: 3.5, gap: 8 }) + R(524, 210, 52, 5, C.slate200, 2.5) + R(524, 222, 40, 5, C.slate200, 2.5)
  // main card
  s += `<g filter="url(#lift)">${R(88, 76, 424, 242, '#ffffff', 24, 1, `stroke=\"${C.slate200}\"`)}</g>`
  s += ctx.clip(88, 76, 424, 242, 24, Cc(470, 100, 96, 'url(#rTeal)'))
  s += TextCentered(300, 174, 84, '#d9f2ee', '“', 800)
  s += stars(300, 150, { n: 5, size: 5.5, gap: 15 })
  ;[336, 312, 344, 252].forEach((w, i) => {
    s += R(300 - w / 2, 178 + i * 20, w, i === 0 ? 8 : 7, i === 3 ? C.slate400 : C.slate600, 3.5, i === 3 ? 0.7 : 0.72)
  })
  s += avatar(ctx, 300, 270, 19, 'teal')
  s += R(264, 298, 72, 7, C.navy, 3.5, 0.9) + R(278, 311, 44, 5, C.slate400, 2.5, 0.8)
  // arrows
  s += Cc(54, 198, 19, '#ffffff', 1, `stroke=\"${C.slate200}\"`) + chevron(54, 198, 'left', 7, C.navy, 2.4)
  s += Cc(546, 198, 19, 'url(#gTeal)') + chevron(546, 198, 'right', 7, '#ffffff', 2.4)
  // dots
  s += Cc(282, 346, 4.5, C.slate300) + pill(290, 341.5, 24, 9, 'url(#gTeal)') + Cc(324, 346, 4.5, C.slate300) + Cc(340, 346, 4.5, C.slate300)
  s += R(236, 366, 128, 5, C.slate300, 2.5, 0.7)
  return { bg: '#f4f7fa', body: s }
}

const testimonialMarquee: ArtFn = (ctx) => {
  let s = ''
  const rows = [
    {
      y: 64,
      offset: -118,
      cards: [
        { tone: 'teal' as const, n1: 62, n2: 42, l: [148, 128, 96], w: 200 },
        { tone: 'amber' as const, n1: 74, n2: 48, l: [156, 140, 112], w: 216 },
        { tone: 'sky' as const, n1: 56, n2: 46, l: [140, 120, 86], w: 196 },
        { tone: 'teal' as const, n1: 68, n2: 40, l: [150, 132, 100], w: 208 },
      ],
    },
    {
      y: 212,
      offset: -42,
      cards: [
        { tone: 'violet' as const, n1: 66, n2: 44, l: [144, 124, 92], w: 204 },
        { tone: 'teal' as const, n1: 58, n2: 50, l: [152, 134, 104], w: 212 },
        { tone: 'amber' as const, n1: 72, n2: 46, l: [138, 122, 88], w: 196 },
        { tone: 'sky' as const, n1: 60, n2: 42, l: [150, 128, 98], w: 206 },
      ],
    },
  ]
  rows.forEach((row) => {
    let x = row.offset
    row.cards.forEach((c) => {
      s += `<g filter="url(#liftSm)">${R(x, row.y, c.w, 126, '#ffffff', 18, 1, `stroke=\"${C.slate200}\"`)}</g>`
      s += stars(x + 18, row.y + 24, { n: 5, size: 4.2, gap: 11 })
      c.l.forEach((lw, i) => {
        s += R(x + 18, row.y + 42 + i * 13, lw, 5, C.slate600, 2.5, i === c.l.length - 1 ? 0.45 : 0.62)
      })
      s += avatar(ctx, x + 30, row.y + 102, 12, c.tone) + R(x + 50, row.y + 92, c.n1, 6, C.navy, 3, 0.85) + R(x + 50, row.y + 104, c.n2, 5, C.slate400, 2.5, 0.75)
      s += TextCentered(x + c.w - 28, row.y + 112, 34, '#e8f1f4', '”', 800)
      x += c.w + 14
    })
  })
  s += R(0, 0, 64, 400, 'url(#gFadeWhiteL)') + R(536, 0, 64, 400, 'url(#gFadeWhiteR)')
  s += eyebrowCentered(300, 36, C.teal, 46)
  return s
}

const videoTestimonials: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 54) + R(186, 48, 228, 15, C.navy, 5)
  const items = [
    { tone: 'teal', n1: 84, n2: 54, company: 60, dur: '01:24' },
    { tone: 'sky', n1: 76, n2: 60, company: 72, dur: '00:58' },
    { tone: 'amber', n1: 90, n2: 48, company: 56, dur: '02:06' },
  ] as const
  items.forEach((it, i) => {
    const x = 34 + i * 182
    const y = 88
    const w = 168
    const h = 240
    let inner = `<g transform="translate(${x} ${y})">${photo(ctx, 0, 0, w, h, 'person', it.tone, 0)}</g>`
    inner += R(x, y, w, h, '#061321', 0, 0.18) + R(x, y + h - 120, w, 120, 'url(#gFadeB)')
    s += `<g filter="url(#liftSm)">${ctx.clip(x, y, w, h, 20, inner)}</g>`
    s += R(x + 0.5, y + 0.5, w - 1, h - 1, 'none', 20, 1, 'stroke="#ffffff" stroke-opacity=".22"')
    s += pill(x + 14, y + 14, 54, 22, '#0b1a2e', 0.5, 'rgba(255,255,255,.3)') + Cc(x + 26, y + 25, 3.5, '#fb7185') + T(x + 34, y + 28.5, 7.5, '#ffffff', 'VIDEO', 800, 'letter-spacing=".4"')
    s += pill(x + w - 62, y + 14, 48, 22, '#ffffff', 0.16, 'rgba(255,255,255,.32)') + T(x + w - 38, y + 28.5, 8, '#ffffff', it.dur, 700, 'text-anchor="middle"')
    s += Cc(x + w / 2, y + 108, 27, '#ffffff', 0.16) + playButton(x + w / 2, y + 108, 21)
    s += R(x + 14, y + h - 64, it.n1, 9, '#ffffff', 4.5, 0.95) + R(x + 14, y + h - 48, it.n2, 6, '#ffffff', 3, 0.62)
    s += stars(x + 16, y + h - 28, { n: 5, size: 4.2, gap: 10 })
    s += R(x + w - 62, y + h - 33, it.company, 6, C.mint, 3, 0.85)
  })
  // trusted strip
  s += R(34, 350, 104, 6, C.slate400, 3, 0.75)
  const logos = [0, 1, 2, 3, 4]
  logos.forEach((v, i) => {
    s += logoMark(220 + i * 64, 344, 18, v + 1, C.slate400, C.teal)
    s += R(242 + i * 64, 350, 28, 6, C.slate300, 3, 0.8)
  })
  return s
}

const logos: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 62, C.teal, 50)
  s += R(148, 84, 304, 7, C.slate500, 3.5, 0.8) + R(198, 102, 204, 5, C.slate300, 2.5, 0.8)
  const variants = [1, 2, 3, 4, 5]
  variants.forEach((v, i) => {
    const x = 34 + i * 108
    s += `<g filter="url(#liftSm)">${R(x, 156, 86, 88, '#ffffff', 16, 1, `stroke=\"${C.slate200}\"`)}</g>`
    s += ctx.clip(x, 156, 86, 88, 16, Cc(x + 43, 186, 34, i === 2 ? 'url(#rTeal)' : '#f1f5f9', i === 2 ? 0.8 : 1))
    s += logoMark(x + 27, 170, 32, v, i === 2 ? '#0f766e' : C.slate500, i === 2 ? C.amber : C.teal)
    s += R(x + 20, 214, 46, 6, i === 2 ? C.teal : C.slate400, 3, 0.85)
  })
  s += Cc(42, 312, 6, C.teal) + R(56, 308, 200, 7, C.slate500, 3.5, 0.78)
  s += R(376, 308, 184, 7, C.slate300, 3.5, 0.8)
  s += Cc(300, 362, 4, C.slate300) + pill(286, 357, 28, 9, 'url(#gTeal)') + Cc(326, 362, 4, C.slate300)
  return { bg: '#f8fafc', body: s }
}

const logoCloud: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 54) + R(196, 48, 208, 15, C.navy, 5)
  for (let i = 0; i < 12; i++) {
    const x = 34 + (i % 4) * 136
    const y = 90 + Math.floor(i / 4) * 86
    const highlight = i === 5 || i === 10
    s += `<g filter="url(#liftSm)">${R(x, y, 124, 72, highlight ? '#0f2238' : '#ffffff', 16, 1, highlight ? '' : `stroke=\"${C.slate200}\"`)}</g>`
    if (highlight) {
      s += logoMark(x + 24, y + 24, 24, i === 5 ? 2 : 1, '#ffffff', C.mint) + R(x + 56, y + 32, 46, 7, C.mint, 3.5, 0.92)
      s += Cc(x + 106, y + 16, 9, C.amber) + icon('sparkle', x + 106, y + 16, 9, '#0b1a2e', 2.4)
    } else {
      s += logoMark(x + 16, y + 24, 24, i, C.slate400, C.teal) + R(x + 48, y + 28, 34, 5, C.slate300, 2.5, 0.8) + R(x + 48, y + 38, 50, 6, C.slate500, 3, 0.75)
    }
  }
  s += R(206, 372, 188, 5, C.slate300, 2.5, 0.75)
  return s
}

const logoOrbit: ArtFn = (ctx) => {
  const cx = 300
  const cy = 218
  const outer = [
    { deg: -90, v: 2 },
    { deg: 0, v: 1 },
    { deg: 90, v: 4 },
    { deg: 180, v: 3 },
  ]
  const inner = [
    { deg: -48, v: 5 },
    { deg: 42, v: 0 },
    { deg: 132, v: 1 },
    { deg: 222, v: 4 },
  ]
  const chip = (deg: number, r: number, v: number, small = false) => {
    const a = (deg * Math.PI) / 180
    const x = cx + r * Math.cos(a)
    const y = cy + r * Math.sin(a)
    const w = small ? 66 : 86
    const h = small ? 28 : 34
    const size = small ? 16 : 20
    return `<g filter="url(#liftSm)">${R(x - w / 2, y - h / 2, w, h, '#ffffff', h / 2, 1, `stroke=\"${C.slate200}\"`)}</g>${logoMark(
      x - w / 2 + (small ? 8 : 11),
      y - size / 2,
      size,
      v,
      small ? C.slate500 : C.slate600,
      C.teal,
    )}${R(x - w / 2 + (small ? 30 : 39), y - 3, small ? 28 : 38, 6, C.slate400, 3, 0.85)}`
  }
  let s = eyebrowCentered(300, 30, C.teal, 50)
  s += Cc(cx, cy, 184, 'url(#rTeal)')
  s += Cc(cx, cy, 150, 'none', 1, 'stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 8"')
  s += Cc(cx, cy, 96, 'none', 1, 'stroke="#0d9488" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="3 7"')
  s += Cc(cx, cy, 62, '#ffffff', 0.45)
  ;[30, 70, 150, 210, 255, 320].forEach((deg) => {
    const a = (deg * Math.PI) / 180
    s += Cc(cx + 150 * Math.cos(a), cy + 150 * Math.sin(a), 4.5, C.amber, 0.95)
  })
  ;[0, 90, 180, 270].forEach((deg) => {
    const a = (deg * Math.PI) / 180
    s += Cc(cx + 96 * Math.cos(a), cy + 96 * Math.sin(a), 3.5, C.tealBright, 0.8)
  })
  inner.forEach((c) => {
    s += chip(c.deg, 96, c.v, true)
  })
  outer.forEach((o) => {
    s += chip(o.deg, 150, o.v)
  })
  s += `<g filter="url(#lift)">${Cc(cx, cy, 46, 'url(#gNavy)')}</g>`
  s += Cc(cx, cy, 46, 'none', 1, 'stroke="#ffffff" stroke-opacity=".22" stroke-width="2"')
  s += logoMark(cx - 20, cy - 20, 40, 2, '#ffffff', C.mint)
  return { bg: '#f4f7fa', body: s }
}

const team: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 54) + R(192, 48, 216, 15, C.navy, 5)
  const people = [
    { tone: 'teal' as const, n1: 64, n2: 46, badge: 'CEO' },
    { tone: 'sky' as const, n1: 58, n2: 52, badge: '' },
    { tone: 'amber' as const, n1: 70, n2: 44, badge: '' },
    { tone: 'violet' as const, n1: 62, n2: 50, badge: '' },
  ]
  people.forEach((p, i) => {
    const x = 34 + i * 136
    const y = 88
    const w = 124
    s += `<g filter="url(#liftSm)">${R(x, y, w, 268, '#ffffff', 18, 1, `stroke=\"${C.slate200}\"`)}</g>`
    s += photo(ctx, x + 8, y + 8, w - 16, 158, 'person', p.tone, 12)
    if (p.badge) {
      s += pill(x + 16, y + 16, 40, 20, '#ffffff', 0.92) + T(x + 36, y + 29.5, 7.5, C.teal, p.badge, 800, 'text-anchor="middle" letter-spacing=".4"')
    }
    s += R(x + 16, y + 182, p.n1, 9, C.navy, 4.5, 0.9) + R(x + 16, y + 198, p.n2, 5, C.teal, 2.5, 0.8)
    s += R(x + 16, y + 214, 88, 4, C.slate200, 2)
    s += Cc(x + w - 28, y + 186, 11, '#e6f7f5') + icon('globe', x + w - 28, y + 186, 11, C.teal, 2.2)
    s += Cc(x + 26, y + 244, 9, C.slate100) + icon('mail', x + 26, y + 244, 10, C.slate500, 2.2) + R(x + 42, y + 240, 54, 5, C.slate300, 2.5, 0.9)
    if (i === 1) {
      s += ctx.clip(x + 8, y + 8, w - 16, 158, 12, R(x + 8, y + 8, w - 16, 158, '#061321', 0, 0.42) + Cc(x + 40, y + 136, 12, '#ffffff', 0.94) + icon('mail', x + 40, y + 136, 12, C.navy, 2.2) + Cc(x + 70, y + 136, 12, '#ffffff', 0.94) + icon('globe', x + 70, y + 136, 12, C.navy, 2.2))
    }
  })
  return s
}

const news: ArtFn = (ctx) => {
  let s = eyebrow(34, 36, C.teal, 26) + R(34, 54, 180, 16, C.navy, 5) + R(450, 56, 60, 6, C.teal, 3, 0.85) + icon('arrow', 520, 59, 12, C.teal, 2.2)
  const articles = [
    { motif: 'port', tone: undefined, cat: 'Logistics', cw: 54, d1: 108, d2: 62, date: 'Mar 18' },
    { motif: 'factory', tone: undefined, cat: 'Industry', cw: 48, d1: 122, d2: 84, date: 'Mar 12' },
    { motif: 'foil', tone: 'amber', cat: 'Materials', cw: 56, d1: 98, d2: 70, date: 'Mar 05' },
  ] as const
  articles.forEach((a, i) => {
    const x = 34 + i * 182
    const y = 90
    s += `<g filter="url(#liftSm)">${R(x, y, 168, 282, '#ffffff', 18, 1, `stroke=\"${C.slate200}\"`)}</g>`
    s += photo(ctx, x + 8, y + 8, 152, 118, a.motif, a.tone, 12)
    s += pill(x + 16, y + 16, a.cw, 20, '#ffffff', 0.94) + R(x + 24, y + 23, a.cw - 16, 6, C.teal, 3, 0.85)
    s += R(x + 16, y + 142, 42, 5, C.teal, 2.5, 0.85) + Cc(x + 64, y + 144.5, 2, C.slate300) + R(x + 70, y + 142, 40, 5, C.slate400, 2.5, 0.8)
    s += R(x + 16, y + 160, a.d1, 10, C.navy, 5, 0.9) + R(x + 16, y + 176, a.d2, 10, C.navy, 5, 0.9)
    s += R(x + 16, y + 200, 134, 5, C.slate300, 2.5) + R(x + 16, y + 212, 108, 5, C.slate300, 2.5)
    s += Ln(x + 16, y + 238, x + 152, y + 238, C.slate200, 1)
    s += R(x + 16, y + 254, 56, 6, C.navy, 3, 0.85) + Cc(x + 140, y + 256, 13, i === 1 ? 'url(#gTeal)' : '#e6f7f5') + icon('arrow', x + 140, y + 256, 13, i === 1 ? '#ffffff' : C.teal, 2.2)
  })
  return s
}

const cases: ArtFn = (ctx) => {
  let s = eyebrow(34, 34, C.teal, 26) + R(34, 52, 186, 16, C.navy, 5) + pill(468, 42, 98, 26, '#ffffff', 1, C.slate200) + R(486, 52, 62, 6, C.slate500, 3, 0.8)
  const items = [
    { motif: 'factory', metric: '-32%', label: 'Production downtime', title: 148, sub: 108, tone: 'teal' as const },
    { motif: 'port', metric: '2.4×', label: 'Faster customs clearance', title: 132, sub: 96, tone: 'amber' as const },
  ] as const
  items.forEach((it, i) => {
    const x = 34 + i * 272
    const y = 90
    const w = 260
    const h = 284
    s += `<g filter="url(#liftSm)">${R(x, y, w, h, '#0b1a2e', 20)}</g>`
    let inner = `<g transform="translate(${x} ${y})">${photo(ctx, 0, 0, w, h, it.motif, undefined, 0)}</g>`
    inner += R(x, y, w, h, '#061321', 0, 0.32) + R(x, y + 70, w, 130, 'url(#gFadeT)') + R(x, y + 110, w, h - 110, 'url(#gFadeB)')
    s += ctx.clip(x, y, w, h, 20, inner)
    s += pill(x + 16, y + 16, 76, 24, '#ffffff', 0.92) + R(x + 28, y + 25, 52, 6, C.navy, 3, 0.88)
    s += pill(x + w - 68, y + 16, 52, 24, '#0b1a2e', 0.5, 'rgba(255,255,255,.3)') + T(x + w - 42, y + 32, 8, '#ffffff', 'CASE', 800, 'text-anchor="middle" letter-spacing=".4"')
    s += T(x + 20, y + 190, 42, i === 0 ? C.mint : C.amberSoft, it.metric, 800) + R(x + 20, y + 204, 138, 7, '#ffffff', 3.5, 0.86)
    s += R(x + 20, y + 224, it.title, 10, '#ffffff', 5, 0.95) + R(x + 20, y + 242, it.sub, 6, '#ffffff', 3, 0.58)
    s += Ln(x + 20, y + 258, x + w - 20, y + 258, '#ffffff', 1, 0.18)
    s += R(x + 20, y + 266, 44, 5, C.mint, 2.5, 0.9) + Cc(x + w - 34, y + 264, 13, '#ffffff', 0.94) + icon('arrowUpRight', x + w - 34, y + 264, 12, C.navy, 2.2)
  })
  return { bg: '#f4f7fa', body: s }
}

const certificates: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 32, C.teal, 54) + R(196, 46, 208, 15, C.navy, 5)
  const certs = [
    { seal: 'url(#gTeal)', code: 'ISO 9001', body: 88, sub: 62, accent: C.teal },
    { seal: 'url(#gWarm)', code: 'CE', body: 104, sub: 70, accent: C.amber },
    { seal: 'url(#gSky)', code: 'FDA', body: 94, sub: 58, accent: C.sky },
    { seal: 'url(#gViolet)', code: 'RoHS', body: 80, sub: 66, accent: C.violet },
  ]
  certs.forEach((c, i) => {
    const x = 34 + i * 136
    const y = 84
    const w = 124
    const h = 266
    s += `<g filter="url(#liftSm)">${R(x, y, w, h, '#ffffff', 14, 1, `stroke=\"${C.slate200}\"`)}</g>`
    // inner border
    s += R(x + 8, y + 8, w - 16, h - 16, 'none', 9, 1, `stroke=\"${c.accent}\" stroke-opacity=\".28\" stroke-width=\"1.5\"`)
    s += logoMark(x + w / 2 - 10, y + 22, 20, i + 1, c.accent, C.slate400)
    s += TextCentered(x + w / 2, y + 68, 8.5, c.accent, 'CERTIFICATE', 800, 'letter-spacing="1.2"')
    s += R(x + w / 2 - 30, y + 78, 60, 5, C.slate300, 2.5, 0.85)
    s += R(x + 20, y + 98, c.body, 10, C.navy, 5, 0.9) + R(x + 24, y + 114, c.body - 24, 7, C.navy, 3.5, 0.75)
    s += R(x + 24, y + 132, c.sub, 4, C.slate300, 2, 0.85)
    // lines of body
    ;[148, 158, 168, 178].forEach((yy, li) => {
      s += R(x + 22, y + yy, li === 3 ? 52 : 80, 4, C.slate300, 2, 0.75)
    })
    // ribbon / seal
    const sy = y + 206
    s += P(`M${x + w / 2 - 10} ${sy + 14} l-6 22 8-4 5 6 5-24 z`, c.seal, null, 0, 0.9)
    s += P(`M${x + w / 2 + 10} ${sy + 14} l6 22-8-4-5 6-5-24 z`, c.seal, null, 0, 0.9)
    s += Cc(x + w / 2, sy, 17, c.seal) + Cc(x + w / 2, sy, 12, 'none', 1, 'stroke="#ffffff" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="2 3"') + icon('award', x + w / 2, sy, 14, '#ffffff', 2.2)
    // badge
    s += pill(x + 20, y + 18, 44, 18, '#f1f5f9', 1) + T(x + 42, y + 30, 7, C.slate600, c.code, 800, 'text-anchor="middle" letter-spacing=".3"')
    // signature
    s += P(`M${x + 24} ${y + h - 28} q8 -10 14 0 t12 -2 q6 -8 12 2`, 'none', C.slate400, 1.8, 0.9) + R(x + 70, y + h - 32, 34, 4, C.slate300, 2, 0.8)
  })
  s += T(36, 378, 8.5, C.slate400, 'Verified certificates available on request', 700, 'letter-spacing=".2"')
  return { bg: '#f4f7fa', body: s }
}

const faq: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 54) + R(186, 48, 228, 15, C.navy, 5) + R(240, 74, 120, 5, C.slate300, 2.5)
  // expanded item
  s += `<g filter="url(#liftSm)">${R(96, 98, 408, 114, '#ffffff', 18, 1, `stroke=\"${C.teal}\" stroke-width=\"1.5\"`)}</g>`
  s += ctx.clip(96, 98, 408, 114, 18, R(96, 98, 5, 114, 'url(#gTeal)', 0))
  s += R(120, 118, 46, 18, '#e6f7f5', 9) + T(143, 130.5, 7.5, C.teal, 'SHIPPING', 800, 'text-anchor="middle" letter-spacing=".3"')
  s += R(120, 146, 244, 10, C.navy, 5, 0.92)
  s += R(120, 170, 326, 5, C.slate400, 2.5, 0.65) + R(120, 184, 286, 5, C.slate400, 2.5, 0.65) + R(120, 198, 174, 5, C.slate400, 2.5, 0.65)
  s += Cc(468, 132, 15, 'url(#gTeal)') + icon('minus', 468, 132, 13, '#ffffff', 2.6)
  ;[
    { q: 210, w: 70 },
    { q: 268, w: 56 },
    { q: 326, w: 64 },
  ].forEach((row, i) => {
    const y = 224 + i * 50
    const hovered = i === 1
    s += `<g filter="url(#liftSm)">${R(96, y, 408, 40, '#ffffff', 14, 1, `stroke=\"${hovered ? C.teal : C.slate200}\"`)}</g>`
    s += R(120, y + 16, row.w, 8, C.navy, 4, 0.85) + R(120 + row.w + 14, y + 17, 70, 6, C.slate300, 3, 0.8)
    s += Cc(468, y + 20, 13, hovered ? '#e6f7f5' : C.slate100) + icon('plus', 468, y + 20, 12, hovered ? C.teal : C.slate500, 2.4)
  })
  s += R(206, 382, 188, 5, C.slate300, 2.5, 0.8)
  return s
}

const faqTabs: ArtFn = (ctx) => {
  let s = eyebrow(34, 32, C.teal, 26) + R(34, 50, 176, 15, C.navy, 5)
  // left tabs
  const tabs = [
    { label: 'Shipping', lw: 66, sub: 42, active: true },
    { label: 'Payment', lw: 54, sub: 48, active: false },
    { label: 'Samples', lw: 60, sub: 38, active: false },
    { label: 'Returns', lw: 58, sub: 44, active: false },
    { label: 'Warranty', lw: 64, sub: 40, active: false },
  ]
  tabs.forEach((t, i) => {
    const y = 86 + i * 56
    if (t.active) {
      s += `<g filter="url(#liftSm)">${R(34, y, 148, 48, 'url(#gTeal)', 14)}</g>`
      s += Cc(58, y + 24, 13, '#ffffff', 0.2) + icon('truck', 58, y + 24, 14, '#ffffff', 2.2)
      s += R(80, y + 15, t.lw, 7, '#ffffff', 3.5, 0.95) + R(80, y + 28, t.sub, 5, '#ffffff', 2.5, 0.65)
      s += chevron(164, y + 24, 'right', 5, '#ffffff', 2.2)
    } else {
      s += R(34, y, 148, 48, '#ffffff', 14, 1, `stroke=\"${C.slate200}\"`)
      s += Cc(58, y + 24, 13, C.slate100) + icon(i === 1 ? 'mail' : i === 2 ? 'cube' : i === 3 ? 'rotate' : 'shield', 58, y + 24, 14, C.slate500, 2.2)
      s += R(80, y + 15, t.lw, 7, C.navy, 3.5, 0.85) + R(80, y + 28, t.sub, 5, C.slate300, 2.5)
    }
  })
  // right accordion
  s += R(206, 90, 74, 6, C.slate400, 3, 0.8) + R(490, 90, 76, 6, C.teal, 3, 0.85)
  s += `<g filter="url(#liftSm)">${R(206, 108, 360, 104, '#ffffff', 16, 1, `stroke=\"${C.teal}\" stroke-width=\"1.5\"`)}</g>`
  s += R(224, 126, 188, 9, C.navy, 4.5, 0.9)
  s += R(224, 148, 286, 5, C.slate400, 2.5, 0.65) + R(224, 162, 250, 5, C.slate400, 2.5, 0.65) + R(224, 176, 164, 5, C.slate400, 2.5, 0.65)
  s += Cc(538, 134, 13, 'url(#gTeal)') + icon('minus', 538, 134, 12, '#ffffff', 2.6)
  ;[228, 286, 344].forEach((y, i) => {
    s += `<g filter="url(#liftSm)">${R(206, y, 360, 42, '#ffffff', 13, 1, `stroke=\"${i === 1 ? C.teal : C.slate200}\"`)}</g>`
    s += R(224, y + 17, [176, 142, 164][i], 8, C.navy, 4, 0.85)
    s += Cc(538, y + 21, 13, i === 1 ? '#e6f7f5' : C.slate100) + icon('plus', 538, y + 21, 12, i === 1 ? C.teal : C.slate500, 2.4)
  })
  return s
}

const faqSearch: ArtFn = () => {
  let s = eyebrowCentered(300, 34, C.teal, 54) + R(186, 48, 228, 15, C.navy, 5)
  // search bar
  s += `<g filter="url(#liftSm)">${R(138, 84, 324, 42, '#ffffff', 21, 1, `stroke=\"${C.teal}\" stroke-width=\"1.5\"`)}</g>`
  s += icon('search', 162, 105, 15, C.teal, 2.3) + R(178, 102, 126, 7, C.navy, 3.5, 0.85) + R(306, 102, 2, 10, C.teal, 1, 0.8)
  s += R(390, 90, 62, 30, 'url(#gTeal)', 15) + T(421, 109, 9, '#ffffff', 'Search', 700, 'text-anchor="middle"')
  // chips
  const chips = [74, 92, 66, 78]
  let cx = 162
  chips.forEach((w, i) => {
    s += pill(cx, 140, w, 22, i === 0 ? '#e6f7f5' : '#ffffff', 1, i === 0 ? C.teal : C.slate200) + R(cx + 14, 148, w - 28, 5, i === 0 ? C.teal : C.slate400, 2.5, 0.85)
    cx += w + 8
  })
  s += R(532, 146, 32, 5, C.slate300, 2.5, 0.8)
  // results
  s += R(138, 176, 64, 6, C.slate400, 3, 0.8) + R(448, 176, 76, 5, C.teal, 2.5, 0.85)
  s += card(138, 194, 324, 78, { rx: 16, stroke: C.teal })
  s += icon('file', 162, 218, 13, C.teal, 2.2) + R(180, 212, 196, 9, C.navy, 4.5, 0.9)
  s += R(162, 234, 276, 5, C.slate400, 2.5, 0.65) + R(162, 248, 236, 5, C.slate400, 2.5, 0.65)
  s += Cc(438, 222, 11, '#e6f7f5') + icon('arrowUpRight', 438, 222, 11, C.teal, 2.2)
  s += card(138, 284, 324, 74, { rx: 16 })
  s += icon('file', 162, 306, 13, C.slate500, 2.2) + R(180, 300, 164, 9, C.navy, 4.5, 0.88)
  s += R(162, 322, 272, 5, C.slate400, 2.5, 0.65) + R(162, 336, 204, 5, C.slate400, 2.5, 0.65)
  s += Cc(438, 311, 11, C.slate100) + icon('plus', 438, 311, 11, C.slate500, 2.4)
  s += R(220, 374, 160, 5, C.slate300, 2.5, 0.8)
  return s
}

const faqSplit: ArtFn = (ctx) => {
  let s = eyebrow(34, 34, C.teal, 26) + R(34, 52, 178, 16, C.navy, 5)
  // left accordion
  s += `<g filter="url(#liftSm)">${R(34, 88, 316, 104, '#ffffff', 16, 1, `stroke=\"${C.teal}\" stroke-width=\"1.5\"`)}</g>`
  s += R(54, 108, 184, 9, C.navy, 4.5, 0.9)
  s += R(54, 130, 262, 5, C.slate400, 2.5, 0.65) + R(54, 144, 238, 5, C.slate400, 2.5, 0.65) + R(54, 158, 176, 5, C.slate400, 2.5, 0.65)
  s += Cc(318, 114, 13, 'url(#gTeal)') + icon('minus', 318, 114, 12, '#ffffff', 2.6)
  ;[204, 262, 320].forEach((y, i) => {
    s += `<g filter=\"url(#liftSm)\">${R(34, y, 316, 46, '#ffffff', 14, 1, `stroke=\"${i === 0 ? C.teal : C.slate200}\"`)}</g>`
    s += R(54, y + 19, [164, 138, 152][i], 8, C.navy, 4, 0.85) + R(54 + [164, 138, 152][i] + 12, y + 20, 56, 6, C.slate300, 3, 0.8)
    s += Cc(318, y + 23, 13, i === 0 ? '#e6f7f5' : C.slate100) + icon('plus', 318, y + 23, 12, i === 0 ? C.teal : C.slate500, 2.4)
  })
  // right contact card
  s += `<g filter="url(#lift)">${R(372, 88, 194, 278, 'url(#gNavy)', 20)}</g>`
  s += ctx.clip(372, 88, 194, 278, 20, gridLines(372, 88, 194, 278, 22, '#fff', 0.05) + Cc(540, 120, 96, 'url(#rTeal)') + Cc(390, 350, 70, 'url(#rAmber)'))
  s += iconBadge(402, 122, 17, 'chat', { bg: '#ffffff', fg: C.teal, size: 16 })
  s += R(392, 154, 104, 10, '#ffffff', 5, 0.94) + R(392, 172, 140, 5, C.slate400, 2.5, 0.85) + R(392, 184, 112, 5, C.slate400, 2.5, 0.85)
  s += R(392, 206, 154, 28, '#ffffff', 14, 0.1, 'stroke="#ffffff" stroke-opacity=".22"') + R(406, 217, 62, 6, C.slate400, 3, 0.9)
  s += R(392, 242, 154, 28, '#ffffff', 14, 0.1, 'stroke="#ffffff" stroke-opacity=".22"') + R(406, 253, 82, 6, C.slate400, 3, 0.9)
  s += R(392, 280, 154, 32, 'url(#gTeal)', 16) + R(430, 293, 58, 6, '#ffffff', 3, 0.94) + icon('arrow', 526, 296, 13, '#ffffff', 2.2)
  s += Cc(398, 334, 4, C.mint) + R(408, 331, 92, 5, '#ffffff', 2.5, 0.62)
  return s
}

const globalOffices: ArtFn = (ctx) => {
  let s = eyebrow(34, 32, C.mint, 26) + R(34, 50, 196, 16, '#ffffff', 5, 0.95) + R(34, 74, 238, 5, C.slate400, 2.5, 0.85)
  // your time pill
  s += R(424, 38, 142, 30, '#ffffff', 15, 0.07, 'stroke="#ffffff" stroke-opacity=".16"')
  s += icon('clock', 444, 53, 13, C.mint, 2.2) + R(458, 46, 46, 5, C.slate400, 2.5, 0.85) + T(542, 57, 11, '#ffffff', '14:32:08', 800, 'text-anchor="end"')
  const offices = [
    { code: 'CN', city: 58, country: 42, time: '09:42', sec: '08', day: true, open: true, hq: true, x: 34, y: 96 },
    { code: 'NL', city: 48, country: 38, time: '02:42', sec: '08', day: false, open: false, hq: false, x: 312, y: 96 },
    { code: 'US', city: 54, country: 46, time: '20:42', sec: '08', day: false, open: false, hq: false, x: 34, y: 228 },
    { code: 'AE', city: 42, country: 44, time: '05:42', sec: '08', day: false, open: false, hq: false, x: 312, y: 228 },
  ]
  offices.forEach((o) => {
    s += R(o.x, o.y, 254, 120, '#ffffff', 18, o.hq ? 0.09 : 0.045, o.hq ? 'stroke="#2dd4bf" stroke-width="1.5"' : 'stroke="#ffffff" stroke-opacity=".12"')
    s += R(o.x + 16, o.y + 14, 28, 28, 'url(#gTeal)', 9, o.hq ? 1 : 0.2) + T(o.x + 30, o.y + 32.5, 9, '#ffffff', o.code, 800, 'text-anchor="middle" letter-spacing=".4"')
    s += R(o.x + 54, o.y + 18, o.city, 8, '#ffffff', 4, 0.92) + R(o.x + 54, o.y + 32, o.country, 5, C.slate400, 2.5, 0.8)
    if (o.hq) {
      s += pill(o.x + 170, o.y + 16, 36, 16, C.mint, 0.16) + T(o.x + 188, o.y + 27, 6.5, C.mint, 'HQ', 800, 'text-anchor="middle" letter-spacing=".4"')
    }
    s += Cc(o.x + 222, o.y + 42, 13, o.day ? '#f59e0b' : '#ffffff', o.day ? 0.18 : 0.08)
    if (o.day) {
      s += Cc(o.x + 222, o.y + 42, 4.2, C.amberSoft)
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4
        s += Ln(o.x + 222 + Math.cos(a) * 6.5, o.y + 42 + Math.sin(a) * 6.5, o.x + 222 + Math.cos(a) * 8.5, o.y + 42 + Math.sin(a) * 8.5, C.amberSoft, 1.5, 0.9)
      }
    } else {
      s += P(`M${o.x + 224} ${o.y + 36} a6 6 0 1 0 4 10 a7.5 7.5 0 0 1 -4 -10z`, C.slate300, null, 0, 0.9)
    }
    s += T(o.x + 18, o.y + 82, 24, '#ffffff', o.time, 800) + T(o.x + 86, o.y + 82, 9, C.slate400, `:${o.sec}`, 700)
    s += R(o.x + 124, o.y + 72, 48, 5, C.slate400, 2.5, 0.85) + R(o.x + 124, o.y + 82, 36, 4, C.slate500, 2, 0.8)
    s += Cc(o.x + 20, o.y + 100, 3.5, o.open ? C.green : C.slate500)
    s += R(o.x + 30, o.y + 97, 42, 5, o.open ? C.green : C.slate500, 2.5, 0.9)
    s += icon('pin', o.x + 166, o.y + 100, 10, C.slate400, 2.2) + R(o.x + 176, o.y + 97, 58, 5, C.slate400, 2.5, 0.75)
  })
  s += R(34, 370, 224, 5, C.slate400, 2.5, 0.7) + R(446, 360, 120, 26, 'url(#gTeal)', 13) + R(468, 370, 58, 5, '#ffffff', 2.5, 0.94) + icon('arrow', 548, 373, 11, '#ffffff', 2.2)
  return { bg: '#0b1a2e', body: s }
}

const capabilityRadar: ArtFn = (ctx) => {
  let s = eyebrow(34, 32, C.teal, 26) + R(34, 50, 196, 16, C.navy, 5) + R(34, 74, 250, 5, C.slate300, 2.5, 0.9)
  s += R(398, 42, 74, 34, '#ffffff', 12, 1, `stroke="${C.slate200}"`) + T(412, 63, 12, C.teal, '4.8/5', 800) + R(412, 69, 34, 4, C.slate300, 2, 0.85)
  s += R(480, 42, 86, 34, '#ffffff', 12, 1, `stroke="${C.slate200}"`) + T(494, 63, 12, C.navy, '98.4%', 800) + R(494, 69, 42, 4, C.slate300, 2, 0.85)
  // left radar card
  s += card(34, 96, 280, 270, { rx: 22 })
  s += R(54, 114, 54, 5, C.slate400, 2.5, 0.85) + R(198, 114, 72, 5, C.slate300, 2.5, 0.85)
  s += Cc(58, 130, 4, C.teal) + R(68, 127, 46, 5, C.slate500, 2.5, 0.8) + Ln(196, 130, 208, 130, C.slate400, 2, 0.7, 'stroke-dasharray="3 3"') + R(214, 127, 54, 5, C.slate400, 2.5, 0.8)
  const cx = 174
  const cy = 236
  const R0 = 64
  const angles = Array.from({ length: 6 }, (_, i) => -Math.PI / 2 + (i * Math.PI) / 3)
  const pt = (i: number, frac: number) => `${(cx + Math.cos(angles[i]) * R0 * frac).toFixed(1)},${(cy + Math.sin(angles[i]) * R0 * frac).toFixed(1)}`
  ;[0.25, 0.5, 0.75, 1].forEach((f) => {
    const pts = angles.map((_, i) => pt(i, f)).join(' ')
    s += `<polygon points="${pts}" fill="none" stroke="${C.slate200}" stroke-width="1"/>`
  })
  angles.forEach((a) => {
    s += Ln(cx, cy, cx + Math.cos(a) * R0, cy + Math.sin(a) * R0, C.slate200, 1)
  })
  const bench = [0.72, 0.68, 0.74, 0.66, 0.78, 0.7]
  const own = [0.94, 0.86, 0.9, 0.82, 0.97, 0.78]
  s += `<polygon points="${angles.map((_, i) => pt(i, bench[i])).join(' ')}" fill="${C.slate200}" fill-opacity=".35" stroke="${C.slate400}" stroke-width="1.5" stroke-dasharray="4 4"/>`
  s += `<polygon points="${angles.map((_, i) => pt(i, own[i])).join(' ')}" fill="url(#gTeal)" fill-opacity=".28" stroke="${C.teal}" stroke-width="2.4"/>`
  const labels = ['Quality', 'Capacity', 'Lead time', 'Custom', 'Compliance', 'Cost']
  angles.forEach((a, i) => {
    const x = cx + Math.cos(a) * R0 * own[i]
    const y = cy + Math.sin(a) * R0 * own[i]
    s += Cc(x, y, 4.5, '#ffffff', 1, `stroke="${C.teal}" stroke-width="2"`)
    const lx = cx + Math.cos(a) * (R0 + 24)
    const ly = cy + Math.sin(a) * (R0 + 24)
    const anchor = Math.abs(lx - cx) < 8 ? 'middle' : lx > cx ? 'start' : 'end'
    s += T(lx, ly + 3, 8.5, i === 0 ? C.navy : C.slate500, labels[i], 800, `text-anchor="${anchor}"`)
  })
  s += Cc(cx, cy, 3, C.teal)
  // right list card
  s += card(330, 96, 236, 270, { rx: 22 })
  s += R(350, 114, 68, 7, C.slate500, 3.5, 0.85) + R(500, 114, 46, 5, C.teal, 2.5, 0.85)
  const rows = [
    { l: 72, score: '94', pct: 0.94, bench: 0.72, active: true },
    { l: 58, score: '86', pct: 0.86, bench: 0.68, active: false },
    { l: 66, score: '90', pct: 0.9, bench: 0.74, active: false },
    { l: 60, score: '82', pct: 0.82, bench: 0.66, active: false },
    { l: 74, score: '97', pct: 0.97, bench: 0.78, active: false },
  ]
  rows.forEach((r, i) => {
    const y = 140 + i * 38
    if (r.active) s += R(342, y - 10, 212, 34, '#eef9f7', 10, 1, `stroke="${C.teal}" stroke-opacity=".4"`)
    s += R(354, y - 3, r.l, 6, C.navy, 3, 0.88) + T(544, y + 3, 10, C.navy, r.score, 800, 'text-anchor="end"')
    s += R(354, y + 9, 142, 5, C.slate100, 2.5) + R(354, y + 9, 142 * r.pct, 5, 'url(#gTeal)', 2.5)
    s += R(354, y + 17, 142 * r.bench, 3, C.slate300, 1.5, 0.95)
  })
  s += R(350, 334, 196, 26, 'url(#gTeal)', 13) + R(404, 344, 66, 5, '#ffffff', 2.5, 0.94) + icon('arrow', 500, 347, 11, '#ffffff', 2.2)
  return s
}

const esgDashboard: ArtFn = (ctx) => {
  let s = eyebrow(34, 32, '#059669', 30) + R(34, 48, 198, 16, C.navy, 5) + R(34, 70, 236, 5, C.slate300, 2.5, 0.9)
  s += pill(454, 34, 112, 26, '#dcfce7', 1, '#a7f3d0') + icon('award', 470, 47, 12, '#059669', 2.3) + R(482, 44, 68, 6, '#047857', 3, 0.85)
  // dark pillar panel
  s += `<g filter="url(#lift)">${R(34, 94, 222, 272, '#0c2a22', 22)}</g>`
  s += ctx.clip(34, 94, 222, 272, 22, gridLines(34, 94, 222, 272, 24, '#ffffff', 0.05) + Cc(240, 120, 100, '#34d399', 0.22))
  s += pill(52, 110, 72, 22, '#ffffff', 0.08, 'rgba(255,255,255,.18)') + Cc(66, 121, 3.5, '#6ee7b7') + R(76, 118, 38, 5, '#ffffff', 2.5, 0.85)
  // circular gauge
  s += Cc(145, 200, 54, 'none', 1, 'stroke="#ffffff" stroke-opacity=".12" stroke-width="12"')
  s += `<circle cx="145" cy="200" r="54" fill="none" stroke="#34d399" stroke-width="12" stroke-linecap="round" stroke-dasharray="339.3" stroke-dashoffset="95" transform="rotate(-90 145 200)"/>`
  s += T(145, 198, 26, '#ffffff', '72%', 800, 'text-anchor="middle"') + R(121, 208, 48, 5, '#6ee7b7', 2.5, 0.75)
  s += R(64, 268, 162, 9, '#ffffff', 4, 0.92) + R(64, 284, 120, 6, '#ffffff', 3, 0.45)
  s += R(52, 306, 186, 1, '#ffffff', 0, 0.12)
  s += R(52, 318, 78, 6, '#6ee7b7', 3, 0.85) + R(52, 332, 124, 5, '#ffffff', 2.5, 0.35) + R(190, 318, 48, 6, '#ffffff', 3, 0.6)
  // pillar tabs
  const tabs = [
    { x: 270, w: 92, l: 46, active: true },
    { x: 368, w: 94, l: 54, active: false },
    { x: 468, w: 94, l: 38, active: false },
  ]
  tabs.forEach((t) => {
    s += R(t.x, 94, t.w, 28, t.active ? '#059669' : '#ffffff', 14, 1, t.active ? '' : 'stroke="#d1e7dc"')
    s += R(t.x + 22, 105, t.l, 6, t.active ? '#ffffff' : C.slate500, 3, t.active ? 0.95 : 0.85)
  })
  // indicators card
  s += card(270, 134, 296, 128, { rx: 18, stroke: '#d7ebe0' })
  s += R(288, 150, 82, 7, C.navy, 3.5, 0.88) + R(504, 151, 44, 5, '#059669', 2.5, 0.8)
  const metrics = [
    { y: 182, l: 94, v: '48%', p: 0.48, t: 0.6 },
    { y: 224, l: 78, v: '86%', p: 0.86, t: 0.75 },
  ]
  metrics.forEach((m) => {
    s += R(288, m.y, m.l, 6, C.slate500, 3, 0.85) + T(548, m.y + 6, 10, C.navy, m.v, 800, 'text-anchor="end"')
    s += R(288, m.y + 14, 260, 7, '#e8f1ec', 3.5) + R(288, m.y + 14, 260 * m.p, 7, 'url(#gGross)', 3.5)
    s += R(288 + 260 * m.t - 1, m.y + 10, 2, 15, '#0c2a22', 1, 0.55)
    s += R(288, m.y + 28, 76, 4, C.slate300, 2, 0.85)
  })
  // actions card
  s += card(270, 274, 296, 92, { rx: 18, stroke: '#d7ebe0' })
  const actions = [
    { y: 290, ic: 'leaf', t: 104, d: 72 },
    { y: 326, ic: 'bolt', t: 88, d: 64 },
  ]
  actions.forEach((a, i) => {
    s += iconBadge(296, a.y + 10, 12, a.ic, { bg: i === 0 ? '#dcfce7' : '#fef3c7', fg: i === 0 ? '#059669' : '#b45309', size: 11 })
    s += R(316, a.y + 1, a.t, 6, C.navy, 3, 0.85) + R(316, a.y + 12, a.d, 5, C.slate400, 2.5, 0.8)
  })
  s += R(34, 380, 170, 5, C.slate300, 2.5, 0.85)
  return { bg: '#f1f8f4', body: s }
}

export const proofArt: Record<string, ArtFn> = {
  testimonials,
  'testimonial-list': testimonialList,
  'testimonial-carousel': testimonialCarousel,
  'testimonial-marquee': testimonialMarquee,
  'video-testimonials': videoTestimonials,
  logos,
  'logo-cloud': logoCloud,
  'logo-orbit': logoOrbit,
  team,
  news,
  cases,
  certificates,
  faq,
  'faq-tabs': faqTabs,
  'faq-search': faqSearch,
  'faq-split': faqSplit,
  'global-offices': globalOffices,
  'capability-radar': capabilityRadar,
  'esg-dashboard': esgDashboard,
}
