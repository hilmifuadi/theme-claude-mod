import type { ThemeMessageRule } from 'claude-code'

// Balon tema 9. Hiasan harus di luar area teks + 4 px: aplikasi mengecat backgroundColor di sana.

const dot = (cx: number, cy: number, r: number): string => `M${(cx - r).toFixed(1)} ${cy.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
// Ombak melengkung berbuih, aslinya 48 x 48. `size` negatif di sumbu x membuatnya menghadap sebaliknya.
const wave = (x: number, y: number, size: number, way: 1 | -1) => {
  const at = (px: number, py: number): string => `${(x + px * size * way).toFixed(1)} ${(y + py * size).toFixed(1)}`
  const foam = [[4, 25, 2.4], [4.5, 20, 3.4], [7.5, 14.5, 4.2], [12.5, 10, 4.8], [19, 7, 5.2], [26.5, 6.5, 5], [33.5, 8.5, 4.6], [39.5, 12.5, 4.2], [44, 18, 3.4]] as const
  const blobs = (extra: number): string => foam.map(([px, py, r]) => dot(x + px * size * way, y + py * size, Number(((r + extra) * size).toFixed(2)))).join('')

  return [
    { d: `M${at(48, 48)}V${(y + 24 * size).toFixed(1)}C${at(44, 10)} ${at(32, 5)} ${at(22, 6)}C${at(10, 8)} ${at(3, 16)} ${at(4, 26)}C${at(8, 18)} ${at(15, 15)} ${at(21, 18)}C${at(29, 22)} ${at(29, 36)} ${at(25, 48)}Z`, color: '#0f2c66' as const },
    { d: `M${at(42, 48)}C${at(45, 28)} ${at(38, 13)} ${at(22, 12)}C${at(32, 17)} ${at(36, 32)} ${at(34, 48)}Z`, color: '#2c6dc4' as const },
    { d: `M${at(34, 48)}C${at(36, 32)} ${at(32, 18)} ${at(20, 15)}C${at(28, 21)} ${at(31, 34)} ${at(29, 48)}Z`, color: '#6aaef2' as const },
    { d: `M${at(29, 48)}C${at(31, 34)} ${at(28, 21)} ${at(19, 17)}C${at(25, 23)} ${at(27, 36)} ${at(25, 48)}Z`, color: '#c3e2fb' as const },
    { d: blobs(1.1), color: '#8fc4f5' as const },
    { d: blobs(0), color: '#fffdf6' as const },
    { d: dot(x + 9 * size * way, y + 30 * size, 1.4 * size) + dot(x + 4 * size * way, y + 34 * size, 1.1 * size) + dot(x + 14 * size * way, y + 26 * size, 1.1 * size), color: '#fffdf6' as const },
  ]
}

// Lembar laut biru dengan ombak melengkung di sisi kanannya.
export const user: ThemeMessageRule = {
  color: '#ffffff',
  backgroundColor: '#1d4c9c',
  paddingTop: 20,
  paddingRight: 44,
  paddingBottom: 24,
  paddingLeft: 24,
  shadow: { y: 5, blur: 8, color: '#0b1a3c66' },
  fill: {
    vector: {
      viewBox: [124, 76],
      slice: [20, 48, 48, 30],
      paths: [
        { d: 'M14 4H110A14 14 0 0 1 124 18V62A14 14 0 0 1 110 76H14A14 14 0 0 1 0 62V18A14 14 0 0 1 14 4Z', color: '#1d4c9c' },
        ...wave(86, 28, 0.79, 1),
        // Permukaan laut di tepi bawah.
        { d: 'M0 61C8 57 18 58 28 61C50 65 76 66 94 63C106 61 116 62 124 64A14 14 0 0 1 110 76H14A14 14 0 0 1 0 62Z', color: '#fffdf6' },
        { d: 'M0.300 64C8 60 18 61 28 64C50 68 76 69 94 66C106 64 115 65 123.300 67A14 14 0 0 1 110 76H14A14 14 0 0 1 0.300 64Z', color: '#5b9be5' },
      ],
    },
  },
}

// Lembar cetakan kayu: langit senja bergradasi, stempel merah bergambar Fuji, ombak dan perahu layar di bawah.
export const assistant: ThemeMessageRule = {
  color: 'text-primary',
  backgroundColor: 'surface-2',
  paddingTop: 42,
  paddingRight: 28,
  paddingBottom: 46,
  paddingLeft: 28,
  shadow: { y: 6, blur: 10, color: '#0b1a3c59' },
  fill: {
    vector: {
      viewBox: [130, 136],
      slice: [44, 46, 48, 46],
      paths: [
        { d: 'M6 8H124A6 6 0 0 1 130 14V130A6 6 0 0 1 124 136H6A6 6 0 0 1 0 130V14A6 6 0 0 1 6 8Z', color: 'surface-2' },
        // Langit senja, tiga lapis kertas.
        { d: 'M6 8H124A6 6 0 0 1 130 14V34C112 37 96 35 80 34C56 33 24 37 0 34V14A6 6 0 0 1 6 8Z', color: '#ffe6bf' },
        { d: 'M6 8H124A6 6 0 0 1 130 14V26C110 24 94 28 78 27C54 26 22 24 0 28V14A6 6 0 0 1 6 8Z', color: '#ffd49a' },
        { d: 'M6 8H124A6 6 0 0 1 130 14V18C112 21 96 18 80 18C54 18 24 21 0 18V14A6 6 0 0 1 6 8Z', color: '#ffb872' },
        // Stempel.
        { d: 'M98 0H118A3 3 0 0 1 121 3V30A3 3 0 0 1 118 33H98A3 3 0 0 1 95 30V3A3 3 0 0 1 98 0Z', color: '#d8292c' },
        { d: 'M98.500 25C103 21 105 14 106.500 10.500L108 11.500L109.500 10.500C111 14 113 21 117.500 25Z', color: '#fff6e6' },
        { d: 'M99 28.500H117', strokeWidth: 1.5, color: '#fff6e6' },
        { d: 'M98 4.500H118', strokeWidth: 1, color: '#f58a7a' },
        // Laut belakang, ombak, perahu, lalu laut depan.
        { d: 'M0 112C16 108 32 112 48 114C70 116 90 115 106 111C116 109 124 110 130 112V130A6 6 0 0 1 124 136H6A6 6 0 0 1 0 130Z', color: '#fffdf6' },
        { d: 'M0 114.500C16 110.500 32 114.500 48 116.500C70 118.500 90 117.500 106 113.500C116 111.500 124 112.500 130 114.500V130A6 6 0 0 1 124 136H6A6 6 0 0 1 0 130Z', color: '#5b9be5' },
        ...wave(38, 94, 0.78, -1),
        { d: 'M106 94V116', strokeWidth: 1.6, color: '#7a4a2c' },
        { d: 'M105 95C98 98 96 106 97 112H105Z', color: '#fff6e6' },
        { d: 'M107.500 96C113 99 115 106 114.500 112H107.500Z', color: '#f0503c' },
        { d: 'M92 114H120C118 120 115 122 111 122H101C97 122 94 120 92 114Z', color: '#8a4b32' },
        { d: 'M0 124C14 120 30 122 48 125C70 128 92 127 108 123C116 121 124 122 130 124V130A6 6 0 0 1 124 136H6A6 6 0 0 1 0 130Z', color: '#fffdf6' },
        { d: 'M0 126.500C14 122.500 30 124.500 48 127.500C70 130.500 92 129.500 108 125.500C116 123.500 124 124.500 130 126.500V130A6 6 0 0 1 124 136H6A6 6 0 0 1 0 130Z', color: '#1d4c9c' },
      ],
    },
  },
}
