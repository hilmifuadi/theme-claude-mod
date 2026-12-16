import type { ThemeMessageRule } from 'claude-code'

// Balon tema 1. Hiasan harus di luar area teks + 4 px: aplikasi mengecat backgroundColor di sana.

// Label koper kuning: lubang sungguhan dengan tali merah, deretan gunung tercetak di sudut kanan bawah.
export const user: ThemeMessageRule = {
  color: '#2c1220',
  backgroundColor: '#ffc861',
  paddingTop: 14,
  paddingRight: 46,
  paddingBottom: 14,
  paddingLeft: 46,
  shadow: { y: 5, blur: 8, color: '#0b1a3c59' },
  fill: {
    vector: {
      viewBox: [100, 64],
      slice: [30, 42, 22, 40],
      paths: [
        { d: 'M26 0H93A7 7 0 0 1 100 7V57A7 7 0 0 1 93 64H26L13 50V14ZM27.5 18A4 4 0 1 0 27.5 26A4 4 0 1 0 27.5 18Z', color: '#ffc861' },
        { d: 'M61 64L71 50L76 56L83 44L92 57L95 53L100 60A7 7 0 0 1 93 64Z', color: '#f2a73c' },
        { d: 'M80 49L83 44L86.5 49L84.5 48L83 50.5L81.6 48ZM69.2 52.5L71 50L73 52.5L71 52Z', color: '#fff0cf' },
        { d: 'M22 22A5.5 5.5 0 1 0 33 22A5.5 5.5 0 1 0 22 22Z', strokeWidth: 2.4, color: '#cf3b28' },
        { d: 'M27 22C21 15 12 13 6.5 17C1 21 3 29 9 28.500C16 28 21 25 27 22', strokeWidth: 1.8, color: '#cf3b28' },
      ],
    },
  },
}

// Kartu pop-up: Fuji muncul dari tepi atas, lembar hutan dan kaki gunung menyembul di bawah.
export const assistant: ThemeMessageRule = {
  color: 'text-primary',
  backgroundColor: 'surface-2',
  paddingTop: 44,
  paddingRight: 34,
  paddingBottom: 30,
  paddingLeft: 28,
  shadow: { y: 5, blur: 8, color: '#0b1a3c4d' },
  fill: {
    vector: {
      viewBox: 120,
      slice: [44, 48, 20, 16],
      paths: [
        { d: 'M10 40H110V110A10 10 0 0 1 100 120H20A10 10 0 0 1 10 110Z', color: '#2f7d6d' },
        { d: 'M5 40H115V105A10 10 0 0 1 105 115H15A10 10 0 0 1 5 105Z', color: '#f08a4a' },
        { d: 'M10 25H110A10 10 0 0 1 120 35V100A10 10 0 0 1 110 110H10A10 10 0 0 1 0 100V35A10 10 0 0 1 10 25Z', color: 'surface-2' },
        { d: 'M73 41.500C85 36 89 20 93.5 5H101.500C106 20 110 36 119 41.500Z', color: '#8e2a22' },
        { d: 'M73 40C85 34.5 88.5 18 93 3.500H101C105.5 18 109.5 34.5 119 40Z', color: '#ee5540' },
        { d: 'M89.3 15.500L93 3.500H101L104.7 15.500L102 14L100 19L97.5 14.500L95 20L92.5 14Z', color: '#5a2130' },
        { d: 'M94.5 4.500L91.5 13M97 4.500L96 16M99.5 4.500L101.5 13.5', strokeWidth: 1.5, color: '#fff6e3' },
        { d: 'M75.5 31H93A2.5 2.5 0 0 1 93 36H75.500A2.5 2.5 0 0 1 75.5 31ZM92 36.500H115A2.5 2.5 0 0 1 115 41.500H92A2.5 2.5 0 0 1 92 36.500ZM108 27H116.500A2 2 0 0 1 116.5 31H108A2 2 0 0 1 108 27Z', color: '#8cc4ec' },
      ],
    },
  },
}
