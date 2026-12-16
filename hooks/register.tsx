import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import { COLUMNS, petName, ROWS, TALL, WIDE } from './sprites'
import { lookArgs, LOOKS, panelOf } from './themes'
import type { Mode, Spot } from '../types'

const COMMAND = 'start-theme'
const KEY = 'tema'
const SPOT_KEY = 'posisi'
const SCHEME_KEY = 'mode'

const OFF = 'off'
const [WIDTH, HEIGHT] = [Math.ceil(COLUMNS * WIDE), Math.ceil(ROWS * TALL)]
const MODES: Record<string, Mode> = { 'tool-use': 'tool', 'tool-input': 'tool', responding: 'write' }
const pose = atom({ plugin: 'great-wave-papercraft', key: 'pose' } as const, 'think')

// Tema yang sedang dipakai; undefined kalau dimatikan.
let worn: string | undefined

// Lukisan hanya bergerak selama Claude bekerja: digambar 30 kali per detik tanpa henti terlalu berat untuk GPU kecil.
// Selesai bekerja, shader-nya meredam gerak dulu (4 detik), baru diganti lukisan diam yang persis sama.
const CALM_MS = 6000
let motion: 'still' | 'moving' | 'calming' = 'still'
let calms = 0
let turns = 0

// Mode warna, berputar tiap karakternya diklik. `sistem` mengikuti pengaturan aplikasi.
// Yang campuran menyebut tampilannya dulu, baru latarnya: `gelap-terang` = balon dan panel gelap di atas lukisan terang.
const SCHEMES = ['sistem', 'gelap', 'terang', 'gelap-terang', 'terang-gelap'] as const
const OVERRIDES = {
  sistem: {},
  gelap: { overrideColorScheme: 'dark' },
  terang: { overrideColorScheme: 'light' },
  'gelap-terang': { overrideColorScheme: 'dark' },
  'terang-gelap': { overrideColorScheme: 'light' },
} as const
const NOTES: Record<(typeof SCHEMES)[number], string> = {
  sistem: 'ikut sistem',
  gelap: 'gelap',
  terang: 'terang',
  'gelap-terang': 'gelap-terang (tampilan gelap, latar terang)',
  'terang-gelap': 'terang-gelap (tampilan terang, latar gelap)',
}
let scheme: (typeof SCHEMES)[number] = 'sistem'
const isMixed = (): boolean => scheme.includes('-')
// Teks tanpa balon langsung menempel di lukisan, yang di mode campuran warnanya berlawanan. Jadi diberi alas.
const panel = (scene: string): string => panelOf(scene, scheme === 'gelap-terang' ? 'dark' : 'light')

// Hemat daya di Windows: battery saver menyala, atau mode dayanya "Best power efficiency". Mode daya disimpan terpisah
// untuk saat dicas dan saat memakai baterai, jadi kalau keduanya berbeda perlu tahu chargernya terpasang atau tidak.
// Di luar Windows perintahnya gagal, jadi dianggap tidak hemat.
const POWER = 'HKLM\\SYSTEM\\CurrentControlSet\\Control\\Power'
const EFFICIENT = '961cc777-2547-4f9d-8174-7d86181b8a7a'
const isSaving = async ($: EngineInterface): Promise<boolean> => {
  const ask = async (argv: readonly string[]): Promise<string> => (await $.process.run(argv, { timeoutMs: 10_000 })).stdout
  try {
    if (/EnergySaverState\s+REG_DWORD\s+0x2\b/.test(await ask(['reg', 'query', POWER, '/v', 'EnergySaverState']))) {
      return true
    }
    const modes = await ask(['reg', 'query', `${POWER}\\User\\PowerSchemes`])
    const [plugged, battery] = ['Ac', 'Dc'].map(kind => new RegExp(`ActiveOverlay${kind}PowerScheme\\s+REG_SZ\\s+${EFFICIENT}`, 'i').test(modes))
    if (plugged === battery) {
      return plugged === true
    }

    return (await ask(['cscript', '//nologo', `${$.plugin.root}/bin/charger.js`])).trim() === 'lepas' ? battery === true : plugged === true
  } catch {
    return false
  }
}

// Tempat karakternya ditaruh, dihitung dari tempat asalnya.
let spot: Spot = { x: 0, y: 0 }
const isSpot = (value: unknown): value is Spot => {
  const { x, y } = (value ?? {}) as Partial<Spot>

  return Number.isFinite(x) && Number.isFinite(y)
}

const calm = ($: EngineInterface): void => {
  if (motion !== 'moving') {
    return
  }
  motion = 'calming'
  const mine = (calms += 1)
  $.ui.invalidate('ui.render')
  $.clock.after(CALM_MS, () => {
    if (motion === 'calming' && mine === calms) {
      motion = 'still'
      $.ui.invalidate('ui.render')
    }
  })
}

// Selama Claude bekerja, daya laptop dicek berkala: charger yang dicolok atau dicabut di tengah jalan langsung berpengaruh.
const POWER_MS = 5000
const follow = async ($: EngineInterface, turn: number): Promise<void> => {
  const saving = await isSaving($)
  if (turn !== turns) {
    return
  }
  if (saving) {
    calm($)
  } else if (motion !== 'moving') {
    motion = 'moving'
    $.ui.invalidate('ui.render')
  }
  $.clock.after(POWER_MS, () => follow($, turn))
}

const list = (): string => [...LOOKS.map((look, i) => `${i} ${look.name}`), `${OFF} tampilan asli Claude`].join('\n')

async function dress($: EngineInterface, index: number): Promise<void> {
  const look = LOOKS[index] ?? LOOKS[0]
  if (look === undefined) {
    return
  }
  worn = look.scene
  // Karakternya ikut berganti saat itu juga.
  $.ui.invalidate('ui.render')
  const { args: base, problems } = lookArgs(look)
  const args = { ...base, ...OVERRIDES[scheme] }
  const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
  if (unpainted !== undefined) {
    $.ui.toast(unpainted)
  }

  try {
    await $.theme.set(args)
  } catch (error) {
    // Aplikasi versi lama menolak seluruh tema kalau ada `style`.
    $.ui.log(String(error))
    const { style: _, ...plain } = args
    await $.theme.set(plain)
  }
}

// Menulis state ditolak selama ada yang sedang digambar, jadi ditunda dan dicoba lagi. Pose terbaru yang menang.
let wanted: Mode = 'think'
const settle = ($: EngineInterface, next: Mode, tries = 20): void => {
  wanted = next
  $.clock.after(25, async () => {
    if (wanted !== next) {
      return
    }
    try {
      await update($, pose, () => next)
    } catch {
      if (tries > 0) {
        settle($, next, tries - 1)
      }
    }
  })
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: COMMAND,
      description: `Ganti tema papercraft, 0 sampai ${LOOKS.length - 1}. Tanpa angka: ${LOOKS[0]?.name}. ${OFF}: tampilan asli`,
      argumentHint: `[N|${OFF}]`,
      immediate: true,
    })
    const kept = await $.store.get(SPOT_KEY)
    if (isSpot(kept)) {
      spot = kept
    }
    const mode = await $.store.get(SCHEME_KEY)
    scheme = SCHEMES.find(one => one === mode) ?? 'sistem'
    const saved = await $.store.get(KEY)
    if (saved !== OFF) {
      await dress($, Number(saved ?? 0))
    }

    return next(e)
  })

  on('command.run', { command: COMMAND }, async ($, e) => {
    const typed = e.args.trim().toLowerCase()
    if (typed === OFF) {
      await $.theme.clear()
      worn = undefined
      $.ui.invalidate('ui.render')
      await $.store.set(KEY, OFF)

      return { text: 'Tema dimatikan. Nyalakan lagi dengan /start-theme [N].' }
    }
    const index = typed === '' ? 0 : Number(typed)
    const look = LOOKS[index]
    if (look === undefined) {
      return { text: `Tema "${typed}" tidak ada. Pilihannya:\n${list()}` }
    }
    await dress($, index)
    // Sesi baru ikut memakai tema terakhir.
    await $.store.set(KEY, index)

    const pet = petName(look.scene)

    return { text: `Tema ${index}: ${look.name}${pet === undefined ? '' : `\nMaskot: ${pet}`}` }
  })

  // Baris status hanya setinggi satu baris teks, jadi di sini cuma dibaca Claude sedang apa.
  on('ui.render', { component: 'Spinner' }, async ($, e, next) => {
    const now = MODES[e.props.mode] ?? 'think'
    if (e.surface === 'desktop' && worn !== undefined) {
      // Juga membatalkan pose lama yang masih menunggu ditulis.
      wanted = now
      if ((await read($, pose)) !== now) {
        settle($, now)
      }
    }

    if (e.surface !== 'desktop' || worn === undefined || !isMixed()) {
      return next(e)
    }
    const { Box } = $.ui.resolve(e)

    return <Box backgroundColor={panel(worn)} paddingX={1}>{await next(e)}</Box>
  })
  on('ui.render', { component: 'CommandOutput' }, async ($, e, next) => {
    if (e.surface !== 'desktop' || worn === undefined || !isMixed()) {
      return next(e)
    }
    const { Box } = $.ui.resolve(e)

    return <Box backgroundColor={panel(worn)} paddingX={1}>{await next(e)}</Box>
  })

  // Karakter pixel mengambang di tepi atas kotak chat (atau di atas baris mod lain), tanpa menggeser apa pun.
  // Lapisan ini cuma menerima kotak berwarna, bukan gambar SVG.
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    if (e.surface !== 'desktop' || worn === undefined || petName(worn) === undefined || e.props.floatRows < HEIGHT || e.props.floatColumns < WIDTH + 2) {
      return next(e)
    }
    const { Box, Client } = $.ui.resolve(e)
    const { floatRows, floatColumns, maxColumns } = e.props

    // Areanya selebar chat supaya karakternya bisa digeser. Bagian kosongnya meneruskan klik ke chat di bawahnya.
    return (
      <Box width={0}>
        <Box position="absolute" anchor="above" right={-maxColumns} width={floatColumns} height={floatRows}>
          <Client
            key="pet"
            module="./pet.tsx"
            props={{ scene: worn, pose: e.props.isWorking ? await read($, pose) : 'idle', spot, home: maxColumns + 2 }}
            width={floatColumns}
            height={floatRows}
          />
        </Box>
      </Box>
    )
  })

  // Karakternya selesai digeser, atau diklik: pulang ke tempat asal dan mengganti mode warna.
  on('ui.message', async ($, e, next) => {
    if (e.element === 'pet' && isSpot(e.data)) {
      spot = { x: e.data.x, y: e.data.y }
      await $.store.set(SPOT_KEY, spot)
      if ((e.data as { isClick?: unknown }).isClick === true) {
        scheme = SCHEMES[(SCHEMES.indexOf(scheme) + 1) % SCHEMES.length] ?? 'sistem'
        await $.store.set(SCHEME_KEY, scheme)
        await dress($, LOOKS.findIndex(look => look.scene === worn))
        $.ui.toast(`Mode warna: ${NOTES[scheme]}`)
      }
    }

    return next(e)
  })

  on('turn.start', ($, e, next) => {
    if (e.agentId === undefined) {
      // Tidak ditunggu, supaya jawaban Claude tidak ikut tertahan.
      void follow($, (turns += 1))
    }

    return next(e)
  })
  on('turn.complete', ($, e, next) => {
    if (e.agentId === undefined) {
      // Pemeriksaan daya yang masih berjalan tidak boleh menyalakan gerak setelah ini.
      turns += 1
      calm($)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const look = LOOKS.find(one => one.scene === e.props.scene)
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || look === undefined) {
      return next(e)
    }
    const { Shader, Svg } = $.ui.resolve(e)
    // Di mode campuran syarat warnanya dibalik, jadi lukisannya memakai warna kebalikan dari tampilan.
    const source = isMixed() ? look.source.replaceAll('prefers-color-scheme:dark', 'prefers-color-scheme:light') : look.source
    const picture = <Svg source={source} alt={look.alt} />
    if (motion === 'still') {
      return picture
    }
    const values = { isMoving: motion === 'moving' ? 1 : 0 }

    // Gerak dikerjakan GPU, bukan animasi CSS: aplikasi menggambar ulang seluruh SVG beranimasi 60 kali per
    // detik (1 sampai 1,7 inti CPU). Engine hanya membaca `module` yang ditulis langsung di elemennya.
    switch (look.scene) {
      case 'great-wave':
        return <Shader module="./sway.ts" values={values}>{picture}</Shader>
      case 'redfuji':
        return <Shader module="./gerak/redfuji.ts" values={values}>{picture}</Shader>
      case 'kanbara':
        return <Shader module="./gerak/kanbara.ts" values={values}>{picture}</Shader>
      case 'laut':
        return <Shader module="./gerak/laut.ts" values={values}>{picture}</Shader>
      case 'torii':
        return <Shader module="./gerak/torii.ts" values={values}>{picture}</Shader>
      case 'koi':
        return <Shader module="./gerak/koi.ts" values={values}>{picture}</Shader>
      case 'lembah':
        return <Shader module="./gerak/lembah.ts" values={values}>{picture}</Shader>
      case 'origami':
        return <Shader module="./gerak/origami.ts" values={values}>{picture}</Shader>
      case 'mendung':
        return <Shader module="./gerak/mendung.ts" values={values}>{picture}</Shader>
      case 'ombak':
        return <Shader module="./gerak/ombak.ts" values={values}>{picture}</Shader>
      case 'memphis':
        return <Shader module="./gerak/memphis.ts" values={values}>{picture}</Shader>
      default:
        return picture
    }
  })
}
