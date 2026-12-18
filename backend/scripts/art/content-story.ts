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
  linesCentered,
  Ln,
  P,
  photo,
  photoShade,
  pill,
  stars,
  R,
  T,
  TextCentered,
} from '../preview-kit'
import type { ArtFn } from './types'

const polar = (cx: number, cy: number, r: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
}

const radialProcess: ArtFn = () => {
  let s = eyebrow(34, 34, C.teal, 26) + R(34, 50, 150, 13, C.navy, 5) + R(194, 50, 72, 13, C.navy, 5)
  const cx = 300
  const cy = 228
  const ringR = 102
  const nodeR = 21
  const nodes = [-90, -18, 54, 126, 198]
  s += Cc(cx, cy, ringR, 'none', 1, `stroke="${C.slate200}" stroke-width="18"`)
  const [sx, sy] = polar(cx, cy, ringR, -90)
  const [ex, ey] = polar(cx, cy, ringR, 54)
  s += P(`M${sx.toFixed(1)} ${sy.toFixed(1)} A${ringR} ${ringR} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`, 'none', C.tealBright, 18)
  s += Cc(cx, cy, 138, 'none', 1, 'stroke="#0b1a2e" stroke-opacity=".06" stroke-width="1.5" stroke-dasharray="3 7"')

  // outer label pills
  nodes.forEach((deg, i) => {
    const [lx, ly] = polar(cx, cy, 164, deg)
    const active = i < 2
    const current = i === 2
    const fill = active ? C.navy : '#ffffff'
    const stroke = current ? `stroke="${C.teal}" stroke-width="1.5"` : `stroke="${C.slate200}" stroke-width="1"`
    s += `<g filter="url(#liftSm)">${R(lx - 42, ly - 14, 84, 28, fill, 14, 1, stroke)}</g>`
    s += Cc(lx - 24, ly, 4, active ? C.mint : current ? C.teal : C.slate300)
    s += R(lx - 14, ly - 3, 44, 6, active ? '#ffffff' : current ? C.navy : C.slate500, 3, active ? 0.9 : 0.75)
  })

  // stage nodes
  nodes.forEach((deg, i) => {
    const [nx, ny] = polar(cx, cy, ringR, deg)
    if (i < 2) {
      s += Cc(nx, ny, nodeR, 'url(#gTeal)', 1, 'stroke="#f4f7fa" stroke-width="3"')
      s += TextCentered(nx, ny + 5, 11.5, '#ffffff', `0${i + 1}`, 800)
    } else if (i === 2) {
      s += Cc(nx, ny, nodeR, '#ffffff', 1, `stroke="${C.teal}" stroke-width="3"`)
      s += TextCentered(nx, ny + 5, 11.5, C.teal, `0${i + 1}`, 800)
    } else {
      s += Cc(nx, ny, nodeR, '#ffffff', 1, `stroke="${C.slate200}" stroke-width="2.5"`)
      s += TextCentered(nx, ny + 5, 11.5, C.slate500, `0${i + 1}`, 800)
    }
  })

  // hub
  s += `<g filter="url(#liftSm)">${Cc(cx, cy, 47, 'url(#gNavy)')}</g>`
  s += Cc(cx, cy, 47, 'none', 1, 'stroke="#ffffff" stroke-opacity=".14" stroke-width="1.5"') + icon('target', cx, cy - 6, 24, '#ffffff', 2.2)
  s += R(cx - 18, cy + 14, 36, 5, C.mint, 2.5, 0.9)
  return s
}

const beforeAfter: ArtFn = (ctx) => {
  const x = 36
  const y = 48
  const w = 528
  const h = 314
  let inner = photo(ctx, x, y, w / 2 + 2, h, 'factory', 'slate', 0)
  inner += R(x, y, w / 2 + 2, h, '#334155', 0, 0.34)
  inner += photo(ctx, x + w / 2, y, w / 2, h, 'factory', undefined, 0)
  let s = `<g filter="url(#lift)">${ctx.clip(x, y, w, h, 22, inner)}</g>`
  s += R(x + 0.5, y + 0.5, w - 1, h - 1, 'none', 22, 1, 'stroke="#ffffff" stroke-opacity=".35" stroke-width="1"')
  // split line
  s += Ln(300, y + 8, 300, y + h - 8, '#ffffff', 4)
  s += Ln(300, y + 8, 300, y + h - 8, '#ffffff', 1.5, 0.3, 'stroke-dasharray="1 9"')
  // labels
  s += R(54, 66, 94, 28, '#0b1a2e', 14, 0.6, 'stroke="#ffffff" stroke-opacity=".3"')
  s += R(70, 77, 62, 6, '#ffffff', 3, 0.9)
  s += R(452, 66, 94, 28, 'url(#gTeal)', 14)
  s += R(468, 77, 62, 6, '#ffffff', 3, 0.95)
  // drag handle
  s += `<g filter="url(#liftSm)">${Cc(300, 205, 23, '#ffffff')}</g>`
  s += chevron(291, 205, 'left', 6, C.teal, 2.6) + chevron(309, 205, 'right', 6, C.teal, 2.6)
  s += R(214, 320, 172, 26, '#0b1a2e', 13, 0.58, 'stroke="#ffffff" stroke-opacity=".3"')
  s += icon('rotate', 234, 333, 13, C.mint, 2.2) + R(248, 330, 120, 6, '#ffffff', 3, 0.88)
  return s
}

const featureTabs: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 56) + R(196, 48, 208, 15, C.navy, 5) + R(238, 72, 124, 5, C.slate300, 2.5)
  const tabs = [84, 98, 86, 104]
  let tx = (600 - (tabs.reduce((a, b) => a + b, 0) + 3 * 10)) / 2
  tabs.forEach((w, i) => {
    if (i === 1) {
      s += R(tx, 94, w, 28, 'url(#gTeal)', 14) + R(tx + 18, 105, w - 36, 6, '#ffffff', 3, 0.95)
    } else {
      s += R(tx, 94, w, 28, '#ffffff', 14, 1, `stroke="${C.slate200}"`) + R(tx + 18, 105, w - 36, 6, C.slate400, 3, 0.85)
    }
    tx += w + 10
  })
  s += card(38, 138, 524, 224, { rx: 20 })
  s += photo(ctx, 56, 156, 214, 188, 'machine', undefined, 14)
  s += iconBadge(307, 177, 14, 'sliders', { bg: 'url(#gTeal)', size: 14 })
  s += R(330, 172, 66, 8, C.teal, 4, 0.85)
  s += R(290, 202, 154, 13, C.navy, 5) + R(290, 222, 110, 13, C.navy, 5)
  s += lines(290, 250, [238, 214, 158], { gap: 9, h: 5, fill: C.slate300 })
  ;[['check', 0, 40], ['check', 1, 44], ['check', 2, 38]].forEach(([ico, idx, bw], i) => {
    const x = 290 + i * 76
    s += iconBadge(x + 9, 326, 10, ico as string, { bg: '#e6f7f5', fg: C.teal, size: 11 })
    s += R(x + 24, 323, bw as number, 5, C.slate600, 2.5, 0.7)
  })
  return s
}

const verticalTabs: ArtFn = (ctx) => {
  let s = eyebrow(36, 38, C.teal, 26) + R(36, 56, 198, 16, C.navy, 5)
  const icons = ['cube', 'layers', 'sliders', 'shield']
  const widths = [92, 74, 86, 66]
  for (let i = 0; i < 4; i++) {
    const y = 96 + i * 64
    if (i === 0) {
      s += `<g filter="url(#liftSm)">${R(36, y, 170, 54, 'url(#gTeal)', 14)}</g>`
      s += Cc(62, y + 27, 15, '#ffffff', 0.2) + icon(icons[i], 62, y + 27, 15, '#ffffff', 2.2)
      s += R(86, y + 18, widths[i], 8, '#ffffff', 4, 0.95) + R(86, y + 32, 56, 5, '#ffffff', 2.5, 0.65)
    } else {
      s += R(36, y, 170, 54, '#ffffff', 14, 1, `stroke="${C.slate200}"`)
      s += Cc(62, y + 27, 15, C.slate100) + icon(icons[i], 62, y + 27, 15, C.slate500, 2.2)
      s += R(86, y + 18, widths[i], 8, C.navy, 4, 0.9) + R(86, y + 32, 50, 5, C.slate300, 2.5)
    }
  }
  s += `<g filter="url(#liftSm)">${R(222, 96, 342, 256, '#ffffff', 22, 1, `stroke="${C.slate200}"`)}</g>`
  s += photo(ctx, 238, 112, 310, 120, 'machine', undefined, 14)
  s += R(240, 246, 160, 11, C.navy, 5) + R(240, 264, 112, 11, C.navy, 5)
  s += lines(240, 288, [288, 226], { gap: 9, h: 5, fill: C.slate300 })
  s += R(240, 318, 88, 24, '#e6f7f5', 12) + Cc(252, 330, 3.5, C.teal) + R(262, 327, 54, 6, C.teal, 3, 0.85)
  s += R(336, 318, 96, 24, '#e0f2fe', 12) + Cc(348, 330, 3.5, C.sky) + R(358, 327, 62, 6, C.sky, 3, 0.85)
  return s
}

const scrollReveal: ArtFn = (ctx) => {
  let s = eyebrow(34, 64, C.teal, 26)
  s += R(34, 84, 170, 17, C.navy, 5) + R(34, 108, 138, 17, C.navy, 5) + R(34, 132, 94, 17, 'url(#gTeal)', 5)
  s += lines(34, 168, [176, 158, 118], { gap: 9, h: 5, fill: C.slate300 })
  s += button(34, 232, 96, 28, 'outline')
  s += R(34, 292, 50, 6, C.teal, 3, 0.7)
  s += R(34, 304, 34, 6, C.slate300, 3, 0.7)
  s += P('M218 80 C 238 84 228 160 246 160 C 230 166 242 300 248 306', 'none', C.teal, 2, 0.35, 'stroke-dasharray="5 6"')
  s += `<g filter="url(#liftSm)">${photo(ctx, 246, 36, 276, 128, 'port', undefined, 16)}</g>`
  s += pill(258, 46, 34, 22, '#ffffff', 0.95) + T(275, 61, 10, C.navy, '01', 800, 'text-anchor="middle"')
  s += `<g filter="url(#liftSm)">${R(272, 150, 286, 136, '#ffffff', 18)}${photo(ctx, 279, 157, 272, 122, 'crate', undefined, 12)}</g>`
  s += pill(286, 160, 34, 22, '#ffffff', 0.95) + T(303, 175, 10, C.navy, '02', 800, 'text-anchor="middle"')
  s += `<g filter="url(#liftSm)">${photo(ctx, 246, 270, 276, 100, 'factory', undefined, 16)}</g>`
  s += pill(258, 280, 34, 22, '#ffffff', 0.95) + T(275, 295, 10, C.navy, '03', 800, 'text-anchor="middle"')
  return { bg: '#f5f8fa', body: s }
}

const stickyScroll: ArtFn = (ctx) => {
  let s = `<g filter="url(#lift)">${R(32, 32, 236, 336, 'url(#gNavy)', 22)}</g>`
  s += ctx.clip(32, 32, 236, 336, 22, gridLines(32, 32, 236, 336, 24, '#fff', 0.06) + Cc(240, 80, 110, 'url(#rTeal)'))
  s += eyebrow(54, 68, C.mint, 26)
  s += R(54, 88, 170, 17, '#ffffff', 5) + R(54, 112, 126, 17, '#ffffff', 5)
  s += lines(54, 148, [166, 140], { gap: 9, h: 5, fill: C.slate400, o: 0.85 })
  s += R(54, 206, 40, 5, C.mint, 2.5) + Cc(104, 208.5, 3, '#ffffff', 0.35) + Cc(116, 208.5, 3, '#ffffff', 0.35)
  s += button(54, 242, 94, 28, 'ghost')
  s += Cc(240, 58, 15, '#ffffff', 0.1, 'stroke="#ffffff" stroke-opacity=".25"') + icon('lock', 240, 58, 14, C.mint, 2.2)
  s += R(54, 330, 192, 5, '#ffffff', 2.5, 0.14) + R(54, 330, 72, 5, C.mint, 2.5)
  const motifs = ['machine', 'factory', 'port']
  for (let i = 0; i < 3; i++) {
    const y = 32 + i * 112
    s += `<g filter="url(#liftSm)">${R(290, y, 278, 104, '#ffffff', 18, 1, `stroke="${C.slate200}"`)}</g>`
    s += photo(ctx, 300, y + 10, 86, 84, motifs[i], undefined, 12)
    s += R(402, y + 20, 30, 5, C.teal, 2.5, 0.85)
    s += R(402, y + 34, 132, 9, C.navy, 4)
    s += lines(402, y + 54, [150, 122], { gap: 8, h: 5, fill: C.slate300 })
    s += R(402, y + 84, 40, 5, C.teal, 2.5)
    s += T(552, y + 26, 10, C.slate400, `0${i + 1}`, 800, 'text-anchor="end"')
  }
  return { bg: '#ffffff', body: s }
}

const scrollHighlightText: ArtFn = () => {
  let s = eyebrowCentered(300, 42, C.teal, 56)
  type Chunk = { w: number; fill: string; o?: number }
  const rows: Array<{ y: number; chunks: Chunk[]; marker?: boolean }> = [
    { y: 82, chunks: [{ w: 132, fill: C.navy }, { w: 86, fill: C.slate300 }, { w: 110, fill: 'url(#gTeal)' }] },
    { y: 120, chunks: [{ w: 72, fill: C.slate300 }, { w: 150, fill: C.navy }, { w: 128, fill: 'url(#gMint)' }] },
    { y: 158, chunks: [{ w: 96, fill: C.navy }, { w: 118, fill: 'url(#gTeal)' }, { w: 92, fill: C.slate300 }, { w: 44, fill: C.amber }], marker: true },
    { y: 196, chunks: [{ w: 64, fill: C.slate300 }, { w: 160, fill: C.navy }, { w: 100, fill: 'url(#gMint)' }] },
    { y: 234, chunks: [{ w: 110, fill: C.navy }, { w: 140, fill: C.slate300 }, { w: 68, fill: C.navy }] },
  ]
  rows.forEach((row) => {
    const total = row.chunks.reduce((sum, c) => sum + c.w, 0) + (row.chunks.length - 1) * 10
    let x = (600 - total) / 2
    row.chunks.forEach((c) => {
      s += R(x, row.y, c.w, 22, c.fill, 8, c.o ?? 1)
      if (row.marker && c.fill === 'url(#gTeal)') {
        s += R(x + 8, row.y + 26, c.w - 16, 4, C.amber, 2, 0.9)
      }
      x += c.w + 10
    })
  })
  s += Ln(240, 304, 360, 304, C.slate200, 1.5)
  s += pill(238, 318, 124, 28, '#e6f7f5') + icon('sparkle', 256, 332, 13, C.teal, 2.2) + R(268, 329, 76, 6, C.teal, 3, 0.8)
  return { bg: '#f8fafc', body: s }
}

const revealImage: ArtFn = (ctx) => {
  let s = gridLines(0, 0, 600, 400, 26, '#ffffff', 0.04) + Cc(300, 200, 240, 'url(#rTeal)')
  // curtain strips
  s += R(28, 60, 72, 280, '#ffffff', 16, 0.05, 'stroke="#ffffff" stroke-opacity=".12"')
  s += R(44, 84, 6, 232, '#ffffff', 3, 0.1) + R(58, 84, 6, 232, '#ffffff', 3, 0.07)
  s += R(500, 60, 72, 280, '#ffffff', 16, 0.05, 'stroke="#ffffff" stroke-opacity=".12"')
  s += R(536, 84, 6, 232, '#ffffff', 3, 0.1) + R(550, 84, 6, 232, '#ffffff', 3, 0.07)
  s += Cc(64, 200, 18, '#ffffff', 0.14, 'stroke="#ffffff" stroke-opacity=".3"') + chevron(64, 200, 'left', 7, '#ffffff')
  s += Cc(536, 200, 18, '#ffffff', 0.14, 'stroke="#ffffff" stroke-opacity=".3"') + chevron(536, 200, 'right', 7, '#ffffff')
  // expanding frame + image
  s += R(108, 36, 384, 312, 'none', 26, 1, 'stroke="#2dd4bf" stroke-opacity=".35" stroke-width="1.5"')
  let inner = photo(ctx, 118, 46, 364, 300, 'factory', undefined, 0)
  inner += R(118, 46, 364, 300, 'url(#gFadeB)') + R(118, 46, 364, 110, 'url(#gFadeT)')
  inner += eyebrow(146, 242, C.mint, 26)
  inner += R(146, 258, 214, 18, '#ffffff', 5) + R(146, 286, 154, 18, '#ffffff', 5)
  inner += R(146, 318, 112, 5, C.slate300, 2.5, 0.85)
  s += `<g filter="url(#lift)">${ctx.clip(118, 46, 364, 300, 24, inner)}</g>`
  s += Cc(452, 80, 16, '#ffffff', 0.18, 'stroke="#ffffff" stroke-opacity=".35"') + icon('arrowUpRight', 452, 80, 14, '#ffffff', 2.2)
  s += R(226, 360, 148, 24, '#ffffff', 12, 0.1, 'stroke="#ffffff" stroke-opacity=".22"') + icon('rotate', 246, 372, 12, C.mint, 2.2) + R(258, 369, 96, 5, '#ffffff', 2.5, 0.82)
  return { bg: '#071322', body: s }
}

const quote: ArtFn = (ctx) => {
  let s = ''
  s += Cc(96, 90, 96, 'url(#rTeal)') + Cc(514, 318, 104, 'url(#rSky)')
  s += Cc(518, 72, 44, 'none', 1, 'stroke="#0d9488" stroke-opacity=".14" stroke-width="2"')
  s += Cc(72, 310, 30, 'none', 1, 'stroke="#0ea5e9" stroke-opacity=".18" stroke-width="2"')
  s += TextCentered(300, 132, 130, C.teal, '“', 800, 'opacity=".2"')
  s += linesCentered(300, 116, [420, 400, 340, 200], { gap: 12, h: 16, fill: C.navy })
  s += R(288, 232, 24, 4, C.teal, 2)
  s += avatar(ctx, 300, 264, 22, 'teal')
  s += R(262, 296, 76, 7, C.navy, 3.5) + R(278, 310, 44, 5, C.slate400, 2.5)
  s += stars(266, 334, { n: 5, size: 5.5, gap: 15 })
  return { bg: '#eef6f6', body: s }
}

const quoteParallax: ArtFn = (ctx) => {
  let s = R(0, 0, 600, 400, '#0b1a2e')
  s += gridLines(0, 0, 600, 400, 26, '#ffffff', 0.04) + Cc(530, 70, 160, 'url(#rAmber)') + Cc(60, 360, 160, 'url(#rTeal)')
  s += R(48, 26, 320, 332, 'none', 26, 1, 'stroke="#ffffff" stroke-opacity=".16" stroke-width="1.5"')
  let img = photo(ctx, 32, 42, 320, 322, 'port', undefined, 0) + R(32, 42, 320, 322, '#0b1a2e', 0, 0.16)
  img += R(32, 42, 320, 100, 'url(#gFadeT)')
  s += `<g filter="url(#lift)">${ctx.clip(32, 42, 320, 322, 24, img)}</g>`
  s += pill(52, 60, 104, 26, '#0b1a2e', 0.5, 'rgba(255,255,255,.3)') + icon('globe', 68, 73, 13, C.mint) + R(80, 70, 62, 6, '#ffffff', 3, 0.85)
  // glass quote card
  s += `<g filter="url(#lift)">${R(236, 96, 330, 214, '#ffffff', 22, 0.1, 'stroke="#ffffff" stroke-opacity=".26" stroke-width="1.2"')}</g>`
  s += R(238, 98, 326, 70, '#ffffff', 20, 0.04)
  s += T(260, 172, 96, C.mint, '“', 800, 'opacity=".92"')
  s += R(264, 180, 244, 11, '#ffffff', 5, 0.92) + R(264, 200, 220, 11, '#ffffff', 5, 0.88) + R(264, 220, 152, 11, '#ffffff', 5, 0.82)
  s += Ln(264, 250, 538, 250, '#ffffff', 1, 0.18)
  s += avatar(ctx, 286, 278, 18, 'amber')
  s += R(314, 266, 96, 8, '#ffffff', 4, 0.92) + R(314, 282, 64, 5, C.slate400, 2.5, 0.9)
  s += stars(452, 262, { n: 5, size: 5, gap: 14 })
  s += R(452, 282, 62, 18, '#ffffff', 9, 0.12, 'stroke="#ffffff" stroke-opacity=".28"') + R(464, 288, 38, 5, C.mint, 2.5, 0.9)
  s += Cc(236, 302, 8, C.amber) + Cc(236, 302, 13, 'none', 1, 'stroke="#fbbf24" stroke-opacity=".35" stroke-width="2"')
  return { bg: '#0b1a2e', body: s }
}

const flipCards: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 36, C.teal, 54) + R(200, 50, 200, 15, C.navy, 5)
  type Front = { x: number; ico: string; bg: string; t1: number; t2: number }
  const fronts: Front[] = [
    { x: 36, ico: 'layers', bg: 'url(#gSky)', t1: 98, t2: 68 },
    { x: 396, ico: 'globe', bg: 'url(#gAmber)', t1: 90, t2: 74 },
  ]
  fronts.forEach((f, idx) => {
    const { x } = f
    const y = 110
    s += `<g filter="url(#liftSm)">${R(x, y, 168, 236, '#ffffff', 18, 1, `stroke="${C.slate200}"`)}</g>`
    s += iconBadge(x + 35, y + 35, 17, f.ico, { bg: f.bg, size: 17 })
    s += R(x + 22, y + 68, f.t1, 10, C.navy, 5) + R(x + 22, y + 86, f.t2, 10, C.navy, 5)
    s += lines(x + 22, y + 112, [122, 108, 86], { gap: 9, h: 5, fill: C.slate300 })
    s += R(x + 22, y + 182, 80, 26, '#ffffff', 13, 1, `stroke="${C.slate200}"`) + R(x + 36, y + 192, 36, 5, C.navy, 2.5, 0.85)
    s += Cc(x + 136, y + 204, 13, C.slate100) + icon('arrow', x + 136, y + 204, 13, C.teal, 2.2)
    if (idx === 1) s += Cc(x + 20, y + 20, 5, C.amber) + R(x + 30, y + 17, 34, 5, C.amber, 2.5, 0.85)
  })
  // flipped middle card (back side)
  s += `<g filter="url(#lift)">${R(222, 102, 152, 250, C.navy, 18)}</g>`
  s += `<g filter="url(#liftSm)">${R(228, 102, 146, 250, 'url(#gTeal)', 18)}</g>`
  s += ctx.clip(228, 102, 146, 250, 18, Cc(360, 120, 80, '#ffffff', 0.14) + Cc(236, 340, 70, '#ffffff', 0.1))
  s += R(231, 110, 4, 234, '#ffffff', 2, 0.25)
  s += Cc(301, 142, 19, '#ffffff') + icon('rotate', 301, 142, 18, C.teal, 2.2)
  s += R(254, 176, 94, 11, '#ffffff', 5, 0.95) + R(266, 195, 70, 6, '#ffffff', 3, 0.62)
  ;[232, 260, 288].forEach((y, i) => {
    s += Cc(267, y, 9, '#ffffff', 0.22) + icon('check', 267, y, 11, '#ffffff', 2.6) + R(283, y - 3.5, [72, 84, 62][i], 7, '#ffffff', 3.5, 0.9)
  })
  s += R(254, 316, 94, 26, '#ffffff', 13, 0.16, 'stroke="#ffffff" stroke-opacity=".45"') + R(274, 326, 42, 5, '#ffffff', 2.5, 0.92) + icon('arrow', 334, 329, 12, '#ffffff', 2.2)
  s += `<g filter="url(#liftSm)">${Cc(380, 116, 16, '#ffffff')}</g>` + icon('rotate', 380, 116, 15, C.teal, 2.2)
  s += R(252, 370, 96, 5, C.slate300, 2.5)
  return { bg: '#f5f8fa', body: s }
}

const spotlightCards: ArtFn = (ctx) => {
  let s = R(0, 0, 600, 400, '#0b1a2e')
  s += gridLines(0, 0, 600, 400, 26, '#ffffff', 0.04) + Cc(300, 220, 260, 'url(#rTeal)')
  s += eyebrowCentered(300, 38, C.mint, 56) + R(190, 54, 220, 16, '#ffffff', 5) + R(235, 80, 130, 5, C.slate400, 2.5, 0.7)
  const icons = ['sparkle', 'shield', 'globe', 'bolt']
  const xs = [30, 168, 306, 444]
  xs.forEach((x, i) => {
    const y = 112
    const w = 126
    const h = 238
    const highlight = i === 1
    s += R(x, y, w, h, highlight ? '#0f2c40' : '#0f2238', 18, 1, `stroke="${highlight ? '#2dd4bf' : 'rgba(255,255,255,.10)'}" stroke-opacity="${highlight ? 0.65 : 1}" stroke-width="${highlight ? 1.6 : 1}"`)
    if (highlight) {
      s += ctx.clip(x, y, w, h, 18, Cc(x + 92, y + 72, 112, 'url(#rTeal)') + Cc(x + 92, y + 72, 34, '#2dd4bf', 0.22))
    } else if (i === 2) {
      s += ctx.clip(x, y, w, h, 18, Cc(x + 34, y + 170, 86, 'url(#rSky)'))
    }
    if (highlight) {
      s += Cc(x + 30, y + 34, 17, '#ffffff') + icon(icons[i], x + 30, y + 34, 17, C.teal, 2.3)
    } else {
      s += Cc(x + 30, y + 34, 17, '#ffffff', 0.08, 'stroke="#ffffff" stroke-opacity=".16"') + icon(icons[i], x + 30, y + 34, 16, i === 2 ? C.skySoft : C.mint, 2.2)
    }
    s += R(x + 18, y + 68, 92, 9, '#ffffff', 4.5, highlight ? 0.98 : 0.88) + R(x + 18, y + 86, 64, 9, '#ffffff', 4.5, highlight ? 0.88 : 0.7)
    s += lines(x + 18, y + 116, [90, 84, 62], { gap: 9, h: 5, fill: C.slate400, o: 0.8 })
    s += R(x + 18, y + 198, 48, 6, highlight ? C.mint : C.slate400, 3, highlight ? 0.95 : 0.9)
    s += Cc(x + w - 22, y + 24, 12, '#ffffff', 0.08, 'stroke="#ffffff" stroke-opacity=".16"') + icon('arrowUpRight', x + w - 22, y + 24, 12, '#ffffff', 2, 0.8)
    if (highlight) {
      s += `<g transform="translate(${x + 88} ${y + 69})">${P('M0 0 L0 18 L5 13 L9 21 L12.5 19.3 L8.5 11.5 L15.5 11.5 Z', '#ffffff', C.navy, 1.6)}</g>`
      s += Cc(x + 92, y + 72, 5, C.mint, 0.85)
    }
  })
  return { bg: '#0b1a2e', body: s }
}

export const contentStoryArt: Record<string, ArtFn> = {
  'radial-process': radialProcess,
  'before-after': beforeAfter,
  'feature-tabs': featureTabs,
  'vertical-tabs': verticalTabs,
  'scroll-reveal': scrollReveal,
  'sticky-scroll': stickyScroll,
  'scroll-highlight-text': scrollHighlightText,
  'reveal-image': revealImage,
  quote,
  'quote-parallax': quoteParallax,
  'flip-cards': flipCards,
  'spotlight-cards': spotlightCards,
}
