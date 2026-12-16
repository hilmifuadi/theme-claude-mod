import type { ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { PALETTES } from './palettes'
import { PAPERS } from './papers'
import { SCENE as GREAT_WAVE } from './scene'
import { SCENE as KANBARA } from './scenes/kanbara'
import { SCENE as KOI } from './scenes/koi'
import { SCENE as LAUT } from './scenes/laut'
import { SCENE as LEMBAH } from './scenes/lembah'
import { SCENE as MEJA } from './scenes/meja'
import { SCENE as MEMPHIS } from './scenes/memphis'
import { SCENE as MENDUNG } from './scenes/mendung'
import { SCENE as OMBAK } from './scenes/ombak'
import { SCENE as ORIGAMI } from './scenes/origami'
import { SCENE as REDFUJI } from './scenes/redfuji'
import { SCENE as TORII } from './scenes/torii'
import { assistant, user } from './seigaiha'

// ---------- tema 0: The Great Wave ----------
const greatWaveColors = () =>
  makeColors({
  label: 'Great Wave papercraft',
  roles: { accent: '#1d4c9c', danger: '#c4262a', success: '#0d6f66', warning: '#b06a12', pro: '#6b4fa0' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f9eed6',
        'surface-1': '#fff6e3',
        'surface-2': '#fffbf0',
        'text-primary': '#13233f',
        'text-secondary': '#3b4c69',
        'text-muted': '#57657d',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#101a3a',
        'surface-1': '#141f45',
        'surface-2': '#1a2751',
        'surface-3': '#1d2c5c',
        'text-primary': '#f6f1e3',
        'text-secondary': '#cbd2e6',
        'text-muted': '#a5b1d2',
      },
    },
  },
})

// ---------- tema 1 dan seterusnya ----------
const mix = (a: string, b: string): `#${string}` =>
  `#${[1, 3, 5].map(i => Math.round((parseInt(a.slice(i, i + 2), 16) + parseInt(b.slice(i, i + 2), 16)) / 2).toString(16).padStart(2, '0')).join('')}`

const paletteColors = (id: string, name: string) => {
  const pair = PALETTES[id]
  if (pair === undefined) {
    throw new Error(`Palet ${id} tidak ada`)
  }
  const { light, dark } = pair
  const made = makeColors({
    label: name,
    roles: { accent: light.accent, danger: light.accent, success: light.ok, warning: '#b06a12', pro: '#6b4fa0' },
    light: { gray: { anchors: { 'surface-0': light.code, 'surface-1': light.s1, 'surface-2': light.s2, 'text-primary': light.t1, 'text-secondary': light.t2, 'text-muted': light.t3 } } },
    dark: {
      gray: {
        anchors: { 'surface-0': dark.code, 'surface-1': dark.s1, 'surface-2': mix(dark.s1, dark.s2), 'surface-3': dark.s2, 'text-primary': dark.t1, 'text-secondary': dark.t2, 'text-muted': dark.t3 },
      },
    },
  })
  const { inputs } = made.theme
  const bubble = (c: typeof light): Record<string, `#${string}`> => ({ 'bg-user-message': c.u, 'text-user-message': c.ut, 'bg-assistant-message': c.u2 })

  return { ...made, theme: { ...made.theme, inputs: { light: { ...inputs.light, ...bubble(light) }, dark: { ...inputs.dark, ...bubble(dark) } } } }
}

type Look = { name: string; scene: string; source: string; alt: string; isSerif: boolean; user: ThemeMessageRule; assistant: ThemeMessageRule; colors: () => ReturnType<typeof greatWaveColors> }

const made = (id: string, name: string, source: string, paper: keyof typeof PAPERS, isSerif: boolean, alt: string): Look => ({
  name, scene: id, source, alt, isSerif, ...PAPERS[paper], colors: () => paletteColors(id, name),
})

// Urutan daftar ini adalah nomor temanya.
export const LOOKS: readonly Look[] = [
  { name: 'The Great Wave', scene: 'great-wave', source: GREAT_WAVE, alt: 'Potongan kertas The Great Wave karya Katsushika Hokusai, ombaknya bergoyang pelan', isSerif: true, user, assistant, colors: greatWaveColors },
  made('redfuji', 'Red Fuji', REDFUJI, 'fuji', true, 'Potongan kertas Red Fuji karya Katsushika Hokusai, awannya bergeser'),
  made('kanbara', 'Salju Kanbara', KANBARA, 'kanbara', true, 'Potongan kertas Salju di Kanbara karya Utagawa Hiroshige, saljunya turun'),
  made('laut', 'Diorama Laut', LAUT, 'laut', false, 'Diorama laut dari kertas dengan ikan dan terumbu karang'),
  made('torii', 'Torii Sakura', TORII, 'torii', true, 'Gerbang torii, pagoda, dan kelopak sakura dari kertas'),
  made('koi', 'Kolam Koi', KOI, 'koi', true, 'Kolam dengan ikan koi dan teratai dari kertas'),
  made('lembah', 'Lembah Kirigami', LEMBAH, 'lembah', false, 'Lembah kertas berlapis dengan matahari atau bulan'),
  made('origami', 'Origami Jepang', ORIGAMI, 'origami', true, 'Bangau origami di atas gunung kertas'),
  made('mendung', 'Mega Mendung', MENDUNG, 'mendung', true, 'Awan Mega Mendung dari kertas berlapis'),
  made('ombak', 'Ombak Ukiyo-e', OMBAK, 'ombak', true, 'Ombak dan matahari gaya ukiyo-e dari kertas'),
  made('memphis', 'Memphis Pop', MEMPHIS, 'memphis', false, 'Bentuk geometris warna-warni gaya Memphis dari kertas'),
  made('meja', 'Meja Scrapbook', MEJA, 'tempel', false, 'Meja kerajinan dengan gunting, pensil, dan kertas warna'),
]

// Warna panel tiap adegan, untuk mengalasi teks yang tidak punya balon.
export const panelOf = (scene: string, mode: 'light' | 'dark'): string => PALETTES[scene]?.[mode].s1 ?? { light: '#fff6e3', dark: '#141f45' }[mode]

export const lookArgs = (look: Look): { args: ThemeSetArgs; problems: readonly string[] } => {
  const { theme, problems } = look.colors()

  return {
    problems,
    args: {
      colors: theme,
      // Tanpa blur: latarnya bergerak, jadi buramnya dihitung ulang di GPU pada tiap gambar.
      backdrop: { scene: look.scene, glass: { blur: 0, opacity: 0.9 } },
      style: {
        Heading: { fontFamily: [look.isSerif ? 'serif' : 'sans'], fontWeight: 'bold', color: 'text-danger' },
        UserMessage: look.user,
        AssistantMessage: look.assistant,
        ToolUse: { color: 'text-secondary', backgroundColor: 'surface-1', radius: 4, paddingX: 10, paddingY: 4, shadow: { y: 2, blur: 4, color: '#0b1a3c40' } },
      },
    },
  }
}
