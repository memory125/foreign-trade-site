import {
  avatar,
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
  linesCentered,
  Ln,
  P,
  photo,
  photoShade,
  pill,
  R,
  stars,
  T,
  TextCentered,
} from '../preview-kit'
import type { ArtFn } from './types'

const cta: ArtFn = (ctx) => {
  let s = Cc(300, 44, 120, 'url(#rTeal)')
  s += `<g filter="url(#lift)">${R(34, 56, 532, 288, 'url(#gNavy)', 26)}</g>`
  s += ctx.clip(
    34,
    56,
    532,
    288,
    26,
    gridLines(34, 56, 532, 288, 26, '#fff', 0.05) +
      Cc(540, 76, 150, 'url(#rTeal)') +
      Cc(56, 350, 130, 'url(#rAmber)') +
      Cc(74, 90, 38, 'none', 1, 'stroke="#ffffff" stroke-opacity=".1" stroke-width="2"') +
      Cc(530, 320, 54, 'none', 1, 'stroke="#ffffff" stroke-opacity=".1" stroke-width="2"') +
      Cc(548, 268, 26, 'none', 1, 'stroke="#2dd4bf" stroke-opacity=".35" stroke-width="2"'),
  )
  s += eyebrowCentered(300, 100, C.mint, 56)
  s += R(150, 124, 300, 22, '#ffffff', 7, 0.96) + R(192, 158, 216, 22, '#ffffff', 7, 0.96) + R(244, 192, 112, 22, 'url(#gMint)', 7)
  s += R(196, 232, 208, 6, C.slate400, 3, 0.8)
  s += button(208, 262, 96, 34, 'primary') + button(314, 262, 82, 34, 'ghost')
  // floating avatars + rating
  s += `<g filter="url(#liftSm)">${R(66, 74, 128, 36, '#ffffff', 18, 0.97)}</g>`
  s += avatar(ctx, 86, 92, 11, 'teal') + avatar(ctx, 102, 92, 11, 'amber') + avatar(ctx, 118, 92, 11, 'sky')
  s += R(136, 84, 44, 5, C.navy, 2.5, 0.8) + stars(136, 98, { n: 5, size: 3.2, gap: 7 })
  s += `<g filter="url(#liftSm)">${R(424, 290, 114, 36, '#ffffff', 18, 0.97)}</g>`
  s += iconBadge(446, 308, 11, 'shield', { bg: 'url(#gTeal)', size: 11 }) + R(464, 300, 56, 5, C.navy, 2.5, 0.82) + R(464, 311, 40, 5, C.teal, 2.5, 0.75)
  // corner sparkle
  s += icon('sparkle', 480, 106, 20, C.amberSoft, 2.2, 0.9) + icon('sparkle', 502, 128, 10, '#ffffff', 2, 0.5)
  return { bg: '#f4f7fa', body: s }
}

const ctaSplit: ArtFn = (ctx) => {
  let s = `<g filter="url(#lift)">${R(34, 46, 532, 308, '#0f2238', 26)}</g>`
  let inner = gridLines(34, 46, 532, 308, 26, '#fff', 0.05) + Cc(150, 80, 130, 'url(#rTeal)')
  inner += `<g transform="translate(328 46)">${photo(ctx, 0, 0, 238, 308, 'port', undefined, 0)}</g>`
  inner += R(328, 46, 238, 308, '#0b1a2e', 0, 0.12) + R(292, 46, 70, 308, 'url(#gFadeR)')
  inner += R(328, 46, 238, 96, 'url(#gFadeT)')
  s += ctx.clip(34, 46, 532, 308, 26, inner)
  s += R(34, 46, 532, 308, 'none', 26, 1, 'stroke="#ffffff" stroke-opacity=".1"')
  // left copy
  s += eyebrow(62, 92, C.mint, 26)
  s += R(62, 112, 220, 20, '#ffffff', 6, 0.96) + R(62, 140, 170, 20, '#ffffff', 6, 0.96) + R(62, 168, 106, 20, 'url(#gMint)', 6)
  s += lines(62, 208, [226, 198, 148], { gap: 10, h: 5, fill: C.slate400, o: 0.8 })
  s += button(62, 274, 106, 34, 'primary') + button(180, 274, 92, 34, 'ghost')
  s += R(62, 326, 40, 5, C.mint, 2.5, 0.8) + Cc(112, 328.5, 3, '#ffffff', 0.3) + Cc(124, 328.5, 3, '#ffffff', 0.3)
  // floating card on photo
  s += `<g filter="url(#liftSm)">${R(396, 214, 152, 94, '#ffffff', 18, 0.97)}</g>`
  s += iconBadge(420, 240, 14, 'chart', { bg: 'url(#gTeal)', size: 14 })
  s += R(442, 230, 76, 7, C.navy, 3.5, 0.88) + R(442, 244, 52, 5, C.slate300, 2.5)
  const bars = [10, 18, 14, 24, 20, 30]
  bars.forEach((h, i) => {
    s += R(410 + i * 20, 294 - h, 12, h, i === bars.length - 1 ? 'url(#gTeal)' : C.slate200, 4)
  })
  s += T(542, 286, 10, C.teal, '+64%', 800, 'text-anchor="end"')
  // top pill on photo
  s += pill(474, 62, 74, 24, '#0b1a2e', 0.5, 'rgba(255,255,255,.3)') + Cc(488, 74, 3.5, C.mint) + R(498, 71, 38, 6, '#ffffff', 3, 0.88)
  return { bg: '#f4f7fa', body: s }
}

const inquiryForm: ArtFn = () => {
  let s = ''
  // left copy
  s += eyebrow(34, 58, C.teal, 26)
  s += R(34, 78, 196, 18, C.navy, 6) + R(34, 104, 164, 18, C.navy, 6) + R(34, 130, 108, 18, 'url(#gTeal)', 6)
  s += lines(34, 170, [212, 190, 156], { gap: 10, h: 5, fill: C.slate300 })
  const info = [
    { icon: 'mail', label: 70, val: 112, color: C.teal, bg: '#e6f7f5' },
    { icon: 'phone', label: 58, val: 92, color: C.sky, bg: '#e0f2fe' },
    { icon: 'clock', label: 76, val: 104, color: C.amber, bg: '#fef3c7' },
  ]
  info.forEach((it, i) => {
    const y = 246 + i * 38
    s += Cc(48, y, 14, it.bg) + icon(it.icon, 48, y, 14, it.color, 2.2)
    s += R(72, y - 9, it.label, 5, C.slate400, 2.5, 0.85) + R(72, y - 1, it.val, 7, C.navy, 3.5, 0.85)
  })
  s += R(34, 362, 190, 5, C.slate200, 2.5) + R(34, 362, 84, 5, 'url(#gTeal)', 2.5)
  // form card
  s += `<g filter="url(#lift)">${R(278, 34, 288, 334, '#ffffff', 22, 1, `stroke=\"${C.slate200}\"`)}</g>`
  s += R(300, 54, 96, 10, C.navy, 5, 0.9) + R(300, 72, 138, 5, C.slate300, 2.5)
  const field = (x: number, y: number, w: number, label: number) =>
    R(x, y, w, 5, C.slate400, 2.5, 0.85) + R(x, y + 11, w, 30, '#f8fafc', 10, 1, `stroke=\"${C.slate200}\"`) + R(x + 12, y + 23, label, 6, C.slate300, 3, 0.9)
  s += field(300, 94, 120, 46) + field(430, 94, 114, 58)
  s += field(300, 148, 120, 64) + field(430, 148, 114, 42)
  s += R(444, 169, 8, 4, C.slate400, 2, 0.7) + P('M448 172 l4 4 4-4', 'none', C.slate400, 1.6, 0.8)
  // message
  s += R(300, 202, 52, 5, C.slate400, 2.5, 0.85) + R(300, 213, 244, 78, '#f8fafc', 10, 1, `stroke=\"${C.slate200}\"`)
  s += R(312, 225, 168, 5, C.slate300, 2.5, 0.9) + R(312, 237, 132, 5, C.slate300, 2.5, 0.9) + R(312, 249, 86, 5, C.slate300, 2.5, 0.9)
  s += R(300, 305, 244, 34, 'url(#gTeal)', 17) + R(366, 319, 72, 6, '#ffffff', 3, 0.94) + icon('send', 452, 322, 14, '#ffffff', 2.2)
  s += Cc(306, 351, 3, C.slate400) + R(314, 348, 168, 5, C.slate300, 2.5, 0.85)
  return { bg: '#f4f7fa', body: s }
}

const quoteWizard: ArtFn = () => {
  let s = eyebrowCentered(300, 32, C.teal, 54) + R(188, 46, 224, 15, C.navy, 5)
  // stepper
  const steps = [118, 218, 318, 418]
  s += Ln(steps[0], 96, steps[3], 96, C.slate200, 2.5) + Ln(steps[0], 96, steps[1], 96, C.tealBright, 2.5)
  steps.forEach((cx, i) => {
    const done = i === 0
    const active = i === 1
    s += Cc(cx, 96, done ? 12 : active ? 13 : 11, done ? 'url(#gTeal)' : active ? '#ffffff' : '#ffffff', 1, active ? `stroke=\"${C.teal}\" stroke-width=\"3\"` : done ? '' : `stroke=\"${C.slate300}\" stroke-width=\"2.5\"`)
    if (done) s += icon('check', cx, 96, 12, '#ffffff', 3)
    else if (active) s += Cc(cx, 96, 4, C.teal)
    else s += Cc(cx, 96, 3.5, C.slate300)
    s += R(cx - 24, 116, 48, 5, active ? C.navy : done ? C.teal : C.slate300, 2.5, active ? 0.9 : 0.85)
    s += R(cx - 18, 127, 36, 4, active ? C.teal : C.slate300, 2, 0.7)
  })
  // panel
  s += `<g filter="url(#liftSm)">${R(50, 148, 500, 222, '#ffffff', 22, 1, `stroke=\"${C.slate200}\"`)}</g>`
  s += R(74, 168, 50, 18, '#e6f7f5', 9) + T(99, 180.5, 7.5, C.teal, 'STEP 2/4', 800, 'text-anchor="middle" letter-spacing=".3"')
  s += R(74, 198, 208, 12, C.navy, 5, 0.92) + R(74, 218, 142, 5, C.slate300, 2.5)
  s += R(74, 234, 60, 5, C.teal, 2.5, 0.85) + Cc(142, 236.5, 2.5, C.slate300)
  // options 2x2
  const opts = [
    { x: 74, y: 252, ico: 'cube', label: 82, sub: 52, sel: true },
    { x: 280, y: 252, ico: 'layers', label: 70, sub: 60, sel: false },
    { x: 74, y: 308, ico: 'truck', label: 76, sub: 48, sel: false },
    { x: 280, y: 308, ico: 'shield', label: 64, sub: 54, sel: false },
  ]
  opts.forEach((o) => {
    s += R(o.x, o.y, 194, 46, o.sel ? '#eef9f7' : '#f8fafc', 13, 1, o.sel ? `stroke=\"${C.teal}\" stroke-width=\"2\"` : `stroke=\"${C.slate200}\"`)
    s += Cc(o.x + 24, o.y + 23, 12, o.sel ? 'url(#gTeal)' : '#ffffff', 1, o.sel ? '' : `stroke=\"${C.slate200}\"`) + icon(o.ico, o.x + 24, o.y + 23, 13, o.sel ? '#ffffff' : C.slate500, 2.2)
    s += R(o.x + 44, o.y + 13, o.label, 7, C.navy, 3.5, 0.88) + R(o.x + 44, o.y + 26, o.sub, 5, C.slate400, 2.5, 0.8)
    if (o.sel) s += Cc(o.x + 176, o.y + 23, 9, 'url(#gTeal)') + icon('check', o.x + 176, o.y + 23, 10, '#ffffff', 3.2)
    else s += Cc(o.x + 176, o.y + 23, 8, 'none', 1, `stroke=\"${C.slate300}\" stroke-width=\"1.5\"`)
  })
  // footer
  s += R(74, 382, 112, 4, C.slate200, 2) + R(74, 382, 50, 4, 'url(#gTeal)', 2)
  s += R(380, 372, 66, 22, '#ffffff', 11, 1, `stroke=\"${C.slate200}\"`) + chevron(396, 383, 'left', 4.5, C.navy, 2.2) + R(406, 380, 28, 5, C.slate500, 2.5, 0.85)
  s += R(456, 372, 94, 22, 'url(#gTeal)', 11) + R(474, 380, 46, 5, '#ffffff', 2.5, 0.94) + chevron(534, 383, 'right', 4.5, '#ffffff', 2.2)
  return { bg: '#f4f7fa', body: s }
}

const newsletter: ArtFn = (ctx) => {
  let s = ''
  s += Cc(96, 96, 110, 'url(#rTeal)') + Cc(520, 320, 110, 'url(#rAmber)')
  s += Cc(522, 88, 34, 'none', 1, 'stroke="#0d9488" stroke-opacity=".2" stroke-width="2" stroke-dasharray="4 7"')
  s += Cc(74, 318, 24, 'none', 1, 'stroke="#0ea5e9" stroke-opacity=".25" stroke-width="2"')
  // card
  s += `<g filter="url(#lift)">${R(96, 86, 408, 244, '#ffffff', 26, 1, `stroke=\"${C.slate200}\"`)}</g>`
  s += ctx.clip(96, 86, 408, 244, 26, R(96, 86, 408, 6, 'url(#gTeal)', 0) + Cc(470, 112, 90, 'url(#rTeal)') + Cc(120, 320, 80, 'url(#rSky)'))
  // floating mail badge
  s += `<g filter="url(#lift)">${Cc(300, 86, 30, '#ffffff')}</g>`
  s += Cc(300, 86, 23, 'url(#gTeal)') + icon('mail', 300, 86, 22, '#ffffff', 2.2)
  s += Cc(344, 70, 10, 'url(#gWarm)') + icon('sparkle', 344, 70, 10, '#0b1a2e', 2.4)
  // copy
  s += R(196, 136, 208, 18, C.navy, 6) + R(232, 162, 136, 18, C.navy, 6)
  s += R(210, 194, 180, 5, C.slate400, 2.5, 0.75) + R(236, 208, 128, 5, C.slate400, 2.5, 0.75)
  // input + button
  s += `<g filter="url(#liftSm)">${R(140, 234, 320, 44, '#f8fafc', 22, 1, `stroke=\"${C.slate200}\"`)}</g>`
  s += icon('mail', 164, 256, 14, C.slate400, 2.2) + R(182, 253, 92, 6, C.slate400, 3, 0.75)
  s += R(356, 240, 98, 32, 'url(#gTeal)', 16) + R(380, 252, 50, 6, '#ffffff', 3, 0.94)
  s += Cc(164, 302, 5, C.slate200) + icon('check', 164, 302, 7, C.teal, 3) + R(174, 299, 150, 5, C.slate400, 2.5, 0.75) + R(332, 299, 56, 5, C.teal, 2.5, 0.75)
  // subscribers strip
  s += avatar(ctx, 220, 356, 10, 'teal') + avatar(ctx, 236, 356, 10, 'amber') + avatar(ctx, 252, 356, 10, 'sky') + avatar(ctx, 268, 356, 10, 'violet')
  s += R(290, 350, 116, 6, C.slate500, 3, 0.78) + R(290, 361, 80, 5, C.slate300, 2.5, 0.85)
  s += stars(420, 355, { n: 5, size: 4, gap: 10 })
  return { bg: '#f4f7fa', body: s }
}

const contactActions: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 54) + R(190, 48, 220, 15, C.navy, 5)
  const cards = [
    { x: 34, ico: 'chat', title: 62, sub: [112, 88], label: 'Live chat', dark: false, accent: 'url(#gTeal)' },
    { x: 213, ico: 'mail', title: 58, sub: [120, 82], label: 'Email us', dark: true, accent: 'url(#gWarm)' },
    { x: 396, ico: 'phone', title: 66, sub: [104, 94], label: 'Call sales', dark: false, accent: 'url(#gSky)' },
  ]
  cards.forEach((c, i) => {
    const y = c.dark ? 84 : 96
    const h = c.dark ? 276 : 256
    const w = 170
    if (c.dark) {
      s += `<g filter="url(#lift)">${R(c.x, y, w, h, 'url(#gNavy)', 20)}</g>`
      s += ctx.clip(c.x, y, w, h, 20, gridLines(c.x, y, w, h, 22, '#fff', 0.05) + Cc(c.x + 140, y + 40, 86, 'url(#rTeal)'))
    } else {
      s += `<g filter="url(#liftSm)">${R(c.x, y, w, h, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)}</g>`
    }
    s += iconBadge(c.x + 38, y + 40, 19, c.ico, { bg: c.accent, size: 18, ring: c.dark })
    s += R(c.x + 22, y + 80, c.title, 10, c.dark ? '#ffffff' : C.navy, 5, 0.94)
    s += R(c.x + 22, y + 104, c.sub[0], 5, c.dark ? C.slate400 : C.slate400, 2.5, c.dark ? 0.85 : 1) + R(c.x + 22, y + 118, c.sub[1], 5, c.dark ? C.slate400 : C.slate300, 2.5, 0.9)
    s += Ln(c.x + 22, y + 148, c.x + w - 22, y + 148, c.dark ? '#ffffff' : C.slate200, 1, c.dark ? 0.16 : 1)
    // status row
    s += Cc(c.x + 28, y + 172, 4, c.dark ? C.mint : C.green) + R(c.x + 40, y + 169, i === 1 ? 92 : 78, 6, c.dark ? '#ffffff' : C.slate500, 3, c.dark ? 0.7 : 0.8)
    s += R(c.x + 22, y + 194, 122, 5, c.dark ? '#ffffff' : C.slate300, 2.5, c.dark ? 0.22 : 1) + R(c.x + 22, y + 206, 86, 5, c.dark ? '#ffffff' : C.slate200, 2.5, c.dark ? 0.14 : 1)
    // action
    const ay = y + h - 48
    if (c.dark) {
      s += R(c.x + 22, ay, 126, 30, 'url(#gTeal)', 15) + R(c.x + 44, ay + 12, 52, 6, '#ffffff', 3, 0.94) + icon('arrow', c.x + 124, ay + 15, 12, '#ffffff', 2.2)
    } else {
      s += R(c.x + 22, ay, 126, 30, '#ffffff', 15, 1, `stroke=\"${C.slate200}\"`) + R(c.x + 42, ay + 12, 54, 6, C.navy, 3, 0.88) + icon('arrow', c.x + 128, ay + 15, 12, C.teal, 2.2)
    }
  })
  // availability pill above cards
  s += pill(228, 64, 144, 18, '#ffffff', 1, C.slate200) + Cc(242, 73, 3.5, C.green) + R(252, 70, 104, 5, C.slate500, 2.5, 0.82)
  return s
}

const map: ArtFn = (ctx) => {
  let s = ''
  // left info
  s += eyebrow(34, 56, C.teal, 26) + R(34, 76, 176, 17, C.navy, 5) + R(34, 100, 136, 17, C.navy, 5)
  s += lines(34, 136, [186, 158], { gap: 9, h: 5, fill: C.slate300 })
  const rows = [
    { ico: 'pin', l: 54, v: 148, color: C.teal, bg: '#e6f7f5' },
    { ico: 'phone', l: 44, v: 108, color: C.sky, bg: '#e0f2fe' },
    { ico: 'mail', l: 50, v: 156, color: C.amber, bg: '#fef3c7' },
  ]
  rows.forEach((r, i) => {
    const y = 208 + i * 42
    s += Cc(50, y, 15, r.bg) + icon(r.ico, 50, y, 14, r.color, 2.2) + R(76, y - 9, r.l, 5, C.slate400, 2.5, 0.85) + R(76, y, r.v, 7, C.navy, 3.5, 0.85)
  })
  s += R(34, 334, 118, 30, 'url(#gTeal)', 15) + R(54, 346, 54, 6, '#ffffff', 3, 0.94) + icon('arrow', 130, 349, 12, '#ffffff', 2.2)
  s += R(162, 346, 54, 5, C.slate300, 2.5, 0.8)
  // map card
  s += `<g filter="url(#liftSm)">${R(254, 40, 312, 320, '#e8f1ee', 22, 1, `stroke=\"${C.slate200}\"`)}</g>`
  let inner = R(254, 40, 312, 320, '#e9f2ef', 0)
  // water
  inner += P('M254 300 C 320 270 360 320 420 292 C 470 270 520 290 566 262 L566 360 L254 360 Z', '#bfe3f2', null, 0, 0.9)
  // parks
  inner += R(290, 86, 74, 56, '#cdebd7', 10, 0.9) + R(448, 170, 86, 70, '#cdebd7', 12, 0.8) + R(300, 232, 54, 44, '#cdebd7', 8, 0.7)
  // city blocks
  const blocks = [
    [382, 70, 46, 34], [438, 66, 52, 40], [500, 100, 44, 52], [384, 120, 44, 46],
    [282, 164, 60, 44], [358, 184, 62, 52], [448, 254, 54, 36], [296, 296, 52, 34], [500, 200, 40, 34],
  ]
  blocks.forEach((b, i) => {
    inner += R(b[0], b[1], b[2], b[3], i % 2 === 0 ? '#d7e3ea' : '#cfdde6', 6, 0.95)
  })
  // roads
  const roads = [
    [276, 150, 560, 160], [372, 50, 382, 350], [266, 250, 566, 238], [470, 52, 500, 350], [260, 100, 560, 112],
  ]
  roads.forEach((r, i) => {
    inner += Ln(r[0], r[1], r[2], r[3], '#ffffff', i % 2 === 0 ? 7 : 4.5, 0.95)
  })
  inner += R(254, 40, 312, 320, '#0b1a2e', 0, 0.04)
  s += ctx.clip(254, 40, 312, 320, 22, inner)
  // route
  s += P('M310 286 C 340 240 352 210 386 190 C 420 170 440 140 452 118', 'none', C.teal, 3.5, 0.9, 'stroke-dasharray="7 7"')
  // pin
  s += Cc(452, 110, 34, 'url(#gTeal)', 0.16) + Cc(452, 110, 22, 'url(#gTeal)', 0.26)
  s += `<g filter="url(#liftSm)">${P('M452 132 C 452 132 424 108 424 88 A 28 28 0 1 1 480 88 C 480 108 452 132 452 132 Z', 'url(#gTeal)', '#ffffff', 3)}</g>`
  s += Cc(452, 88, 10, '#ffffff') + icon('cube', 452, 88, 12, C.teal, 2.4)
  // secondary pins
  s += Cc(318, 264, 6, '#ffffff', 1, `stroke=\"${C.amber}\" stroke-width=\"3\"`) + Cc(508, 202, 5, '#ffffff', 1, `stroke=\"${C.sky}\" stroke-width=\"3\"`)
  // controls
  s += `<g filter="url(#liftSm)">${R(524, 56, 28, 56, '#ffffff', 10)}</g>` + icon('plus', 538, 70, 12, C.navy, 2.4) + Ln(530, 84, 546, 84, C.slate200, 1) + icon('minus', 538, 98, 12, C.navy, 2.4)
  s += `<g filter="url(#liftSm)">${Cc(538, 134, 15, '#ffffff')}</g>` + P('M538 124 l5 12-5-3-5 3 z', C.teal) + T(538, 144, 6, C.slate400, 'N', 800, 'text-anchor="middle"')
  // bottom location chip
  s += `<g filter="url(#liftSm)">${R(270, 312, 204, 34, '#ffffff', 17)}</g>` + Cc(290, 329, 9, 'url(#gTeal)') + icon('pin', 290, 329, 10, '#ffffff', 2.2)
  s += R(306, 322, 92, 6, C.navy, 3, 0.85) + R(306, 333, 128, 5, C.slate400, 2.5, 0.8)
  return s
}

const pageList: ArtFn = (ctx) => {
  let s = eyebrow(34, 34, C.teal, 26) + R(34, 52, 188, 16, C.navy, 5) + R(452, 54, 66, 6, C.teal, 3, 0.85) + icon('arrow', 530, 57, 12, C.teal, 2.2)
  const pages = [
    { ico: 'layers', title: 78, sub: [112, 82], active: true },
    { ico: 'cube', title: 64, sub: [104, 88], active: false },
    { ico: 'globe', title: 72, sub: [118, 76], active: false },
    { ico: 'shield', title: 68, sub: [100, 90], active: false },
    { ico: 'chart', title: 82, sub: [110, 78], active: false },
    { ico: 'mail', title: 60, sub: [98, 84], active: false },
  ]
  pages.forEach((p, i) => {
    const x = 34 + (i % 3) * 182
    const y = 90 + Math.floor(i / 3) * 128
    if (p.active) {
      s += `<g filter="url(#liftSm)">${R(x, y, 168, 114, 'url(#gNavy)', 18)}</g>`
      s += ctx.clip(x, y, 168, 114, 18, gridLines(x, y, 168, 114, 22, '#fff', 0.05) + Cc(x + 138, y + 24, 58, 'url(#rTeal)'))
      s += iconBadge(x + 32, y + 32, 15, p.ico, { bg: '#ffffff', fg: C.teal, size: 15 })
      s += R(x + 18, y + 62, p.title, 9, '#ffffff', 4.5, 0.95) + R(x + 18, y + 80, p.sub[0], 5, C.slate400, 2.5, 0.9)
      s += Cc(x + 144, y + 92, 11, 'url(#gTeal)') + icon('arrow', x + 144, y + 92, 11, '#ffffff', 2.2)
    } else {
      s += `<g filter="url(#liftSm)">${R(x, y, 168, 114, '#ffffff', 18, 1, `stroke=\"${C.slate200}\"`)}</g>`
      s += iconBadge(x + 32, y + 32, 15, p.ico, { bg: i % 2 === 0 ? '#e6f7f5' : '#e0f2fe', fg: i % 2 === 0 ? C.teal : C.sky, size: 15 })
      s += R(x + 18, y + 62, p.title, 9, C.navy, 4.5, 0.88) + R(x + 18, y + 80, p.sub[0], 5, C.slate300, 2.5, 0.9) + R(x + 18, y + 92, p.sub[1], 5, C.slate300, 2.5, 0.9)
      s += Cc(x + 144, y + 92, 11, C.slate100) + icon('arrow', x + 144, y + 92, 11, C.slate500, 2.2)
    }
  })
  s += Cc(262, 364, 13, 'url(#gTeal)') + T(262, 368, 9, '#ffffff', '1', 800, 'text-anchor="middle"')
  s += T(286, 368, 9, C.slate500, '2', 800, 'text-anchor="middle"') + T(308, 368, 9, C.slate500, '3', 800, 'text-anchor="middle"')
  s += R(330, 364, 3, 3, C.slate300, 1.5) + R(342, 364, 3, 3, C.slate300, 1.5)
  s += R(354, 359, 12, 12, '#ffffff', 6, 1, `stroke=\"${C.slate200}\"`) + chevron(360, 365, 'right', 3.5, C.slate500, 2)
  s += R(450, 364, 116, 5, C.slate300, 2.5, 0.8)
  return s
}

const languageCards: ArtFn = (ctx) => {
  let s = eyebrowCentered(300, 34, C.teal, 54)
  // globe decoration
  s += globeLines(548, 360, 60, C.teal, 0.1)
  const langs = [
    { x: 34, code: 'EN', name: 'English', nameW: 76, sub: 'Global · Default', subW: 86, active: true, tint: '#0f2238', badge: '#e6f7f5', badgeFg: C.teal, ico: 'globe' },
    { x: 312, code: '中', name: '简体中文', nameW: 86, sub: '中国大陆 · 简体', subW: 92, active: false, tint: '#ffffff', badge: '#e0f2fe', badgeFg: C.sky, ico: 'globe' },
  ]
  langs.forEach((l) => {
    const y = 84
    const w = 254
    const h = 264
    if (l.active) {
      s += `<g filter="url(#liftSm)">${R(l.x, y, w, h, '#ffffff', 22, 1, `stroke=\"${C.teal}\" stroke-width=\"2\"`)}</g>`
      s += ctx.clip(l.x, y, w, h, 22, R(l.x, y, w, 6, 'url(#gTeal)', 0) + Cc(l.x + 220, y + 60, 100, 'url(#rTeal)'))
    } else {
      s += `<g filter="url(#liftSm)">${R(l.x, y, w, h, '#ffffff', 22, 1, `stroke=\"${C.slate200}\"`)}</g>`
      s += ctx.clip(l.x, y, w, h, 22, Cc(l.x + 30, y + h - 20, 86, 'url(#rSky)'))
    }
    // code tile
    s += R(l.x + 24, y + 28, 68, 68, l.active ? 'url(#gNavy)' : '#f1f5f9', 20)
    s += gridLines(l.x + 30, y + 34, 56, 56, 14, '#fff', 0.08)
    s += TextCentered(l.x + 58, y + 73, l.code === 'EN' ? 26 : 30, l.active ? '#ffffff' : C.navy, l.code, 800)
    s += Cc(l.x + w - 44, y + 44, 15, l.active ? 'url(#gTeal)' : C.slate100)
    if (l.active) s += icon('check', l.x + w - 44, y + 44, 14, '#ffffff', 3)
    else s += icon('globe', l.x + w - 44, y + 44, 14, C.slate500, 2.2)
    s += R(l.x + 24, y + 122, l.nameW, 15, C.navy, 5, 0.94) + R(l.x + 24, y + 148, l.subW, 6, C.slate400, 3, 0.8)
    s += Ln(l.x + 24, y + 176, l.x + w - 24, y + 176, C.slate200, 1)
    const feats = l.active ? [84, 68, 92] : [72, 84, 60]
    feats.forEach((fw, i) => {
      s += Cc(l.x + 32, y + 198 + i * 20, 6, l.active ? '#e6f7f5' : '#f1f5f9') + icon('check', l.x + 32, y + 198 + i * 20, 8, l.active ? C.teal : C.slate400, 3) + R(l.x + 46, y + 195 + i * 20, fw, 6, C.slate500, 3, 0.78)
    })
    if (l.active) {
      s += R(l.x + 24, y + h - 44, w - 48, 28, 'url(#gTeal)', 14) + R(l.x + 98, y + h - 33, 58, 6, '#ffffff', 3, 0.94)
    } else {
      s += R(l.x + 24, y + h - 44, w - 48, 28, '#ffffff', 14, 1, `stroke=\"${C.slate200}\"`) + R(l.x + 102, y + h - 33, 50, 6, C.navy, 3, 0.88)
    }
  })
  // swap button between cards
  s += `<g filter="url(#liftSm)">${Cc(300, 216, 20, '#ffffff')}</g>`
  s += Cc(300, 216, 20, '#ffffff', 1, `stroke=\"${C.slate200}\"`) + icon('rotate', 300, 216, 18, C.teal, 2.2)
  s += R(236, 372, 128, 5, C.slate300, 2.5, 0.8)
  return { bg: '#f4f7fa', body: s }
}

const cookieConsent: ArtFn = (ctx) => {
  let s = ''
  // dimmed page mock behind
  let page = R(34, 28, 532, 250, '#ffffff', 20, 1, `stroke=\"${C.slate200}\"`)
  page += Cc(62, 56, 12, C.navy) + R(82, 50, 60, 8, C.navy, 4, 0.8)
  page += R(330, 52, 34, 5, C.slate300, 2.5) + R(374, 52, 34, 5, C.slate300, 2.5) + R(418, 52, 34, 5, C.slate300, 2.5)
  page += R(476, 44, 68, 24, 'url(#gTeal)', 12) + R(492, 53, 36, 5, '#ffffff', 2.5, 0.9)
  page += photo(ctx, 56, 88, 200, 156, 'port', undefined, 14)
  page += eyebrow(278, 110, C.teal, 24) + R(278, 128, 190, 16, C.navy, 5) + R(278, 152, 144, 16, C.navy, 5)
  page += lines(278, 186, [252, 224, 160], { gap: 9, h: 5, fill: C.slate300 }) + button(278, 256, 96, 28, 'outline')
  s += `<g opacity=".72">${page}</g>`
  s += R(0, 0, 600, 400, '#f4f7fa', 0, 0.2)
  // floating consent bar
  s += `<g filter="url(#lift)">${R(34, 280, 532, 98, '#ffffff', 22, 1, `stroke=\"${C.slate200}\"`)}</g>`
  s += ctx.clip(34, 280, 532, 98, 22, R(34, 280, 6, 98, 'url(#gTeal)', 0) + Cc(520, 290, 80, 'url(#rTeal)'))
  // cookie icon
  s += Cc(78, 329, 24, '#fef3c7') + Cc(78, 329, 19, '#f5c16c')
  s += Cc(72, 322, 3, '#b45309') + Cc(82, 328, 3.2, '#b45309') + Cc(75, 336, 2.8, '#b45309') + Cc(86, 338, 2.2, '#b45309') + P('M93 321 a4 4 0 0 0 4 5 a4 4 0 0 0 5 4', 'none', '#ffffff', 2, 0.45)
  s += R(116, 300, 128, 10, C.navy, 5, 0.92) + pill(252, 294, 42, 18, '#e6f7f5') + T(273, 306.5, 7, C.teal, 'GDPR', 800, 'text-anchor="middle" letter-spacing=".4"')
  s += R(116, 322, 252, 5, C.slate400, 2.5, 0.72) + R(116, 335, 212, 5, C.slate400, 2.5, 0.72) + R(116, 350, 60, 5, C.teal, 2.5, 0.9) + Cc(184, 352.5, 2, C.slate300) + R(192, 350, 46, 5, C.slate400, 2.5, 0.85)
  // buttons
  s += R(388, 308, 78, 34, 'url(#gTeal)', 17) + R(404, 322, 46, 6, '#ffffff', 3, 0.94)
  s += R(474, 308, 72, 34, '#ffffff', 17, 1, `stroke=\"${C.slate200}\"`) + R(490, 322, 40, 6, C.navy, 3, 0.85)
  s += T(475, 362, 8, C.slate400, 'Manage preferences', 700) + Cc(562, 364, 7, 'none', 1, `stroke=\"${C.slate300}\" stroke-width=\"1.5\"`) + icon('arrow', 562, 364, 8, C.slate400, 2.2)
  // close
  s += Cc(550, 296, 10, C.slate100) + P('M547 293l6 6m0-6l-6 6', 'none', C.slate500, 1.8)
  return { bg: '#f4f7fa', body: s }
}

const sampleKit: ArtFn = (ctx) => {
  let s = eyebrow(34, 32, C.teal, 26) + R(34, 50, 198, 16, C.navy, 5) + R(34, 74, 236, 5, C.slate300, 2.5, 0.9)
  s += pill(448, 38, 118, 28, '#ffffff', 1, C.slate200) + Cc(464, 52, 4, C.teal) + R(474, 49, 74, 5, C.slate500, 2.5, 0.85)
  const cards = [
    { x: 34, y: 96, sel: true, tone: 'url(#gTeal)', label: 64, sub: 42 },
    { x: 188, y: 96, sel: false, tone: 'url(#gWarm)', label: 56, sub: 46 },
    { x: 34, y: 226, sel: false, tone: 'url(#gSky)', label: 70, sub: 38 },
    { x: 188, y: 226, sel: false, tone: 'url(#gViolet)', label: 50, sub: 44 },
  ]
  cards.forEach((c) => {
    s += `<g filter="url(#liftSm)">${R(c.x, c.y, 146, 120, '#ffffff', 16, 1, c.sel ? `stroke="${C.teal}" stroke-width="1.8"` : `stroke="${C.slate200}"`)}</g>`
    if (c.sel) s += R(c.x + 2, c.y + 2, 142, 116, '#0d9488', 14, 0.05)
    s += R(c.x + 14, c.y + 14, 34, 34, c.tone, 10) + icon('cube', c.x + 31, c.y + 31, 16, '#ffffff', 2.2)
    s += Cc(c.x + 126, c.y + 26, 8, c.sel ? 'url(#gTeal)' : '#ffffff', 1, c.sel ? '' : `stroke="${C.slate300}" stroke-width="1.5"`)
    if (c.sel) s += icon('check', c.x + 126, c.y + 26, 9, '#ffffff', 3)
    s += R(c.x + 58, c.y + 18, c.label, 7, C.navy, 3.5, 0.9) + R(c.x + 58, c.y + 31, c.sub, 5, C.slate400, 2.5, 0.85)
    s += R(c.x + 14, c.y + 62, 112, 4, C.slate300, 2, 0.9) + R(c.x + 14, c.y + 72, 84, 4, C.slate300, 2, 0.8)
    s += pill(c.x + 14, c.y + 86, 44, 16, '#f1f5f9') + pill(c.x + 64, c.y + 86, 38, 16, '#f1f5f9')
    if (c.sel) {
      s += R(c.x + 14, c.y + 110, 44, 4, C.teal, 2, 0.85) + R(c.x + 104, c.y + 103, 30, 14, '#eef9f7', 7) + icon('minus', c.x + 111, c.y + 110, 7, C.teal, 2.4) + icon('plus', c.x + 127, c.y + 110, 7, C.teal, 2.4)
    }
  })
  // right dark kit panel
  s += `<g filter="url(#liftSm)">${R(364, 96, 202, 250, '#0f2238', 20)}</g>`
  s += ctx.clip(364, 96, 202, 250, 20, gridLines(364, 96, 202, 250, 22, '#fff', 0.04) + Cc(548, 120, 80, 'url(#rTeal)'))
  s += R(382, 114, 74, 6, C.slate400, 3, 0.9) + R(382, 128, 104, 5, C.slate500, 2.5, 0.8)
  s += pill(518, 112, 32, 18, '#ffffff', 0.1, 'rgba(255,255,255,.18)') + T(534, 124, 7.5, C.mint, '2/3', 800, 'text-anchor="middle"')
  // tray with stacked layers
  s += R(382, 146, 166, 92, '#ffffff', 14, 0.05, 'stroke="#ffffff" stroke-opacity=".12"')
  s += R(394, 190, 142, 16, 'url(#gTeal)', 8, 0.9) + R(402, 170, 126, 16, 'url(#gWarm)', 8, 0.9) + R(410, 150, 110, 16, '#ffffff', 8, 0.12, 'stroke="#ffffff" stroke-opacity=".2"') + Cc(422, 158, 3, C.mint) + R(430, 155, 52, 5, C.slate400, 2.5, 0.85)
  const stats = [
    { x: 382, v: '3', l: 34 },
    { x: 438, v: '0.7kg', l: 30 },
    { x: 506, v: '5d', l: 28 },
  ]
  stats.forEach((st) => {
    s += R(st.x, 250, 50, 38, '#ffffff', 10, 0.06, 'stroke="#ffffff" stroke-opacity=".1"') + T(st.x + 8, 268, 11, '#ffffff', st.v, 800) + R(st.x + 8, 276, st.l, 4, C.slate400, 2, 0.8)
  })
  s += R(382, 300, 166, 28, 'url(#gTeal)', 14) + R(420, 311, 78, 5, '#ffffff', 2.5, 0.94) + icon('arrow', 526, 314, 12, '#ffffff', 2.2)
  s += R(34, 372, 218, 5, C.slate300, 2.5, 0.85)
  return s
}

const meetingScheduler: ArtFn = (ctx) => {
  let s = eyebrow(34, 32, C.teal, 28) + R(34, 48, 194, 16, C.navy, 5) + R(34, 70, 156, 5, C.slate300, 2.5, 0.9)
  // host card
  s += card(372, 22, 194, 64, { rx: 16 })
  s += avatar(ctx, 400, 54, 17, 'teal') + Cc(413, 65, 4.5, '#10b981', 1, 'stroke="#ffffff" stroke-width="2"')
  s += R(426, 42, 78, 7, C.navy, 3.5, 0.9) + R(426, 55, 58, 5, C.slate400, 2.5, 0.85) + R(426, 66, 92, 5, C.slate300, 2.5, 0.85)
  // date chips
  const days = ['12', '13', '14', '15', '16']
  days.forEach((d, i) => {
    const x = 34 + i * 60
    const active = i === 2
    s += `<g filter="url(#liftSm)">${R(x, 104, 54, 56, active ? '#0f2238' : '#ffffff', 12, 1, active ? '' : `stroke="${C.slate200}"`)}</g>`
    s += R(x + 15, 114, 24, 5, active ? C.mint : C.slate400, 2.5, 0.85)
    s += T(x + 27, 144, 17, active ? '#ffffff' : C.navy, d, 800, 'text-anchor="middle"')
    if (active) s += Cc(x + 27, 151, 2.5, C.mint)
  })
  // time slots
  s += R(34, 176, 66, 6, C.slate500, 3, 0.85)
  const slots = [
    { t: '09:00', active: false, off: false },
    { t: '09:30', active: true, off: false },
    { t: '10:00', active: false, off: false },
    { t: '14:00', active: false, off: false },
    { t: '14:30', active: false, off: true },
    { t: '15:00', active: false, off: false },
  ]
  slots.forEach((sl, i) => {
    const x = 34 + (i % 3) * 100
    const y = 192 + Math.floor(i / 3) * 38
    if (sl.active) {
      s += `<g filter="url(#liftSm)">${R(x, y, 92, 30, 'url(#gTeal)', 15)}</g>` + T(x + 46, y + 19.5, 10.5, '#ffffff', sl.t, 800, 'text-anchor="middle"')
    } else {
      s += R(x, y, 92, 30, sl.off ? '#f1f5f9' : '#ffffff', 15, 1, sl.off ? '' : `stroke="${C.slate200}"`)
      s += T(x + 46, y + 19.5, 10.5, sl.off ? C.slate300 : C.slate600, sl.t, 700, 'text-anchor="middle"')
      if (sl.off) s += Ln(x + 30, y + 15, x + 62, y + 15, C.slate300, 1.6)
    }
  })
  // durations
  s += R(34, 274, 54, 6, C.slate500, 3, 0.85)
  const durations = [
    { t: '30 min', active: false },
    { t: '45 min', active: true },
    { t: '60 min', active: false },
  ]
  durations.forEach((d, i) => {
    const x = 34 + i * 100
    s += R(x, 290, 92, 28, d.active ? '#e6f7f5' : '#ffffff', 14, 1, d.active ? `stroke="${C.teal}" stroke-width="1.6"` : `stroke="${C.slate200}"`)
    s += T(x + 46, 308.5, 10, d.active ? C.teal : C.slate600, d.t, 800, 'text-anchor="middle"')
  })
  // timezone bar
  s += R(34, 330, 292, 32, '#ffffff', 16, 1, `stroke="${C.slate200}"`) + icon('globe', 54, 346, 14, C.teal, 2.1) + T(68, 350.5, 10, C.navy, 'GMT+8 · Shanghai', 700) + chevron(308, 346, 'down', 5, C.slate500, 2.2)
  // summary card
  s += `<g filter="url(#lift)">${R(346, 104, 220, 272, '#0f2238', 22)}</g>`
  s += ctx.clip(346, 104, 220, 272, 22, gridLines(346, 104, 220, 272, 24, '#ffffff', 0.05) + Cc(552, 126, 92, 'url(#rTeal)'))
  s += iconBadge(374, 132, 13, 'clock', { bg: 'url(#gTeal)', size: 12 }) + R(394, 126, 104, 8, '#ffffff', 4, 0.92) + R(394, 139, 70, 5, C.slate400, 2.5, 0.75)
  s += R(364, 160, 184, 1, '#ffffff', 0, 0.12)
  const rows = [
    { y: 178, l: 74, ic: 'pin' },
    { y: 204, l: 58, ic: 'clock' },
    { y: 230, l: 66, ic: 'sliders' },
    { y: 256, l: 86, ic: 'globe' },
  ]
  rows.forEach((r) => {
    s += icon(r.ic, 376, r.y, 12, C.mint, 2.1) + R(390, r.y - 3, r.l, 6, '#ffffff', 3, 0.78) + R(472, r.y - 2.5, 66, 5, C.slate400, 2.5, 0.5)
  })
  s += R(364, 280, 184, 1, '#ffffff', 0, 0.12)
  s += avatar(ctx, 382, 304, 13, 'teal') + R(402, 296, 86, 6, '#ffffff', 3, 0.85) + R(402, 307, 62, 5, C.slate400, 2.5, 0.65)
  s += `<g filter="url(#liftSm)">${button(362, 326, 188, 34, 'primary')}</g>`
  s += R(380, 343, 92, 4, '#ffffff', 2, 0.92)
  return s
}

export const convertArt: Record<string, ArtFn> = {
  cta,
  'cta-split': ctaSplit,
  'inquiry-form': inquiryForm,
  'quote-wizard': quoteWizard,
  newsletter,
  'contact-actions': contactActions,
  map,
  'page-list': pageList,
  'language-cards': languageCards,
  'cookie-consent': cookieConsent,
  'sample-kit': sampleKit,
  'meeting-scheduler': meetingScheduler,
}
