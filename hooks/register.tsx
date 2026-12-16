import type { EngineInterface, Register } from 'claude-code'

import { indicator } from './indicator'
import { lookArgs, LOOKS } from './themes'

const COMMAND = 'start-theme'
const KEY = 'tema'

const OFF = 'off'

// Tema yang sedang dipakai; undefined kalau dimatikan.
let worn: string | undefined

const list = (): string => [...LOOKS.map((look, i) => `${i} ${look.name}`), `${OFF} tampilan asli Claude`].join('\n')

async function dress($: EngineInterface, index: number): Promise<void> {
  const look = LOOKS[index] ?? LOOKS[0]
  if (look === undefined) {
    return
  }
  worn = look.scene
  const { args, problems } = lookArgs(look)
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

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: COMMAND,
      description: `Ganti tema papercraft, 0 sampai ${LOOKS.length - 1}. Tanpa angka: ${LOOKS[0]?.name}. ${OFF}: tampilan asli`,
      argumentHint: `[N|${OFF}]`,
      immediate: true,
    })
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

    return { text: `Tema ${index}: ${look.name}` }
  })

  // Baris "sedang bekerja": gambarnya ditaruh di depan, teks dan waktunya tetap milik aplikasi.
  on('ui.render', { component: 'Spinner' }, async ($, e, next) => {
    const drawn = worn === undefined ? undefined : indicator(worn, e.props.mode)
    if (e.surface !== 'desktop' || drawn === undefined) {
      return next(e)
    }
    const { Box, Svg } = $.ui.resolve(e)

    return (
      <Box flexDirection="row" alignItems="center" gap={1}>
        <Svg source={drawn.source} alt={drawn.alt} width={84} height={48} />
        {await next(e)}
      </Box>
    )
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const look = LOOKS.find(one => one.scene === e.props.scene)
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || look === undefined) {
      return next(e)
    }
    const { Shader, Svg } = $.ui.resolve(e)
    const picture = <Svg source={look.source} alt={look.alt} />

    // Gerak dikerjakan GPU, bukan animasi CSS: aplikasi menggambar ulang seluruh SVG beranimasi 60 kali per
    // detik (1 sampai 1,7 inti CPU). Engine hanya membaca `module` yang ditulis langsung di elemennya.
    switch (look.scene) {
      case 'great-wave':
        return <Shader module="./sway.ts">{picture}</Shader>
      case 'redfuji':
        return <Shader module="./gerak/redfuji.ts">{picture}</Shader>
      case 'kanbara':
        return <Shader module="./gerak/kanbara.ts">{picture}</Shader>
      case 'laut':
        return <Shader module="./gerak/laut.ts">{picture}</Shader>
      case 'torii':
        return <Shader module="./gerak/torii.ts">{picture}</Shader>
      case 'koi':
        return <Shader module="./gerak/koi.ts">{picture}</Shader>
      case 'lembah':
        return <Shader module="./gerak/lembah.ts">{picture}</Shader>
      case 'origami':
        return <Shader module="./gerak/origami.ts">{picture}</Shader>
      case 'mendung':
        return <Shader module="./gerak/mendung.ts">{picture}</Shader>
      case 'ombak':
        return <Shader module="./gerak/ombak.ts">{picture}</Shader>
      case 'memphis':
        return <Shader module="./gerak/memphis.ts">{picture}</Shader>
      default:
        return picture
    }
  })
}
