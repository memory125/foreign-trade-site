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
  R,
  T,
  TextCentered,
} from '../preview-kit'
import type { ArtFn } from './types'

const content: ArtFn = (ctx) => {
  let s = ''
  s += Ln(84, 48, 84, 354, C.slate200, 2)
  ;[76, 148, 244, 316].forEach((y, i) => {
    s += Cc(84, y, 5, i === 0 ? C.teal : '#ffffff', 1, `stroke="${i === 0 ? C.teal : C.slate300}" stroke-width="2"`)
  })
  s += eyebrow(108, 50, C.teal, 28)
  s += R(108, 70, 318, 18, C.navy, 5) + R(108, 96, 218, 18, C.navy, 5)
  s += avatar(ctx, 117, 136, 10, 'teal')
  s += R(134, 131, 68, 6, C.navy, 3, 0.85) + Cc(212, 134, 2.5, C.slate300) + R(222, 131, 48, 6, C.slate300, 3)
  s += Ln(108, 154, 492, 154, C.slate200, 1.2)
  s += lines(108, 168, [384, 360, 372, 248], { gap: 9, h: 5, fill: C.slate300 })
  s += R(108, 228, 384, 52, '#eef8f6', 12) + R(108, 228, 5, 52, C.teal, 2.5)
  s += lines(128, 242, [300, 236], { gap: 10, h: 6, fill: C.slate600, o: 0.65 })
  s += R(108, 298, 112, 10, C.navy, 5)
  s += Cc(114, 326, 3.5, C.teal) + R(126, 322, 260, 6, C.slate300, 3)
  s += Cc(114, 346, 3.5, C.teal) + R(126, 342, 220, 6, C.slate300, 3)
  return s
}

const mediaText: ArtFn = (ctx) => {
  let s = ''
  // Row 1 — image left (circle), text right
  s += `<g filter="url(#liftSm)">${photo(ctx, 44, 34, 148, 148, 'roll', 'mint', 74)}</g>`
  s += eyebrow(226, 54, C.teal, 28)
  s += R(226, 72, 252, 17, C.navy, 5) + R(226, 96, 186, 17, C.navy, 5)
  s += lines(226, 132, [304, 284, 214], { gap: 9, h: 5, fill: C.slate300 })
  ;[196, 220].forEach((y, i) => {
    s += iconBadge(238, y + 7, 10, 'check', { bg: '#e6f7f5', fg: C.teal, size: 11 })
    s += R(256, y + 4, i === 0 ? 126 : 150, 6, C.slate600, 3, 0.65)
  })
  // Row 2 — dark panel, text left, arch image right
  s += R(28, 204, 544, 170, 'url(#gNavy)', 22)
  s += ctx.clip(28, 204, 544, 170, 22, gridLines(28, 204, 544, 170, 24, '#fff', 0.05) + Cc(130, 330, 130, 'url(#rTeal)'))
  s += eyebrow(54, 232, C.mint, 26)
  s += R(54, 250, 178, 15, '#ffffff', 5) + R(54, 272, 132, 15, '#ffffff', 5)
  s += lines(54, 304, [154, 130], { gap: 9, h: 5, fill: C.slate400, o: 0.8 })
  s += R(54, 338, 54, 6, C.mint, 3)
  s += `<g filter="url(#liftSm)">${photo(ctx, 418, 222, 128, 138, 'crate', undefined, 64)}</g>`
  return s
}

const featureSplit: ArtFn = (ctx) => {
  let s = ''
  // right visual (drawn first)
  s += R(304, 38, 266, 324, '#e8f4f4', 24)
  s += ctx.clip(304, 38, 266, 324, 24, Cc(540, 70, 120, 'url(#rTeal)') + gridLines(304, 38, 266, 324, 22, C.teal, 0.06))
  s += `<g filter="url(#lift)">${photo(ctx, 330, 62, 214, 198, 'machine', undefined, 18)}</g>`
  s += `<g filter="url(#liftSm)">${R(296, 250, 186, 78, '#ffffff', 16)}</g>`
  s += iconBadge(324, 289, 16, 'shield', { bg: 'url(#gTeal)', size: 16 })
  s += R(350, 274, 92, 8, C.navy, 4) + R(350, 290, 70, 5, C.slate300, 2.5) + R(350, 302, 48, 5, C.slate300, 2.5)
  s += Cc(548, 62, 20, 'url(#gTeal)') + icon('shield', 548, 62, 19, '#ffffff', 2.2)
  // left copy
  s += eyebrow(38, 60, C.teal, 28)
  s += R(38, 82, 212, 20, C.navy, 6) + R(38, 110, 172, 20, C.navy, 6) + R(38, 138, 116, 20, 'url(#gTeal)', 6)
  s += lines(38, 180, [220, 204, 164], { gap: 10, h: 5, fill: C.slate300 })
  ;[240, 272, 304].forEach((y, i) => {
    s += iconBadge(50, y + 7, 11, 'check', { bg: '#e6f7f5', fg: C.teal, size: 12 })
    s += R(70, y + 4, [156, 136, 168][i], 6, C.slate600, 3, 0.7)
  })
  s += button(38, 332, 108, 30, 'primary')
  return s
}

const features: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 38, C.teal, 56)
  s += R(190, 52, 220, 16, C.navy, 5) + R(235, 78, 130, 5, C.slate300, 2.5)
  const bgs = ['url(#gTeal)', 'url(#gSky)', 'url(#gWarm)', 'url(#gViolet)', 'url(#gGross)', 'url(#gAmber)']
  const icons = ['globe', 'shield', 'truck', 'sliders', 'layers', 'sparkle']
  for (let i = 0; i < 6; i++) {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = 36 + col * 180
    const y = 106 + row * 124
    s += card(x, y, 168, 112, { rx: 16 })
    s += iconBadge(x + 32, y + 32, 16, icons[i], { bg: bgs[i], size: 16 })
    s += R(x + 58, y + 26, 70, 8, C.navy, 4)
    s += R(x + 20, y + 62, 124, 5, C.slate300, 2.5) + R(x + 20, y + 76, 94, 5, C.slate300, 2.5)
    s += R(x + 20, y + 94, 38, 5, C.teal, 2.5)
  }
  return s
}

const bento: ArtFn = (ctx) => {
  let s = ''
  // Tile A — large dark tile
  s += `<g filter="url(#lift)">${R(32, 32, 262, 336, 'url(#gNavy)', 22)}</g>`
  s += ctx.clip(32, 32, 262, 336, 22, gridLines(32, 32, 262, 336, 24, '#fff', 0.06) + Cc(240, 86, 118, 'url(#rTeal)'))
  s += eyebrow(54, 66, C.mint, 26)
  s += R(54, 86, 172, 17, '#ffffff', 5) + R(54, 112, 128, 17, '#ffffff', 5)
  s += T(54, 214, 48, '#ffffff', '40+', 800)
  s += R(158, 186, 86, 8, '#ffffff', 4, 0.85) + R(158, 204, 64, 6, C.slate400, 3, 0.8)
  s += R(54, 242, 208, 1.5, '#ffffff', 0, 0.16)
  const bars = [34, 50, 42, 66, 56, 84]
  bars.forEach((h, i) => {
    const fill = i === bars.length - 1 ? 'url(#gMint)' : '#ffffff'
    s += R(58 + i * 36, 328 - h, 20, h, fill, 5, i === bars.length - 1 ? 1 : 0.16)
  })
  s += R(54, 334, 208, 1.5, '#ffffff', 0, 0.16)
  // Tile B — photo tile
  s += `<g filter="url(#liftSm)">${photo(ctx, 306, 32, 262, 160, 'port', undefined, 20)}</g>`
  s += R(324, 46, 108, 26, '#0b1a2e', 13, 0.45, 'stroke="#ffffff" stroke-opacity=".3"')
  s += Cc(340, 59, 4, C.mint) + R(350, 56, 66, 6, '#ffffff', 3, 0.9)
  s += Cc(542, 168, 15, '#ffffff', 0.92) + icon('arrowUpRight', 542, 168, 14, C.navy, 2.2)
  // Tile C — metric card
  s += card(306, 204, 125, 164, { rx: 18 })
  s += iconBadge(332, 234, 15, 'shield', { bg: 'url(#gTeal)', size: 15 })
  s += T(322, 288, 30, C.navy, '98%', 800)
  s += R(322, 304, 82, 7, C.slate400, 3.5, 0.75) + R(322, 320, 58, 5, C.slate300, 2.5) + R(322, 336, 42, 5, C.teal, 2.5)
  // Tile D — gradient tile
  s += R(443, 204, 125, 164, 'url(#gTeal)', 18)
  s += ctx.clip(443, 204, 125, 164, 18, Cc(560, 224, 52, '#ffffff', 0.14) + Cc(456, 352, 44, '#ffffff', 0.1))
  s += icon('sparkle', 467, 230, 20, '#ffffff', 2.2)
  s += R(461, 262, 74, 16, '#ffffff', 5, 0.95) + R(461, 286, 54, 16, '#ffffff', 5, 0.65)
  s += R(461, 322, 58, 24, '#ffffff', 12, 0.2, 'stroke="#ffffff" stroke-opacity=".45"') + icon('arrow', 480, 334, 13, '#ffffff', 2.2) + R(492, 331, 16, 5, '#ffffff', 2.5, 0.9)
  return s
}

const stats: ArtFn = (ctx) => {
  let s = ''
  s += ctx.clip(0, 0, 600, 400, 0, gridLines(0, 0, 600, 400, 26, '#fff', 0.05) + Cc(540, 50, 200, 'url(#rTeal)') + Cc(60, 360, 180, 'url(#rSky)'))
  const items = [
    { num: '40+', icon: 'globe', accent: C.mint },
    { num: '120+', icon: 'layers', accent: C.skySoft },
    { num: '98.6%', icon: 'shield', accent: C.amberSoft },
    { num: '24/7', icon: 'clock', accent: C.mint },
  ]
  items.forEach((it, i) => {
    const cx = 78 + i * 148
    s += Cc(cx, 108, 18, '#ffffff', 0.08, 'stroke="#ffffff" stroke-opacity=".18"') + icon(it.icon, cx, 108, 17, it.accent, 2.2)
    s += TextCentered(cx, 196, i === 2 ? 38 : 42, '#ffffff', it.num, 800)
    s += R(cx - 18, 212, 36, 4, it.accent, 2)
    s += R(cx - 48, 234, 96, 7, '#ffffff', 3.5, 0.72) + R(cx - 34, 250, 68, 5, C.slate400, 2.5, 0.8)
    if (i > 0) s += Ln(4 + i * 148, 86, 4 + i * 148, 266, '#ffffff', 1, 0.12)
  })
  const pts: Array<[number, number]> = []
  for (let i = 0; i <= 12; i++) pts.push([46 + i * 42, 330 - i * 3 - Math.sin(i * 1.1) * 10])
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  s += P(`${line} L550 352 L46 352 Z`, 'url(#rTeal)', null, 0, 0.45)
  s += P(line, 'none', C.mint, 2.2, 0.9)
  s += Cc(pts[pts.length - 1][0], pts[pts.length - 1][1], 5, '#ffffff') + Cc(pts[pts.length - 1][0], pts[pts.length - 1][1], 9, C.mint, 0.25)
  return { bg: '#0b1a2e', body: s }
}

const counters: ArtFn = () => {
  let s = eyebrowCentered(300, 44, C.teal, 56)
  s += R(190, 60, 220, 16, C.navy, 5) + R(235, 86, 130, 5, C.slate300, 2.5)
  const items = [
    { num: '40+', icon: 'globe', bg: 'url(#gTeal)', accent: C.teal },
    { num: '120+', icon: 'layers', bg: 'url(#gSky)', accent: C.sky },
    { num: '98%', icon: 'shield', bg: 'url(#gAmber)', accent: C.amber },
    { num: '24/7', icon: 'clock', bg: 'url(#gViolet)', accent: C.violet },
  ]
  items.forEach((it, i) => {
    const cx = 105 + i * 130
    s += iconBadge(cx, 136, 18, it.icon, { bg: it.bg, size: 17 })
    s += TextCentered(cx, 202, 40, C.navy, it.num, 800)
    s += R(cx - 20, 216, 40, 4, it.accent, 2)
    s += R(cx - 44, 238, 88, 7, C.slate600, 3.5, 0.85) + R(cx - 30, 252, 60, 5, C.slate300, 2.5)
    if (i > 0) s += Ln(40 + i * 130, 118, 40 + i * 130, 262, C.slate200, 1.2)
  })
  s += R(210, 304, 180, 6, C.slate200, 3) + R(254, 322, 92, 5, C.slate300, 2.5)
  return { bg: '#f8fafc', body: s }
}

const timeline: ArtFn = () => {
  let s = eyebrowCentered(300, 40, C.teal, 56)
  s += R(196, 54, 208, 15, C.navy, 5) + R(232, 78, 136, 5, C.slate300, 2.5)
  const nodes = [106, 236, 366, 496]
  s += Ln(64, 204, 536, 204, C.slate200, 3) + Ln(64, 204, 366, 204, C.tealBright, 3)
  nodes.forEach((nx, i) => {
    const above = i % 2 === 0
    const cy = above ? 96 : 230
    const stemA = above ? cy + 82 : 204
    const stemB = above ? 204 : cy
    s += Ln(nx, stemA, nx, stemB, C.slate200, 2)
    s += `<g filter="url(#liftSm)">${R(nx - 62, cy, 124, 82, '#ffffff', 14, 1, `stroke="${C.slate200}"`)}</g>`
    s += R(nx - 50, cy + 12, 30, 16, i < 2 ? '#e6f7f5' : C.slate100, 8) + T(nx - 35, cy + 24, 9, i < 2 ? C.teal : C.slate500, `0${i + 1}`, 800, 'text-anchor="middle"')
    s += R(nx - 50, cy + 40, 74, 8, C.navy, 4)
    s += R(nx - 50, cy + 56, 92, 5, C.slate300, 2.5) + R(nx - 50, cy + 66, 62, 5, C.slate300, 2.5)
  })
  nodes.forEach((nx, i) => {
    const done = i < 2
    s += Cc(nx, 204, 11, done ? C.white : '#ffffff', 1, `stroke="${done ? C.teal : C.slate300}" stroke-width="3"`)
    s += Cc(nx, 204, done ? 5 : 3.5, done ? C.teal : C.slate300)
  })
  return s
}

const timelineVertical: ArtFn = () => {
  let s = eyebrowCentered(300, 34, C.teal, 54)
  s += R(206, 48, 188, 14, C.navy, 5)
  s += Ln(300, 86, 300, 384, C.slate200, 3) + Ln(300, 86, 300, 350, C.tealBright, 3)
  const stages = [
    { y: 122, year: '2012' },
    { y: 200, year: '2016' },
    { y: 278, year: '2020' },
    { y: 350, year: '2025' },
  ]
  stages.forEach((st, i) => {
    const right = i % 2 === 0
    const x = right ? 328 : 42
    const w = 230
    const y = st.y - 30
    s += Ln(right ? 300 : 272, st.y, right ? 328 : 258, st.y, C.slate200, 2)
    s += `<g filter="url(#liftSm)">${R(x, y, w, 60, '#ffffff', 14, 1, `stroke="${C.slate200}"`)}</g>`
    s += R(x + 14, y + 11, 50, 17, i === 3 ? C.slate100 : '#e6f7f5', 8.5) + T(x + 39, y + 23, 9.5, i === 3 ? C.slate600 : C.teal, st.year, 800, 'text-anchor="middle"')
    s += R(x + 74, y + 16, 118, 8, C.navy, 4)
    s += R(x + 16, y + 39, 150, 5, C.slate300, 2.5) + R(x + 16, y + 49, 96, 5, C.slate300, 2.5)
    s += Cc(300, st.y, 11, '#ffffff', 1, `stroke="${i < 3 ? C.teal : C.slate300}" stroke-width="3"`) + Cc(300, st.y, 4.5, i < 3 ? C.teal : C.slate300)
  })
  return s
}

const horizontalTimeline: ArtFn = () => {
  let s = eyebrowCentered(300, 34, C.teal, 54)
  s += R(208, 48, 184, 14, C.navy, 5) + R(238, 70, 124, 5, C.slate300, 2.5)
  const railY = 204
  s += Ln(44, railY, 556, railY, C.slate200, 3) + Ln(44, railY, 360, railY, C.tealBright, 3)
  const items = [
    { nx: 98, year: '2016', above: true, icon: 'cube' },
    { nx: 233, year: '2018', above: false, icon: 'truck' },
    { nx: 367, year: '2020', above: true, icon: 'globe' },
    { nx: 501, year: '2025', above: false, icon: 'award' },
  ]
  items.forEach((it, i) => {
    const cw = 132
    const cy = it.above ? 106 : 228
    const edge = it.above ? cy + 74 : cy
    s += Ln(it.nx, edge, it.nx, railY, C.slate200, 2)
    s += `<g filter="url(#liftSm)">${R(it.nx - cw / 2, cy, cw, 74, '#ffffff', 14, 1, `stroke="${C.slate200}"`)}</g>`
    s += iconBadge(it.nx - cw / 2 + 26, cy + 24, 13, it.icon, { bg: i === 2 ? 'url(#gTeal)' : i === 3 ? 'url(#gWarm)' : i === 1 ? 'url(#gSky)' : 'url(#gViolet)', size: 13 })
    s += R(it.nx - cw / 2 + 46, cy + 20, 62, 8, C.navy, 4)
    s += R(it.nx - cw / 2 + 16, cy + 46, 100, 5, C.slate300, 2.5) + R(it.nx - cw / 2 + 16, cy + 57, 72, 5, C.slate300, 2.5)
    if (it.above) {
      s += TextCentered(it.nx, 238, 21, i < 3 ? C.teal : C.navy, it.year, 800)
      s += R(it.nx - 16, 248, 32, 4, i < 3 ? C.mint : C.slate300, 2)
    } else {
      s += TextCentered(it.nx, 192, 21, i < 3 ? C.teal : C.navy, it.year, 800)
      s += R(it.nx - 16, 178, 32, 4, i < 3 ? C.mint : C.slate300, 2)
    }
    s += Cc(it.nx, railY, 10, '#ffffff', 1, `stroke="${i < 3 ? C.teal : C.slate300}" stroke-width="3"`) + Cc(it.nx, railY, 4, i < 3 ? C.teal : C.slate300)
  })
  s += R(250, 352, 100, 5, C.slate200, 2.5) + R(250, 352, 46, 5, 'url(#gTeal)', 2.5)
  return s
}

const steps: ArtFn = () => {
  let s = eyebrowCentered(300, 34, C.teal, 54)
  s += R(206, 48, 188, 15, C.navy, 5) + R(240, 72, 120, 5, C.slate300, 2.5)
  s += Ln(96, 164, 504, 164, C.slate200, 3) + Ln(96, 164, 368, 164, C.tealBright, 3)
  const xs = [34, 170, 306, 442]
  const icons = ['search', 'sliders', 'shield', 'truck']
  xs.forEach((x, i) => {
    const cx = x + 62
    s += `<g filter="url(#liftSm)">${R(x, 164, 124, 190, '#ffffff', 18, 1, `stroke="${C.slate200}"`)}</g>`
    s += R(cx - 34, 208, 68, 9, C.navy, 4.5)
    s += linesCentered(cx, 232, [84, 64, 44], { gap: 8, h: 5, fill: C.slate300 })
    s += Cc(cx, 314, 16, i < 2 ? '#e6f7f5' : C.slate100) + icon(icons[i], cx, 314, 15, i < 2 ? C.teal : C.slate500, 2.2)
    if (i < 2) s += Cc(cx, 164, 22, 'url(#gTeal)', 1, 'stroke="#f4f7fa" stroke-width="4"')
    else if (i === 2) s += Cc(cx, 164, 22, '#ffffff', 1, `stroke="${C.teal}" stroke-width="3.5"`)
    else s += Cc(cx, 164, 22, '#ffffff', 1, `stroke="${C.slate300}" stroke-width="3"`)
    s += TextCentered(cx, 170, 14, i < 2 ? '#ffffff' : i === 2 ? C.teal : C.slate500, `0${i + 1}`, 800)
  })
  return s
}

const progress: ArtFn = () => {
  let s = eyebrow(36, 62, C.teal, 28)
  s += R(36, 82, 140, 16, C.navy, 5) + R(36, 104, 108, 16, C.navy, 5)
  s += lines(36, 136, [140, 120, 88], { gap: 10, h: 5, fill: C.slate300 })
  s += T(36, 256, 46, 'url(#gTeal)', '98%', 800)
  s += R(36, 274, 112, 7, C.slate600, 3.5, 0.8) + R(36, 290, 82, 5, C.slate300, 2.5)
  s += R(36, 322, 62, 20, '#e6f7f5', 10) + Cc(48, 332, 3, C.teal) + R(56, 329, 32, 5, C.teal, 2.5, 0.85)
  const rows = [
    { pct: 92, fill: '#0ea5e9', label: 96 },
    { pct: 84, fill: '#14b8a6', label: 114 },
    { pct: 76, fill: '#f59e0b', label: 86 },
    { pct: 98, fill: '#10b981', label: 104 },
    { pct: 68, fill: '#818cf8', label: 78 },
  ]
  rows.forEach((row, i) => {
    const y = 62 + i * 60
    s += R(222, y, row.label, 7, C.slate600, 3.5, 0.85)
    s += T(562, y + 8, 14, C.navy, `${row.pct}%`, 700, 'text-anchor="end"')
    s += R(222, y + 20, 340, 9, C.slate200, 4.5)
    const fw = (340 * row.pct) / 100
    s += R(222, y + 20, fw, 9, row.fill, 4.5)
    s += Cc(222 + fw, y + 24.5, 6.5, '#ffffff', 1, `stroke="${row.fill}" stroke-width="3"`)
  })
  return { bg: '#ffffff', body: s }
}

export const contentCoreArt: Record<string, ArtFn> = {
  content,
  'media-text': mediaText,
  'feature-split': featureSplit,
  features,
  bento,
  stats,
  counters,
  timeline,
  'timeline-vertical': timelineVertical,
  'horizontal-timeline': horizontalTimeline,
  steps,
  progress,
}
