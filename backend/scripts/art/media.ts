import {
  avatar,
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
  P,
  photo,
  photoShade,
  pill,
  playButton,
  R,
  T,
  TextCentered,
} from '../preview-kit'
import type { ArtFn } from './types'

const gallery: ArtFn = (ctx) => {
  let s = eyebrow(34, 36, C.teal, 26) + R(34, 54, 190, 16, C.navy, 5) + R(470, 54, 96, 6, C.slate400, 3, 0.75)
  const items = [
    { motif: 'roll', tone: 'mint' },
    { motif: 'port', tone: undefined },
    { motif: 'crate', tone: undefined },
    { motif: 'factory', tone: undefined },
    { motif: 'foil', tone: 'amber' },
    { motif: 'machine', tone: undefined },
  ] as const
  items.forEach((it, i) => {
    const x = 34 + (i % 3) * 181
    const y = 88 + Math.floor(i / 3) * 150
    s += `<g filter="url(#liftSm)">${photo(ctx, x, y, 169, 138, it.motif, it.tone, 16)}</g>`
    if (i === 1) {
      s += ctx.clip(x, y, 169, 138, 16, R(x, y, 169, 138, '#0b1a2e', 0, 0.42) + Cc(x + 84.5, y + 58, 17, '#ffffff', 0.94) + icon('search', x + 84.5, y + 58, 16, C.navy, 2.2))
      s += R(x + 12, y + 100, 88, 7, '#ffffff', 3.5, 0.94) + R(x + 12, y + 114, 58, 5, '#ffffff', 2.5, 0.65)
    }
    if (i === 4) {
      s += pill(x + 10, y + 10, 58, 20, '#ffffff', 0.92) + T(x + 39, y + 23.5, 7.5, C.navy, 'New in', 800, 'text-anchor="middle"')
    }
  })
  return s
}

const masonry: ArtFn = (ctx) => {
  const cols: Array<Array<{ motif: string; tone?: string; h: number }>> = [
    [
      { motif: 'port', h: 138 },
      { motif: 'roll', tone: 'mint', h: 104 },
      { motif: 'crate', h: 86 },
    ],
    [
      { motif: 'foil', tone: 'amber', h: 92 },
      { motif: 'factory', h: 150 },
      { motif: 'machine', h: 88 },
    ],
    [
      { motif: 'machine', h: 118 },
      { motif: 'crate', h: 90 },
      { motif: 'port', h: 120 },
    ],
    [
      { motif: 'roll', tone: 'mint', h: 100 },
      { motif: 'port', h: 108 },
      { motif: 'foil', tone: 'amber', h: 132 },
    ],
  ]
  let s = ''
  cols.forEach((col, ci) => {
    let y = 26
    col.forEach((it, ri) => {
      const x = 34 + ci * 136
      s += `<g filter="url(#liftSm)">${photo(ctx, x, y, 124, it.h, it.motif, it.tone, 14)}</g>`
      if ((ci === 1 && ri === 1) || (ci === 3 && ri === 2)) {
        s += R(x, y, 124, it.h, '#0b1a2e', 14, 0.18)
        s += Cc(x + 104, y + 18, 11, '#ffffff', 0.92) + icon('arrowUpRight', x + 104, y + 18, 11, C.navy, 2.2)
        s += R(x + 12, y + it.h - 22, 66, 6, '#ffffff', 3, 0.92)
      }
      y += it.h + 10
    })
  })
  s += Cc(584, 40, 20, 'none', 1, 'stroke="#0d9488" stroke-opacity=".12" stroke-width="2"')
  return { bg: '#f8fafc', body: s }
}

const filterableGallery: ArtFn = (ctx) => {
  let s = eyebrow(34, 32, C.teal, 26) + R(34, 50, 184, 15, C.navy, 5)
  const cats = [
    { w: 46, label: 'All', active: true },
    { w: 84, label: 'Packaging', active: false },
    { w: 82, label: 'Machinery', active: false },
    { w: 76, label: 'Logistics', active: false },
    { w: 76, label: 'Materials', active: false },
  ]
  let tx = 34
  cats.forEach((c) => {
    s += R(tx, 80, c.w, 28, c.active ? 'url(#gTeal)' : '#ffffff', 14, 1, c.active ? '' : `stroke=\"${C.slate200}\"`)
    s += T(tx + c.w / 2, 98, 9, c.active ? '#ffffff' : C.slate500, c.label, 700, 'text-anchor="middle"')
    tx += c.w + 8
  })
  s += Cc(550, 94, 13, '#ffffff', 1, `stroke=\"${C.slate200}\"`) + icon('sliders', 550, 94, 12, C.navy, 2.2)
  const items = [
    { motif: 'crate', tone: undefined },
    { motif: 'roll', tone: 'mint' },
    { motif: 'machine', tone: undefined },
    { motif: 'port', tone: undefined },
    { motif: 'foil', tone: 'amber' },
    { motif: 'factory', tone: undefined },
  ] as const
  items.forEach((it, i) => {
    const x = 34 + (i % 3) * 181
    const y = 124 + Math.floor(i / 3) * 132
    s += photo(ctx, x, y, 169, 120, it.motif, it.tone, 16)
    if (i === 0) {
      s += R(x, y, 169, 120, '#0b1a2e', 16, 0.24)
      s += pill(x + 10, y + 10, 62, 20, '#ffffff', 0.92) + R(x + 20, y + 17, 42, 5, C.teal, 2.5, 0.9)
      s += iconBadge(x + 146, y + 102, 12, 'arrowUpRight', { bg: '#ffffff', fg: C.navy, size: 12 })
    }
  })
  return s
}

const video: ArtFn = (ctx) => {
  let s = ''
  const x = 34
  const y = 34
  const w = 532
  const h = 296
  s += `<g filter="url(#lift)">${R(x, y, w, h, '#0b1a2e', 22)}</g>`
  s += ctx.clip(x, y, w, h, 22, `<g transform="translate(${x} ${y})">${photo(ctx, 0, 0, w, h, 'factory', undefined, 0)}</g>` + R(x, y, w, h, '#061321', 0, 0.34) + R(x, y + h - 110, w, 110, 'url(#gFadeB)') + R(x, y, w, 90, 'url(#gFadeT)'))
  // top badges
  s += pill(x + 18, y + 16, 76, 24, '#0b1a2e', 0.5, 'rgba(255,255,255,.28)') + Cc(x + 32, y + 28, 3.5, '#fb7185') + T(x + 42, y + 32, 8.5, '#ffffff', 'REC', 800, 'letter-spacing=".6"')
  s += pill(x + w - 78, y + 16, 60, 24, '#ffffff', 0.16, 'rgba(255,255,255,.3)') + T(x + w - 48, y + 32, 8.5, '#ffffff', '02:48', 700, 'text-anchor="middle"')
  // center play with rings
  s += Cc(x + w / 2, y + 132, 52, 'none', 1, 'stroke="#ffffff" stroke-opacity=".18" stroke-width="1.5"')
  s += Cc(x + w / 2, y + 132, 40, 'none', 1, 'stroke="#ffffff" stroke-opacity=".26" stroke-width="1.5"')
  s += playButton(x + w / 2, y + 132, 26)
  // bottom title overlay
  s += R(x + 24, y + h - 92, 190, 13, '#ffffff', 5, 0.94) + R(x + 24, y + h - 70, 132, 8, '#ffffff', 4, 0.62)
  // controls bar
  s += R(x + 16, y + h - 46, w - 32, 34, '#071322', 17, 0.72, 'stroke="#ffffff" stroke-opacity=".14"')
  s += icon('play', x + 38, y + h - 29, 13, '#ffffff', 2.2, 0.95)
  s += R(x + 56, y + h - 32, w - 200, 5, '#ffffff', 2.5, 0.24) + R(x + 56, y + h - 32, 168, 5, 'url(#gMint)', 2.5)
  s += Cc(x + 224, y + h - 29.5, 6.5, '#ffffff')
  s += R(x + 408, y + h - 32, 44, 5, '#ffffff', 2.5, 0.35)
  s += icon('sliders', x + w - 78, y + h - 29, 13, '#ffffff', 2.2, 0.9)
  s += P(`M${x + w - 50} ${y + h - 36}v10M${x + w - 44} ${y + h - 36}v10M${x + w - 38} ${y + h - 36}v10M${x + w - 32} ${y + h - 36}v10`, 'none', '#ffffff', 2, 0.85)
  // caption row
  s += R(34, 348, 152, 8, C.navy, 4, 0.9) + R(34, 366, 238, 5, C.slate400, 2.5, 0.8)
  s += R(454, 352, 112, 6, C.teal, 3, 0.8)
  return s
}

const videoGallery: ArtFn = (ctx) => {
  let s = eyebrow(34, 34, C.teal, 26) + R(34, 52, 164, 15, C.navy, 5) + R(452, 48, 114, 24, '#ffffff', 12, 1, `stroke=\"${C.slate200}\"`) + icon('play', 470, 60, 11, C.teal, 2.2) + R(482, 57, 66, 6, C.slate500, 3, 0.8)
  const big = { x: 34, y: 86, w: 316, h: 288, motif: 'factory', dur: '03:24', title: 160 }
  s += `<g filter="url(#liftSm)">${R(big.x, big.y, big.w, big.h, '#0b1a2e', 20)}</g>`
  s += ctx.clip(big.x, big.y, big.w, big.h, 20, `<g transform="translate(${big.x} ${big.y})">${photo(ctx, 0, 0, big.w, big.h, big.motif, undefined, 0)}</g>` + R(big.x, big.y, big.w, big.h, '#061321', 0, 0.22) + R(big.x, big.y + big.h - 120, big.w, 120, 'url(#gFadeB)'))
  s += Cc(big.x + big.w / 2, big.y + 122, 34, '#ffffff', 0.16) + playButton(big.x + big.w / 2, big.y + 122, 26)
  s += pill(big.x + big.w - 74, big.y + 16, 58, 22, '#0b1a2e', 0.55, 'rgba(255,255,255,.3)') + T(big.x + big.w - 45, big.y + 31, 8, '#ffffff', big.dur, 700, 'text-anchor="middle"')
  s += R(big.x + 20, big.y + big.h - 62, big.title, 12, '#ffffff', 5, 0.95) + R(big.x + 20, big.y + big.h - 40, 112, 6, '#ffffff', 3, 0.6)
  const smalls = [
    { x: 362, y: 86, motif: 'port', dur: '01:48', w: 104 },
    { x: 362, y: 232, motif: 'machine', dur: '02:10', w: 90 },
  ] as const
  smalls.forEach((sm) => {
    const sw = 204
    const sh = 138
    s += `<g filter="url(#liftSm)">${R(sm.x, sm.y, sw, sh, '#0b1a2e', 18)}</g>`
    s += ctx.clip(sm.x, sm.y, sw, sh, 18, `<g transform="translate(${sm.x} ${sm.y})">${photo(ctx, 0, 0, sw, sh, sm.motif, undefined, 0)}</g>` + R(sm.x, sm.y, sw, sh, '#061321', 0, 0.24) + R(sm.x, sm.y + sh - 74, sw, 74, 'url(#gFadeB)'))
    s += playButton(sm.x + sw / 2, sm.y + 58, 18)
    s += pill(sm.x + sw - 58, sm.y + 10, 48, 19, '#0b1a2e', 0.55, 'rgba(255,255,255,.3)') + T(sm.x + sw - 34, sm.y + 23, 7.5, '#ffffff', sm.dur, 700, 'text-anchor="middle"')
    s += R(sm.x + 14, sm.y + sh - 36, sm.w, 9, '#ffffff', 4.5, 0.95) + R(sm.x + 14, sm.y + sh - 21, 62, 5, '#ffffff', 2.5, 0.58)
  })
  return { bg: '#f4f7fa', body: s }
}

const imageMarquee: ArtFn = (ctx) => {
  let s = R(0, 0, 600, 400, '#0b1a2e')
  s += gridLines(0, 0, 600, 400, 26, '#ffffff', 0.04) + Cc(300, 200, 250, 'url(#rTeal)')
  const rowsConfig = [
    { y: 34, h: 84, tiles: [{ m: 'port', w: 152 }, { m: 'roll', t: 'mint', w: 112 }, { m: 'crate', w: 176 }, { m: 'foil', t: 'amber', w: 132 }, { m: 'machine', w: 150 }], offset: -52 },
    { y: 136, h: 132, tiles: [{ m: 'foil', t: 'amber', w: 212 }, { m: 'factory', w: 168 }, { m: 'port', w: 196 }, { m: 'roll', t: 'mint', w: 176 }], offset: -118 },
    { y: 286, h: 84, tiles: [{ m: 'crate', w: 164 }, { m: 'machine', w: 142 }, { m: 'roll', t: 'mint', w: 184 }, { m: 'crate', w: 140 }, { m: 'port', w: 160 }], offset: -108 },
  ]
  rowsConfig.forEach((row) => {
    let x = row.offset
    row.tiles.forEach((t, i) => {
      const w = (t as { w: number }).w
      s += `<g filter="url(#liftSm)">${photo(ctx, x, row.y, w, row.h, t.m, (t as { t?: string }).t, 14)}</g>`
      x += w + 14
    })
  })
  s += ctx.clip(0, 0, 600, 400, 0, R(0, 0, 72, 400, 'url(#gFadeL)') + R(528, 0, 72, 400, 'url(#gFadeR)'))
  // center glass badge on large row
  s += `<g filter="url(#liftSm)">${R(232, 178, 136, 48, '#071322', 24, 0.78, 'stroke="#ffffff" stroke-opacity=".28"')}</g>`
  s += iconBadge(260, 202, 15, 'sparkle', { bg: 'url(#gTeal)', size: 14 })
  s += R(284, 193, 64, 7, '#ffffff', 3.5, 0.95) + R(284, 207, 44, 5, '#ffffff', 2.5, 0.6)
  return { bg: '#0b1a2e', body: s }
}

const imageAccordion: ArtFn = (ctx) => {
  let s = ''
  const panels = [
    { m: 'roll', t: 'mint' },
    { m: 'port', t: undefined },
    { m: 'factory', t: undefined },
    { m: 'foil', t: 'amber' },
    { m: 'machine', t: undefined },
  ] as const
  const activeIdx = 1
  let x = 34
  const y = 44
  const h = 302
  panels.forEach((p, i) => {
    const active = i === activeIdx
    const w = active ? 236 : 65
    let inner = `<g transform="translate(${x} ${y})">${photo(ctx, 0, 0, w, h, p.m, p.t, 0)}</g>`
    inner += R(x, y, w, h, '#061321', 0, active ? 0.18 : 0.42)
    if (active) inner += R(x, y + h - 150, w, 150, 'url(#gFadeB)')
    s += `<g filter="url(#liftSm)">${ctx.clip(x, y, w, h, 20, inner)}</g>`
    s += R(x + 0.5, y + 0.5, w - 1, h - 1, 'none', 20, 1, 'stroke="#ffffff" stroke-opacity=".22"')
    if (active) {
      s += pill(x + 16, y + 16, 66, 24, '#ffffff', 0.92) + T(x + 49, y + 32, 8, C.navy, 'Featured', 800, 'text-anchor="middle"')
      s += R(x + 18, y + h - 82, 150, 13, '#ffffff', 5, 0.96) + R(x + 18, y + h - 58, 112, 8, '#ffffff', 4, 0.7) + R(x + 18, y + h - 38, 64, 6, C.mint, 3, 0.95)
      s += Cc(x + w - 32, y + h - 54, 17, 'url(#gTeal)') + icon('arrow', x + w - 32, y + h - 54, 15, '#ffffff', 2.2)
    } else {
      s += Cc(x + w / 2, y + 34, 16, '#ffffff', 0.18, 'stroke="#ffffff" stroke-opacity=".4"') + icon('plus', x + w / 2, y + 34, 14, '#ffffff', 2.4)
      s += R(x + w / 2 - 4, y + h - 26, 8, 8, C.mint, 4, 0.95)
    }
    x += w + 8
  })
  s += R(246, 24, 108, 6, C.slate400, 3, 0.8) + R(478, 24, 76, 6, C.teal, 3, 0.8)
  s += Cc(38, 370, 4, C.navy, 0.8) + Cc(54, 370, 4, C.slate300) + Cc(70, 370, 4, C.slate300)
  s += R(488, 367, 78, 6, C.slate300, 3, 0.8)
  return { bg: '#f8fafc', body: s }
}

const horizontalShowcase: ArtFn = (ctx) => {
  let s = eyebrow(34, 34, C.teal, 26) + R(34, 52, 196, 16, C.navy, 5)
  s += Cc(500, 56, 15, '#ffffff', 1, `stroke=\"${C.slate200}\"`) + chevron(500, 56, 'left', 6, C.navy, 2.2)
  s += Cc(536, 56, 15, 'url(#gTeal)') + chevron(536, 56, 'right', 6, '#ffffff', 2.2)
  const cards = [
    { x: 34, m: 'port', t: undefined, title: 104, year: '2024' },
    { x: 270, m: 'factory', t: undefined, title: 118, year: '2025' },
    { x: 506, m: 'foil', t: 'amber', title: 96, year: '2025' },
  ] as const
  cards.forEach((c, i) => {
    const y = 96
    const w = 222
    const h = 254
    s += `<g filter="url(#liftSm)">${R(c.x, y, w, h, '#ffffff', 18, 1, `stroke=\"${C.slate200}\"`)}</g>`
    s += photo(ctx, c.x + 8, y + 8, w - 16, 152, c.m, c.t, 12)
    s += pill(c.x + 18, y + 18, 48, 20, '#0b1a2e', 0.55, 'rgba(255,255,255,.3)') + T(c.x + 42, y + 31.5, 7.5, '#ffffff', c.year, 800, 'text-anchor="middle"')
    s += R(c.x + 16, y + 178, c.title, 9, C.navy, 4.5, 0.9) + R(c.x + 16, y + 194, 66, 5, C.slate300, 2.5) + R(c.x + 16, y + 212, 76, 6, C.teal, 3, 0.8) + icon('arrow', c.x + w - 30, y + 218, 13, C.teal, 2.2)
  })
  s += R(538, 96, 62, 254, 'url(#gFadeSoftR)')
  // scrollbar
  s += R(34, 368, 532, 6, C.slate200, 3) + R(34, 368, 268, 6, 'url(#gTeal)', 3)
  s += Cc(510, 371, 7, '#ffffff', 1, `stroke=\"${C.teal}\" stroke-width=\"2.5\"`)
  s += R(470, 368, 40, 6, C.slate200, 3)
  return { bg: '#f4f7fa', body: s }
}

const stackingCards: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 32, C.teal, 54) + R(206, 46, 188, 15, C.navy, 5)
  // back cards peeking
  s += `<g filter="url(#liftSm)">${R(224, 78, 152, 42, '#ffffff', 16, 1, `stroke=\"${C.slate200}\"`)}</g>` + R(258, 90, 84, 7, C.slate300, 3.5, 0.85) + icon('arrow', 350, 94, 12, C.slate400, 2.2)
  s += `<g filter="url(#liftSm)">${R(164, 96, 272, 44, '#ffffff', 18, 1, `stroke=\"${C.slate200}\"`)}</g>` + R(206, 110, 112, 8, C.slate300, 4, 0.85) + R(206, 124, 78, 5, C.slate200, 2.5) + icon('arrow', 404, 118, 13, C.slate400, 2.2)
  // front split card
  const x = 62
  const y = 122
  const w = 476
  const h = 226
  s += `<g filter="url(#lift)">${R(x, y, w, h, '#ffffff', 22)}</g>`
  s += ctx.clip(x, y, w, h, 22, `<g transform="translate(${x} ${y})">${photo(ctx, 0, 0, 232, h, 'port', undefined, 0)}</g>` + R(x, y, 232, h, '#0b1a2e', 0, 0.12) + R(x + 190, y, 60, h, 'url(#gFadeL)'))
  s += pill(x + 16, y + 16, 58, 24, '#ffffff', 0.92) + T(x + 45, y + 32, 8, C.navy, 'CASE 01', 800, 'text-anchor="middle" letter-spacing=".3"')
  s += R(x + 258, y + 30, 72, 6, C.teal, 3, 0.85)
  s += R(x + 258, y + 52, 178, 15, C.navy, 5) + R(x + 258, y + 76, 138, 15, C.navy, 5)
  s += lines(x + 258, y + 108, [186, 164, 124], { gap: 8, h: 5, fill: C.slate300 })
  s += R(x + 258, y + 174, 74, 24, 'url(#gTeal)', 12) + R(x + 274, y + 183, 28, 5, '#ffffff', 2.5, 0.92) + icon('arrow', x + 316, y + 186, 11, '#ffffff', 2.2)
  s += R(x + 342, y + 178, 44, 6, C.slate400, 3, 0.7) + icon('arrow', x + 398, y + 181, 12, C.slate400, 2.2)
  s += Cc(x + w - 24, y + 24, 14, '#ffffff', 0.94) + icon('arrowUpRight', x + w - 24, y + 24, 13, C.navy, 2.2)
  // pager
  s += Cc(284, 370, 4, C.teal) + Cc(300, 370, 4, C.slate300) + Cc(316, 370, 4, C.slate300)
  return { bg: '#f4f7fa', body: s }
}

const hotspots: ArtFn = (ctx) => {
  let s = ''
  const x = 34
  const y = 36
  const w = 532
  const h = 272
  s += `<g filter="url(#liftSm)">${R(x, y, w, h, '#0b1a2e', 20)}</g>`
  s += ctx.clip(x, y, w, h, 20, `<g transform="translate(${x} ${y})">${photo(ctx, 0, 0, w, h, 'machine', undefined, 0)}</g>` + R(x, y, w, h, '#061321', 0, 0.12) + R(x, y, w, 70, 'url(#gFadeT)'))
  s += pill(x + 16, y + 16, 86, 24, '#0b1a2e', 0.5, 'rgba(255,255,255,.28)') + T(x + 59, y + 32, 8.5, '#ffffff', 'Interactive', 800, 'text-anchor="middle"')
  // pins
  const pins = [
    { px: 150, py: 196, n: '1', active: false },
    { px: 280, py: 126, n: '2', active: true },
    { px: 404, py: 214, n: '3', active: false },
  ]
  s += Cc(pins[2].px, pins[2].py, 6, '#ffffff', 0.9)
  pins.forEach((p) => {
    if (p.active) {
      s += Cc(p.px, p.py, 24, '#2dd4bf', 0.24) + Cc(p.px, p.py, 16, '#2dd4bf', 0.3)
      s += Cc(p.px, p.py, 13, 'url(#gTeal)', 1, 'stroke="#ffffff" stroke-width="2.5"') + T(p.px, p.py + 4.5, 11, '#ffffff', p.n, 800, 'text-anchor="middle"')
    } else {
      s += Cc(p.px, p.py, 13, '#ffffff', 0.94, 'stroke="#0b1a2e" stroke-opacity=".2" stroke-width="1.5"') + T(p.px, p.py + 4.5, 11, C.navy, p.n, 800, 'text-anchor="middle"')
    }
  })
  // popup card near active pin
  s += Ln(280, 140, 280, 164, '#ffffff', 2, 0.6)
  s += `<g filter="url(#lift)">${R(300, 136, 202, 104, '#ffffff', 16)}</g>`
  s += photo(ctx, 310, 146, 82, 84, 'foil', 'amber', 10)
  s += R(402, 150, 56, 16, '#e6f7f5', 8) + T(430, 161.5, 7.5, C.teal, 'Step 02', 800, 'text-anchor="middle"')
  s += R(402, 176, 84, 8, C.navy, 4) + R(402, 192, 62, 5, C.slate300, 2.5) + R(402, 204, 70, 5, C.slate300, 2.5) + R(402, 218, 36, 5, C.teal, 2.5, 0.85)
  // bottom info strip
  s += card(34, 322, 532, 52, { rx: 16 })
  s += iconBadge(62, 348, 14, 'target', { bg: 'url(#gTeal)', size: 14 })
  s += R(88, 338, 128, 8, C.navy, 4, 0.88) + R(88, 354, 188, 5, C.slate300, 2.5)
  const tabs = [48, 62, 54]
  let tx = 396
  tabs.forEach((tw, i) => {
    s += pill(tx, 337, tw, 22, i === 1 ? C.navy : '#ffffff', 1, i === 1 ? '' : C.slate200) + T(tx + tw / 2, 351.5, 8, i === 1 ? '#ffffff' : C.slate500, `0${i + 1}`, 800, 'text-anchor="middle"')
    tx += tw + 6
  })
  return s
}

const hoverRevealList: ArtFn = (ctx) => {
  let s = eyebrow(34, 34, C.teal, 26) + R(34, 52, 176, 16, C.navy, 5) + R(470, 54, 96, 6, C.slate400, 3, 0.75)
  const rows = [
    { l: 140, y: 92 },
    { l: 186, y: 152 },
    { l: 118, y: 212 },
    { l: 164, y: 272 },
    { l: 132, y: 332 },
  ]
  rows.forEach((r, i) => {
    const hovered = i === 2
    if (hovered) {
      s += R(34, r.y, 532, 50, '#0f2238', 14)
      s += T(58, r.y + 31, 9.5, C.mint, '03', 800) + R(92, r.y + 21, r.l, 10, '#ffffff', 5, 0.94)
      s += Cc(534, r.y + 25, 14, 'url(#gTeal)') + icon('arrowUpRight', 534, r.y + 25, 13, '#ffffff', 2.2)
    } else {
      s += T(58, r.y + 31, 9.5, C.slate400, `0${i + 1}`, 800) + R(92, r.y + 21, r.l, 10, C.navy, 5, 0.82)
      s += Cc(534, r.y + 25, 14, '#ffffff', 1, `stroke=\"${C.slate200}\"`) + icon('arrowUpRight', 534, r.y + 25, 13, C.slate500, 2.2)
      s += Ln(34, r.y + 56, 566, r.y + 56, C.slate200, 1.2)
    }
  })
  // floating preview card
  s += `<g filter="url(#lift)">${R(346, 174, 214, 150, '#ffffff', 16)}</g>`
  s += photo(ctx, 356, 184, 194, 104, 'port', undefined, 10)
  s += R(356, 298, 96, 8, C.navy, 4, 0.88) + R(356, 312, 62, 5, C.slate300, 2.5) + Cc(536, 306, 11, '#e6f7f5') + icon('arrowUpRight', 536, 306, 11, C.teal, 2.2)
  s += pill(366, 194, 54, 20, '#0b1a2e', 0.55, 'rgba(255,255,255,.3)') + R(376, 201, 34, 5, '#ffffff', 2.5, 0.9)
  return s
}

const parallaxDuo: ArtFn = (ctx) => {
  let s = ''
  s += Cc(486, 86, 80, 'url(#rAmber)') + Cc(110, 330, 90, 'url(#rTeal)')
  s += Cc(518, 322, 42, 'none', 1, 'stroke="#0d9488" stroke-opacity=".16" stroke-width="2" stroke-dasharray="4 7"')
  s += Cc(70, 80, 30, 'none', 1, 'stroke="#0ea5e9" stroke-opacity=".18" stroke-width="2"')
  // image A
  s += `<g filter="url(#lift)">${photo(ctx, 54, 46, 306, 232, 'port', undefined, 22)}</g>`
  s += photoShade(ctx, 54, 46, 306, 232, 22)
  s += pill(76, 68, 70, 24, '#0b1a2e', 0.5, 'rgba(255,255,255,.3)') + Cc(90, 80, 4, C.mint) + R(100, 77, 36, 6, '#ffffff', 3, 0.88)
  s += R(78, 228, 132, 12, '#ffffff', 5, 0.95) + R(78, 250, 94, 6, '#ffffff', 3, 0.62)
  // image B offset
  s += `<g filter="url(#lift)">${photo(ctx, 250, 150, 304, 216, 'factory', undefined, 22)}</g>`
  s += R(250, 150, 304, 216, 'none', 22, 1, 'stroke="#ffffff" stroke-opacity=".45" stroke-width="4"')
  s += photoShade(ctx, 250, 150, 304, 216, 22)
  s += R(272, 300, 142, 12, '#ffffff', 5, 0.95) + R(272, 322, 100, 6, '#ffffff', 3, 0.62)
  s += Cc(490, 182, 16, '#ffffff', 0.92) + icon('arrowUpRight', 490, 182, 14, C.navy, 2.2)
  // floating stat badge
  s += `<g filter="url(#lift)">${R(190, 198, 148, 86, '#ffffff', 18)}</g>`
  s += iconBadge(218, 228, 15, 'globe', { bg: 'url(#gTeal)', size: 14 })
  s += T(244, 234, 22, C.navy, '40+', 800) + R(244, 246, 64, 6, C.slate300, 3, 0.85)
  s += R(206, 266, 116, 5, C.slate400, 2.5, 0.75) + Cc(320, 268, 4, C.teal)
  s += R(54, 384, 90, 5, C.slate300, 2.5, 0.8) + R(456, 384, 90, 6, C.teal, 3, 0.8)
  return { bg: '#eef4f7', body: s }
}

const factoryTour: ArtFn = (ctx) => {
  let s = eyebrow(34, 30, C.teal, 28) + R(34, 46, 192, 16, C.navy, 5) + R(34, 68, 228, 5, C.slate300, 2.5, 0.9)
  s += pill(464, 34, 102, 26, '#ffffff', 1, C.slate200) + Cc(480, 47, 4, C.teal) + R(490, 44, 56, 6, C.slate500, 3, 0.85)
  // tour stage
  s += `<g filter="url(#lift)">${ctx.clip(34, 88, 532, 206, 22, photo(ctx, 34, 88, 532, 206, 'factory', undefined, 0))}</g>`
  s += photoShade(ctx, 34, 88, 532, 206, 22)
  s += pill(52, 102, 92, 24, '#0b1a2e', 0.55, 'rgba(255,255,255,.28)') + Cc(66, 114, 4, C.mint) + R(76, 111, 52, 6, '#ffffff', 3, 0.9)
  // hotspots
  s += Cc(176, 176, 24, C.mint, 0.16) + Cc(176, 176, 16, 'none', 1, 'stroke="#99f6e4" stroke-width="2"')
  s += Cc(176, 176, 11, 'url(#gTeal)') + T(176, 180, 11, '#ffffff', '3', 800, 'text-anchor="middle"')
  const pins = [
    { x: 296, y: 138, n: '1' },
    { x: 408, y: 214, n: '2' },
  ]
  pins.forEach((p) => {
    s += `<g filter="url(#liftSm)">${Cc(p.x, p.y, 12, '#ffffff', 1)}</g>` + Cc(p.x, p.y, 9, '#0f2238') + T(p.x, p.y + 3.5, 10, '#ffffff', p.n, 800, 'text-anchor="middle"')
  })
  // stage arrows
  s += Cc(56, 204, 14, '#0b1a2e', 0.55, 'stroke="#ffffff" stroke-opacity=".3"') + chevron(56, 204, 'left', 6, '#ffffff', 2.4)
  s += Cc(544, 204, 14, '#0b1a2e', 0.55, 'stroke="#ffffff" stroke-opacity=".3"') + chevron(544, 204, 'right', 6, '#ffffff', 2.4)
  s += R(52, 266, 164, 9, '#ffffff', 4, 0.95) + R(52, 281, 110, 6, '#ffffff', 3, 0.62)
  // detail card
  s += card(352, 242, 214, 88, { rx: 18 })
  s += iconBadge(378, 268, 13, 'sparkle', { bg: 'url(#gTeal)', size: 12 })
  s += R(400, 262, 94, 8, C.navy, 4, 0.9) + pill(400, 276, 48, 14, '#e6f7f5') + R(408, 280.5, 30, 5, C.teal, 2.5, 0.85)
  s += lines(372, 296, [172, 128], { gap: 7, h: 5, fill: C.slate300, o: 0.95 })
  s += T(546, 256, 17, C.teal, '12', 800, 'text-anchor="end"')
  // scene thumbnails
  const thumbs = [0, 1, 2, 3]
  thumbs.forEach((i) => {
    const x = 34 + i * 78
    const active = i === 2
    const im = photo(ctx, x + 4, 344, 70, 34, i % 2 === 0 ? 'factory' : 'machine', undefined, 0)
    s += `<g filter="${active ? 'url(#liftSm)' : ''}">${ctx.clip(x, 340, 78, 42, 12, R(x, 340, 78, 42, '#0f2238', 0) + im + R(x, 340, 78, 42, '#0b1a2e', 0, 0.35))}</g>`
    s += R(x, 340, 78, 42, 'none', 12, 1, active ? `stroke="${C.teal}" stroke-width="2.2"` : `stroke="${C.slate200}"`)
    s += pill(x + 6, 350, 30, 16, active ? 'url(#gTeal)' : '#0b1a2e', active ? 1 : 0.6) + T(x + 21, 361.5, 8, '#ffffff', `0${i + 1}`, 800, 'text-anchor="middle"')
  })
  s += R(376, 374, 120, 5, C.slate300, 2.5, 0.85)
  return s
}

export const mediaArt: Record<string, ArtFn> = {
  gallery,
  masonry,
  'filterable-gallery': filterableGallery,
  video,
  'video-gallery': videoGallery,
  'image-marquee': imageMarquee,
  'image-accordion': imageAccordion,
  'horizontal-showcase': horizontalShowcase,
  'stacking-cards': stackingCards,
  hotspots,
  'hover-reveal-list': hoverRevealList,
  'parallax-duo': parallaxDuo,
  'factory-tour': factoryTour,
}
