/** Vector primitives and brand palette used by the block layout previews. */

export const W = 600
export const H = 400

export const C = {
  navy: '#0b1a2e',
  navy2: '#102a45',
  ink: '#0f172a',
  slate700: '#334155',
  slate600: '#475569',
  slate500: '#64748b',
  slate400: '#94a3b8',
  slate300: '#cbd5e1',
  slate200: '#e2e8f0',
  slate100: '#f1f5f9',
  slate50: '#f8fafc',
  teal: '#0d9488',
  tealBright: '#14b8a6',
  mint: '#2dd4bf',
  mintSoft: '#99f6e4',
  sky: '#0ea5e9',
  skySoft: '#7dd3fc',
  amber: '#f59e0b',
  amberSoft: '#fcd34d',
  orange: '#fb923c',
  rose: '#fb7185',
  violet: '#818cf8',
  green: '#10b981',
  white: '#ffffff',
}

const TONE_GRAD: Record<string, string> = {
  teal: 'gTeal',
  mint: 'gMint',
  sky: 'gSky',
  amber: 'gAmber',
  warm: 'gWarm',
  rose: 'gRose',
  violet: 'gViolet',
  green: 'gGross',
  navy: 'gNavy',
  slate: 'gSlate',
  soft: 'gSoft',
}

const MOTIF_GRAD: Record<string, string> = {
  foil: 'gWarm',
  machine: 'gMachine',
  port: 'gPort',
  crate: 'gKraft',
  roll: 'gMint',
  chip: 'gDark',
  factory: 'gFactory',
  person: 'gTeal',
  abstract: 'gTeal',
}

export interface Ctx {
  id: number
  defs: string[]
  clip: (x: number, y: number, w: number, h: number, rx: number, content: string) => string
}

export function createCtx(): Ctx {
  const ctx: Ctx = {
    id: 0,
    defs: [],
    clip(x, y, w, h, rx, content) {
      const id = `cp${++ctx.id}`
      ctx.defs.push(
        `<clipPath id="${id}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(rx)}"/></clipPath>`,
      )
      return `<g clip-path="url(#${id})">${content}</g>`
    },
  }
  return ctx
}

export function n(v: number): number {
  return Math.round(v * 100) / 100
}

function esc(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

const BASE_DEFS = `
<linearGradient id="gTeal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0ea5e9"/><stop offset=".55" stop-color="#14b8a6"/><stop offset="1" stop-color="#0d9488"/></linearGradient>
<linearGradient id="gMint" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5eead4"/><stop offset=".55" stop-color="#14b8a6"/><stop offset="1" stop-color="#0f766e"/></linearGradient>
<linearGradient id="gNavy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1a2e"/><stop offset=".6" stop-color="#11304e"/><stop offset="1" stop-color="#134e5e"/></linearGradient>
<linearGradient id="gDark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#071322"/><stop offset=".6" stop-color="#0e2b45"/><stop offset="1" stop-color="#11485a"/></linearGradient>
<linearGradient id="gMachine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1a2e"/><stop offset=".55" stop-color="#123a5c"/><stop offset="1" stop-color="#0e7490"/></linearGradient>
<linearGradient id="gSky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset=".55" stop-color="#0ea5e9"/><stop offset="1" stop-color="#0369a1"/></linearGradient>
<linearGradient id="gPort" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset=".55" stop-color="#0284c7"/><stop offset="1" stop-color="#0c4a6e"/></linearGradient>
<linearGradient id="gWarm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fcd34d"/><stop offset=".5" stop-color="#f59e0b"/><stop offset="1" stop-color="#ea580c"/></linearGradient>
<linearGradient id="gAmber" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset=".5" stop-color="#fbbf24"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
<linearGradient id="gKraft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3c68a"/><stop offset=".55" stop-color="#d99a55"/><stop offset="1" stop-color="#a16207"/></linearGradient>
<linearGradient id="gGross" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6ee7b7"/><stop offset=".55" stop-color="#10b981"/><stop offset="1" stop-color="#047857"/></linearGradient>
<linearGradient id="gRose" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fda4af"/><stop offset=".55" stop-color="#fb7185"/><stop offset="1" stop-color="#e11d48"/></linearGradient>
<linearGradient id="gViolet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c7d2fe"/><stop offset=".5" stop-color="#818cf8"/><stop offset="1" stop-color="#4f46e5"/></linearGradient>
<linearGradient id="gSlate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cbd5e1"/><stop offset=".5" stop-color="#64748b"/><stop offset="1" stop-color="#334155"/></linearGradient>
<linearGradient id="gFactory" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0e7490"/><stop offset=".55" stop-color="#0f766e"/><stop offset="1" stop-color="#0b1a2e"/></linearGradient>
<linearGradient id="gSoft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bae6fd"/><stop offset="1" stop-color="#99f6e4"/></linearGradient>
<radialGradient id="rHi" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="rTeal" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2dd4bf" stop-opacity=".55"/><stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/></radialGradient>
<radialGradient id="rAmber" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fbbf24" stop-opacity=".4"/><stop offset="1" stop-color="#fbbf24" stop-opacity="0"/></radialGradient>
<radialGradient id="rSky" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#38bdf8" stop-opacity=".4"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></radialGradient>
<linearGradient id="gFadeB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1a2e" stop-opacity="0"/><stop offset=".45" stop-color="#0b1a2e" stop-opacity=".35"/><stop offset="1" stop-color="#0b1a2e" stop-opacity=".95"/></linearGradient>
<linearGradient id="gFadeL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b1a2e" stop-opacity=".95"/><stop offset=".55" stop-color="#0b1a2e" stop-opacity=".55"/><stop offset="1" stop-color="#0b1a2e" stop-opacity="0"/></linearGradient>
<linearGradient id="gFadeT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1a2e" stop-opacity=".75"/><stop offset="1" stop-color="#0b1a2e" stop-opacity="0"/></linearGradient>
<linearGradient id="gFadeWhiteL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".98"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
<linearGradient id="gFadeWhiteR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#ffffff" stop-opacity=".98"/></linearGradient>
<linearGradient id="gFadeSoftL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3f8f8" stop-opacity=".98"/><stop offset="1" stop-color="#f3f8f8" stop-opacity="0"/></linearGradient>
<linearGradient id="gFadeSoftR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3f8f8" stop-opacity="0"/><stop offset="1" stop-color="#f3f8f8" stop-opacity=".98"/></linearGradient>
<filter id="lift" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#0b1a2e" flood-opacity=".16"/></filter>
<filter id="liftSm" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#0b1a2e" flood-opacity=".16"/></filter>
<pattern id="pDots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#ffffff" fill-opacity=".10"/></pattern>
`

export function svgDoc(ctx: Ctx, body: string, bg = '#f4f7fa'): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">${`<defs>${BASE_DEFS}${ctx.defs.join('')}</defs>`}<rect width="${W}" height="${H}" fill="${bg}"/>${body}</svg>`
}

/* ---------------------------------- shapes --------------------------------- */

export const R = (x: number, y: number, w: number, h: number, fill: string, rx = 0, o = 1, extra = ''): string =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${n(rx)}" fill="${fill}"${o < 1 ? ` fill-opacity="${o}"` : ''}${extra ? ` ${extra}` : ''}/>`

export const Cc = (cx: number, cy: number, r: number, fill: string, o = 1, extra = ''): string =>
  `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(Math.max(0, r))}" fill="${fill}"${o < 1 ? ` fill-opacity="${o}"` : ''}${extra ? ` ${extra}` : ''}/>`

export const Ln = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1, o = 1, extra = ''): string =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${n(sw)}"${o < 1 ? ` stroke-opacity="${o}"` : ''}${extra ? ` ${extra}` : ''}/>`

export const P = (d: string, fill = 'none', stroke: string | null = null, sw = 2, o = 1, extra = ''): string =>
  `<path d="${d}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${n(sw)}" stroke-linecap="round" stroke-linejoin="round"` : ''}${o < 1 ? ` opacity="${o}"` : ''}${extra ? ` ${extra}` : ''}/>`

export const T = (x: number, y: number, size: number, fill: string, value: string, weight = 800, extra = ''): string =>
  `<text x="${n(x)}" y="${n(y)}" font-family="'Segoe UI', 'Helvetica Neue', Arial, sans-serif" font-size="${n(size)}" font-weight="${weight}" fill="${fill}"${extra ? ` ${extra}` : ''}>${esc(value)}</text>`

export const TextCentered = (cx: number, y: number, size: number, fill: string, value: string, weight = 800, extra = ''): string =>
  T(cx, y, size, fill, value, weight, `text-anchor="middle" ${extra}`)

/* ------------------------------- text placeholders ------------------------- */

export const lines = (
  x: number,
  y: number,
  widths: number[],
  opts: { gap?: number; h?: number; fill?: string; o?: number } = {},
): string => {
  const { gap = 12, h = 5, fill = C.slate300, o = 1 } = opts
  return widths.map((w, i) => R(x, y + i * (h + gap), w, h, fill, h / 2, o)).join('')
}

export const linesCentered = (
  cx: number,
  y: number,
  widths: number[],
  opts: { gap?: number; h?: number; fill?: string; o?: number } = {},
): string => {
  const { gap = 12, h = 5, fill = C.slate300, o = 1 } = opts
  return widths.map((w, i) => R(cx - w / 2, y + i * (h + gap), w, h, fill, h / 2, o)).join('')
}

export const eyebrow = (x: number, y: number, color = C.teal, w = 30): string =>
  `${Ln(x, y, x + 14, y, color, 2.5)}${R(x + 20, y - 2.5, w, 5, color, 2.5)}`

export const eyebrowCentered = (cx: number, y: number, color = C.teal, w = 56): string => {
  const total = w + 24
  const x = cx - total / 2
  return `${Ln(x, y, x + 14, y, color, 2.5)}${R(x + 20, y - 2.5, w, 5, color, 2.5)}`
}

export const button = (
  x: number,
  y: number,
  w = 86,
  h = 28,
  variant: 'primary' | 'outline' | 'ghost' = 'primary',
): string => {
  if (variant === 'primary') {
    return `${R(x, y, w, h, 'url(#gTeal)', h / 2)}${R(x + 14, y + h / 2 - 2, w - 36, 4, '#fff', 2, 0.92)}${P(
      `M${n(x + w - 24)} ${n(y + h / 2)}h9m-4-4l4 4-4 4`,
      'none',
      '#fff',
      2,
      0.95,
    )}`
  }
  if (variant === 'outline') {
    return `${R(x, y, w, h, '#fff', h / 2, 1, `stroke="${C.slate200}" stroke-width="1.2"`)}${R(x + 14, y + h / 2 - 2, w - 36, 4, C.navy, 2, 0.9)}${P(
      `M${n(x + w - 24)} ${n(y + h / 2)}h9m-4-4l4 4-4 4`,
      'none',
      C.navy,
      2,
      0.85,
    )}`
  }
  return `${R(x, y, w, h, '#ffffff', h / 2, 0.1, 'stroke="#ffffff" stroke-opacity=".4" stroke-width="1.2"')}${R(
    x + 14,
    y + h / 2 - 2,
    w - 36,
    4,
    '#fff',
    2,
    0.92,
  )}${P(`M${n(x + w - 24)} ${n(y + h / 2)}h9m-4-4l4 4-4 4`, 'none', '#fff', 2, 0.95)}`
}

export const card = (
  x: number,
  y: number,
  w: number,
  h: number,
  opts: { fill?: string; rx?: number; stroke?: string; shadow?: boolean; o?: number } = {},
): string => {
  const { fill = C.white, rx = 16, stroke = C.slate200, shadow = true, o = 1 } = opts
  const body = R(x, y, w, h, fill, rx, o, stroke ? `stroke="${stroke}" stroke-width="1"` : '')
  return shadow ? `<g filter="url(#liftSm)">${body}</g>` : body
}

export const pill = (x: number, y: number, w: number, h: number, fill: string, o = 1, stroke = ''): string =>
  R(x, y, w, h, fill, h / 2, o, stroke ? `stroke="${stroke}" stroke-width="1"` : '')

export const gridLines = (
  x: number,
  y: number,
  w: number,
  h: number,
  step = 24,
  color = '#ffffff',
  o = 0.06,
): string => {
  let out = ''
  for (let gx = x + step; gx < x + w; gx += step) out += Ln(gx, y, gx, y + h, color, 1, o)
  for (let gy = y + step; gy < y + h; gy += step) out += Ln(x, gy, x + w, gy, color, 1, o)
  return out
}

export const globeLines = (cx: number, cy: number, r: number, color = '#ffffff', o = 0.12): string =>
  `${Cc(cx, cy, r, 'none', 1, `stroke="${color}" stroke-opacity="${o}" stroke-width="1.2"`)}${Cc(
    cx,
    cy,
    r * 0.62,
    'none',
    1,
    `stroke="${color}" stroke-opacity="${o}" stroke-width="1.2"`,
  )}${Ln(cx - r, cy, cx + r, cy, color, 1.2, o)}`

/* ---------------------------------- icons ---------------------------------- */

const ICON_PATHS: Record<string, string[]> = {
  check: ['M5 12.5l4.2 4.2L19 7'],
  arrow: ['M5 12h14M13 6l6 6-6 6'],
  arrowUpRight: ['M7 17L17 7M8 7h9v9'],
  search: ['M11 4a7 7 0 100 14 7 7 0 000-14z', 'M20 20l-3.5-3.5'],
  plus: ['M12 5v14M5 12h14'],
  minus: ['M5 12h14'],
  shield: ['M12 3l7 3v6c0 4.2-2.8 7.4-7 9-4.2-1.6-7-4.8-7-9V6z', 'M9 12l2.2 2.2L15.5 10'],
  globe: ['M12 3a9 9 0 100 18 9 9 0 000-18z', 'M3 12h18', 'M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'],
  mail: ['M4 5h16v14H4z', 'M4 7l8 6 8-6'],
  phone: ['M5 4h4l2 5-2.5 1.5a12 12 0 005.5 5.5L16 13l5 2v4a2 2 0 01-2 2C10.6 21 3 13.4 3 5a2 2 0 012-1z'],
  chat: ['M4 5h16v11H9l-5 4z'],
  download: ['M12 4v11M7 11l5 5 5-5M5 20h14'],
  file: ['M7 3h7l5 5v13H7z', 'M14 3v5h5'],
  clock: ['M12 3a9 9 0 100 18 9 9 0 000-18z', 'M12 7v5l3 2'],
  pin: ['M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z', 'M12 8a2 2 0 100 4 2 2 0 000-4z'],
  chart: ['M4 19V5M4 19h16', 'M8 15v-4M12 15V8M16 15v-6'],
  sliders: ['M4 7h9M17 7h3M4 17h3M11 17h9', 'M15 5v4M9 15v4'],
  rotate: ['M20 12a8 8 0 10-2.3 5.6', 'M20 4v6h-6'],
  sparkle: ['M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'],
  cube: ['M12 3l8 4.5v9L12 21l-8-4.5v-9z', 'M4 7.5l8 4.5 8-4.5M12 12v9'],
  layers: ['M12 3l9 5-9 5-9-5z', 'M3 13l9 5 9-5'],
  bolt: ['M13 3L5 14h6l-1 7 8-11h-6z'],
  send: ['M21 3L3 10l7 3 3 7z', 'M10 13L21 3'],
  lock: ['M6 11h12v9H6z', 'M8 11V8a4 4 0 018 0v3'],
  user: ['M12 12a4 4 0 100-8 4 4 0 000 8z', 'M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6'],
  truck: ['M3 6h11v10H3z', 'M14 9h4l3 3v4h-7z', 'M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z'],
  ship: ['M3 15h18l-2 5H5z', 'M6 15V9h12v6', 'M10 9V5h6v4', 'M13 5V2'],
  train: ['M6 4h12v12H6z', 'M6 10h12', 'M9 20l2-4M15 20l-2-4', 'M9 7h6'],
  leaf: ['M20 4C10 4 4 9 4 16c0 2 2 4 4 4 7 0 12-6 12-16z', 'M4 20c4-5 8-8 13-11'],
  heart: ['M12 20s-7-4.4-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.6-7 10-7 10z'],
  code: ['M8 7l-5 5 5 5M16 7l5 5-5 5'],
  target: ['M12 3a9 9 0 100 18 9 9 0 000-18z', 'M12 8a4 4 0 100 8 4 4 0 000-8z', 'M12 11.2v1.6'],
  award: ['M12 3a6 6 0 100 12 6 6 0 000-12z', 'M8.5 14l-1.5 7 5-3 5 3-1.5-7'],
}

export function icon(
  name: keyof typeof ICON_PATHS | string,
  cx: number,
  cy: number,
  size = 18,
  color = C.navy,
  sw = 2.2,
  o = 1,
): string {
  const paths = ICON_PATHS[name] || ICON_PATHS.sparkle
  const s = size / 24
  return `<g transform="translate(${n(cx - size / 2)} ${n(cy - size / 2)}) scale(${n(s * 1000) / 1000})" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''}>${paths
    .map((d) => `<path d="${d}"/>`)
    .join('')}</g>`
}

export function iconBadge(
  cx: number,
  cy: number,
  r: number,
  name: string,
  opts: { bg?: string; fg?: string; size?: number; ring?: boolean } = {},
): string {
  const { bg = 'url(#gTeal)', fg = '#ffffff', size = r * 1.05, ring = false } = opts
  return `${ring ? Cc(cx, cy, r + 4, 'none', 1, `stroke="#ffffff" stroke-opacity=".28" stroke-width="2"`) : ''}${Cc(cx, cy, r, bg)}${icon(
    name,
    cx,
    cy,
    size,
    fg,
    2.3,
  )}`
}

export function playButton(cx: number, cy: number, r = 20, bg = '#ffffff', fg = C.navy): string {
  const tri = r * 0.42
  return `${Cc(cx, cy, r + 8, '#ffffff', 0.16)}${Cc(cx, cy, r, bg, 0.96)}${P(
    `M${n(cx - tri * 0.55)} ${n(cy - tri)} L${n(cx + tri * 1.05)} ${n(cy)} L${n(cx - tri * 0.55)} ${n(cy + tri)} Z`,
    fg,
  )}`
}

export function chevron(cx: number, cy: number, dir: 'left' | 'right' | 'up' | 'down', size = 8, color = C.navy, sw = 2.4): string {
  const d =
    dir === 'right'
      ? `M${cx - size * 0.45} ${cy - size} L${cx + size * 0.45} ${cy} L${cx - size * 0.45} ${cy + size}`
      : dir === 'left'
        ? `M${cx + size * 0.45} ${cy - size} L${cx - size * 0.45} ${cy} L${cx + size * 0.45} ${cy + size}`
        : dir === 'down'
          ? `M${cx - size} ${cy - size * 0.45} L${cx} ${cy + size * 0.45} L${cx + size} ${cy - size * 0.45}`
          : `M${cx - size} ${cy + size * 0.45} L${cx} ${cy - size * 0.45} L${cx + size} ${cy + size * 0.45}`
  return P(d, 'none', color, sw)
}

const STAR_POLY = (() => {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 1 : 0.46
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    pts.push(`${n(Math.cos(a) * r)},${n(Math.sin(a) * r)}`)
  }
  return pts.join(' ')
})()

export function star(cx: number, cy: number, r: number, fill = C.amber): string {
  return `<polygon points="${STAR_POLY}" transform="translate(${n(cx)} ${n(cy)}) scale(${n(r)})" fill="${fill}"/>`
}

export function stars(x: number, y: number, opts: { n?: number; size?: number; gap?: number; color?: string } = {}): string {
  const { n: count = 5, size = 5, gap = 14, color = C.amber } = opts
  let out = ''
  for (let i = 0; i < count; i++) out += star(x + i * gap, y, size, color)
  return out
}

/* ---------------------------------- photos --------------------------------- */

export function photo(
  ctx: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  motif: string = 'abstract',
  tone?: string,
  rx = 12,
): string {
  const grad = tone ? TONE_GRAD[tone] || 'gTeal' : MOTIF_GRAD[motif] || 'gTeal'
  const X = (p: number) => x + w * p
  const Y = (p: number) => y + h * p
  const M = Math.min(w, h)
  let inner = `<ellipse cx="${n(X(0.8))}" cy="${n(Y(0.12))}" rx="${n(w * 0.48)}" ry="${n(h * 0.38)}" fill="url(#rHi)"/>`

  if (motif === 'foil') {
    inner += Cc(X(0.7), Y(0.36), M * 0.27, '#ffffff', 0.17)
    inner += Cc(X(0.7), Y(0.36), M * 0.2, 'none', 1, `stroke="#ffffff" stroke-opacity=".3" stroke-width="${n(M * 0.035)}"`)
    inner += R(X(0.1), Y(0.56), w * 0.4, h * 0.2, '#ffffff', M * 0.04, 0.22)
    inner += Cc(X(0.66), Y(0.72), M * 0.13, 'none', 1, `stroke="#ffffff" stroke-opacity=".36" stroke-width="${n(M * 0.055)}"`)
  } else if (motif === 'machine') {
    for (let i = 1; i < 5; i++) inner += Ln(X(i * 0.2), Y(0), X(i * 0.2), Y(1), '#ffffff', 1, 0.08)
    for (let j = 1; j < 3; j++) inner += Ln(X(0), Y(j * 0.33), X(1), Y(j * 0.33), '#ffffff', 1, 0.08)
    inner += R(X(0.1), Y(0.72), w * 0.72, h * 0.1, '#061321', M * 0.02, 0.7)
    inner += R(X(0.2), Y(0.42), w * 0.46, h * 0.3, '#e2e8f0', M * 0.05, 0.95)
    inner += R(X(0.28), Y(0.55), w * 0.14, h * 0.06, '#0ea5e9', 2, 0.95)
    inner += Cc(X(0.58), Y(0.57), M * 0.036, '#14b8a6', 0.95)
    inner += R(X(0.41), Y(0.16), w * 0.06, h * 0.28, '#94a3b8', 2)
    inner += R(X(0.34), Y(0.25), w * 0.2, h * 0.13, '#38bdf8', M * 0.03, 0.95)
    inner += Cc(X(0.46), Y(0.74), M * 0.028, '#fbbf24', 0.95)
    inner += Cc(X(0.54), Y(0.7), M * 0.018, '#fde68a', 0.9)
  } else if (motif === 'port') {
    inner += Cc(X(0.78), Y(0.24), M * 0.1, '#fef3c7', 0.92)
    inner += R(X(0), Y(0.63), w, h * 0.37, '#0c4a6e', 0, 0.5)
    inner += R(X(0), Y(0.63), w, 2, '#e0f2fe', 0, 0.35)
    inner += P(
      `M${n(X(0.24))} ${n(Y(0.66))} L${n(X(0.24))} ${n(Y(0.12))} M${n(X(0.14))} ${n(Y(0.21))} L${n(X(0.24))} ${n(Y(0.12))} L${n(X(0.64))} ${n(Y(0.14))} M${n(X(0.58))} ${n(Y(0.14))} L${n(X(0.58))} ${n(Y(0.42))}`,
      'none',
      '#ffffff',
      Math.max(1.6, M * 0.022),
      0.85,
    )
    const cw = w * 0.09
    const ch = h * 0.09
    const cols = ['#fb7185', '#fbbf24', '#2dd4bf', '#38bdf8', '#fbbf24']
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4 - row; col++) {
        inner += R(X(0.3) + col * (cw + 2), Y(0.62) - (row + 1) * (ch + 2), cw, ch, cols[(col + row) % cols.length], 2, 0.92)
      }
    }
  } else if (motif === 'crate') {
    inner += R(X(0), Y(0.74), w, h * 0.26, '#78350f', 0, 0.25)
    inner += R(X(0.58), Y(0.48), w * 0.24, h * 0.28, '#e9b872', M * 0.02, 0.95)
    inner += R(X(0.58), Y(0.48), w * 0.24, h * 0.06, '#f8dcb4', M * 0.02, 0.9)
    inner += R(X(0.68), Y(0.48), w * 0.04, h * 0.28, '#b7793f', 0, 0.6)
    inner += R(X(0.16), Y(0.32), w * 0.42, h * 0.44, '#f6d3a0', M * 0.03, 0.98)
    inner += R(X(0.16), Y(0.32), w * 0.42, h * 0.1, '#fbe3c0', M * 0.03, 0.95)
    inner += R(X(0.345), Y(0.32), w * 0.05, h * 0.44, '#c58a4b', 0, 0.75)
    inner += R(X(0.22), Y(0.54), w * 0.11, h * 0.11, '#ffffff', 2, 0.5)
    inner += R(X(0.25), Y(0.57), w * 0.05, h * 0.03, '#b45309', 1, 0.5)
  } else if (motif === 'roll') {
    const cx = X(0.5)
    const cy = Y(0.5)
    inner += Cc(cx + w * 0.04, cy + h * 0.05, M * 0.36, '#063d3a', 0.22)
    inner += Cc(cx, cy, M * 0.34, '#ffffff', 0.18)
    inner += Cc(cx, cy, M * 0.28, '#0f766e', 0.5)
    inner += Cc(cx, cy, M * 0.21, '#ffffff', 0.26)
    inner += Cc(cx, cy, M * 0.13, '#0f766e', 0.55)
    inner += Cc(cx, cy, M * 0.06, '#ffffff', 0.45)
    inner += Cc(cx, cy, M * 0.28, 'none', 1, `stroke="#ffffff" stroke-opacity=".42" stroke-width="${n(Math.max(1.5, M * 0.03))}"`)
  } else if (motif === 'chip') {
    inner += P(
      `M${n(X(0.1))} ${n(Y(0.3))} H${n(X(0.28))} V${n(Y(0.5))} H${n(X(0.36))} M${n(X(0.64))} ${n(Y(0.32))} H${n(X(0.82))} V${n(Y(0.2))} M${n(X(0.64))} ${n(Y(0.68))} H${n(X(0.78))} V${n(Y(0.82))} H${n(X(0.9))} M${n(X(0.5))} ${n(Y(0.64))} V${n(Y(0.82))}`,
      'none',
      '#2dd4bf',
      Math.max(1.6, M * 0.025),
      0.55,
    )
    const cx = X(0.5)
    const cy = Y(0.5)
    const cw = w * 0.34
    const ch = h * 0.34
    for (let i = 0; i < 4; i++) {
      const off = (i + 0.5) / 4
      inner += R(cx - cw / 2 - M * 0.07, cy - ch / 2 + ch * off - M * 0.015, M * 0.07, M * 0.03, '#94a3b8', 1, 0.9)
      inner += R(cx + cw / 2, cy - ch / 2 + ch * off - M * 0.015, M * 0.07, M * 0.03, '#94a3b8', 1, 0.9)
    }
    inner += R(cx - cw / 2, cy - ch / 2, cw, ch, '#0f172a', M * 0.05, 1, `stroke="#2dd4bf" stroke-opacity=".7" stroke-width="${n(Math.max(1.4, M * 0.025))}"`)
    inner += R(cx - cw * 0.24, cy - ch * 0.24, cw * 0.48, ch * 0.48, 'url(#gTeal)', M * 0.025)
    inner += Cc(cx, cy, M * 0.035, '#fbbf24', 0.95)
  } else if (motif === 'factory') {
    inner += Cc(X(0.2), Y(0.2), M * 0.07, '#ffffff', 0.18)
    inner += Cc(X(0.26), Y(0.16), M * 0.05, '#ffffff', 0.14)
    inner += R(X(0.15), Y(0.24), w * 0.06, h * 0.36, '#0f172a', 0, 0.6)
    inner += R(X(0.1), Y(0.5), w * 0.8, h * 0.3, '#0b1a2e', M * 0.03, 0.7)
    inner += P(
      `M${n(X(0.1))} ${n(Y(0.5))} L${n(X(0.24))} ${n(Y(0.38))} L${n(X(0.24))} ${n(Y(0.5))} L${n(X(0.4))} ${n(Y(0.38))} L${n(X(0.4))} ${n(Y(0.5))} L${n(X(0.56))} ${n(Y(0.38))} L${n(X(0.56))} ${n(Y(0.5))} L${n(X(0.74))} ${n(Y(0.38))} L${n(X(0.74))} ${n(Y(0.5))} L${n(X(0.9))} ${n(Y(0.5))} Z`,
      '#0b1a2e',
      null,
      0,
      0.78,
    )
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 5; col++) {
        const fill = (col + row) % 3 === 0 ? '#2dd4bf' : '#fcd34d'
        inner += R(X(0.16) + col * w * 0.14, Y(0.56) + row * h * 0.1, w * 0.085, h * 0.06, fill, 1, 0.82)
      }
    }
    inner += R(X(0.03), Y(0.8), w * 0.94, h * 0.035, '#061321', 0, 0.35)
  } else if (motif === 'person') {
    inner += `<ellipse cx="${n(X(0.5))}" cy="${n(Y(0.98))}" rx="${n(w * 0.34)}" ry="${n(h * 0.3)}" fill="#ffffff" fill-opacity=".34"/>`
    inner += Cc(X(0.5), Y(0.42), M * 0.17, '#ffffff', 0.46)
    inner += P(
      `M${n(X(0.33))} ${n(Y(0.41))} C${n(X(0.34))} ${n(Y(0.2))} ${n(X(0.66))} ${n(Y(0.2))} ${n(X(0.67))} ${n(Y(0.41))} C${n(X(0.6))} ${n(Y(0.33))} ${n(X(0.4))} ${n(Y(0.33))} ${n(X(0.33))} ${n(Y(0.41))} Z`,
      '#0b1a2e',
      null,
      0,
      0.26,
    )
  } else {
    inner += Cc(X(0.78), Y(0.3), M * 0.3, '#ffffff', 0.14)
    inner += Cc(X(0.2), Y(0.8), M * 0.34, '#ffffff', 0.1)
    inner += Cc(X(0.78), Y(0.3), M * 0.2, 'none', 1, `stroke="#ffffff" stroke-opacity=".28" stroke-width="${n(Math.max(1.5, M * 0.03))}"`)
    inner += P(
      `M${n(X(0.08))} ${n(Y(0.7))} Q${n(X(0.3))} ${n(Y(0.48))} ${n(X(0.48))} ${n(Y(0.66))} T${n(X(0.94))} ${n(Y(0.52))}`,
      'none',
      '#ffffff',
      Math.max(2, M * 0.028),
      0.22,
    )
  }

  return `${R(x, y, w, h, `url(#${grad})`, rx)}${ctx.clip(x, y, w, h, rx, inner)}${R(
    x + 0.5,
    y + 0.5,
    w - 1,
    h - 1,
    'none',
    rx,
    1,
    'stroke="#ffffff" stroke-opacity=".18" stroke-width="1"',
  )}`
}

export const photoShade = (ctx: Ctx, x: number, y: number, w: number, h: number, rx = 12, dir: 'bottom' | 'left' = 'bottom'): string =>
  ctx.clip(x, y, w, h, rx, R(x, y, w, h, dir === 'left' ? 'url(#gFadeL)' : 'url(#gFadeB)'))

export function avatar(ctx: Ctx, cx: number, cy: number, r: number, tone = 'teal'): string {
  const grad = TONE_GRAD[tone] || 'gTeal'
  const inner = `${Cc(cx, cy, r, `url(#${grad})`)}<ellipse cx="${n(cx)}" cy="${n(cy + r * 0.95)}" rx="${n(r * 0.78)}" ry="${n(r * 0.62)}" fill="#ffffff" fill-opacity=".38"/>${Cc(
    cx,
    cy - r * 0.15,
    r * 0.36,
    '#ffffff',
    0.55,
  )}`
  return `${ctx.clip(cx - r, cy - r, r * 2, r * 2, r, inner)}${Cc(cx, cy, r, 'none', 1, 'stroke="#ffffff" stroke-opacity=".6" stroke-width="1.5"')}`
}

/* ------------------------------- misc helpers ------------------------------ */

export function logoMark(x: number, y: number, size: number, variant: number, color = C.slate500, accent = C.teal): string {
  const cx = x + size / 2
  const cy = y + size / 2
  const r = size / 2
  const v = variant % 6
  if (v === 0) return `${Cc(cx, cy, r, color, 0.9)}${Cc(cx, cy, r * 0.45, '#ffffff', 0.85)}`
  if (v === 1) return `${R(x, y, size, size, color, size * 0.28, 0.9)}${P(`M${x + size * 0.28} ${y + size * 0.7} L${x + size * 0.5} ${y + size * 0.3} L${x + size * 0.72} ${y + size * 0.7}`, 'none', '#ffffff', 2.2, 0.9)}`
  if (v === 2) return `${P(`M${cx} ${y} L${x + size} ${cy} L${cx} ${y + size} L${x} ${cy} Z`, color, null, 0, 0.9)}${Cc(cx, cy, r * 0.3, accent, 0.95)}`
  if (v === 3) return `${Cc(cx, cy, r, 'none', 1, `stroke="${color}" stroke-width="${n(size * 0.22)}"`)}${Cc(cx, cy, r * 0.26, accent, 0.9)}`
  if (v === 4) return `${R(x, y + size * 0.18, size * 0.42, size * 0.64, color, size * 0.1, 0.9)}${R(x + size * 0.56, y, size * 0.44, size * 0.82, accent, size * 0.1, 0.9)}`
  return `${P(`M${x + size * 0.1} ${y + size * 0.75} L${x + size * 0.36} ${y + size * 0.25} L${x + size * 0.56} ${y + size * 0.55} L${x + size * 0.72} ${y + size * 0.36} L${x + size * 0.94} ${y + size * 0.75} Z`, color, null, 0, 0.88)}`
}

export function logoWordmark(
  x: number,
  y: number,
  w: number,
  variant: number,
  opts: { markColor?: string; barColor?: string; accent?: string; size?: number } = {},
): string {
  const { markColor = C.slate500, barColor = C.slate400, accent = C.teal, size = 22 } = opts
  return `${logoMark(x, y, size, variant, markColor, accent)}${R(x + size + 8, y + size / 2 - 3.5, Math.max(20, w - size - 8), 7, barColor, 3.5, 0.85)}`
}

/** Draws a tiny badge with a number/icon — shared by step, tab and list previews. */
export function numberBadge(cx: number, cy: number, r: number, label: string, opts: { fill?: string; fg?: string; stroke?: string } = {}): string {
  const { fill = 'url(#gTeal)', fg = '#ffffff', stroke = '' } = opts
  return `${Cc(cx, cy, r, fill, 1, stroke ? `stroke="${stroke}" stroke-width="1.5"` : '')}${TextCentered(cx, cy + r * 0.32, r * 0.82, fg, label, 800)}`
}
