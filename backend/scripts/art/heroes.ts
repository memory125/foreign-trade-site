import {
  avatar,
  button,
  C,
  Cc,
  chevron,
  eyebrow,
  eyebrowCentered,
  gridLines,
  icon,
  iconBadge,
  lines,
  linesCentered,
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

const hero: ArtFn = (ctx) => {
  let s = R(0, 0, 600, 400, '#0b1a2e')
  s += gridLines(0, 0, 600, 400, 26, '#ffffff', 0.05)
  s += Cc(540, 70, 230, 'url(#rTeal)') + Cc(40, 380, 190, 'url(#rSky)')
  s += eyebrow(42, 96, C.mint, 28)
  s += R(42, 120, 218, 22, '#ffffff', 6) + R(42, 152, 178, 22, '#ffffff', 6)
  s += R(42, 184, 128, 22, 'url(#gMint)', 6)
  s += lines(42, 228, [212, 174], { gap: 10, h: 5, fill: C.slate400, o: 0.75 })
  s += button(42, 268, 96, 30, 'primary') + button(150, 268, 86, 30, 'ghost')
  s += `<g filter="url(#lift)">${photo(ctx, 372, 78, 196, 240, 'foil', 'amber', 24)}</g>`
  s += photoShade(ctx, 372, 78, 196, 240, 24)
  s += R(388, 272, 86, 28, '#0b1a2e', 14, 0.55, 'stroke="#ffffff" stroke-opacity=".25"')
  s += T(431, 291, 12, '#ffffff', 'NT-PK-330', 700, 'text-anchor="middle" letter-spacing=".5"')
  s += `<g filter="url(#lift)">${R(318, 286, 142, 52, '#ffffff', 14)}</g>`
  s += iconBadge(344, 312, 15, 'shield', { bg: 'url(#gTeal)', size: 15 })
  s += R(368, 300, 62, 7, C.navy, 3.5) + R(368, 314, 78, 5, C.slate300, 2.5)
  s += R(508, 62, 76, 28, '#ffffff', 14, 0.12, 'stroke="#ffffff" stroke-opacity=".25"')
  s += Cc(524, 76, 4, C.mint) + R(534, 73, 38, 6, '#ffffff', 3, 0.85)
  return s
}

const heroCarousel: ArtFn = (ctx) => {
  let s = photo(ctx, 0, 0, 600, 400, 'port', undefined, 0)
  s += R(0, 0, 600, 400, 'url(#gFadeL)')
  s += R(0, 0, 600, 400, 'url(#gFadeT)')
  s += R(518, 34, 52, 26, '#ffffff', 13, 0.14, 'stroke="#ffffff" stroke-opacity=".3"')
  s += TextCentered(544, 52, 11, '#ffffff', '02 / 04', 700)
  s += eyebrow(44, 128, C.mint, 30)
  s += R(44, 152, 280, 24, '#ffffff', 7) + R(44, 186, 228, 24, '#ffffff', 7)
  s += lines(44, 234, [260, 210], { gap: 10, h: 5, fill: C.slate300, o: 0.8 })
  s += button(44, 276, 102, 30, 'primary') + button(158, 276, 90, 30, 'ghost')
  s += Cc(38, 206, 20, '#ffffff', 0.16, 'stroke="#ffffff" stroke-opacity=".35"') + chevron(38, 206, 'left', 7, '#ffffff')
  s += Cc(562, 206, 20, '#ffffff', 0.16, 'stroke="#ffffff" stroke-opacity=".35"') + chevron(562, 206, 'right', 7, '#ffffff')
  s += pill(264, 354, 38, 7, C.mint) + Cc(318, 357.5, 4, '#ffffff', 0.45) + Cc(334, 357.5, 4, '#ffffff', 0.45)
  return s
}

const imageHero: ArtFn = (ctx) => {
  let s = photo(ctx, 0, 0, 600, 400, 'factory', undefined, 0)
  s += R(0, 0, 600, 400, 'url(#gFadeB)')
  s += R(0, 0, 600, 130, 'url(#gFadeT)')
  s += Cc(46, 46, 18, 'url(#gTeal)') + T(46, 52, 16, '#ffffff', 'N', 800, 'text-anchor="middle"')
  s += R(74, 42, 76, 8, '#ffffff', 4, 0.9)
  s += R(500, 36, 62, 26, '#ffffff', 13, 0.16, 'stroke="#ffffff" stroke-opacity=".3"')
  s += icon('search', 516, 49, 13, '#ffffff') + R(528, 46, 24, 5, '#ffffff', 2.5, 0.85)
  s += eyebrow(44, 252, C.mint, 34)
  s += R(44, 274, 310, 28, '#ffffff', 8) + R(44, 310, 236, 28, '#ffffff', 8)
  s += lines(44, 344, [240, 170], { gap: 0, h: 5, fill: C.slate300, o: 0.8 })
  s += button(424, 312, 120, 34, 'primary')
  s += pill(378, 172, 150, 26, '#ffffff', 0.14, 'rgba(255,255,255,.3)') + icon('rotate', 394, 185, 13, C.mint) + R(406, 182, 100, 6, '#ffffff', 3, 0.85)
  return s
}

const videoHero: ArtFn = (ctx) => {
  let s = photo(ctx, 0, 0, 600, 400, 'machine', undefined, 0)
  s += R(0, 0, 600, 400, '#061321', 0, 0.55)
  s += R(0, 0, 600, 400, 'url(#gFadeB)') + R(0, 0, 600, 130, 'url(#gFadeT)')
  s += Cc(494, 58, 18, '#ffffff', 0.14, 'stroke="#ffffff" stroke-opacity=".3"') + icon('rotate', 494, 58, 14, '#ffffff', 2, 0.9)
  s += R(38, 38, 96, 28, '#ffffff', 14, 0.12, 'stroke="#ffffff" stroke-opacity=".28"')
  s += Cc(54, 52, 4.5, '#fb7185') + R(66, 49, 50, 6, '#ffffff', 3, 0.9)
  s += Cc(300, 190, 64, 'none', 1, 'stroke="#ffffff" stroke-opacity=".16" stroke-width="1.5"') + Cc(300, 190, 48, 'none', 1, 'stroke="#ffffff" stroke-opacity=".24" stroke-width="1.5"')
  s += playButton(300, 190, 30)
  s += eyebrow(42, 318, C.mint, 26) + R(42, 334, 200, 14, '#ffffff', 5) + R(42, 354, 148, 14, '#ffffff', 5)
  s += R(462, 342, 96, 6, '#ffffff', 3, 0.22)
  s += R(462, 342, 46, 6, C.mint, 3) + Cc(508, 345, 5, '#ffffff')
  return s
}

const collage: ArtFn = (ctx) => {
  let s = '<g filter="url(#lift)">' + photo(ctx, 30, 40, 300, 320, 'factory', undefined, 22) + '</g>'
  s += photoShade(ctx, 30, 40, 300, 320, 22)
  s += eyebrow(52, 266, C.mint, 28)
  s += R(52, 282, 210, 18, '#ffffff', 6) + R(52, 308, 160, 18, '#ffffff', 6)
  s += button(52, 338, 88, 26, 'primary')
  s += `<g filter="url(#liftSm)">${photo(ctx, 342, 40, 228, 152, 'port', undefined, 18)}</g>`
  s += `<g filter="url(#liftSm)">${photo(ctx, 342, 202, 108, 158, 'crate', undefined, 18)}</g>`
  s += `<g filter="url(#liftSm)">${photo(ctx, 462, 202, 108, 158, 'roll', undefined, 18)}</g>`
  s += R(362, 54, 68, 24, '#ffffff', 12, 0.9) + Cc(376, 66, 4, C.teal) + R(386, 63, 34, 6, C.navy, 3)
  return s
}

const announcement: ArtFn = (ctx) => {
  let s = R(0, 0, 600, 400, '#f4f7fa')
  s += Cc(300, 58, 7, C.amberSoft) + R(294, 18, 12, 20, C.amberSoft, 3)
  // announcement bar
  s += `<g filter="url(#liftSm)">${R(0, 0, 600, 58, 'url(#gTeal)')}</g>`
  s += icon('sparkle', 48, 29, 16, '#ffffff', 2.2, 0.95)
  s += R(168, 24, 152, 8, '#ffffff', 4, 0.92) + R(330, 24, 54, 8, '#ffffff', 4, 0.6)
  s += R(446, 16, 82, 26, '#ffffff', 13, 0.18, 'stroke="#ffffff" stroke-opacity=".45"') + R(460, 26, 38, 6, '#ffffff', 3, 0.95) + chevron(512, 29, 'right', 4, '#ffffff', 2)
  s += Cc(566, 29, 10, 'none', 1, 'stroke="#ffffff" stroke-opacity=".5" stroke-width="1.5"') + icon('plus', 566, 29, 11, '#ffffff', 2, 0.9)
  // page under bar
  s += R(38, 86, 524, 290, '#ffffff', 18, 1, `stroke="${C.slate200}"`) 
  s += Cc(64, 108, 9, C.navy) + R(80, 104, 48, 8, C.navy, 4)
  s += R(210, 105, 34, 6, C.slate300, 3) + R(254, 105, 34, 6, C.slate300, 3) + R(298, 105, 34, 6, C.slate300, 3)
  s += button(478, 98, 62, 22, 'primary')
  s += photo(ctx, 58, 132, 206, 140, 'roll', 'mint', 14)
  s += eyebrow(288, 152, C.teal, 24) + R(288, 168, 150, 14, C.navy, 5) + R(288, 190, 110, 14, C.navy, 5)
  s += lines(288, 218, [210, 190, 140], { gap: 9, h: 5, fill: C.slate300 })
  s += button(288, 274, 86, 26, 'outline')
  s += R(58, 292, 484, 62, '#f1f7f8', 12, 1) + R(74, 312, 110, 8, C.navy, 4, 0.85) + R(74, 328, 180, 5, C.slate400, 2.5, 0.7)
  s += R(440, 312, 86, 26, 'url(#gTeal)', 13) + R(454, 322, 44, 5, '#ffffff', 2.5, 0.9)
  return s
}

const countdown: ArtFn = (ctx) => {
  let s = R(0, 0, 600, 400, '#0b1a2e')
  s += gridLines(0, 0, 600, 400, 26, '#ffffff', 0.05)
  s += Cc(300, 200, 240, 'url(#rTeal)') + Cc(530, 40, 160, 'url(#rAmber)')
  s += eyebrowCentered(300, 54, C.amberSoft, 64)
  s += R(160, 74, 280, 20, '#ffffff', 6) + R(208, 102, 184, 16, '#ffffff', 5, 0.88)
  const labels = ['04', '12', '36', '58']
  labels.forEach((label, i) => {
    const x = 70 + i * 118
    s += R(x, 142, 104, 96, '#ffffff', 16, 0.07, 'stroke="#ffffff" stroke-opacity=".16"')
    s += TextCentered(x + 52, 196, 38, i === 3 ? C.mint : '#ffffff', label, 800, 'letter-spacing="1"')
    s += R(x + 32, 212, 40, 5, C.slate400, 2.5, 0.7)
  })
  s += button(250, 270, 100, 32, 'primary')
  s += R(254, 322, 92, 6, C.slate400, 3, 0.6)
  s += R(430, 58, 110, 28, '#ffffff', 14, 0.08, 'stroke="#ffffff" stroke-opacity=".2"') + Cc(446, 72, 4, C.amberSoft) + R(456, 69, 62, 6, '#ffffff', 3, 0.8)
  return s
}

const textMarquee: ArtFn = (ctx) => {
  let s = ''
  const rows = [
    { y: 66, links: [150, 92, 172, 108], h: 30, mode: 'mixed' },
    { y: 148, links: [112, 178, 96, 150], h: 30, mode: 'accent' },
    { y: 230, links: [174, 104, 150, 86], h: 30, mode: 'mixed' },
    { y: 308, links: [96, 142, 110], h: 22, mode: 'ghost' },
  ]
  rows.forEach((row, ri) => {
    let x = ri % 2 === 0 ? -26 : -84
    row.links.forEach((w, i) => {
      const isAccent = row.mode === 'accent' || (row.mode === 'mixed' && (i + ri) % 3 === 1)
      if (row.mode === 'ghost') {
        s += R(x, row.y, w, row.h, 'none', 7, 1, `stroke="${C.slate300}" stroke-width="2.5"`)
      } else if (isAccent) {
        s += R(x, row.y, w, row.h, 'url(#gTeal)', 8)
      } else if ((i + ri) % 2 === 0) {
        s += R(x, row.y, w, row.h, C.navy, 8)
      } else {
        s += R(x, row.y, w, row.h, 'none', 8, 1, `stroke="${C.navy}" stroke-opacity=".28" stroke-width="3"`)
      }
      const starX = x + w + 22
      if (row.mode !== 'ghost') {
        s += starSpark(starX, row.y + row.h / 2, 9, ri === 1 ? C.amber : C.teal)
      }
      x += w + 44
    })
  })
  s += R(0, 0, 44, 400, 'url(#gFadeWhiteL)') + R(556, 0, 44, 400, 'url(#gFadeWhiteR)')
  s += Cc(300, 200, 0, 'none')
  return s
}
function starSpark(cx: number, cy: number, r: number, fill: string): string {
  return P(`M${cx} ${cy - r} Q${cx + r * 0.2} ${cy - r * 0.2} ${cx + r} ${cy} Q${cx + r * 0.2} ${cy + r * 0.2} ${cx} ${cy + r} Q${cx - r * 0.2} ${cy + r * 0.2} ${cx - r} ${cy} Q${cx - r * 0.2} ${cy - r * 0.2} ${cx} ${cy - r} Z`, fill)
}

const flipWords: ArtFn = (ctx) => {
  let s = R(0, 0, 600, 400, '#0b1a2e')
  s += gridLines(0, 0, 600, 400, 26, '#ffffff', 0.05)
  s += Cc(300, 200, 230, 'url(#rTeal)') + Cc(90, 70, 140, 'url(#rSky)')
  s += eyebrowCentered(300, 58, C.mint, 64)
  // line 1
  s += R(148, 88, 164, 26, '#ffffff', 7) + R(322, 88, 128, 26, '#ffffff', 7)
  // line 2 with rotating accent pill + ghosts
  s += R(116, 134, 96, 28, '#ffffff', 7)
  s += R(238, 112, 190, 28, 'url(#gMint)', 8, 0.2) + R(230, 154, 190, 28, 'url(#gMint)', 8, 0.18)
  s += R(222, 132, 190, 32, 'url(#gMint)', 8) + R(248, 145, 138, 7, '#ffffff', 3.5, 0.95)
  s += Cc(438, 148, 17, '#ffffff', 0.12, 'stroke="#ffffff" stroke-opacity=".45"') + icon('rotate', 438, 148, 14, C.mint, 2)
  // line 3
  s += R(186, 186, 132, 26, '#ffffff', 7) + R(328, 186, 86, 26, 'url(#gMint)', 7, 0.85)
  s += linesCentered(300, 240, [250, 196], { gap: 10, h: 5, fill: C.slate400, o: 0.8 })
  s += button(182, 280, 112, 32, 'primary') + button(306, 280, 108, 32, 'ghost')
  s += Cc(300, 350, 4, '#ffffff', 0.25) + Cc(318, 350, 4, C.mint, 0.9) + Cc(336, 350, 4, '#ffffff', 0.25)
  return s
}

const tabbedHero: ArtFn = (ctx) => {
  let s = R(0, 0, 600, 400, '#0b1a2e')
  s += gridLines(0, 0, 600, 400, 26, '#ffffff', 0.05)
  s += Cc(540, 60, 210, 'url(#rTeal)') + Cc(40, 380, 180, 'url(#rSky)')
  // left copy
  s += eyebrow(38, 74, C.mint, 34)
  s += R(38, 96, 238, 22, '#ffffff', 7) + R(38, 128, 200, 22, '#ffffff', 7) + R(38, 160, 132, 22, 'url(#gMint)', 7)
  s += lines(38, 204, [232, 190], { gap: 11, h: 5, fill: C.slate400, o: 0.8 })
  const chips = [
    { x: 38, w: 84 },
    { x: 130, w: 92 },
    { x: 230, w: 78 },
  ]
  chips.forEach((c) => {
    s += pill(c.x, 244, c.w, 24, '#ffffff', 0.08, 'rgba(255,255,255,.18)') + icon('check', c.x + 14, 256, 10, C.mint, 2.4) + R(c.x + 24, 253, c.w - 38, 5, '#ffffff', 2.5, 0.8)
  })
  s += button(38, 290, 118, 34, 'primary') + button(166, 290, 104, 34, 'ghost')
  // tabs over stage
  const tabs = [
    { x: 334, w: 64, active: true },
    { x: 404, w: 76, active: false },
    { x: 486, w: 62, active: false },
  ]
  tabs.forEach((t) => {
    s += R(t.x, 54, t.w, 26, t.active ? 'url(#gTeal)' : '#ffffff', 13, t.active ? 1 : 0.08, t.active ? '' : 'stroke="#ffffff" stroke-opacity=".22"')
    s += R(t.x + 14, 64.5, t.w - 28, 5, '#ffffff', 2.5, t.active ? 0.95 : 0.6)
  })
  // stage image
  s += `<g filter="url(#lift)">${photo(ctx, 350, 94, 216, 232, 'foil', 'amber', 24)}</g>`
  s += photoShade(ctx, 350, 94, 216, 232, 24)
  s += pill(364, 108, 68, 22, '#0b1a2e', 0.55, 'rgba(255,255,255,.28)') + Cc(376, 119, 3.5, C.mint) + R(386, 116, 36, 5, '#ffffff', 2.5, 0.9)
  // floating stat card
  s += `<g filter="url(#lift)">${R(300, 254, 132, 78, '#ffffff', 18)}</g>`
  s += iconBadge(324, 278, 13, 'shield', { bg: 'url(#gTeal)', size: 12 })
  s += T(346, 284, 20, C.navy, '99.6%', 800) + R(314, 298, 92, 5, C.slate300, 2.5, 0.9) + R(314, 310, 62, 5, C.teal, 2.5, 0.75)
  // dots
  s += Cc(444, 352, 4, '#ffffff', 0.28) + Cc(460, 352, 4, C.mint) + Cc(476, 352, 4, '#ffffff', 0.28)
  s += R(534, 348, 32, 6, '#ffffff', 3, 0.25)
  return s
}

export const heroesArt: Record<string, ArtFn> = {
  hero,
  'hero-carousel': heroCarousel,
  'image-hero': imageHero,
  'video-hero': videoHero,
  collage,
  announcement,
  countdown,
  'text-marquee': textMarquee,
  'flip-words': flipWords,
  'tabbed-hero': tabbedHero,
}
