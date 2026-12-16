import type { ThemeMessageRule } from 'claude-code'

// Balon tema 2. Hiasan harus di luar area teks + 4 px: aplikasi mengecat backgroundColor di sana.

// Lampion chochin merah: rangka mendatar, tutup hitam atas dan bawah, sedikit salju di atasnya.
export const user: ThemeMessageRule = {
  color: '#ffffff',
  backgroundColor: '#c93a2b',
  paddingTop: 22,
  paddingRight: 28,
  paddingBottom: 18,
  paddingLeft: 28,
  shadow: { y: 5, blur: 9, color: '#0b1a3c66' },
  fill: {
    vector: {
      viewBox: [100, 72],
      slice: [24, 44, 20, 24],
      paths: [
        { d: 'M19 3H81A2 2 0 0 1 83 5V14H17V5A2 2 0 0 1 19 3ZM17 60H83V70A2 2 0 0 1 81 72H19A2 2 0 0 1 17 70Z', color: '#f2b84b' },
        { d: 'M17 6.5H83V14H17ZM17 60H83V68.5H17Z', color: '#33265a' },
        { d: 'M20 10.5H80C93 10.5 100 22 100 37.5C100 53 93 64.5 80 64.5H20C7 64.5 0 53 0 37.5C0 22 7 10.5 20 10.5Z', color: '#c93a2b' },
        { d: 'M4.5 22.5C9 18.5 14 17 20 17H80C86 17 91 18.5 95.5 22.5M4.5 52.5C9 56.5 14 58 20 58H80C86 58 91 56.5 95.5 52.5', strokeWidth: 1.5, color: '#e66a52' },
        { d: 'M58 5.5C57 2 62 .5 66 1.5C69 -.5 77 -.5 79 1.5C84 .5 87.5 3 85.5 6.5C84 9 81 8 80 6.5C78 9 74 9 72.5 6.5C70 8.5 66 8.5 65 6.5C63 8 59 8 58 5.5Z', color: '#ffffff' },
      ],
    },
  },
}

// Rumah kecil di tengah salju: atap bersalju, es menggantung, dan lampion di sudut kanan.
export const assistant: ThemeMessageRule = {
  color: 'text-primary',
  backgroundColor: 'surface-2',
  paddingTop: 38,
  paddingRight: 38,
  paddingBottom: 28,
  paddingLeft: 28,
  shadow: { y: 5, blur: 8, color: '#0b1a3c59' },
  fill: {
    vector: {
      viewBox: 120,
      slice: [48, 40, 18, 44],
      paths: [
        { d: 'M6 16H114V114H6Z', color: 'surface-2' },
        { d: 'M3 110H117A3 3 0 0 1 120 113V117A3 3 0 0 1 117 120H3A3 3 0 0 1 0 117V113A3 3 0 0 1 3 110ZM6 16H8.5V112H6ZM111.5 16H114V112H111.5Z', color: '#353a7c' },
        { d: 'M4 12H116L120 23H0Z', color: '#353a7c' },
        { d: 'M11 23H16L13.5 31ZM18 23H22L20 28ZM24 23H29L26.5 33ZM31 23H34.5L32.7 27.5Z', color: '#a9c4ee' },
        { d: 'M3 14C-1 8 8 4 16 5.5C22 .5 36 1 42 5.5H82C88 0 101 .5 106 5C114 4 121 9 117 15C116 21 109 21 107 16.5C104 20.5 98 20.5 96 16.5H42C40 20 34 20 32 16.5C29 22 22 22 20 16.5C17 20 12 20 10 16.5C8 18.5 4 18 3 14Z', color: '#b3c8ec' },
        { d: 'M3 12C0 6.5 8 2.5 16 4C22 -.5 36 0 42 4H82C88 -1 101 -.5 106 3.5C114 2.5 120 7.5 117 13C116 18 109 18 107 14C104 17.5 98 17.5 96 14H42C40 17 34 17 32 14C29 18.5 22 18.5 20 14C17 17 12 17 10 14C8 16 4 15.5 3 12Z', color: '#ffffff' },
        { d: 'M98 23V27', strokeWidth: 1.4, color: '#f2b84b' },
        { d: 'M93.5 26.5H102.5V29.5H93.5ZM93.5 42.5H102.5V45.5H93.5Z', color: '#1d1f45' },
        { d: 'M93 28.5H103C107 31.5 107 40.5 103 43.5H93C89 40.5 89 31.5 93 28.5Z', color: '#e04a35' },
        { d: 'M91 33H105M90.5 36H105.5M91 39H105', strokeWidth: 1, color: '#ffc861' },
      ],
    },
  },
}
