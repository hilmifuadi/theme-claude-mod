import type { ThemeMessageRule } from 'claude-code'

// Balon tema 4. Hiasan harus di luar area teks + 4 px: aplikasi mengecat backgroundColor di sana.

// Bunga sakura di (cx, cy) berjari-jari r: lima kelopak diputar, ditulis sebagai titik jadi.
const sakura = (cx: number, cy: number, r: number): string =>
  [0, 72, 144, 216, 288]
    .map(deg => {
      const [c, s] = [(Math.cos((deg * Math.PI) / 180) * r) / 18, (Math.sin((deg * Math.PI) / 180) * r) / 18]
      const at = (x: number, y: number): string => `${(cx + x * c - y * s).toFixed(1)} ${(cy + x * s + y * c).toFixed(1)}`

      return `M${at(0, 0)}C${at(-7, -5)} ${at(-8, -13)} ${at(-3, -18)}L${at(0, -15)}L${at(3, -18)}C${at(8, -13)} ${at(7, -5)} ${at(0, 0)}Z`
    })
    .join('')
const dot = (cx: number, cy: number, r: number): string => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

// Ema: papan doa kayu beratap landai, digantung dengan tali merah, dicap bunga sakura.
export const user: ThemeMessageRule = {
  color: '#3d1a12',
  backgroundColor: '#f7cd92',
  paddingTop: 28,
  paddingRight: 46,
  paddingBottom: 17,
  paddingLeft: 28,
  shadow: { y: 5, blur: 8, color: '#2a0f2a66' },
  fill: {
    vector: {
      viewBox: [120, 80],
      slice: [32, 46, 36, 46],
      paths: [
        // Tali dan simpulnya di balik papan.
        { d: 'M27 15C22 9 18 3 12.5 4.500C7.500 6 11 13.500 27 15ZM27 15C31 8 36 1.500 41 3C45.500 4.500 42 12.500 27 15Z', strokeWidth: 2.6, color: '#d8232f' },
        { d: 'M6 24L40 9H80L114 24V76A3 3 0 0 1 111 79H9A3 3 0 0 1 6 76Z', color: '#c98646' },
        { d: 'M9 25L41 12H79L111 25V74.500A1.500 1.500 0 0 1 109.500 76H10.500A1.500 1.500 0 0 1 9 74.500Z', color: '#f7cd92' },
        // Serat kayu di tepi saja.
        { d: 'M13 70C22 68 30 71 40 70M84 71.500C92 70 100 72.500 107 71', strokeWidth: 1.1, color: '#e3ad6b' },
        // Atap: dua papan tipis yang melebihi badannya.
        { d: 'M0 24.500L38 6.500H82L120 24.500L117.500 29.500L80.500 12.500H39.500L2.500 29.500Z', color: '#8a4a28' },
        { d: 'M0 24.500L38 6.500H82L120 24.500L119 26.500L81.500 9H38.500L1 26.500Z', color: '#b4683a' },
        { d: dot(27, 17.5, 2.4), color: '#5a2c18' },
        { d: 'M26 17C23 21 22.500 25 23.500 29.500M28 17C31 20.500 31.800 24 31 27.500', strokeWidth: 2, color: '#d8232f' },
        { d: sakura(94, 61, 10.5), color: '#e8456f' },
        { d: dot(94, 61, 2.3), color: '#ffd98a' },
      ],
    },
  },
}

// Gerbang torii: dua balok merah, dua tiang, dan kertas yang dibentangkan di antaranya. Sakura mekar di sudut kanan.
export const assistant: ThemeMessageRule = {
  color: 'text-primary',
  backgroundColor: 'surface-2',
  paddingTop: 48,
  paddingRight: 34,
  paddingBottom: 24,
  paddingLeft: 34,
  shadow: { y: 6, blur: 10, color: '#2a0f2a59' },
  fill: {
    vector: {
      viewBox: 120,
      slice: [44, 46, 20, 46],
      paths: [
        { d: 'M15 33H105V113H15Z', color: 'surface-2' },
        // Tiang dengan sisi gelap dan umpak hitam.
        { d: 'M11 16H21V114H11ZM99 16H109V114H99Z', color: '#f03a30' },
        { d: 'M18 16H21V114H18ZM106 16H109V114H106Z', color: '#c3242a' },
        { d: 'M8.500 109H23.500V120H8.500ZM96.500 109H111.500V120H96.500Z', color: '#3a1638' },
        // Balok bawah.
        { d: 'M4 28H116V36H4Z', color: '#f03a30' },
        { d: 'M4 33.500H116V36H4Z', color: '#c3242a' },
        { d: 'M0 0C14 5.500 30 7 46 7H74C90 7 106 5.500 120 0L117 11C104 14.500 90 15.500 74 15.500H46C30 15.500 16 14.500 3 11Z', color: '#3a1638' },
        { d: 'M3 11C16 14.500 30 15.500 46 15.500H74C90 15.500 104 14.500 117 11L115 18C103 21 90 21.800 74 21.800H46C30 21.800 17 21 5 18Z', color: '#f03a30' },
        { d: 'M4.400 15.800C17 18.800 30 19.600 46 19.600H74C90 19.600 103 18.800 115.600 15.800L115 18C103 21 90 21.800 74 21.800H46C30 21.800 17 21 5 18Z', color: '#c3242a' },
        // Dahan sakura menjulur dari kanan.
        { d: 'M119 19C111 21 104 26 97 25C91 24 87 27 82 31', strokeWidth: 2.4, color: '#5a2c44' },
        { d: sakura(108, 22, 10) + sakura(84, 30, 6.5), color: '#ff86b3' },
        { d: sakura(95, 26, 7.5), color: '#ffe3ee' },
        { d: dot(108, 22, 2) + dot(95, 26, 1.6) + dot(84, 30, 1.4), color: '#e0336f' },
        // Kelopak gugur di kaki tiang.
        { d: 'M28 108C30 104.500 34 104.500 36 107C34 110 30 110.500 28 108ZM40 111C41.500 108.500 44.500 108.500 46 110.500C44.500 112.500 41.500 113 40 111Z', color: '#ff9cc2' },
      ],
    },
  },
}
