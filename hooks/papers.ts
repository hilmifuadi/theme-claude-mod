import type { ThemeMessageRule } from 'claude-code'

import * as fuji from './fuji'
import * as kanbara from './kanbara'

// Bentuk kertas balon chat. U dan U2 ikut mode terang/gelap lewat nama warna pesan; bg-assistant-message
// dipakai sebagai warna lapis kedua, karena balon Claude sendiri memakai surface-2.
const U = 'bg-user-message'
const U2 = 'bg-assistant-message'
const PAPER = 'surface-2'

type Vector = NonNullable<Extract<NonNullable<ThemeMessageRule['fill']>, { vector: unknown }>['vector']>
type Pair = { user: ThemeMessageRule; assistant: ThemeMessageRule }

const round = (x: number, y: number, right: number, bottom: number, r: number): string =>
  `M${x + r} ${y}H${right - r}A${r} ${r} 0 0 1 ${right} ${y + r}V${bottom - r}A${r} ${r} 0 0 1 ${right - r} ${bottom}H${x + r}A${r} ${r} 0 0 1 ${x} ${bottom - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`

type Pad = readonly [top: number, right: number, bottom: number, left: number]
const user = (vector: Vector, [paddingTop, paddingRight, paddingBottom, paddingLeft]: Pad = [12, 22, 12, 22], rotate?: number): ThemeMessageRule => ({
  color: 'text-user-message',
  backgroundColor: U,
  paddingTop,
  paddingRight,
  paddingBottom,
  paddingLeft,
  shadow: { y: 4, blur: 7, color: '#0b1a3c59' },
  fill: { vector },
  ...(rotate === undefined ? {} : { rotate }),
})
const assistant = (vector: Vector, [paddingTop, paddingRight, paddingBottom, paddingLeft]: Pad = [20, 26, 20, 26]): ThemeMessageRule => ({
  color: 'text-primary',
  backgroundColor: PAPER,
  paddingTop,
  paddingRight,
  paddingBottom,
  paddingLeft,
  shadow: { y: 5, blur: 8, color: '#0b1a3c4d' },
  fill: { vector },
})

// Dua lembar bertumpuk, yang belakang menyembul di kanan bawah.
const stacked = (r: number, off: number, back: string): Pair => {
  const sheets = (front: typeof U | typeof PAPER, color: typeof U2 | `#${string}`): Vector => ({
    viewBox: 80,
    slice: [r, r + off, r + off, r],
    paths: [
      { d: round(off, off, 80, 80, r), color },
      { d: round(0, 0, 80 - off, 80 - off, r), color: front },
    ],
  })

  return {
    user: user(sheets(U, U2), [12, 20 + off, 12 + off, 20]),
    assistant: assistant(sheets(PAPER, back as `#${string}`), [20, 24 + off, 20 + off, 24]),
  }
}

// Tanpa `repeat`: sambungan antar ubinnya tampak sebagai garis pada lebar dan skala layar tertentu.
// Jadi gelombang kecil diam di sudut, dan satu gelombang panjang di tengah ikut melar.
const foam = ([[8, 7], [22, 2], [26, 7]] as const).map(([y, r]) => `M8 ${y}a7 ${r} 0 0 0 0 ${2 * r}ZM36 ${y}a7 ${r} 0 0 1 0 ${2 * r}Z`).join('')
type Color = typeof U | typeof U2 | `#${string}`
const foamy = (front: Color, back: Color): Vector => ({
  viewBox: [44, 48],
  slice: [22, 12, 22, 12],
  paths: [
    { d: foam, color: back },
    { d: 'M7 0H37V48H7Z', color: front },
  ],
})
// Bunga sakura di (cx, cy): lima kelopak diputar, ditulis sebagai titik jadi.
const sakura = (cx: number, cy: number): string =>
  [0, 72, 144, 216, 288]
    .map(deg => {
      const [c, s] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)]
      const at = (x: number, y: number): string => `${(cx + x * c - y * s).toFixed(1)} ${(cy + x * s + y * c).toFixed(1)}`

      return `M${at(0, 0)}C${at(-7, -5)} ${at(-8, -13)} ${at(-3, -18)}L${at(0, -15)}L${at(3, -18)}C${at(8, -13)} ${at(7, -5)} ${at(0, 0)}Z`
    })
    .join('')
// Sudut dipotong cekung, seperti plakat kuil.
const notched = (size: number, n: number): string =>
  `M${n} 0H${size - n}A${n} ${n} 0 0 0 ${size} ${n}V${size - n}A${n} ${n} 0 0 0 ${size - n} ${size}H${n}A${n} ${n} 0 0 0 0 ${size - n}V${n}A${n} ${n} 0 0 0 ${n} 0Z`
const scallop = `M12 0H72A12 12 0 0 1 84 12V78${'a6 6 0 0 1 -12 0'.repeat(7)}V12A12 12 0 0 1 12 0Z`
const lace = (color: typeof U | typeof PAPER): Vector => ({ viewBox: 84, slice: [12, 36, 12, 36], paths: [{ d: scallop, color }] })
const rings = (front: typeof U | typeof PAPER, inner: typeof U2 | `#${string}`, outer: `#${string}`): Vector => ({
  viewBox: 96,
  slice: 32,
  paths: [
    { d: round(0, 0, 96, 96, 30), color: outer },
    { d: round(5, 5, 91, 91, 25), color: inner },
    { d: round(10, 10, 86, 86, 20), color: front },
  ],
})

export const PAPERS = {
  fuji,
  kanbara,
  tumpuk: stacked(16, 6, '#f5a59a'),
  lembah: stacked(16, 6, '#ffb870'),
  memphis: stacked(18, 8, '#ffd02e'),
  // Scalloped: tepi bawah bergelombang seperti renda kertas.
  renda: {
    user: user(lace(U), [12, 20, 18, 20]),
    assistant: assistant(lace(PAPER), [20, 24, 26, 24]),
  },
  plakat: {
    user: user({ viewBox: 48, slice: 12, paths: [{ d: notched(48, 10), color: U }] }),
    assistant: assistant(
      {
        viewBox: 104,
        slice: [48, 48, 16, 16],
        paths: [
          { d: notched(104, 15), color: PAPER },
          { d: sakura(78, 29), color: '#ff86b3' },
          { d: 'M75 29a3 3 0 1 0 6 0a3 3 0 1 0-6 0Z', color: '#e0336f' },
        ],
      },
      [20, 48, 20, 26],
    ),
  },
  // Gulungan: tongkat kayu di atas dan bawah.
  gulungan: {
    user: user(
      {
        viewBox: 40,
        slice: [6, 6, 6, 12],
        paths: [
          { d: round(0, 0, 40, 40, 4), color: U2 },
          { d: 'M9 0H36A4 4 0 0 1 40 4V36A4 4 0 0 1 36 40H9Z', color: U },
        ],
      },
      [12, 20, 12, 28],
    ),
    assistant: assistant(
      {
        viewBox: 96,
        slice: [18, 26, 18, 26],
        paths: [
          { d: 'M10 8H86V88H10Z', color: PAPER },
          { d: round(0, 0, 96, 15, 7) + round(0, 81, 96, 96, 7), color: '#e0981a' },
          { d: 'M14 0H82V15H14ZM14 81H82V96H14Z', color: '#a3262a' },
        ],
      },
      [30, 30, 30, 30],
    ),
  },
  lipat: {
    user: user(
      {
        viewBox: 64,
        slice: 20,
        paths: [
          { d: 'M0 0H46L64 18V64H18L0 46Z', color: U },
          { d: 'M46 0L64 18H46ZM0 46L18 64V46Z', color: U2 },
        ],
      },
      [14, 26, 14, 26],
    ),
    assistant: assistant(
      {
        viewBox: 80,
        slice: [30, 30, 8, 8],
        paths: [
          { d: 'M0 0H52L80 28V80H0Z', color: PAPER },
          { d: 'M52 0L80 28H52Z', color: '#8fb0e6' },
        ],
      },
      [20, 36, 20, 26],
    ),
  },
  awan: { user: user(rings(U, U2, '#ffffff'), [20, 30, 20, 30]), assistant: assistant(rings(PAPER, '#ffb454', '#b8434a'), [28, 34, 28, 34]) },
  ombak: {
    user: user(foamy(U, U2), [12, 24, 12, 24]),
    assistant: assistant(
      {
        viewBox: 96,
        slice: [46, 46, 12, 12],
        paths: [
          { d: 'M0 7H89V96H0Z', color: '#2c6dc4' },
          { d: 'M7 0H96V89H7Z', color: PAPER },
          { d: round(56, 10, 86, 40, 4), color: '#d8292c' },
          { d: 'M71 16V33M63 21V33H79V21', strokeWidth: 2.4, color: '#fff6e6' },
        ],
      },
      [20, 48, 26, 30],
    ),
  },
  // Kertas tempel yang sudutnya terlipat; jawaban Claude ditempel selotip.
  tempel: {
    user: user(
      {
        viewBox: 64,
        slice: [6, 22, 22, 6],
        paths: [
          { d: 'M0 0H64V44L44 64H0Z', color: U },
          { d: 'M64 44L44 64V44Z', color: U2 },
        ],
      },
      [12, 26, 14, 20],
      -1.4,
    ),
    assistant: assistant(
      {
        viewBox: 112,
        slice: [36, 48, 8, 48],
        paths: [
          { d: round(4, 8, 108, 112, 3), color: PAPER },
          { d: 'M0 22L38 4L44 16L6 34Z', color: '#ff8fb0' },
          { d: 'M112 22L74 4L68 16L106 34Z', color: '#7db4ff' },
        ],
      },
      [36, 30, 22, 30],
    ),
  },
} satisfies Record<string, Pair>

