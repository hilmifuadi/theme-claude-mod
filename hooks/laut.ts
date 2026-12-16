import type { ThemeMessageRule } from 'claude-code'

// Balon tema 3. Hiasan harus di luar area teks + 4 px: aplikasi mengecat backgroundColor di sana.

// Ikan badut kertas menghadap kanan: ekor di kiri, kepala dan mata di kanan.
export const user: ThemeMessageRule = {
  color: '#3b1a00',
  backgroundColor: '#ffb938',
  paddingTop: 20,
  paddingRight: 46,
  paddingBottom: 20,
  paddingLeft: 48,
  shadow: { y: 5, blur: 8, color: '#04203a66' },
  fill: {
    vector: {
      viewBox: [120, 70],
      slice: [34, 48, 34, 48],
      paths: [
        // Ekor dan sirip, sedikit lebih tua dari badannya.
        { d: 'M26 35C18 24 9 14 2 13C-1 13 0 18 2 23C5 30 5 40 2 47C0 52 -1 57 2 57C9 56 18 46 26 35Z', color: '#f0862c' },
        { d: 'M3 18C9 22 14 28 18 35C14 42 9 48 3 52C7 46 8 41 8 35C8 29 7 24 3 18Z', color: '#fff3dc' },
        { d: 'M46 10C50 1 62 -2 76 2C84 4 90 8 92 13H46ZM50 60C52 67 60 71 70 70C76 69 80 65 81 60Z', color: '#f0862c' },
        { d: 'M18 35C24 18 36 8 52 8H84C104 8 116 22 120 35C116 48 104 62 84 62H52C36 62 24 52 18 35Z', color: '#ffb938' },
        // Belang putih di kedua sisi teks.
        { d: 'M31 18.5C34 15.500 37.500 13 41.500 11C38.500 26 38.500 44 41.500 59C37.500 57 34 54.500 31 51.500C28.500 41 28.500 29 31 18.500ZM80 8H84C86.500 8 88.700 8.200 90.800 8.600C86.500 25 86.500 45 90.800 61.400C88.700 61.800 86.500 62 84 62H80C76 45 76 25 80 8Z', color: '#fff3dc' },
        { d: 'M99 27A6 6 0 1 0 111 27A6 6 0 1 0 99 27Z', color: '#ffffff' },
        { d: 'M102.500 27.500A3.200 3.200 0 1 0 108.900 27.500A3.200 3.200 0 1 0 102.500 27.500Z', color: '#12263f' },
        { d: 'M105.800 26A1.200 1.200 0 1 0 108.200 26A1.200 1.200 0 1 0 105.800 26Z', color: '#ffffff' },
        { d: 'M117.500 41C113 44 108 44 104 41.500', strokeWidth: 1.8, color: '#b4541a' },
      ],
    },
  },
}

// Lengan karang: garis tebal berujung bulat dari (x, y) ke (u, v), setebal 2r.
const arm = (x: number, y: number, u: number, v: number, r: number): string => {
  const k = r / Math.hypot(u - x, v - y)
  const [a, b] = [(v - y) * k, (u - x) * k]
  const at = (n: number): string => n.toFixed(1)

  return `M${at(x + a)} ${at(y - b)}L${at(u + a)} ${at(v - b)}A${r} ${r} 0 0 1 ${at(u - a)} ${at(v + b)}L${at(x - a)} ${at(y + b)}A${r} ${r} 0 0 1 ${at(x + a)} ${at(y - b)}Z`
}

// Akuarium: tutup di atas, garis air, dan dasar pasir dengan karang, rumput laut, dan ikan kecil.
export const assistant: ThemeMessageRule = {
  color: 'text-primary',
  backgroundColor: 'surface-2',
  paddingTop: 34,
  paddingRight: 26,
  paddingBottom: 46,
  paddingLeft: 26,
  shadow: { y: 6, blur: 10, color: '#04203a66' },
  fill: {
    vector: {
      viewBox: 120,
      slice: [30, 48, 44, 48],
      paths: [
        { d: 'M3 8H117V114H3Z', color: 'surface-2' },
        { d: 'M3 9H117V21C109 27 101 15 93 21C87 25 80 23 74 21H46C40 18 33 25 27 21C19 15 11 27 3 21Z', color: '#54d6df' },
        { d: 'M3 9H117V16.500C109 22 101 11 93 16.500C87 20 80 18.500 74 16.500H46C40 14 33 20 27 16.500C19 11 11 22 3 16.500Z', color: '#159fcb' },
        // Rumput laut dan karang berdiri di balik pasir.
        { d: 'M14 106C9 97 12 90 16 79C21 89 21 97 18 106ZM24 106C21 99 22 95 26 87C30 94 30 100 27 106Z', color: '#17a884' },
        { d: arm(98, 106, 97, 81, 2.6) + arm(98, 100, 89, 93, 2.2) + arm(89, 93, 88.5, 86, 2.2) + arm(98, 96, 106, 90, 2.2) + arm(106, 90, 107, 83, 2.2), color: '#ff5d7c' },
        { d: arm(109, 106, 111, 95, 1.8) + arm(80, 106, 79, 97, 1.8) + arm(79.5, 103, 75, 99, 1.6), color: '#9a63f5' },
        { d: 'M3 114V103C14 97 28 100 46 103H74C88 105 102 98 117 102V114Z', color: '#ffdf9e' },
        { d: 'M3 114V108C16 104 30 106 46 108H74C90 110 104 105 117 108V114Z', color: '#f2c274' },
        // Ikan kecil dan gelembungnya.
        { d: 'M33 92L29 88.500V95.500ZM32 92C35 87.500 41 87.500 45 92C41 96.500 35 96.500 32 92Z', color: '#ff8a3c' },
        { d: 'M40.700 91A1.100 1.100 0 1 0 42.900 91A1.100 1.100 0 1 0 40.700 91Z', color: '#12263f' },
        { d: 'M46.500 85A1.500 1.500 0 1 0 43.500 85A1.500 1.500 0 1 0 46.500 85ZM47 79.500A1 1 0 1 0 45 79.500A1 1 0 1 0 47 79.500Z', color: '#54c8e0' },
        // Kaca, tutup, dan alasnya.
        { d: 'M1.500 8H5V114H1.500ZM115 8H118.500V114H115Z', color: '#54c8e0' },
        { d: 'M3 0H117A3 3 0 0 1 120 3V8A3 3 0 0 1 117 11H3A3 3 0 0 1 0 8V3A3 3 0 0 1 3 0ZM3 112H117A3 3 0 0 1 120 115V117A3 3 0 0 1 117 120H3A3 3 0 0 1 0 117V115A3 3 0 0 1 3 112Z', color: '#0d4770' },
        { d: 'M3 2.500H117V4.500H3Z', color: '#2f8fc0' },
      ],
    },
  },
}
