import type { ThemeMessageRule } from 'claude-code'

import * as fuji from './fuji'
import * as kanbara from './kanbara'
import * as koi from './koi'
import * as laut from './laut'
import * as lembah from './lembah'
import * as memphis from './memphis'
import * as mendung from './mendung'
import * as ombak from './ombak'
import * as origami from './origami'
import * as torii from './torii'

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

export const PAPERS = {
  fuji,
  kanbara,
  koi,
  laut,
  torii,
  lembah,
  memphis,
  origami,
  mendung,
  ombak,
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

