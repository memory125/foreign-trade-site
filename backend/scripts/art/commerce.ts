import {
  button,
  C,
  Cc,
  card,
  chevron,
  eyebrow,
  eyebrowCentered,
  globeLines,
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
  stars,
  T,
  TextCentered,
} from '../preview-kit'
import type { ArtFn } from './types'

/* ------------------------------- products -------------------------------- */

const products: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 36, C.teal, 54) + R(200, 50, 200, 15, C.navy, 5)
  const items = [
    { motif: 'roll', tone: 'mint', price: '$18.50', tag: 'Best seller', tagBg: 'url(#gWarm)' },
    { motif: 'foil', tone: 'amber', price: '$24.90', tag: 'New', tagBg: 'url(#gTeal)' },
    { motif: 'crate', tone: undefined, price: '$32.00', tag: 'In stock', tagBg: 'url(#gSky)' },
  ] as const
  items.forEach((it, i) => {
    const x = 36 + i * 182
    s += `<g filter="url(#liftSm)">${R(x, 88, 164, 278, '#ffffff', 18, 1, `stroke=\"${C.slate200}\"`)}</g>`
    s += photo(ctx, x + 10, 98, 144, 118, it.motif, it.tone, 12)
    s += R(x + 18, 106, it.tag.length > 4 ? 58 : 44, 20, it.tag === 'In stock' ? 'url(#gTeal)' : it.tagBg, 10) + T(x + (it.tag.length > 4 ? 47 : 40), 120, 8.5, it.tag === 'New' || it.tag === 'In stock' ? '#ffffff' : '#0b1a2e', it.tag, 800, 'text-anchor="middle"')
    s += R(x + 16, 228, 98, 9, C.navy, 4.5) + R(x + 16, 244, 74, 5, C.slate300, 2.5)
    s += Cc(x + 21, 266, 3.5, C.amber) + R(x + 29, 263, 40, 5, C.slate400, 2.5, 0.8)
    s += T(x + 16, 296, 17, C.teal, it.price, 800) + R(x + 72, 290, 34, 5, C.slate300, 2.5)
    s += Cc(x + 136, 294, 15, '#e6f7f5') + icon('arrow', x + 136, 294, 14, C.teal, 2.2)
    s += R(x + 16, 316, 132, 34, 'none', 17, 1, `stroke=\"${C.slate200}\"`) + R(x + 38, 330, 54, 6, C.navy, 3, 0.85) + icon('plus', x + 116, 333, 13, C.teal, 2.2)
  })
  return s
}

const productList: ArtFn = (ctx) => {
  let s = ''
  // toolbar
  s += R(34, 30, 236, 34, '#ffffff', 17, 1, `stroke=\"${C.slate200}\"`) + icon('search', 56, 47, 14, C.slate400, 2.2) + R(72, 44, 92, 6, C.slate300, 3)
  const tabs = [64, 74, 68, 62]
  let tx = 286
  tabs.forEach((w, i) => {
    s += R(tx, 30, w, 34, i === 0 ? 'url(#gTeal)' : '#ffffff', 17, 1, i === 0 ? '' : `stroke=\"${C.slate200}\"`) + R(tx + 16, 44, w - 32, 6, i === 0 ? '#ffffff' : C.slate500, 3, i === 0 ? 0.92 : 0.75)
    tx += w + 8
  })
  s += R(544, 30, 24, 34, '#ffffff', 12, 1, `stroke=\"${C.slate200}\"`) + icon('sliders', 556, 47, 13, C.navy, 2.2)
  // 2x2 compact cards
  const items = [
    { motif: 'roll', tone: 'mint', price: '$18.50' },
    { motif: 'foil', tone: 'amber', price: '$24.90' },
    { motif: 'machine', tone: undefined, price: '$12,800' },
    { motif: 'crate', tone: undefined, price: '$9.20' },
  ] as const
  items.forEach((it, i) => {
    const x = 34 + (i % 2) * 270
    const y = 84 + Math.floor(i / 2) * 148
    s += `<g filter="url(#liftSm)">${R(x, y, 262, 134, '#ffffff', 18, 1, `stroke=\"${C.slate200}\"`)}</g>`
    s += photo(ctx, x + 10, y + 10, 106, 114, it.motif, it.tone, 12)
    s += R(x + 128, y + 18, 62, 18, '#e6f7f5', 9) + R(x + 140, y + 25, 38, 5, C.teal, 2.5, 0.9)
    s += R(x + 128, y + 46, 108, 9, C.navy, 4.5) + R(x + 128, y + 62, 78, 5, C.slate300, 2.5)
    s += R(x + 128, y + 72, 96, 5, C.slate300, 2.5)
    s += T(x + 128, y + 104, 16, C.teal, it.price, 800)
    s += Cc(x + 234, y + 100, 14, C.navy) + icon('arrow', x + 234, y + 100, 13, '#ffffff', 2.2)
  })
  s += R(34, 380, 532, 6, C.slate200, 3) + R(34, 380, 148, 6, 'url(#gTeal)', 3)
  return s
}

const productTabs: ArtFn = (ctx) => {
  let s = eyebrow(34, 36, C.teal, 26) + R(34, 54, 190, 16, C.navy, 5)
  const tabs = [
    { w: 66, label: 'All', active: true },
    { w: 94, label: 'Packaging', active: false },
    { w: 90, label: 'Machinery', active: false },
    { w: 88, label: 'Materials', active: false },
  ]
  let tx = 34
  tabs.forEach((t) => {
    s += R(tx, 86, t.w, 28, t.active ? C.navy : '#ffffff', 14, 1, t.active ? '' : `stroke=\"${C.slate200}\"`)
    s += T(tx + t.w / 2, 104, 9, t.active ? '#ffffff' : C.slate500, t.label, 700, 'text-anchor="middle"')
    tx += t.w + 8
  })
  s += `<g filter="url(#liftSm)">${R(34, 130, 532, 230, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)}</g>`
  s += photo(ctx, 46, 142, 248, 166, 'machine', undefined, 14)
  s += R(58, 154, 64, 20, '#ffffff', 10, 0.92) + T(90, 168, 8.5, C.navy, 'FEATURED', 800, 'text-anchor="middle" letter-spacing=\".4\"')
  // right copy
  s += R(314, 150, 106, 20, '#e6f7f5', 10) + R(328, 157, 70, 6, C.teal, 3, 0.9)
  s += R(314, 182, 196, 13, C.navy, 5) + R(314, 202, 150, 13, C.navy, 5)
  s += lines(314, 228, [212, 186, 140], { gap: 9, h: 5, fill: C.slate300 })
  s += R(314, 276, 104, 8, C.navy, 4, 0.85) + R(430, 276, 48, 8, C.teal, 4)
  s += R(314, 296, 96, 26, 'url(#gTeal)', 13) + R(330, 306, 40, 5, '#ffffff', 2.5, 0.92) + icon('arrow', 388, 309, 11, '#ffffff', 2.2)
  s += R(420, 296, 52, 26, '#ffffff', 13, 1, `stroke=\"${C.slate200}\"`) + icon('heart', 446, 309, 13, C.slate500, 2.2)
  // thumbnails
  const th = [
    { motif: 'roll', tone: 'mint' },
    { motif: 'foil', tone: 'amber' },
    { motif: 'crate', tone: undefined },
    { motif: 'port', tone: undefined },
  ] as const
  th.forEach((t, i) => {
    const x = 46 + i * 72
    s += R(x - 2, 320, 64, 34, i === 0 ? C.teal : '#ffffff', 10, 1, i === 0 ? 'stroke-width="2"' : `stroke=\"${C.slate200}\"`)
    s += photo(ctx, x + 3, 324, 54, 26, t.motif, t.tone, 6)
  })
  return s
}

const productSpotlight: ArtFn = (ctx) => {
  let s = ''
  // left gallery
  s += `<g filter="url(#liftSm)">${photo(ctx, 34, 34, 300, 250, 'foil', 'amber', 20)}</g>`
  s += photoShade(ctx, 34, 34, 300, 250, 20)
  s += pill(50, 50, 76, 22, '#0b1a2e', 0.55, 'rgba(255,255,255,.3)') + icon('sparkle', 64, 61, 11, C.mint, 2.2) + R(74, 58, 42, 5, '#ffffff', 2.5, 0.9)
  s += Cc(302, 58, 14, '#ffffff', 0.92) + icon('heart', 302, 58, 13, C.teal, 2.2)
  const thumbs = [
    { motif: 'foil', tone: 'amber' },
    { motif: 'roll', tone: 'mint' },
    { motif: 'crate', tone: undefined },
    { motif: 'port', tone: undefined },
  ] as const
  thumbs.forEach((t, i) => {
    const x = 34 + i * 78
    s += R(x - 2, 294, 74, 56, i === 0 ? C.teal : '#ffffff', 12, 1, i === 0 ? 'stroke-width="2"' : `stroke=\"${C.slate200}\"`)
    s += photo(ctx, x + 4, 300, 62, 44, t.motif, t.tone, 8)
  })
  s += Cc(318, 322, 14, '#ffffff', 1, `stroke=\"${C.slate200}\"`) + chevron(318, 322, 'right', 6, C.navy, 2.2)
  // right details
  s += R(360, 38, 88, 22, '#e6f7f5', 11) + R(374, 46, 60, 6, C.teal, 3, 0.9)
  s += R(360, 72, 196, 16, C.navy, 5) + R(360, 96, 140, 16, C.navy, 5)
  s += stars(366, 130, { n: 5, size: 4.5, gap: 12 }) + R(432, 126, 54, 6, C.slate400, 3, 0.8)
  s += T(360, 176, 32, C.navy, '$12,800', 800) + R(484, 162, 44, 6, C.slate300, 3, 0.8)
  s += Ln(360, 192, 566, 192, C.slate200, 1.2)
  ;['MOQ', 'Lead time', 'Certification'].forEach((label, i) => {
    const y = 210 + i * 24
    s += R(360, y, 64, 6, C.slate400, 3, 0.85) + R(500, y, 64, 6, C.navy, 3, 0.85)
  })
  s += R(360, 292, 70, 32, '#ffffff', 16, 1, `stroke=\"${C.slate200}\"`) + icon('minus', 378, 308, 11, C.navy, 2.2) + T(395, 312, 11, C.navy, '2', 800, 'text-anchor="middle"') + icon('plus', 414, 308, 11, C.navy, 2.2)
  s += R(438, 292, 128, 32, 'url(#gTeal)', 16) + R(458, 306, 58, 6, '#ffffff', 3, 0.92) + icon('arrow', 540, 308, 13, '#ffffff', 2.2)
  s += R(360, 336, 206, 26, '#e6f7f5', 13) + icon('shield', 380, 349, 13, C.teal, 2.2) + R(394, 346, 132, 6, C.teal, 3, 0.8)
  return s
}

const product360: ArtFn = (ctx) => {
  let s = ''
  s += eyebrow(34, 36, C.teal, 26) + R(34, 54, 168, 15, C.navy, 5) + R(392, 44, 174, 28, '#ffffff', 14, 1, `stroke=\"${C.slate200}\"`) + icon('rotate', 412, 58, 13, C.teal, 2.2) + R(428, 55, 104, 6, C.slate500, 3, 0.8)
  // stage
  s += ctx.clip(34, 88, 532, 214, 22, R(34, 88, 532, 214, '#eef6f6', 22) + Cc(300, 196, 190, 'url(#rTeal)') + Cc(300, 196, 132, 'none', 1, 'stroke="#0d9488" stroke-opacity=".16" stroke-width="1.5" stroke-dasharray="4 8"') + Cc(300, 196, 100, 'none', 1, 'stroke="#0d9488" stroke-opacity=".22" stroke-width="1.5"'))
  // turntable ellipse
  s += `<ellipse cx="300" cy="284" rx="142" ry="16" fill="#0b1a2e" fill-opacity=".08"/>`
  s += `<g filter="url(#lift)">${photo(ctx, 190, 108, 220, 168, 'roll', 'mint', 22)}</g>`
  // rotation arrows around
  s += Cc(300, 190, 146, 'none', 1, 'stroke="#0ea5e9" stroke-opacity=".35" stroke-width="2.5" stroke-dasharray="90 24"')
  s += Cc(154, 190, 19, '#ffffff', 1, `stroke=\"${C.slate200}\"`) + chevron(154, 190, 'left', 7, C.navy)
  s += Cc(446, 190, 19, '#ffffff', 1, `stroke=\"${C.slate200}\"`) + chevron(446, 190, 'right', 7, C.navy)
  s += `<g filter="url(#liftSm)">${R(256, 100, 88, 28, '#ffffff', 14)}</g>` + T(300, 119, 12, C.navy, '360°', 800, 'text-anchor="middle" letter-spacing=".5"')
  s += pill(242, 308, 116, 24, '#ffffff', 0.9, 'rgba(15,23,42,.08)') + icon('rotate', 262, 320, 12, C.teal, 2.2) + R(274, 317, 68, 6, C.slate600, 3, 0.8)
  // frame strip
  const frames = ['roll', 'foil', 'machine', 'crate', 'port', 'roll']
  frames.forEach((m, i) => {
    const x = 34 + i * 90
    const active = i === 2
    s += R(x - 2, 322, 84, 54, active ? C.teal : '#ffffff', 12, 1, active ? 'stroke-width="2"' : `stroke=\"${C.slate200}\"`)
    s += photo(ctx, x + 3, 327, 74, 44, m, i === 0 || i === 5 ? 'mint' : i === 1 ? 'amber' : undefined, 8)
  })
  return s
}

const productConfigurator: ArtFn = (ctx) => {
  let s = eyebrow(34, 36, C.teal, 26) + R(34, 54, 178, 16, C.navy, 5)
  // stage
  s += ctx.clip(34, 88, 258, 286, 22, R(34, 88, 258, 286, '#0f2238', 22) + gridLines(34, 88, 258, 286, 24, '#ffffff', 0.05) + Cc(163, 200, 150, 'url(#rTeal)'))
  s += `<g filter="url(#lift)">${photo(ctx, 76, 118, 174, 150, 'machine', undefined, 16)}</g>`
  s += R(50, 102, 74, 24, '#ffffff', 12, 0.12, 'stroke="#ffffff" stroke-opacity=".25"') + Cc(64, 114, 4, C.mint) + R(74, 111, 38, 6, '#ffffff', 3, 0.85)
  s += R(54, 292, 218, 62, '#0d2438', 14, 0.92, 'stroke="#ffffff" stroke-opacity=".14"') + T(70, 318, 9, C.slate400, 'EST. UNIT PRICE', 700, 'letter-spacing=".6"') + T(70, 340, 20, '#ffffff', '$12,800', 800) + pill(196, 306, 62, 22, 'url(#gTeal)', 1) + R(212, 314, 30, 5, '#ffffff', 2.5, 0.9)
  // option cards right
  s += R(312, 92, 94, 7, C.slate500, 3.5, 0.85) + R(496, 92, 70, 6, C.teal, 3, 0.8)
  const opts = [
    { label: 74, sub: 48, motif: 'roll', tone: 'mint', active: true },
    { label: 62, sub: 54, motif: 'foil', tone: 'amber', active: false },
    { label: 82, sub: 44, motif: 'crate', tone: undefined, active: false },
    { label: 58, sub: 50, motif: 'port', tone: undefined, active: false },
  ] as const
  opts.forEach((o, i) => {
    const x = 312 + (i % 2) * 134
    const y = 114 + Math.floor(i / 2) * 96
    s += `<g filter="url(#liftSm)">${R(x, y, 122, 84, '#ffffff', 14, 1, o.active ? `stroke=\"${C.teal}\" stroke-width=\"2\"` : `stroke=\"${C.slate200}\"`)}</g>`
    s += photo(ctx, x + 8, y + 8, 42, 42, o.motif, o.tone, 10)
    s += R(x + 58, y + 18, o.label, 7, C.navy, 3.5) + R(x + 58, y + 32, o.sub, 5, C.slate300, 2.5)
    s += R(x + 10, y + 60, 48, 14, o.active ? '#e6f7f5' : C.slate100, 7) + R(x + 18, y + 65, 32, 4, o.active ? C.teal : C.slate400, 2, 0.85)
    if (o.active) s += Cc(x + 104, y + 20, 8, 'url(#gTeal)') + icon('check', x + 104, y + 20, 9, '#ffffff', 3)
    else s += Cc(x + 104, y + 20, 8, 'none', 1, `stroke=\"${C.slate300}\" stroke-width=\"1.5\"`)
  })
  // summary strip
  s += R(312, 316, 254, 58, '#ffffff', 16, 1, `stroke=\"${C.slate200}\"`) + R(328, 330, 70, 6, C.slate400, 3, 0.8) + R(328, 346, 110, 8, C.navy, 4, 0.9)
  s += R(442, 330, 108, 30, 'url(#gTeal)', 15) + R(458, 342, 52, 6, '#ffffff', 3, 0.92) + icon('arrow', 534, 345, 12, '#ffffff', 2.2)
  return s
}

const productCompare: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 54) + R(198, 48, 204, 15, C.navy, 5)
  s += `<g filter="url(#liftSm)">${R(34, 86, 532, 288, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)}</g>`
  // highlighted column bg
  s += R(366, 92, 190, 276, '#eef9f7', 14)
  // headers
  const cols = [
    { x: 176, motif: 'roll', tone: 'mint', hl: false },
    { x: 398, motif: 'foil', tone: 'amber', hl: true },
  ] as const
  cols.forEach((c) => {
    s += photo(ctx, c.x - 28, 100, 56, 44, c.motif, c.tone, 10) + R(c.x - 30, 152, 60, 6, C.navy, 3, 0.8)
    if (c.hl) s += pill(c.x - 34, 166, 68, 18, 'url(#gTeal)', 1) + T(c.x, 179, 7.5, '#ffffff', 'RECOMMENDED', 800, 'text-anchor="middle" letter-spacing=".3"')
  })
  s += R(56, 198, 82, 7, C.navy, 3.5, 0.85) + R(56, 218, 56, 5, C.slate300, 2.5)
  const rows = [
    { ok: [true, true] },
    { ok: [true, true] },
    { ok: [false, true] },
    { ok: [true, true] },
    { ok: [false, true] },
    { ok: [true, true] },
  ]
  rows.forEach((row, i) => {
    const y = 212 + i * 26
    if (i > 0) s += Ln(50, y - 8, 550, y - 8, C.slate200, 1)
    s += R(56, y + 2, i % 2 === 0 ? 94 : 72, 6, C.slate500, 3, 0.75)
    row.ok.forEach((ok, ci) => {
      const cx = ci === 0 ? 190 : 446
      if (ok) s += Cc(cx, y + 5, 8, ci === 1 ? 'url(#gTeal)' : '#e6f7f5') + icon('check', cx, y + 5, 10, ci === 1 ? '#ffffff' : C.teal, 3)
      else s += Cc(cx, y + 5, 8, C.slate100) + icon('minus', cx, y + 5, 9, C.slate400, 2.6)
    })
  })
  s += R(410, 340, 72, 22, 'url(#gTeal)', 11) + R(424, 348, 32, 5, '#ffffff', 2.5, 0.92) + R(160, 342, 80, 6, C.teal, 3, 0.8)
  s += R(510, 342, 40, 6, C.slate300, 3, 0.8)
  return s
}

const containerPlanner: ArtFn = (ctx) => {
  let s = eyebrow(34, 36, C.teal, 26) + R(34, 54, 190, 16, C.navy, 5)
  // container cross-section
  s += `<g filter="url(#liftSm)">${R(34, 88, 320, 286, '#0f2238', 20)}</g>`
  s += ctx.clip(34, 88, 320, 286, 20, gridLines(34, 88, 320, 286, 22, '#fff', 0.04) + Cc(300, 120, 130, 'url(#rTeal)'))
  s += R(54, 108, 280, 16, 'none', 5, 1, 'stroke="#ffffff" stroke-opacity=".35" stroke-width="2"')
  // cartons grid 5 x 3
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      if (row === 2 && col > 2) continue
      const x = 62 + col * 48
      const y = 140 + row * 70
      const empty = row === 0 && col === 4
      const highlight = row === 1 && col === 2
      s += R(x, y, 40, 58, empty ? '#ffffff' : highlight ? 'url(#gAmber)' : '#e6c08a', 6, empty ? 0.06 : 0.95, empty ? 'stroke="#ffffff" stroke-opacity=".22"' : '')
      if (!empty) {
        s += R(x + 8, y + 8, 24, 5, '#78350f', 2.5, 0.32) + R(x + 18, y + 8, 4, 50, '#78350f', 2, 0.22)
        s += R(x + 8, y + 34, 24, 10, '#ffffff', 3, 0.28)
      }
    }
  }
  s += R(54, 340, 280, 6, '#ffffff', 3, 0.14) + R(54, 340, 236, 6, 'url(#gMint)', 3)
  s += T(54, 362, 8.5, C.slate400, 'CONTAINER 40HQ · CARTON 60×40×40 CM', 700, 'letter-spacing=".4"')
  s += pill(262, 98, 74, 22, '#ffffff', 0.1, 'rgba(255,255,255,.25)') + Cc(276, 109, 4, C.amberSoft) + R(286, 106, 38, 6, '#ffffff', 3, 0.85)
  // right panel
  s += card(372, 88, 194, 130, { rx: 16 })
  s += R(388, 104, 62, 6, C.slate400, 3, 0.8)
  s += T(388, 142, 30, C.navy, '86%', 800) + R(470, 122, 78, 7, C.slate300, 3.5) + R(470, 122, 67, 7, 'url(#gTeal)', 3.5)
  s += R(388, 160, 54, 5, C.slate400, 2.5, 0.75) + T(550, 184, 11, C.navy, '412 / 480', 800, 'text-anchor="end"')
  s += R(388, 184, 162, 5, C.slate200, 2.5) + T(388, 206, 8, C.slate400, 'Cartons loaded', 700) + T(550, 206, 8.5, C.teal, '68 spaces left', 700, 'text-anchor="end"')
  // container selector + CTA
  s += R(372, 230, 194, 34, '#ffffff', 17, 1, `stroke=\"${C.slate200}\"`) + R(386, 244, 36, 6, C.navy, 3, 0.85) + R(476, 244, 36, 6, C.slate300, 3) + R(520, 244, 34, 6, C.slate300, 3)
  s += R(462, 235, 46, 24, 'url(#gTeal)', 12) + T(485, 251, 8.5, '#ffffff', '40HQ', 800, 'text-anchor="middle"')
  ;[284, 310].forEach((y, i) => {
    s += card(372, y, 194, 20, { rx: 10, shadow: false, fill: '#ffffff' }) + icon(i === 0 ? 'cube' : 'truck', 388, y + 10, 11, C.teal, 2.2) + R(402, y + 7, i === 0 ? 96 : 76, 5, C.slate500, 2.5, 0.8) + R(520, y + 7, 30, 5, C.navy, 2.5, 0.8)
  })
  s += R(372, 340, 194, 32, C.navy, 16) + R(402, 353, 74, 6, '#ffffff', 3, 0.9) + icon('arrow', 538, 356, 13, C.mint, 2.2)
  return s
}

const tradeMarkets: ArtFn = (ctx) => {
  let s = eyebrow(34, 36, C.teal, 26) + R(34, 54, 176, 16, C.navy, 5)
  s += `<g filter="url(#liftSm)">${R(34, 88, 300, 286, '#0f2238', 20)}</g>`
  s += ctx.clip(34, 88, 300, 286, 20, gridLines(34, 88, 300, 286, 24, '#fff', 0.04) + Cc(200, 240, 160, 'url(#rTeal)') + Cc(100, 130, 90, 'url(#rSky)'))
  s += globeLines(184, 232, 122, '#ffffff', 0.16)
  // arcs
  s += P('M120 236 Q 200 100 286 176', 'none', C.amberSoft, 2, 0.75, 'stroke-dasharray="5 6"')
  s += P('M102 208 Q 180 140 268 130', 'none', C.mint, 2, 0.7, 'stroke-dasharray="5 6"')
  const pins = [
    { x: 122, y: 236, c: C.amberSoft },
    { x: 172, y: 172, c: C.mint },
    { x: 262, y: 150, c: C.skySoft },
    { x: 232, y: 262, c: C.amberSoft },
    { x: 286, y: 176, c: C.mint },
  ]
  pins.forEach((p, i) => {
    s += Cc(p.x, p.y, i === 2 ? 12 : 9, p.c, 0.22) + Cc(p.x, p.y, i === 2 ? 6 : 4.5, p.c) + Cc(p.x, p.y, i === 2 ? 2.5 : 2, '#0f2238')
  })
  s += `<g filter="url(#liftSm)">${R(190, 108, 122, 40, '#ffffff', 12)}</g>` + Cc(208, 128, 9, 'url(#gTeal)') + icon('globe', 208, 128, 10, '#fff', 2.2) + R(224, 119, 66, 6, C.navy, 3, 0.85) + R(224, 132, 46, 5, C.slate400, 2.5, 0.8)
  s += T(54, 354, 8.5, C.slate400, 'EXPORT MAP · 40+ COUNTRIES', 700, 'letter-spacing=".5"')
  // right region list
  s += R(352, 92, 92, 7, C.slate500, 3.5, 0.85)
  const regions = [
    { name: 72, pct: '38%', w: 118, fill: 'url(#gTeal)', color: C.teal },
    { name: 58, pct: '24%', w: 80, fill: C.sky, color: C.sky },
    { name: 66, pct: '21%', w: 68, fill: C.amber, color: C.amber },
    { name: 64, pct: '11%', w: 40, fill: C.violet, color: C.violet },
    { name: 50, pct: '6%', w: 26, fill: C.slate400, color: C.slate500 },
  ]
  regions.forEach((r, i) => {
    const y = 128 + i * 52
    s += Cc(358, y - 3, 4.5, r.color)
    s += R(370, y - 6, r.name, 7, C.navy, 3.5, 0.88) + T(566, y - 1, 12, C.navy, r.pct, 800, 'text-anchor="end"')
    s += R(370, y + 12, 196, 7, C.slate200, 3.5) + R(370, y + 12, r.w, 7, r.fill, 3.5)
  })
  return s
}

const qcDashboard: ArtFn = (ctx) => {
  let s = eyebrow(34, 36, C.teal, 26) + R(34, 54, 176, 16, C.navy, 5) + pill(478, 40, 88, 28, '#e6f7f5') + Cc(494, 54, 4, C.green) + R(504, 51, 50, 6, C.teal, 3, 0.85)
  // stage tracker
  const stages = [
    { label: 70, icon: 'search', state: 'done' },
    { label: 58, icon: 'sliders', state: 'done' },
    { label: 64, icon: 'shield', state: 'active' },
    { label: 52, icon: 'truck', state: 'todo' },
  ] as const
  stages.forEach((st, i) => {
    const x = 34 + i * 136
    const done = st.state === 'done'
    const active = st.state === 'active'
    s += card(x, 88, 124, 74, { rx: 14, fill: active ? '#0f2238' : '#ffffff' })
    s += Cc(x + 26, 114, 13, done ? 'url(#gTeal)' : active ? '#ffffff' : C.slate100, active ? 0.16 : 1, active ? 'stroke="#ffffff" stroke-opacity=".3"' : '')
    s += icon(done ? 'check' : st.icon, x + 26, 114, 13, done ? '#ffffff' : active ? C.mint : C.slate500, done ? 2.8 : 2.2)
    s += R(x + 46, 108, st.label, 7, active ? '#ffffff' : C.navy, 3.5, 0.9) + R(x + 46, 121, 44, 5, active ? C.slate400 : C.slate300, 2.5, 0.8)
    s += R(x + 16, 142, 92, 4, active ? '#ffffff' : C.slate200, 2, active ? 0.16 : 1) + R(x + 16, 142, done ? 92 : active ? 54 : 0, 4, active ? C.mint : C.teal, 2)
    if (i < 3) s += Ln(x + 124, 125, x + 136, 125, C.slate300, 2)
  })
  // report card
  s += `<g filter="url(#liftSm)">${R(34, 180, 320, 194, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)}</g>`
  s += photo(ctx, 48, 194, 134, 164, 'machine', undefined, 12)
  s += R(198, 196, 70, 20, '#e6f7f5', 10) + R(208, 203, 50, 6, C.teal, 3, 0.85)
  s += R(198, 230, 128, 9, C.navy, 4.5) + R(198, 246, 100, 5, C.slate300, 2.5)
  ;[274, 298, 322].forEach((y, i) => {
    s += Cc(204, y, 6, i < 2 ? 'url(#gTeal)' : C.slate200) + icon('check', 204, y, 8, i < 2 ? '#fff' : C.slate400, 3)
    s += R(218, y - 3, [88, 72, 96][i], 6, C.slate500, 3, 0.75) + R(310, y - 3, 20, 6, i < 2 ? C.teal : C.slate300, 3, 0.8)
  })
  s += Cc(326, 342, 12, '#e6f7f5') + icon('arrow', 326, 342, 12, C.teal, 2.2)
  // right summary
        
  s += card(370, 180, 196, 92, { rx: 16 })
  s += R(386, 194, 58, 6, C.slate400, 3, 0.8)
  s += T(386, 236, 30, C.navy, '99.4%', 800) + R(386, 250, 90, 5, C.slate300, 2.5, 0.8)
  s += Cc(528, 212, 20, 'none', 1, 'stroke="#e2e8f0" stroke-width="5"') + P('M528 192 A20 20 0 1 1 508 212', 'none', C.tealBright, 5) + icon('shield', 528, 212, 15, C.teal, 2.2)
  s += card(370, 282, 196, 92, { rx: 16 })
  s += R(386, 296, 48, 6, C.slate400, 3, 0.8)
  s += T(386, 338, 30, C.navy, '2,480', 800) + R(478, 328, 70, 6, C.slate300, 3, 0.8) + R(478, 340, 48, 5, C.green, 2.5, 0.85)
  const sp = [12, 20, 16, 26, 22, 32, 28]
  sp.forEach((h, i) => {
    s += R(474 + i * 12, 352 - h, 7, h, i === 6 ? 'url(#gTeal)' : C.slate200, 3.5)
  })
  return s
}

const incotermsGuide: ArtFn = (ctx) => {
  let s = eyebrow(34, 36, C.teal, 26) + R(34, 54, 180, 16, C.navy, 5)
  // term list
  const terms = [
    { code: 'EXW', sub: 46, active: false },
    { code: 'FOB', sub: 52, active: true },
    { code: 'CIF', sub: 40, active: false },
    { code: 'DDP', sub: 48, active: false },
  ]
  terms.forEach((t, i) => {
    const y = 88 + i * 52
    if (t.active) {
      s += `<g filter="url(#liftSm)">${R(34, y, 194, 44, 'url(#gTeal)', 14)}</g>`
      s += Cc(60, y + 22, 13, '#ffffff', 0.2) + T(60, y + 26, 9, '#ffffff', t.code, 800, 'text-anchor="middle"')
      s += R(82, y + 14, 74, 8, '#ffffff', 4, 0.95) + R(82, y + 28, 108, 5, '#ffffff', 2.5, 0.6)
      s += Cc(206, y + 22, 6, '#ffffff') + icon('check', 206, y + 22, 8, C.teal, 3)
    } else {
      s += R(34, y, 194, 44, '#ffffff', 14, 1, `stroke=\"${C.slate200}\"`)
      s += Cc(60, y + 22, 13, C.slate100) + T(60, y + 26, 9, C.slate600, t.code, 800, 'text-anchor="middle"')
      s += R(82, y + 14, 74, 8, C.navy, 4, 0.85) + R(82, y + 28, 84, 5, C.slate300, 2.5)
    }
  })
  s += R(34, 306, 194, 68, '#ffffff', 16, 1, `stroke=\"${C.slate200}\"`)
  s += icon('truck', 56, 330, 15, C.teal, 2.2) + R(72, 326, 100, 7, C.navy, 3.5, 0.85) + R(48, 346, 164, 5, C.slate300, 2.5) + R(48, 358, 120, 5, C.slate300, 2.5)
  // right split panel
  s += `<g filter="url(#liftSm)">${R(248, 88, 318, 286, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)}</g>`
  s += R(266, 104, 86, 7, C.slate500, 3.5, 0.85) + R(488, 104, 60, 6, C.teal, 3, 0.85)
  s += R(266, 122, 130, 12, C.navy, 5) + R(266, 140, 86, 5, C.slate300, 2.5)
  // cost split bars
  const rows = [
    { label: 64, seller: 0.78, buyer: 0.22 },
    { label: 80, seller: 0.56, buyer: 0.44 },
    { label: 54, seller: 0.4, buyer: 0.6 },
    { label: 72, seller: 0.3, buyer: 0.7 },
    { label: 60, seller: 0.22, buyer: 0.78 },
  ]
  rows.forEach((r, i) => {
    const y = 166 + i * 34
    s += R(266, y, r.label, 6, C.slate600, 3, 0.82)
    s += R(380, y - 2, 168, 10, C.navy, 5, 0.88) + R(380 + 168 * r.seller, y - 2, 168 * r.buyer, 10, 'url(#gTeal)', 5)
    s += T(380, y + 22, 8, C.slate400, `${Math.round(r.seller * 100)}%`, 700) + T(548, y + 22, 8, C.teal, `${Math.round(r.buyer * 100)}%`, 700, 'text-anchor="end"')
    s += R(380, y + 12, 168, 1, C.slate200, 0)
  })
  const legendY = 344
  s += Cc(272, legendY, 5, C.navy, 0.88) + R(284, legendY - 3, 68, 6, C.slate500, 3, 0.8) + Cc(376, legendY, 5, C.tealBright) + R(388, legendY - 3, 54, 6, C.slate500, 3, 0.8)
  s += pill(462, legendY - 13, 86, 26, 'url(#gTeal)', 1) + R(478, legendY - 3, 40, 6, '#ffffff', 3, 0.92) + icon('arrow', 532, legendY, 12, '#ffffff', 2.2)
  return s
}

const specTable: ArtFn = (ctx) => {
  let s = eyebrow(34, 36, C.teal, 26) + R(34, 54, 178, 16, C.navy, 5) + pill(470, 40, 96, 28, '#ffffff', 1, C.slate200) + icon('download', 488, 54, 12, C.teal, 2.2) + R(500, 51, 52, 6, C.slate600, 3, 0.82)
  s += `<g filter="url(#liftSm)">${R(34, 90, 532, 280, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)}</g>`
  // header
  s += ctx.clip(34, 90, 532, 280, 20, R(34, 90, 532, 44, 'url(#gNavy)', 0) + R(0, 0, 600, 0, '#000'))
  s += R(52, 108, 90, 8, '#ffffff', 4, 0.92) + R(258, 108, 72, 8, '#ffffff', 4, 0.7) + R(408, 108, 72, 8, '#ffffff', 4, 0.7)
  const rows = [
    { a: 86, b: 92, c: 70 },
    { a: 68, b: 76, c: 88 },
    { a: 94, b: 64, c: 58 },
    { a: 74, b: 82, c: 76 },
    { a: 82, b: 70, c: 64 },
  ]
  rows.forEach((r, i) => {
    const y = 134 + i * 44
    if (i % 2 === 1) s += R(34, y, 532, 44, '#f8fafc', 0)
    s += Cc(58, y + 22, 3.5, C.teal) + R(68, y + 18, r.a, 7, C.navy, 3.5, 0.85) + R(258, y + 18, r.b, 7, C.slate500, 3.5, 0.72) + R(408, y + 18, r.c, 7, C.slate500, 3.5, 0.72)
    if (i === 1) s += pill(474, y + 10, 74, 24, '#e6f7f5') + R(486, y + 19, 50, 6, C.teal, 3, 0.85)
    if (i < rows.length - 1) s += Ln(34, y + 44, 566, y + 44, C.slate200, 1)
  })
  s += R(34, 90, 532, 280, 'none', 20, 1, `stroke=\"${C.slate200}\"`)
  return s
}

const comparison: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 54) + R(198, 48, 204, 15, C.navy, 5)
  s += `<g filter="url(#liftSm)">${R(34, 86, 532, 288, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)}</g>`
  // highlight center column
  s += ctx.clip(34, 86, 532, 288, 20, R(240, 86, 190, 288, '#eef9f7', 0) + R(240, 86, 190, 4, 'url(#gTeal)', 0))
  // column headers
  const heads = [
    { x: 140, label: 70, dark: false },
    { x: 336, label: 86, dark: true },
    { x: 512, label: 62, dark: false },
  ]
  heads.forEach((h) => {
    s += R(h.x - 24, 104, 48, 30, h.dark ? 'url(#gTeal)' : C.slate100, 12) + R(h.x - 12, 113, 24, 12, h.dark ? '#ffffff' : C.slate300, 4, h.dark ? 0.92 : 1)
    s += R(h.x - h.label / 2, 146, h.label, 8, h.dark ? C.teal : C.navy, 4, h.dark ? 0.95 : 0.82)
    if (h.dark) s += pill(h.x - 30, 160, 60, 16, C.navy, 1) + T(h.x, 172, 7, '#ffffff', 'POPULAR', 800, 'text-anchor="middle" letter-spacing=".5"')
  })
  // feature rows
  const rows = [
    { l: 66, ok: [true, true, true] },
    { l: 82, ok: [true, true, false] },
    { l: 58, ok: [false, true, false] },
    { l: 74, ok: [true, true, true] },
    { l: 62, ok: [false, true, true] },
    { l: 70, ok: [false, true, false] },
  ]
  rows.forEach((r, i) => {
    const y = 202 + i * 24
    if (i > 0) s += Ln(50, y - 9, 550, y - 9, C.slate200, 1)
    s += R(54, y + 1, r.l, 6, C.slate600, 3, 0.78)
    r.ok.forEach((ok, ci) => {
      const cx = ci === 0 ? 140 : ci === 1 ? 336 : 512
      const active = ci === 1
      if (ok) {
        s += Cc(cx, y + 4, 8, active ? 'url(#gTeal)' : '#e6f7f5') + icon('check', cx, y + 4, 10, active ? '#ffffff' : C.teal, 3)
      } else {
        s += Cc(cx, y + 4, 8, C.slate100) + icon('minus', cx, y + 4, 9, C.slate400, 2.6)
      }
    })
  })
  // footer band
  s += ctx.clip(34, 86, 532, 288, 20, R(34, 340, 532, 34, '#f8fafc', 0))
  s += R(292, 348, 88, 20, 'url(#gTeal)', 10) + R(308, 355, 38, 5, '#ffffff', 2.5, 0.92) + R(354, 356, 10, 2, '#ffffff', 1, 0.9)
  s += R(108, 353, 60, 6, C.teal, 3, 0.85) + R(480, 353, 62, 6, C.slate400, 3, 0.75)
  return s
}

const pricing: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 54) + R(190, 48, 220, 15, C.navy, 5) + R(238, 72, 124, 5, C.slate300, 2.5)
  const plans = [
    { x: 34, name: 52, price: '$499', sub: 44, hl: false, feats: [92, 84, 74, 62] },
    { x: 212, name: 58, price: '$999', sub: 54, hl: true, feats: [102, 94, 88, 78, 64] },
    { x: 390, name: 48, price: '$1,999', sub: 48, hl: false, feats: [96, 86, 76, 68] },
  ]
  plans.forEach((p) => {
    const y = p.hl ? 82 : 98
    const h = p.hl ? 296 : 268
    if (p.hl) {
      s += `<g filter="url(#lift)">${R(p.x, y, 176, h, 'url(#gNavy)', 20)}</g>`
      s += ctx.clip(p.x, y, 176, h, 20, gridLines(p.x, y, 176, h, 22, '#fff', 0.05) + Cc(p.x + 130, y + 50, 100, 'url(#rTeal)'))
      s += pill(p.x + 46, y - 11, 84, 22, 'url(#gTeal)', 1) + T(p.x + 88, y + 4, 8, '#ffffff', 'MOST POPULAR', 800, 'text-anchor="middle" letter-spacing=".4"')
    } else {
      s += `<g filter="url(#liftSm)">${R(p.x, y, 176, h, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)}</g>`
    }
    const main = p.hl ? '#ffffff' : C.navy
    s += R(p.x + 20, y + 22, p.name, 8, main, 4, p.hl ? 0.92 : 0.85)
    s += R(p.x + 20, y + 38, 58, 5, p.hl ? C.slate400 : C.slate300, 2.5, p.hl ? 0.75 : 1)
    s += T(p.x + 20, y + 82, 27, main, p.price, 800) + R(p.x + 20 + p.price.length * 15 + 10, y + 72, 30, 5, p.hl ? C.slate400 : C.slate300, 2.5)
    s += Ln(p.x + 20, y + 98, p.x + 156, y + 98, p.hl ? '#ffffff' : C.slate200, 1, p.hl ? 0.16 : 1)
    p.feats.forEach((fw, i) => {
      const fy = y + 122 + i * 24
      if (p.hl) {
        s += Cc(p.x + 27, fy - 1, 8, C.mint, 0.2) + icon('check', p.x + 27, fy - 1, 9, C.mint, 3) + R(p.x + 42, fy - 5, fw, 6, '#ffffff', 3, 0.78)
      } else {
        s += Cc(p.x + 27, fy - 1, 8, '#e6f7f5') + icon('check', p.x + 27, fy - 1, 9, C.teal, 3) + R(p.x + 42, fy - 5, fw, 6, C.slate500, 3, 0.75)
      }
    })
    const by = y + h - 46
    if (p.hl) {
      s += R(p.x + 20, by, 136, 30, 'url(#gTeal)', 15) + R(p.x + 56, by + 12, 52, 6, '#ffffff', 3, 0.94) + icon('arrow', p.x + 132, by + 15, 12, '#ffffff', 2.2)
    } else {
      s += R(p.x + 20, by, 136, 30, '#ffffff', 15, 1, `stroke=\"${C.slate200}\"`) + R(p.x + 64, by + 12, 44, 6, C.navy, 3, 0.88) + icon('arrow', p.x + 132, by + 15, 12, C.teal, 2.2)
    }
  })
  return { bg: '#f4f7fa', body: s }
}

const pricingToggle: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 54) + R(190, 48, 220, 15, C.navy, 5)
  // toggle pill
  s += R(206, 80, 188, 32, '#ffffff', 16, 1, `stroke=\"${C.slate200}\"`) + R(210, 84, 84, 24, 'url(#gTeal)', 12) + R(232, 93, 38, 6, '#ffffff', 3, 0.94)
  s += R(318, 93, 38, 6, C.slate500, 3, 0.78) + pill(382, 86, 46, 20, '#fef3c7') + T(405, 100, 8, C.amber, '-20%', 800, 'text-anchor="middle"')
  const plans = [
    { x: 34, name: 48, price: '$39', hl: false, feats: [86, 76, 64, 54] },
    { x: 212, name: 56, price: '$79', hl: true, feats: [94, 88, 78, 66, 58] },
    { x: 390, name: 44, price: '$149', hl: false, feats: [90, 80, 70, 60] },
  ]
  plans.forEach((p) => {
    const y = p.hl ? 128 : 138
    const h = p.hl ? 244 : 226
    if (p.hl) {
      s += `<g filter="url(#lift)">${R(p.x, y, 176, h, 'url(#gNavy)', 20)}</g>`
      s += ctx.clip(p.x, y, 176, h, 20, gridLines(p.x, y, 176, h, 22, '#fff', 0.05) + Cc(p.x + 140, y + 40, 92, 'url(#rTeal)'))
      s += pill(p.x + 54, y - 11, 68, 22, 'url(#gWarm)', 1) + T(p.x + 88, y + 4, 8, '#0b1a2e', 'BEST VALUE', 800, 'text-anchor="middle" letter-spacing=".3"')
    } else {
      s += `<g filter="url(#liftSm)">${R(p.x, y, 176, h, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)}</g>`
    }
    const main = p.hl ? '#ffffff' : C.navy
    s += R(p.x + 20, y + 22, p.name, 8, main, 4, p.hl ? 0.92 : 0.85)
    s += T(p.x + 20, y + 72, 28, main, p.price, 800) + R(p.x + 22 + p.price.length * 15, y + 64, 34, 5, p.hl ? C.slate400 : C.slate300, 2.5, 0.85)
    s += Ln(p.x + 20, y + 88, p.x + 156, y + 88, p.hl ? '#ffffff' : C.slate200, 1, p.hl ? 0.16 : 1)
    p.feats.forEach((fw, i) => {
      const fy = y + 110 + i * 23
      s += Cc(p.x + 27, fy - 1, 8, p.hl ? C.mint : '#e6f7f5', p.hl ? 0.2 : 1) + icon('check', p.x + 27, fy - 1, 9, p.hl ? C.mint : C.teal, 3) + R(p.x + 42, fy - 5, fw, 6, p.hl ? '#ffffff' : C.slate500, 3, p.hl ? 0.78 : 0.75)
    })
    const by = y + h - 44
    s += R(p.x + 20, by, 136, 28, p.hl ? 'url(#gTeal)' : '#ffffff', 14, 1, p.hl ? '' : `stroke=\"${C.slate200}\"`) + R(p.x + 62, by + 11, 44, 6, p.hl ? '#ffffff' : C.navy, 3, 0.9) + icon('arrow', p.x + 132, by + 14, 12, p.hl ? '#ffffff' : C.teal, 2.2)
  })
  return { bg: '#f4f7fa', body: s }
}

const calculator: ArtFn = (ctx) => {
  let s = eyebrow(34, 36, C.teal, 26) + R(34, 54, 190, 16, C.navy, 5)
  s += `<g filter="url(#liftSm)">${R(34, 88, 322, 286, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)}</g>`
  // quantity stepper
  s += R(52, 106, 76, 6, C.slate500, 3, 0.8) + R(52, 122, 286, 36, '#f8fafc', 12) + R(66, 137, 70, 6, C.slate400, 3, 0.8) + R(286, 137, 26, 6, C.navy, 3)
  // sliders
  const sliders = [
    { label: 82, pct: 0.62, fill: 'url(#gTeal)', value: '1,200' },
    { label: 64, pct: 0.4, fill: C.sky, value: '40HQ' },
    { label: 94, pct: 0.76, fill: C.amber, value: 'FOB' },
  ]
  sliders.forEach((sl, i) => {
    const y = 182 + i * 48
    s += R(52, y, sl.label, 6, C.slate500, 3, 0.8) + T(338, y + 2, 10, C.navy, sl.value, 800, 'text-anchor="end"')
    s += R(52, y + 18, 286, 8, C.slate200, 4)
    const fw = 286 * sl.pct
    s += R(52, y + 18, fw, 8, sl.fill, 4) + Cc(52 + fw, y + 22, 9, '#ffffff', 1, `stroke=\"${C.teal}\" stroke-width=\"3\"`)
  })
  s += R(52, 334, 286, 26, '#e6f7f5', 13) + icon('sparkle', 72, 347, 12, C.teal, 2.2) + R(84, 344, 136, 6, C.teal, 3, 0.8) + T(324, 351, 9.5, C.teal, 'Auto', 800, 'text-anchor="end"')
  // result card
  s += `<g filter="url(#lift)">${R(372, 88, 194, 286, 'url(#gNavy)', 20)}</g>`
  s += ctx.clip(372, 88, 194, 286, 20, gridLines(372, 88, 194, 286, 22, '#fff', 0.05) + Cc(556, 110, 96, 'url(#rTeal)') + Cc(390, 360, 76, 'url(#rAmber)'))
  s += R(392, 108, 78, 6, C.slate400, 3, 0.9) + T(392, 164, 30, '#ffffff', '$12,480', 800) + R(392, 178, 94, 6, C.mint, 3, 0.85)
  s += Ln(392, 200, 546, 200, '#ffffff', 1, 0.16)
  const rrows = [
    { l: 56, v: 44 },
    { l: 68, v: 38 },
    { l: 48, v: 46 },
  ]
  rrows.forEach((r, i) => {
    const y = 216 + i * 24
    s += Cc(396, y, 3, C.mint, 0.85) + R(406, y - 3, r.l, 6, '#ffffff', 3, 0.6) + R(546 - r.v, y - 3, r.v, 6, '#ffffff', 3, 0.9)
  })
  s += R(392, 302, 154, 32, 'url(#gTeal)', 16) + R(430, 315, 58, 6, '#ffffff', 3, 0.94) + icon('arrow', 524, 318, 13, '#ffffff', 2.2)
  s += T(392, 354, 8, C.slate400, 'Estimate valid for 14 days · FOB Shanghai', 700, 'letter-spacing=".2"')
  return { bg: '#f4f7fa', body: s }
}

const downloads: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 36, C.teal, 54) + R(200, 50, 200, 15, C.navy, 5) + R(244, 74, 112, 5, C.slate300, 2.5)
  const files = [
    { type: 'PDF', color: '#fb7185', bg: '#fff1f2', title: 148, sub: 92, size: '2.4 MB' },
    { type: 'DWG', color: '#0ea5e9', bg: '#e0f2fe', title: 124, sub: 108, size: '8.1 MB' },
    { type: 'XLSX', color: '#10b981', bg: '#e6f7f5', title: 162, sub: 84, size: '640 KB' },
  ]
  files.forEach((f, i) => {
    const y = 96 + i * 86
    s += `<g filter="url(#liftSm)">${R(34, y, 532, 70, '#ffffff', 18, 1, `stroke=\"${C.slate200}\"`)}</g>`
    s += R(50, y + 13, 44, 44, f.bg, 12)
    s += icon('file', 72, y + 30, 19, f.color, 2) + T(72, y + 51, 6.5, f.color, f.type, 800, 'text-anchor="middle" letter-spacing=".4"')
    s += R(110, y + 20, f.title, 9, C.navy, 4.5) + R(110, y + 40, f.sub, 5, C.slate300, 2.5) + pill(110 + f.title + 12, y + 15, 48, 18, f.bg) + T(110 + f.title + 36, y + 27.5, 7, f.color, f.type, 800, 'text-anchor="middle"')
    s += R(408, y + 32, 44, 6, C.slate400, 3, 0.8) + Cc(510, y + 35, 17, 'url(#gTeal)') + icon('download', 510, y + 35, 15, '#ffffff', 2.2) + chevron(554, y + 35, 'right', 6, C.slate400, 2.2)
  })
  s += R(34, 362, 156, 24, '#e6f7f5', 12) + icon('file', 52, 374, 12, C.teal, 2.2) + R(64, 371, 110, 6, C.teal, 3, 0.8)
  s += R(406, 371, 160, 5, C.slate300, 2.5, 0.8)
  return s
}

const industryCards: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 36, C.teal, 54) + R(196, 50, 208, 15, C.navy, 5)
  const cards = [
    { motif: 'factory', tone: undefined, label: 'Manufacturing', w: 86, icon: 'layers' },
    { motif: 'port', tone: undefined, label: 'Logistics', w: 64, icon: 'truck' },
    { motif: 'crate', tone: undefined, label: 'Packaging', w: 72, icon: 'cube' },
    { motif: 'chip', tone: undefined, label: 'Electronics', w: 76, icon: 'bolt' },
  ] as const
  cards.forEach((c, i) => {
    const x = 34 + i * 136
    const y = 88
    const w = 124
    const h = 278
    let inner = photo(ctx, x, y, w, h, c.motif, c.tone, 0)
    inner += R(x, y + 110, w, 168, 'url(#gFadeB)')
    inner += R(x, y, w, 70, 'url(#gFadeT)')
    s += `<g filter="url(#liftSm)">${ctx.clip(x, y, w, h, 18, inner)}</g>`
    s += R(x + 0.5, y + 0.5, w - 1, h - 1, 'none', 18, 1, 'stroke="#ffffff" stroke-opacity=".22"')
    s += pill(x + 10, y + 10, 42, 20, '#0b1a2e', 0.5, 'rgba(255,255,255,.28)') + T(x + 31, y + 23.5, 7.5, '#ffffff', `0${i + 1}`, 800, 'text-anchor="middle"')
    s += Cc(x + 30, y + h - 92, 16, '#ffffff', 0.16, 'stroke="#ffffff" stroke-opacity=".35"') + icon(c.icon, x + 30, y + h - 92, 15, '#ffffff', 2.2)
    s += R(x + 14, y + h - 62, c.w, 10, '#ffffff', 5, 0.95) + R(x + 14, y + h - 44, 72, 5, '#ffffff', 2.5, 0.6) + R(x + 14, y + h - 32, 54, 5, '#ffffff', 2.5, 0.45)
    s += Cc(x + w - 22, y + h - 26, 11, 'url(#gTeal)') + icon('arrowUpRight', x + w - 22, y + h - 26, 11, '#ffffff', 2.2)
  })
  return s
}

const landedCost: ArtFn = (ctx) => {
  let s = eyebrow(34, 32, C.teal, 26) + R(34, 50, 190, 16, C.navy, 5) + R(34, 74, 250, 5, C.slate300, 2.5, 0.9)
  // left controls card
  s += card(34, 96, 246, 270, { rx: 20 })
  s += R(52, 114, 58, 6, C.slate400, 3, 0.85) + R(52, 128, 210, 22, C.slate100, 11)
  ;[0, 1, 2].forEach((i) => {
    const x = 56 + i * 68
    const active = i === 0
    s += R(x, 132, 62, 14, active ? 'url(#gTeal)' : '#ffffff', 7, 1, active ? '' : `stroke="${C.slate200}"`)
    s += R(x + 12, 137, 38, 4, active ? '#ffffff' : C.slate400, 2, 0.9)
  })
  const slider = (y: number, val: string, pct: number, color = C.teal) => {
    let out = R(52, y, 64, 6, C.slate500, 3, 0.8) + R(176, y - 6, 86, 18, '#f8fafc', 9, 1, `stroke="${C.slate200}"`)
    out += T(219, y + 6.5, 7.5, C.navy, val, 800, 'text-anchor="middle"')
    out += R(52, y + 22, 210, 6, C.slate200, 3) + R(52, y + 22, 210 * pct, 6, color, 3)
    out += Cc(52 + 210 * pct, y + 25, 6, '#ffffff', 1, `stroke="${color}" stroke-width="2.5"`)
    return out
  }
  s += slider(164, '$18.50', 0.34)
  s += slider(212, '500', 0.42)
  s += slider(260, '6.5%', 0.22, C.amber)
  s += slider(308, '20%', 0.5, C.sky)
  // right dark result card
  s += `<g filter="url(#liftSm)">${R(298, 96, 268, 270, '#0f2238', 22)}</g>`
  s += ctx.clip(298, 96, 268, 270, 22, gridLines(298, 96, 268, 270, 24, '#fff', 0.04) + Cc(540, 130, 90, 'url(#rTeal)'))
  s += R(320, 116, 92, 6, C.slate400, 3, 0.9)
  s += T(320, 156, 29, '#ffffff', '$14,280', 800)
  s += R(320, 170, 136, 24, '#ffffff', 12, 0.08, 'stroke="#ffffff" stroke-opacity=".18"') + Cc(334, 182, 4, C.mint) + T(344, 185.5, 8, C.mint, '$28.56 / unit', 800)
  s += R(440, 170, 104, 24, '#ffffff', 12, 0.08, 'stroke="#ffffff" stroke-opacity=".18"') + icon('clock', 456, 182, 11, C.mint, 2.2) + R(466, 179, 64, 5, '#ffffff', 2.5, 0.75)
  const segs = [
    { w: 122, fill: 'url(#gTeal)' },
    { w: 28, fill: C.sky },
    { w: 14, fill: C.violet },
    { w: 34, fill: C.amber },
    { w: 32, fill: C.rose },
    { w: 14, fill: C.slate400 },
  ]
  let bx = 320
  segs.forEach((seg, i) => {
    s += R(bx, 212, seg.w - 2, 12, seg.fill, i === 0 || i === segs.length - 1 ? 6 : 2)
    bx += seg.w
  })
  s += R(320, 232, 70, 5, C.slate400, 2.5, 0.8) + R(540, 232, 48, 5, C.mint, 2.5, 0.85)
  const rows = [
    { c: C.mint, l: 78, v: '$9,250' },
    { c: C.skySoft, l: 58, v: '$1,450' },
    { c: C.amberSoft, l: 66, v: '$2,760' },
    { c: C.slate400, l: 70, v: '$180' },
  ]
  rows.forEach((r, i) => {
    const y = 256 + i * 25
    s += Cc(326, y, 4.5, r.c) + R(340, y - 3.5, r.l, 6, C.slate400, 3, 0.85) + T(546, y + 3.5, 10, '#ffffff', r.v, 800, 'text-anchor="end"')
    if (i < rows.length - 1) s += Ln(320, y + 12, 546, y + 12, '#ffffff', 1, 0.08)
  })
  return s
}

const freightCompare: ArtFn = (ctx) => {
  let s = eyebrow(34, 32, C.mint, 26) + R(34, 50, 200, 16, '#ffffff', 5, 0.95) + R(34, 74, 250, 5, C.slate400, 2.5, 0.85)
  // route strip
  s += R(34, 94, 532, 48, '#ffffff', 16, 0.05, 'stroke="#ffffff" stroke-opacity=".12"')
  s += Cc(62, 118, 8, C.mint, 0.22) + Cc(62, 118, 4, C.mint)
  s += R(76, 111, 58, 6, '#ffffff', 3, 0.9) + R(76, 122, 40, 4, C.slate400, 2, 0.8)
  s += Ln(146, 118, 454, 118, '#ffffff', 1.6, 0.24, 'stroke-dasharray="5 6"')
  s += iconBadge(300, 118, 15, 'ship', { bg: 'url(#gTeal)', fg: '#ffffff', size: 14 })
  s += Cc(538, 118, 8, C.amberSoft, 0.22) + Cc(538, 118, 4, C.amberSoft)
  s += R(466, 111, 56, 6, '#ffffff', 3, 0.9) + R(482, 122, 40, 4, C.slate400, 2, 0.8)
  // left mode list
  const modes = [
    { icon: 'ship', label: 54, sub: 48, active: false, price: '$1,450' },
    { icon: 'send', label: 40, sub: 52, active: true, price: '$5,200' },
    { icon: 'train', label: 46, sub: 44, active: false, price: '$2,900' },
    { icon: 'bolt', label: 50, sub: 40, active: false, price: '$8,400' },
  ]
  modes.forEach((m, i) => {
    const y = 156 + i * 54
    s += R(34, y, 238, 46, '#ffffff', 14, m.active ? 0.12 : 0.05, m.active ? 'stroke="#2dd4bf" stroke-width="1.5"' : 'stroke="#ffffff" stroke-opacity=".1"')
    s += Cc(60, y + 23, 14, m.active ? 'url(#gTeal)' : '#ffffff', m.active ? 1 : 0.08) + icon(m.icon, 60, y + 23, 14, m.active ? '#ffffff' : C.mint, 2.2)
    s += R(84, y + 14, m.label, 7, '#ffffff', 3.5, 0.9) + R(84, y + 27, m.sub, 5, C.slate400, 2.5, 0.85)
    s += T(254, y + 27, 9, m.active ? C.mint : '#ffffff', m.price, 800, 'text-anchor="end"')
  })
  // detail panel
  s += `<g filter="url(#lift)">${R(288, 156, 278, 208, '#ffffff', 20, 1, `stroke="${C.slate200}"`)}</g>`
  s += Cc(318, 184, 15, '#e6f7f5') + icon('send', 318, 184, 15, C.teal, 2.2)
  s += R(342, 172, 96, 9, C.navy, 4.5, 0.92) + R(342, 188, 68, 5, C.slate400, 2.5, 0.8)
  s += pill(492, 168, 54, 20, '#e6f7f5') + T(519, 181.5, 7.5, C.teal, 'AIR', 800, 'text-anchor="middle" letter-spacing=".4"')
  s += R(308, 210, 56, 5, C.slate400, 2.5, 0.85)
  s += T(308, 238, 22, C.navy, '6–9', 800) + T(362, 238, 9, C.slate500, 'days', 700)
  s += R(448, 220, 98, 24, '#f8fafc', 12, 1, `stroke="${C.slate200}"`) + icon('target', 462, 232, 11, C.teal, 2.2) + R(474, 229, 58, 5, C.slate500, 2.5, 0.85)
  const bars = [
    { y: 262, w: 90, fill: 'url(#gTeal)', val: '6–9 d' },
    { y: 288, w: 136, fill: C.amber, val: '4 / 5' },
    { y: 314, w: 54, fill: C.green, val: '3 / 5' },
    { y: 340, w: 182, fill: 'url(#gSky)', val: '96%' },
  ]
  bars.forEach((b) => {
    s += R(308, b.y, 58, 5, C.slate400, 2.5, 0.8) + R(308, b.y + 12, 190, 6, C.slate100, 3) + R(308, b.y + 12, b.w, 6, b.fill, 3)
    s += T(546, b.y + 16, 8.5, C.navy, b.val, 800, 'text-anchor="end"')
  })
  // footer
  s += R(34, 376, 210, 5, C.slate400, 2.5, 0.7) + R(448, 368, 118, 24, 'url(#gTeal)', 12) + R(470, 377, 56, 5, '#ffffff', 2.5, 0.94) + icon('arrow', 546, 380, 11, '#ffffff', 2.2)
  return { bg: '#0b1a2e', body: s }
}

const finishLab: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 30, C.teal, 54) + R(196, 44, 208, 15, C.navy, 5) + R(224, 68, 152, 5, C.slate300, 2.5)
  const swatches = [
    { fill: 'url(#gSlate)', active: false },
    { fill: '#e2e8f0', active: false },
    { fill: 'url(#gTeal)', active: true },
    { fill: '#1e293b', active: false },
    { fill: 'url(#gWarm)', active: false },
  ]
  swatches.forEach((sw, i) => {
    const x = 48 + i * 102
    s += R(x, 88, 96, 44, '#ffffff', 13, sw.active ? 1 : 0.82, sw.active ? `stroke="${C.teal}" stroke-width="2"` : `stroke="${C.slate200}"`)
    s += R(x + 10, 100, 28, 20, sw.fill, 7)
    s += R(x + 46, 103, 36, 5, C.navy, 2.5, 0.85) + R(x + 46, 113, 24, 4, C.slate400, 2, 0.8)
    if (sw.active) s += Cc(x + 84, 100, 6, 'url(#gTeal)') + icon('check', x + 84, 100, 8, '#ffffff', 3)
  })
  // dark stage
  s += `<g filter="url(#liftSm)">${R(34, 148, 286, 218, '#0f2238', 22)}</g>`
  s += ctx.clip(34, 148, 286, 218, 22, gridLines(34, 148, 286, 218, 24, '#fff', 0.04) + Cc(290, 170, 90, 'url(#rTeal)'))
  s += `<g filter="url(#liftSm)">${R(52, 166, 250, 136, 'url(#gTeal)', 16)}</g>`
  for (let i = 0; i < 16; i++) s += Ln(56, 174 + i * 8, 298, 174 + i * 8, '#ffffff', 1, 0.12)
  s += P('M52 166 L142 166 L102 302 L52 302 Z', '#ffffff', null, 0, 0.16)
  s += R(52, 166, 250, 136, 'none', 16, 1, 'stroke="#ffffff" stroke-opacity=".35"')
  ;[[64, 178], [290, 178], [64, 290], [290, 290]].forEach(([cx, cy]) => {
    s += Cc(cx, cy, 3.2, '#ffffff', 0.35) + Cc(cx, cy, 1.4, '#0f2238', 0.5)
  })
  s += pill(64, 268, 94, 22, '#0b1a2e', 0.72, 'rgba(255,255,255,.22)') + T(111, 282.5, 8, '#ffffff', 'AN-204', 800, 'text-anchor="middle" letter-spacing=".5"')
  s += iconBadge(278, 190, 14, 'sparkle', { bg: '#ffffff', fg: C.teal, size: 13 })
  s += R(54, 322, 70, 6, C.slate400, 3, 0.85) + R(54, 338, 140, 5, '#ffffff', 2.5, 0.55) + R(224, 336, 76, 6, C.mint, 3, 0.85)
  // info card
  s += `<g filter="url(#liftSm)">${R(334, 148, 232, 218, '#ffffff', 20, 1, `stroke="${C.slate200}"`)}</g>`
  s += R(354, 166, 108, 9, C.navy, 4.5, 0.92) + pill(502, 162, 46, 18, '#e6f7f5') + T(525, 174, 7, C.teal, 'AN-204', 800, 'text-anchor="middle"')
  s += lines(354, 188, [188, 160], { gap: 8, h: 5, fill: C.slate300 })
  const props = [
    { l: 86, w: 140, c: 'url(#gTeal)' },
    { l: 70, w: 170, c: 'url(#gTeal)' },
    { l: 58, w: 96, c: C.amber },
    { l: 76, w: 122, c: 'url(#gSky)' },
  ]
  props.forEach((p, i) => {
    const y = 222 + i * 26
    s += R(354, y, p.l, 5, C.slate500, 2.5, 0.82) + T(546, y + 5, 8.5, C.navy, `${[92, 96, 68, 82][i]}`, 800, 'text-anchor="end"')
    s += R(354, y + 11, 192, 5, C.slate100, 2.5) + R(354, y + 11, p.w, 5, p.c, 2.5)
  })
  s += pill(354, 330, 46, 16, '#f1f5f9') + pill(406, 330, 54, 16, '#f1f5f9') + pill(466, 330, 40, 16, '#e6f7f5')
  return s
}

const complianceChecker: ArtFn = (ctx) => {
  let s = eyebrow(34, 32, C.teal, 30) + R(34, 48, 214, 16, C.navy, 5) + R(34, 70, 252, 5, C.slate300, 2.5, 0.9)
  s += R(34, 82, 196, 5, C.slate300, 2.5, 0.8)
  // market tabs
  const tabs = [
    { l: 34, active: true },
    { l: 40, active: false },
    { l: 40, active: false },
    { l: 44, active: false },
    { l: 36, active: false },
  ]
  tabs.forEach((t, i) => {
    const x = 34 + i * 107
    s += `<g filter="url(#liftSm)">${R(x, 104, 99, 32, t.active ? '#0f2238' : '#ffffff', 10, 1, t.active ? '' : `stroke="${C.slate200}"`)}</g>`
    s += Cc(x + 16, 120, 6, t.active ? C.mint : C.slate200) + R(x + 28, 117, t.l, 6, t.active ? '#ffffff' : C.slate500, 3, t.active ? 0.95 : 0.85)
  })
  // documents card
  s += card(34, 150, 248, 204, { rx: 18 })
  s += iconBadge(56, 172, 11, 'file', { bg: '#e6f7f5', fg: C.teal, size: 11 }) + R(74, 168, 96, 7, C.navy, 3.5, 0.9) + R(252, 170, 14, 4, C.teal, 2, 0.8)
  const docs = [126, 104, 138, 92]
  docs.forEach((w, i) => {
    const y = 198 + i * 36
    s += Cc(56, y + 12, 9, '#e6f7f5') + icon('check', 56, y + 12, 11, C.teal, 3)
    s += R(74, y + 3, w, 6, C.navy, 3, 0.82) + R(74, y + 15, w * 0.62, 4, C.slate400, 2, 0.75)
    s += R(74, y + 29, 196, 1, C.slate200, 0, 0.9)
  })
  // certifications card
  s += card(294, 150, 156, 122, { rx: 16 })
  s += R(308, 166, 74, 7, C.navy, 3.5, 0.9)
  const certs = [
    { w: 52, c: '#e6f7f5', fg: C.teal, l: 30 },
    { w: 60, c: '#fff7e6', fg: C.amber, l: 34 },
    { w: 46, c: '#eef2ff', fg: '#6366f1', l: 24 },
  ]
  certs.forEach((c, i) => {
    const y = 184 + i * 26
    s += icon('shield', 320, y + 8, 12, c.fg, 2.3) + R(334, y + 5, 64, 6, C.slate500, 3, 0.85) + pill(388, y, c.w, 16, c.c) + R(396, y + 5.5, c.l, 5, c.fg, 2.5, 0.85)
  })
  // tariff + clearance card
  s += card(458, 150, 108, 122, { rx: 16 })
  s += R(470, 164, 52, 6, C.slate400, 3, 0.85) + T(470, 198, 19, C.navy, '4.2%', 800) + R(470, 206, 60, 4, C.slate300, 2, 0.8)
  s += R(470, 222, 84, 1, C.slate200, 0, 0.9)
  s += R(470, 232, 44, 6, C.slate400, 3, 0.85) + T(470, 262, 15, C.teal, '2–4d', 800)
  // labeling card
  s += card(294, 280, 272, 74, { rx: 16 })
  s += iconBadge(318, 304, 13, 'layers', { bg: '#eef2ff', fg: '#6366f1', size: 13 })
  s += R(340, 292, 96, 7, C.navy, 3.5, 0.9) + lines(340, 307, [188, 148], { gap: 7, h: 5, fill: C.slate300, o: 0.95 })
  s += pill(340, 330, 66, 14, '#f1f5f9') + pill(412, 330, 56, 14, '#e6f7f5') + pill(474, 330, 40, 14, '#fff7e6')
  s += R(34, 374, 202, 5, C.slate300, 2.5, 0.85)
  return s
}

const sailingSchedule: ArtFn = (ctx) => {
  let s = eyebrow(34, 32, C.teal, 30) + R(34, 48, 206, 16, C.navy, 5) + R(34, 70, 242, 5, C.slate300, 2.5, 0.9)
  s += pill(430, 30, 136, 28, '#ffffff', 1, C.slate200) + Cc(448, 44, 4, C.teal) + R(458, 41, 92, 6, C.slate500, 3, 0.85)
  // lane tabs
  const lanes = [
    { l: 58, active: true },
    { l: 66, active: false },
    { l: 60, active: false },
  ]
  lanes.forEach((t, i) => {
    const x = 34 + i * 120
    s += R(x, 94, 112, 30, t.active ? 'url(#gTeal)' : '#ffffff', 15, 1, t.active ? '' : `stroke="${C.slate200}"`)
    s += Cc(x + 18, 109, 4, t.active ? '#ffffff' : C.slate300, t.active ? 0.95 : 1) + R(x + 30, 106, t.l, 6, t.active ? '#ffffff' : C.slate600, 3, t.active ? 0.95 : 0.85)
  })
  // week chips
  const weeks = [
    { l: 34, active: true },
    { l: 34, active: false },
    { l: 34, active: false },
    { l: 34, active: false },
  ]
  weeks.forEach((w, i) => {
    const x = 34 + i * 72
    s += R(x, 138, 64, 24, w.active ? '#0f2238' : '#ffffff', 12, 1, w.active ? '' : `stroke="${C.slate200}"`)
    s += R(x + 16, 147, w.l, 6, w.active ? C.mint : C.slate400, 3, w.active ? 0.95 : 0.9)
  })
  s += R(400, 147, 70, 6, C.slate400, 3, 0.6) + pill(516, 138, 50, 24, '#e6f7f5') + R(528, 147, 26, 6, C.teal, 3, 0.85)
  // board
  s += card(34, 176, 532, 192, { rx: 18 })
  s += R(52, 190, 58, 6, C.slate400, 3, 0.7) + R(202, 190, 42, 6, C.slate400, 3, 0.7) + R(284, 190, 42, 6, C.slate400, 3, 0.7) + R(372, 190, 42, 6, C.slate400, 3, 0.7) + R(462, 190, 60, 6, C.slate400, 3, 0.7)
  s += R(52, 202, 496, 1, C.slate200)
  const rows = [
    { vessel: 98, voy: 34, etd: 44, eta: 44, cut: 40, transit: 28, status: 'ok', active: true },
    { vessel: 82, voy: 30, etd: 40, eta: 40, cut: 36, transit: 28, status: 'limited', active: false },
    { vessel: 106, voy: 36, etd: 42, eta: 42, cut: 40, transit: 30, status: 'wait', active: false },
  ]
  rows.forEach((r, i) => {
    const y = 212 + i * 38
    if (r.active) {
      s += R(44, y - 4, 512, 32, '#e6f7f5', 10, 1, `stroke="${C.teal}" stroke-opacity=".35"`)
      s += R(44, y - 4, 4, 32, 'url(#gTeal)', 2)
    }
    s += `<g transform="translate(56 ${y + 2})">${icon('ship', 10, 10, 15, r.active ? C.teal : C.slate500, 2.1)}</g>`
    s += R(78, y + 2, r.vessel, 7, C.navy, 3.5, 0.88) + pill(78, y + 14, r.voy + 14, 12, '#f1f5f9') + R(84, y + 17.5, r.voy, 5, C.slate500, 2.5, 0.8)
    s += R(202, y + 4, r.etd, 6, C.navy, 3, 0.8) + R(202, y + 17, 28, 5, C.slate400, 2.5, 0.8)
    s += R(284, y + 4, r.eta, 6, C.navy, 3, 0.8) + R(284, y + 17, 28, 5, C.slate400, 2.5, 0.8)
    s += R(372, y + 9, r.cut, 6, C.slate500, 3, 0.85)
    s += R(454, y + 9, r.transit, 6, C.slate500, 3, 0.85)
    const st = r.status === 'ok' ? { bg: '#dcfce7', fg: '#15803d', w: 22 } : r.status === 'limited' ? { bg: '#fef3c7', fg: '#b45309', w: 22 } : { bg: '#fee2e2', fg: '#b91c1c', w: 22 }
    s += pill(504, y + 3, 44, 22, st.bg) + Cc(516, y + 14, 3.5, st.fg) + R(524, y + 11, st.w, 6, st.fg, 3, 0.85)
    if (i < rows.length - 1) s += R(56, y + 32, 492, 1, C.slate100)
  })
  s += R(54, 330, 168, 24, '#f1f5f9', 12) + icon('check', 68, 342, 11, C.teal, 2.6) + R(80, 339, 96, 6, C.navy, 3, 0.78)
  s += button(412, 326, 136, 30, 'primary')
  return s
}

export const commerceArt: Record<string, ArtFn> = {
  products,
  'product-list': productList,
  'product-tabs': productTabs,
  'product-spotlight': productSpotlight,
  'product-360': product360,
  'product-configurator': productConfigurator,
  'product-compare': productCompare,
  'container-planner': containerPlanner,
  'trade-markets': tradeMarkets,
  'qc-dashboard': qcDashboard,
  'incoterms-guide': incotermsGuide,
  'spec-table': specTable,
  comparison,
  pricing,
  'pricing-toggle': pricingToggle,
  calculator,
  downloads,
  'industry-cards': industryCards,
  'landed-cost': landedCost,
  'freight-compare': freightCompare,
  'finish-lab': finishLab,
  'compliance-checker': complianceChecker,
  'sailing-schedule': sailingSchedule,
}
