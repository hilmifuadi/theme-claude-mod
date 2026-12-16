import type { ThemeMessageRule } from 'claude-code'

// Balon tema 5. Hiasan harus di luar area teks + 4 px: aplikasi mengecat backgroundColor di sana.

const dot = (cx: number, cy: number, r: number): string => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
// Titik di arah `deg` sejauh `r`, digeser `side` ke samping arah itu.
const polar = (cx: number, cy: number, deg: number, r: number, side = 0): string => {
  const [c, s] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)]

  return `${(cx + c * r - s * side).toFixed(1)} ${(cy + s * r + c * side).toFixed(1)}`
}
// Selingkar kelopak runcing sepanjang r.
const petals = (cx: number, cy: number, r: number, count: number, turn: number): string =>
  Array.from({ length: count }, (_, i) => {
    const deg = turn + (360 / count) * i

    return `M${cx} ${cy}Q${polar(cx, cy, deg, r * 0.55, r * 0.42)} ${polar(cx, cy, deg, r)}Q${polar(cx, cy, deg, r * 0.55, -r * 0.42)} ${cx} ${cy}Z`
  }).join('')
// Daun mapel bersudut tujuh dengan tangkai ke bawah.
const maple = (cx: number, cy: number, r: number): string =>
  `M${[-90, -50, -10, 35, 145, 190, 230].map(deg => `${polar(cx, cy, deg, r)}L${polar(cx, cy, deg + (deg === 35 ? 55 : 20), r * 0.45)}`).join('L')}Z`

// Daun teratai terapung dengan sekuntum teratai di ujung kanannya.
export const user: ThemeMessageRule = {
  color: '#ffffff',
  backgroundColor: '#0f7a4a',
  paddingTop: 19,
  paddingRight: 48,
  paddingBottom: 21,
  paddingLeft: 42,
  shadow: { y: 5, blur: 8, color: '#04222a66' },
  fill: {
    vector: {
      viewBox: [130, 72],
      slice: [34, 46, 36, 42],
      paths: [
        // Sisi bawah daun yang terlipat, lalu daunnya dengan belahan khas di kiri atas.
        { d: 'M38 5H94C114 5 127 18 127 37C127 57 114 70 94 70H38C18 70 3 56 3 35C3 33 3.200 31 3.600 29L28 27L11 15C18 8 27 5 38 5Z', color: '#0a5a37' },
        { d: 'M38 2H94C114 2 127 15 127 34C127 54 114 67 94 67H38C18 67 3 53 3 34C3 31 3.500 28 4.300 25.500L28 26L11 12C18 5 27 2 38 2Z', color: '#0f7a4a' },
        { d: 'M28 26L23 5M28 26L38 4M28 26L5 32M30 64L34 52M14 58L24 48', strokeWidth: 1.5, color: '#35b077' },
        { d: petals(108, 52, 15.5, 8, 22.5), color: '#ee4f92' },
        { d: petals(108, 52, 12.5, 8, 0), color: '#ff9cc2' },
        { d: petals(108, 52, 8, 8, 22.5), color: '#fff0f5' },
        { d: dot(108, 52, 2.6), color: '#ffc52e' },
      ],
    },
  },
}

// Bingkai bambu yang diikat tali di tiap sudut, koi berenang di sudut kanan bawah dan daun mapel jatuh di atasnya.
const [POLE, LIGHT, DARK, ROPE] = ['#d8ad4e', '#f0d083', '#a87c2b', '#5a3018'] as const
const lash = (x: number, y: number): string => `M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}`
export const assistant: ThemeMessageRule = {
  color: 'text-primary',
  backgroundColor: 'surface-2',
  paddingTop: 34,
  paddingRight: 34,
  paddingBottom: 42,
  paddingLeft: 34,
  shadow: { y: 6, blur: 10, color: '#04222a59' },
  fill: {
    vector: {
      viewBox: 124,
      slice: [30, 48, 38, 38],
      paths: [
        { d: 'M14 14H110V110H14Z', color: 'surface-2' },
        // Batang tegak dulu, batang mendatar menumpang di atasnya.
        { d: 'M9 2H20V122H9ZM104 2H115V122H104Z', color: POLE },
        { d: 'M11 2H13.500V122H11ZM106 2H108.500V122H106Z', color: LIGHT },
        { d: 'M18 2H20V122H18ZM113 2H115V122H113Z', color: DARK },
        { d: 'M2 9H122V20H2ZM2 104H122V115H2Z', color: POLE },
        { d: 'M2 11H122V13.500H2ZM2 106H122V108.500H2Z', color: LIGHT },
        { d: 'M2 18H122V20H2ZM2 113H122V115H2Z', color: DARK },
        // Ruas bambu.
        { d: 'M8.500 26H20.500M103.500 26H115.500M8.500 96H20.500M103.500 90H115.500M30 8.500V20.500M84 8.500V20.500M32 103.500V115.500', strokeWidth: 1.6, color: DARK },
        { d: lash(14.5, 14.5) + lash(109.5, 14.5) + lash(14.5, 109.5) + lash(109.5, 109.5), strokeWidth: 3.2, color: ROPE },
        { d: maple(93, 14, 10), color: '#f0503c' },
        { d: maple(82.5, 8.5, 5.5), color: '#ffb52e' },
        // Koi putih berbercak merah.
        { d: 'M93 108C96 112 97 118 93 120C88 118 87 113 88 110ZM96 92C99 87 104 85 107 86C107 90 104 94 101 96Z', color: '#ffc9b5' },
        { d: 'M77 102C82 91 98 90 109 99L121 90C119.500 98 120 106 122 113L109 106C98 114 82 113 77 102Z', color: '#fffaf0' },
        { d: 'M79 98.500C82 94.500 85 92.700 89 92.200C91 97 88.500 101.500 82 101.500C81 101.500 79.800 100.500 79 98.500ZM95 92.200C101 93 105.500 95.800 109 99C105.500 104 97.500 103 95 92.200ZM113 96L121 90C120 95 119.700 99 120 103Z', color: '#ee3c2a' },
        { d: dot(82, 103.5, 1.5), color: '#12263f' },
      ],
    },
  },
}
