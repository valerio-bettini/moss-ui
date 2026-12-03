/** Colour maths for the theme guard: WCAG contrast and CIEDE2000 distance, on `#rrggbb` colours. */

type Rgb = readonly [number, number, number]
type Lab = readonly [number, number, number]

const HEX6 = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i
const RAD = Math.PI / 180

export function parseHex(hex: string): Rgb {
  const m = HEX6.exec(hex)
  if (!m) throw new Error(`Not a #rrggbb colour: ${hex}`)
  return [1, 2, 3].map((i) => Number.parseInt(m[i] ?? '', 16)) as unknown as Rgb
}

export function toHex(rgb: Rgb): string {
  return `#${rgb.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`
}

/** `a` over `b`: the colour of mixing `percent` of `a` with the rest of `b` (sRGB, as `color-mix`). */
export function mix(a: string, percent: number, b: string): string {
  const [ra, rb] = [parseHex(a), parseHex(b)]
  const t = percent / 100
  return toHex(ra.map((c, i) => c * t + (rb[i] ?? 0) * (1 - t)) as unknown as Rgb)
}

const linear = (c: number) => {
  const s = c / 255
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

function xyz(hex: string): [number, number, number] {
  const [r, g, b] = parseHex(hex).map(linear) as [number, number, number]
  return [
    r * 0.4124564 + g * 0.3575761 + b * 0.1804375,
    r * 0.2126729 + g * 0.7151522 + b * 0.072175,
    r * 0.0193339 + g * 0.119192 + b * 0.9503041,
  ]
}

/** WCAG contrast ratio, 1 to 21. */
export function contrast(a: string, b: string): number {
  const [la, lb] = [xyz(a)[1], xyz(b)[1]]
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

export function toLab(hex: string): Lab {
  const [x, y, z] = xyz(hex)
  const f = (t: number) => (t > 216 / 24389 ? Math.cbrt(t) : ((24389 / 27) * t + 16) / 116)
  const [fx, fy, fz] = [f(x / 0.95047), f(y), f(z / 1.08883)]
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)]
}

const hueAngle = (b: number, a: number) => {
  const h = Math.atan2(b, a) / RAD
  return h < 0 ? h + 360 : h
}

function meanHue(h1: number, h2: number, chromaProduct: number): number {
  if (chromaProduct === 0) return h1 + h2
  if (Math.abs(h1 - h2) <= 180) return (h1 + h2) / 2
  return h1 + h2 < 360 ? (h1 + h2 + 360) / 2 : (h1 + h2 - 360) / 2
}

/** CIEDE2000 colour difference (Sharma, Wu and Dalal): 0 for the same colour, about 1 barely visible. */
export function deltaE(hexA: string, hexB: string): number {
  const [l1, a1, b1] = toLab(hexA)
  const [l2, a2, b2] = toLab(hexB)
  const cMean = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2
  const g = 0.5 * (1 - Math.sqrt(cMean ** 7 / (cMean ** 7 + 25 ** 7)))
  const [a1p, a2p] = [(1 + g) * a1, (1 + g) * a2]
  const [c1, c2] = [Math.hypot(a1p, b1), Math.hypot(a2p, b2)]
  const [h1, h2] = [c1 ? hueAngle(b1, a1p) : 0, c2 ? hueAngle(b2, a2p) : 0]
  let dh = c1 * c2 ? h2 - h1 : 0
  if (dh > 180) dh -= 360
  if (dh < -180) dh += 360
  const bigH = 2 * Math.sqrt(c1 * c2) * Math.sin((dh * RAD) / 2)
  const lMean = (l1 + l2) / 2
  const cBar = (c1 + c2) / 2
  const hBar = meanHue(h1, h2, c1 * c2)
  const t =
    1 -
    0.17 * Math.cos((hBar - 30) * RAD) +
    0.24 * Math.cos(2 * hBar * RAD) +
    0.32 * Math.cos((3 * hBar + 6) * RAD) -
    0.2 * Math.cos((4 * hBar - 63) * RAD)
  const rc = 2 * Math.sqrt(cBar ** 7 / (cBar ** 7 + 25 ** 7))
  const rt = -Math.sin(2 * 30 * Math.exp(-(((hBar - 275) / 25) ** 2)) * RAD) * rc
  const sl = 1 + (0.015 * (lMean - 50) ** 2) / Math.sqrt(20 + (lMean - 50) ** 2)
  const [dl, dc, dhh] = [
    (l2 - l1) / sl,
    (c2 - c1) / (1 + 0.045 * cBar),
    bigH / (1 + 0.015 * cBar * t),
  ]
  return Math.sqrt(dl ** 2 + dc ** 2 + dhh ** 2 + rt * dc * dhh)
}
