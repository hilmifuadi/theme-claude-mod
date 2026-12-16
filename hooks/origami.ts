import type { ThemeMessageRule } from 'claude-code'

// Balon tema 7. Hiasan harus di luar area teks + 4 px: aplikasi mengecat backgroundColor di sana.

type Hex = `#${string}`
const dot = (cx: number, cy: number, r: number): string => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
// Bangau kertas menghadap kiri, aslinya 44 x 34, pojok kiri atas di (x, y).
const crane = (x: number, y: number, size: number, [light, middle, dark, beak]: readonly [Hex, Hex, Hex, Hex]) => {
  const face = (color: Hex, ...points: number[]) => ({
    d: `M${points.map((n, i) => `${(n * size + (i % 2 === 0 ? x : y)).toFixed(1)}${i % 2 === 0 ? ' ' : i === points.length - 1 ? 'Z' : 'L'}`).join('')}`,
    color,
  })

  return [
    face(middle, 24, 28, 44, 16, 29, 32),
    face(dark, 36, 2, 23, 20, 30, 28),
    face(middle, 22, 30, 5, 14, 15, 29),
    face(beak, 6, 14, 0, 18.5, 8, 17.5),
    face(light, 13, 0, 16, 26, 23, 34),
    face(middle, 13, 0, 23, 34, 28, 22),
    face(dark, 23, 34, 28, 22, 31, 28),
    face(light, 15, 28, 23, 24, 23, 34),
  ]
}

// Kertas origami merah dengan sudut terlipat dan bangau emas hinggap di sudut kanannya.
export const user: ThemeMessageRule = {
  color: '#ffffff',
  backgroundColor: '#cf322f',
  paddingTop: 26,
  paddingRight: 44,
  paddingBottom: 15,
  paddingLeft: 28,
  shadow: { y: 5, blur: 8, color: '#10204466' },
  fill: {
    vector: {
      viewBox: [124, 76],
      slice: [38, 48, 34, 34],
      paths: [
        { d: 'M0 14H124V76H18L0 58Z', color: '#cf322f' },
        // Bidang lipatan di sudut, menangkap cahaya dan bayangan.
        { d: 'M0 14H23L0 37Z', color: '#e8554c' },
        { d: 'M124 44V76H92Z', color: '#a92226' },
        { d: 'M124 37V14H112Z', color: '#e8554c' },
        { d: 'M0 58H18V76Z', color: '#ffc9c0' },
        { d: 'M0 58L18 76L8 58Z', color: '#f2a59b' },
        ...crane(78, 0, 1, ['#ffe08a', '#ffc62e', '#d99410', '#ffffff']),
      ],
    },
  },
}

// Lembar putih di atas lembar biru: bangau biru di depan matahari merah, dan gunung lipat di sudut kiri bawah.
export const assistant: ThemeMessageRule = {
  color: 'text-primary',
  backgroundColor: 'surface-2',
  paddingTop: 40,
  paddingRight: 30,
  paddingBottom: 36,
  paddingLeft: 30,
  shadow: { y: 6, blur: 10, color: '#10204459' },
  fill: {
    vector: {
      viewBox: 130,
      slice: [42, 48, 36, 48],
      paths: [
        { d: 'M5 40L23 22H130V130H5Z', color: '#3f7fe8' },
        { d: 'M130 95V130H95Z', color: '#2a5fc0' },
        { d: 'M18 18H126V108L108 126H0V36Z', color: 'surface-2' },
        // Sudut terlipat, sisi baliknya biru muda.
        { d: 'M18 18V36H0Z', color: '#a9c8f7' },
        { d: 'M18 18V36L9 27Z', color: '#7fa9ec' },
        { d: 'M126 108H108V126Z', color: '#a9c8f7' },
        { d: 'M126 108L108 126L117 108Z', color: '#7fa9ec' },
        { d: dot(105, 18, 17), color: '#ff5a49' },
        ...crane(84, 3, 0.86, ['#ffffff', '#d3e3ff', '#93b4ee', '#ffc62e']),
        // Gunung kertas bersalju.
        { d: 'M0 126L18 99L36 126Z', color: '#5ba1f5' },
        { d: 'M18 99L36 126H16Z', color: '#3b7fe0' },
        { d: 'M18 99L11.300 109L16 112L20 108.500L24.700 109Z', color: '#ffffff' },
        { d: 'M24 126L35 110L46 126Z', color: '#35c2b0' },
        { d: 'M35 110L46 126H33Z', color: '#1f9e92' },
        { d: 'M35 110L31 115.800L34 117.500L36.500 115.500L39 115.800Z', color: '#ffffff' },
      ],
    },
  },
}
