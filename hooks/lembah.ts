import type { ThemeMessageRule } from 'claude-code'

// Balon tema 6. Hiasan harus di luar area teks + 4 px: aplikasi mengecat backgroundColor di sana.

const dot = (cx: number, cy: number, r: number): string => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
// Awan potongan kertas, aslinya 40 x 18, pojok kiri atas di (x, y).
const cloud = (x: number, y: number, size: number): string => {
  const at = (...points: number[]): string => points.map((n, i) => (n * size + (i % 2 === 0 ? x : y)).toFixed(1)).join(' ')

  return `M${at(7, 18)}C${at(2, 18, 0, 15, 0, 12.5)}C${at(0, 9, 3, 7.5, 6, 7.8)}C${at(7, 3, 11, 0, 16, 0)}C${at(20, 0, 23, 2, 24.5, 5)}C${at(29, 3, 33, 6, 33.5, 9.5)}C${at(38, 9, 40, 11.5, 40, 14)}C${at(40, 16.5, 38, 18, 35, 18)}Z`
}
// Pohon cemara lipat: sisi terang, sisi gelap, dan batangnya. Kakinya di (x, y).
const pine = (x: number, y: number, h: number, light: `#${string}`, dark: `#${string}`) => [
  { d: `M${x - 1.3} ${y - h * 0.2}H${x + 1.3}V${y}H${x - 1.3}Z`, color: '#7a3b34' as const },
  { d: `M${x} ${y - h}L${x - h * 0.3} ${y - h * 0.18}H${x}Z`, color: light },
  { d: `M${x} ${y - h}L${x + h * 0.3} ${y - h * 0.18}H${x}Z`, color: dark },
]

// Kartu hijau bertumpuk: cemara emas berdiri di bukit kiri, awan kertas tersangkut di sudut kanan atas.
export const user: ThemeMessageRule = {
  color: '#ffffff',
  backgroundColor: '#0c6a74',
  paddingTop: 25,
  paddingRight: 26,
  paddingBottom: 21,
  paddingLeft: 48,
  shadow: { y: 5, blur: 8, color: '#1a123866' },
  fill: {
    vector: {
      viewBox: [124, 78],
      slice: [30, 48, 38, 46],
      paths: [
        { d: 'M14 14H112A12 12 0 0 1 124 26V66A12 12 0 0 1 112 78H14A12 12 0 0 1 2 66V26A12 12 0 0 1 14 14Z', color: '#ff8a6b' },
        { d: 'M12 10H110A12 12 0 0 1 122 22V62A12 12 0 0 1 110 74H12A12 12 0 0 1 0 62V22A12 12 0 0 1 12 10Z', color: '#0c6a74' },
        { d: 'M0 57C10 53 22 55 34 60C46 64.500 84 65 122 60V62A12 12 0 0 1 110 74H12A12 12 0 0 1 0 62Z', color: '#15918d' },
        ...pine(15, 62, 21.5, '#ffd166', '#dba83f'),
        ...pine(30, 66, 17, '#35c0ae', '#1d8f86'),
        { d: 'M0 64C14 61 28 65 44 68C64 70.500 98 70 121.400 65.500A12 12 0 0 1 110 74H12A12 12 0 0 1 0 64Z', color: '#2fb5a8' },
        { d: cloud(82, 2, 0.98), color: '#0a4f59' },
        { d: cloud(82, 0, 0.98), color: '#fffaf1' },
      ],
    },
  },
}

// Kotak diorama: matahari bercincin terbit dari balik kertas, bukit berlapis dan cemara di bagian bawahnya.
export const assistant: ThemeMessageRule = {
  color: 'text-primary',
  backgroundColor: 'surface-2',
  paddingTop: 40,
  paddingRight: 28,
  paddingBottom: 48,
  paddingLeft: 28,
  shadow: { y: 6, blur: 10, color: '#1a123859' },
  fill: {
    vector: {
      viewBox: 130,
      slice: [44, 48, 48, 48],
      paths: [
        { d: dot(106, 24, 23), color: '#ffe3ae' },
        { d: dot(106, 24, 17), color: '#ffd166' },
        { d: dot(106, 24, 11), color: '#ffb020' },
        { d: 'M12 22H118A12 12 0 0 1 130 34V118A12 12 0 0 1 118 130H12A12 12 0 0 1 0 118V34A12 12 0 0 1 12 22Z', color: 'surface-2' },
        { d: cloud(84, 15, 0.72), color: '#e9c9a0' },
        { d: cloud(84, 13.5, 0.72), color: '#ffffff' },
        // Sepasang burung di tepi atas.
        { d: 'M14 14C17 10.500 20 11 22 14.500C24 11 27 10.500 30 14M29 7C31 4.500 33.500 5 35 7.500C36.500 5 39 4.500 41 7', strokeWidth: 2, color: '#b8323f' },
        // Bukit berlapis, dari yang paling jauh.
        { d: 'M0 96C14 88 30 86 46 92C62 97 78 97 92 91C106 85 120 88 130 93V118A12 12 0 0 1 118 130H12A12 12 0 0 1 0 118Z', color: '#ff9f76' },
        { d: 'M0 104C16 102 32 98 48 101C66 105 80 106 94 101C108 96 120 99 130 103V118A12 12 0 0 1 118 130H12A12 12 0 0 1 0 118Z', color: '#f25f6a' },
        ...pine(110, 115, 27, '#ffd166', '#dba83f'),
        ...pine(17, 118, 23, '#12827c', '#0b625f'),
        { d: 'M0 112C14 109 30 113 48 114C70 115 84 113 98 110C112 107 122 110 130 113V118A12 12 0 0 1 118 130H12A12 12 0 0 1 0 118Z', color: '#2fb5a8' },
        ...pine(98, 122, 20, '#12827c', '#0b625f'),
        { d: 'M0 118C18 117 32 121 50 122C74 123 98 121 130 118A12 12 0 0 1 118 130H12A12 12 0 0 1 0 118Z', color: '#0c6a74' },
      ],
    },
  },
}
