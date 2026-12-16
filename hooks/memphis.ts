import type { ThemeMessageRule } from 'claude-code'

// Balon tema 10. Hiasan harus di luar area teks + 4 px: aplikasi mengecat backgroundColor di sana.

// Garis tebalnya memakai warna teks, jadi terbaca di latar terang maupun gelap.
const INK = 'text-primary'
const dot = (cx: number, cy: number, r: number): string => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

const BALLOON = 'M13 12H106A10 10 0 0 1 116 22V58A10 10 0 0 1 106 68H104L106 80L90 68H13A10 10 0 0 1 3 58V22A10 10 0 0 1 13 12Z'
// Balon komik biru bergaris tebal, dengan bayangan merah muda dan bentuk-bentuk Memphis di sudutnya.
export const user: ThemeMessageRule = {
  color: '#ffffff',
  backgroundColor: '#2f5fe8',
  paddingTop: 24,
  paddingRight: 44,
  paddingBottom: 29,
  paddingLeft: 28,
  shadow: { y: 4, blur: 7, color: '#1a0b3340' },
  fill: {
    vector: {
      viewBox: [124, 84],
      slice: [30, 48, 36, 30],
      paths: [
        { d: 'M19 17H112A10 10 0 0 1 122 27V63A10 10 0 0 1 112 73H110L112 84L96 73H19A10 10 0 0 1 9 63V27A10 10 0 0 1 19 17Z', color: '#ff4f93' },
        { d: BALLOON, color: '#2f5fe8' },
        { d: 'M3 50A18 18 0 0 1 21 68H13A10 10 0 0 1 3 58Z', color: '#19c2a5' },
        { d: BALLOON, strokeWidth: 2.4, color: INK },
        { d: dot(105, 14, 12.5), color: '#ffd02e' },
        { d: dot(105, 14, 12.5), strokeWidth: 2.4, color: INK },
        { d: dot(105, 14, 5), color: '#ff7a3c' },
        { d: 'M86 59L91 53L96 59L101 53L106 59L110 54', strokeWidth: 2.8, color: '#ffffff' },
      ],
    },
  },
}

const WINDOW = 'M11 14H113A8 8 0 0 1 121 22V110A8 8 0 0 1 113 118H11A8 8 0 0 1 3 110V22A8 8 0 0 1 11 14Z'
// Jendela komputer 80-an: bilah judul merah muda bertombol bentuk, bayangan hijau toska, titik-titik dan zigzag di bawah.
export const assistant: ThemeMessageRule = {
  color: 'text-primary',
  backgroundColor: 'surface-2',
  paddingTop: 47,
  paddingRight: 38,
  paddingBottom: 38,
  paddingLeft: 26,
  shadow: { y: 5, blur: 9, color: '#1a0b3340' },
  fill: {
    vector: {
      viewBox: [130, 126],
      slice: [44, 48, 40, 48],
      paths: [
        { d: dot(102, 15, 15), color: '#ff7a3c' },
        { d: dot(102, 15, 8), color: '#ffd02e' },
        { d: 'M20 22H121A8 8 0 0 1 129 30V118A8 8 0 0 1 121 126H20A8 8 0 0 1 12 118V30A8 8 0 0 1 20 22Z', color: '#19c2a5' },
        { d: WINDOW, color: 'surface-2' },
        { d: 'M11 14H113A8 8 0 0 1 121 22V35H3V22A8 8 0 0 1 11 14Z', color: '#ff5fa2' },
        { d: 'M3 35H121', strokeWidth: 2.4, color: INK },
        { d: WINDOW, strokeWidth: 2.4, color: INK },
        { d: dot(16, 24.5, 4.2), color: '#ffd02e' },
        { d: 'M24.500 20.500H32.500V28.500H24.500Z', color: '#2f7bff' },
        { d: 'M41 20L46 28.500H36Z', color: '#ffffff' },
        { d: 'M88 20.500H113M88 24.500H113M88 28.500H113', strokeWidth: 1.6, color: '#ffffff' },
        { d: [97, 102, 107, 112].map(x => [99, 104, 109].map(y => dot(x, y, 1.3)).join('')).join(''), color: '#8f7bd8' },
        { d: 'M12 108L18 101L24 108L30 101L36 108L42 101', strokeWidth: 3, color: '#ffb01f' },
      ],
    },
  },
}
