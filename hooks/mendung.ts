import type { ThemeMessageRule } from 'claude-code'

// Balon tema 8. Hiasan harus di luar area teks + 4 px: aplikasi mengecat backgroundColor di sana.

type Circle = readonly [x: number, y: number, r: number]
const dot = ([x, y, r]: Circle): string => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`
// Satu lapis awan batik: kotak bersama tonjolan di sudutnya, semuanya menyusut sejauh `inset`.
const layer = ([x, y, right, bottom]: readonly [number, number, number, number], lobes: readonly Circle[], inset: number): string =>
  `M${x + inset} ${y + inset}H${right - inset}V${bottom - inset}H${x + inset}Z` +
  lobes.flatMap(([cx, cy, r]) => (r - inset > 1 ? [dot([cx, cy, r - inset])] : [])).join('')
// Ikal khas Mega Mendung.
const curl = (x: number, y: number): string => `M${x + 5} ${y - 3}C${x + 2} ${y - 7} ${x - 5} ${y - 5} ${x - 5} ${y}C${x - 5} ${y + 5} ${x + 2} ${y + 6} ${x + 3} ${y + 2}C${x + 3.5} ${y - 0.5} ${x} ${y - 1.5} ${x - 1} ${y + 0.5}`

// Titik tengah tonjolannya di dekat tepi isi, supaya menyatu jadi awan dan bukan lingkaran lepas.
const USER_BOX = [10, 9, 110, 63] as const
const USER_LOBES = [[20, 20, 16], [35, 15, 13], [85, 15, 13], [100, 20, 16], [20, 53, 14], [34, 57, 11], [86, 57, 11], [100, 53, 14]] as const
// Awan biru berlapis dengan ikal di kanan.
export const user: ThemeMessageRule = {
  color: '#ffffff',
  backgroundColor: '#1c4fae',
  paddingTop: 22,
  paddingRight: 44,
  paddingBottom: 22,
  paddingLeft: 27,
  shadow: { y: 5, blur: 8, color: '#1a082266' },
  fill: {
    vector: {
      viewBox: [120, 72],
      slice: [36, 48, 33, 48],
      paths: [
        { d: layer(USER_BOX, USER_LOBES, 0), color: '#12357d' },
        { d: layer(USER_BOX, USER_LOBES, 2), color: '#2f6fd6' },
        { d: layer(USER_BOX, USER_LOBES, 4), color: '#84bbfa' },
        { d: layer(USER_BOX, USER_LOBES, 6), color: '#f4f9ff' },
        { d: layer(USER_BOX, USER_LOBES, 7.5), color: '#1c4fae' },
        { d: curl(91, 29), strokeWidth: 2.4, color: '#9fcbff' },
      ],
    },
  },
}

const BOX = [10, 14, 120, 106] as const
const LOBES = [[22, 28, 20], [33, 20, 15], [97, 20, 15], [108, 28, 20], [22, 92, 18], [35, 97, 13], [95, 97, 13], [108, 92, 18]] as const
const SMALL = [90, 12, 122, 26] as const
const SMALL_LOBES = [[92, 17, 9], [102, 12, 11], [113, 14, 10], [120, 18, 8]] as const
// Awan merah-emas berlapis berisi kertas, dengan awan biru kecil hinggap di sudut kanan atas.
export const assistant: ThemeMessageRule = {
  color: 'text-primary',
  backgroundColor: 'surface-2',
  paddingTop: 34,
  paddingRight: 34,
  paddingBottom: 34,
  paddingLeft: 34,
  shadow: { y: 6, blur: 10, color: '#1a082259' },
  fill: {
    vector: {
      viewBox: [130, 120],
      slice: [48, 48, 46, 48],
      paths: [
        { d: layer(BOX, LOBES, 0), color: '#a81c3a' },
        { d: layer(BOX, LOBES, 2.4), color: '#e0453c' },
        { d: layer(BOX, LOBES, 4.8), color: '#f58a3c' },
        { d: layer(BOX, LOBES, 7.2), color: '#ffc65c' },
        { d: layer(BOX, LOBES, 9.6), color: 'surface-2' },
        { d: layer(SMALL, SMALL_LOBES, 0), color: '#12357d' },
        { d: layer(SMALL, SMALL_LOBES, 2), color: '#2f6fd6' },
        { d: layer(SMALL, SMALL_LOBES, 4), color: '#ffffff' },
        { d: curl(103, 13), strokeWidth: 1.8, color: '#2f6fd6' },
      ],
    },
  },
}
