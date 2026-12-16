import type { On } from 'claude-code'
import { expect, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

import { COLUMNS, framesOf, ROUTINE, ROWS } from './sprites'
import { lookArgs, LOOKS } from './themes'

declare const setTimeout: (done: (value: unknown) => void, ms: number) => unknown

const BACKDROP = { plugin: 'great-wave-papercraft', surface: 'desktop', component: 'Backdrop' } as const
const props = (scene: string, plugin = 'great-wave-papercraft') => ({ scene, plugin, glass: false }) as const

// Mencatat tiap theme.set beserta ada tidaknya `style`, yang hilang kalau aturan balonnya ditolak.
const watch = (on: On, saved?: number | string) => {
  const sets: string[] = []
  const stored: unknown[] = []
  const schemes: unknown[] = []
  on('theme.set', (_, e) => {
    sets.push(`${(e.backdrop as { scene?: string } | undefined)?.scene} ${e.style !== undefined}`)
    schemes.push(e.overrideColorScheme)

    return { value: { isDrawn: true, requestId: 'uji' } }
  })
  on('theme.clear', () => {
    sets.push('bersih')

    return { value: { isDrawn: false, reason: 'cleared' } } as never
  })
  on('command.register', () => ({ value: { isRegistered: true } }) as never)
  on('store.get', () => ({ value: saved }) as never)
  on('store.set', (_, e) => {
    stored.push(e.value)

    return { value: undefined } as never
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  return { sets, stored, schemes }
}
const start = ($: Engine) => $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
const run = ($: Engine, args: string) => $.command.run({ command: 'start-theme', args } as never)

test('semua adegan tergambar dan muat', async $ => {
  for (const look of LOOKS) {
    const ui = await $.ui.mount({ ...BACKDROP, props: props(look.scene) })
    expect(await ui.find({ type: 'Svg' })).toBeDefined()
    expect(look.source.length < 110_000 || look.scene === 'great-wave').toBe(true)
    await ui.unmount()
  }
})

test('lukisan mencantumkan pelukisnya', () => {
  expect([0, 1, 2].map(i => /Katsushika Hokusai|Utagawa Hiroshige/.test(LOOKS[i]?.source ?? ''))).toEqual([true, true, true])
})

test('warna semua tema mau digambar aplikasi', () => {
  expect(LOOKS.flatMap(look => lookArgs(look).problems.filter(line => line.startsWith("Desktop won't paint")).map(line => `${look.name}: ${line}`))).toEqual([])
})

test('latar milik mod lain tidak diganggu', async $ => {
  const ui = await $.ui.mount({ ...BACKDROP, props: props('lain', 'mod-lain') })
  expect(await ui.find({ type: 'Svg' })).toBeUndefined()
  await ui.unmount()
})

test('/start-theme memasang tiap nomor dengan balonnya dan mengingatnya', async ($, on) => {
  const { sets, stored } = watch(on)
  await start($)
  for (const i of LOOKS.keys()) {
    await run($, String(i))
  }
  expect(sets).toEqual([LOOKS[0], ...LOOKS].map(look => `${look?.scene} true`))
  expect(stored).toEqual([...LOOKS.keys()])
})

test('tanpa angka kembali ke tema 0, angka ngawur tidak mengubah apa-apa', async ($, on) => {
  const { sets } = watch(on, 3)
  await start($)
  await run($, '')
  for (const bad of ['99', '-1', '1.5', 'abc']) {
    const { text } = (await run($, bad)) as { text?: string }
    expect(text?.includes('tidak ada')).toBe(true)
  }
  expect(sets).toEqual(['laut true', 'great-wave true'])
})

test('off mengembalikan tampilan asli dan diingat', async ($, on) => {
  const { sets, stored } = watch(on)
  await start($)
  await run($, ' OFF ')
  expect(sets).toEqual(['great-wave true', 'bersih'])
  expect(stored).toEqual(['off'])
})

test('sesi baru tetap polos setelah off, dan angka menyalakannya lagi', async ($, on) => {
  const { sets } = watch(on, 'off')
  await start($)
  expect(sets).toEqual([])
  await run($, '2')
  expect(sets).toEqual(['kanbara true'])
})

test('lukisan bergerak hanya selama Claude bekerja, dan diredam dulu sebelum diam', async ($, on) => {
  watch(on)
  on('turn.start', () => ({ turnId: 'uji' }) as never)
  on('turn.complete', (_, e) => ({ text: e.answer }) as never)
  const calmed: (() => void)[] = []
  on('clock.after', async () => {
    await new Promise<void>(done => calmed.push(done))

    return { value: undefined } as never
  })
  await start($)
  // Nilai `isMoving` shader-nya, atau 'diam' kalau cuma gambarnya yang dipasang.
  const look = async (scene: string) => {
    const ui = await $.ui.mount({ ...BACKDROP, props: props(scene) })
    const found = (await ui.find({ type: 'Shader' })) as { props: { values: { isMoving: number } } } | undefined
    await ui.unmount()

    return found === undefined ? 'diam' : found.props.values.isMoving
  }
  const begin = () => $.turn.start({ text: 'x', turnId: 'uji' } as never)
  const end = () => $.turn.complete({ answer: 'x', durationMs: 1, isAborted: false, turnId: 'uji', reason: 'answer' } as never)
  const rest = async () => {
    calmed.splice(0).forEach(done => done())
    await new Promise(done => setTimeout(done, 30))
  }
  for (const { scene, source } of LOOKS) {
    expect(/animation|@keyframes|<animate/.test(source)).toBe(false)
    expect(await look(scene)).toBe('diam')
  }
  await begin()
  for (const { scene } of LOOKS) {
    expect(await look(scene)).toBe(scene === 'meja' ? 'diam' : 1)
  }
  await end()
  expect(await look('laut')).toBe(0)
  // Bekerja lagi sebelum sempat diam: gerakannya lanjut, dan hitungan yang lama tidak mematikannya.
  await begin()
  await rest()
  expect(await look('laut')).toBe(1)
  await end()
  await rest()
  expect(await look('laut')).toBe('diam')
})

test('kertas balon tidak diulang, karena sambungan ubinnya tampak sebagai garis', () => {
  for (const look of LOOKS) {
    expect(JSON.stringify([look.user, look.assistant])).not.toContain('"repeat"')
  }
})

const drawing = async ($: Engine, on: On) => {
  watch(on)
  on('ui.render', { component: 'Spinner' }, ($$, e) => {
    const { Text } = $$.ui.resolve(e)

    return <Text>Working</Text>
  })
  on('clock.after', async (_, e) => {
    await new Promise(done => setTimeout(done, e.ms))

    return { value: undefined } as never
  })
  await start($)
  const draw = async (mode: string, isWorking = true, floatRows = 14) => {
    const spinner = await $.ui.mount({ plugin: 'great-wave-papercraft', surface: 'desktop', component: 'Spinner', props: { word: 'Working', message: null, suffix: '…', mode } } as never)
    await spinner.unmount()
    await new Promise(done => setTimeout(done, 60))
    const ui = await $.ui.mount({ plugin: 'great-wave-papercraft', surface: 'desktop', component: 'BesidePrompt', props: { maxColumns: 0, floatRows, floatColumns: 100, isWorking, view: {} } } as never)
    const found = (await ui.find({ type: 'Client' })) as { props: { props: { scene: string; pose: string } } } | undefined
    await ui.unmount()

    return found && `${found.props.props.scene} ${found.props.props.pose}`
  }

  return draw
}

for (const [i, { scene, name }] of LOOKS.entries()) {
  test(`karakter ${name} mengikuti kegiatan Claude`, async ($, on) => {
    const draw = await drawing($, on)
    await run($, String(i))
    expect(await draw('thinking')).toBe(`${scene} think`)
    expect(await draw('tool-use')).toBe(`${scene} tool`)
    expect(await draw('responding')).toBe(`${scene} write`)
  })
}

test('karakter menganggur, dan hilang kalau tidak muat atau temanya mati', async ($, on) => {
  const draw = await drawing($, on)
  expect(await draw('thinking', false)).toBe('great-wave idle')
  // Jendela terlalu pendek: lebih baik hilang daripada terpotong.
  expect(await draw('thinking', true, 3)).toBeUndefined()
  await run($, 'off')
  expect(await draw('thinking')).toBeUndefined()
})

test('tiap pose punya gambar yang muat di kanvas dan ringan', () => {
  for (const scene of ['great-wave', 'redfuji', 'kanbara', 'laut', 'torii', 'koi', 'lembah', 'origami', 'mendung', 'ombak', 'memphis', 'meja']) {
    for (const pose of ['idle', 'think', 'tool', 'write'] as const) {
      const frames = framesOf(scene, pose)
      expect(new Set(frames.map(frame => JSON.stringify(frame))).size > 1).toBe(true)
      for (const [i, frame] of frames.entries()) {
        expect(frame.length).toBe(ROWS)
        expect(frame.every(row => row.reduce((sum, [width]) => sum + width, 0) === COLUMNS)).toBe(true)
        // Kakinya menyentuh tepi kotak, kecuali saat melompat.
        expect(pose === 'write' || (pose === 'idle' && i > 2) || frame.at(-1)?.some(([, color]) => color !== undefined)).toBe(true)
        expect(frame.flat().length < 250).toBe(true)
      }
    }
    expect(framesOf(scene, 'idle').length).toBe(5)
  }
})

test('karakternya bergerak saat bekerja, dan diam kalau jendela ditinggal atau gerak dikurangi', async ($, on) => {
  watch(on)
  await start($)
  const ui = (await $.ui.mount({ plugin: 'great-wave-papercraft', surface: 'desktop', component: 'BesidePrompt', props: { maxColumns: 0, floatRows: 14, floatColumns: 100, isWorking: true, view: {} } } as never)) as unknown as {
    advance: (ms: number) => Promise<void>
    findAll: (query: object) => Promise<{ props: object }[]>
    setWindowFocused: (isFocused: boolean) => Promise<void>
    setMotionReduced: (isReduced: boolean) => Promise<void>
    unmount: () => Promise<void>
  }
  const look = async () => JSON.stringify((await ui.findAll({ type: 'Box', in: 'pet' })).map(box => box.props))
  const first = await look()
  expect(first.length > 2000).toBe(true)
  await ui.advance(300)
  const second = await look()
  expect(second === first).toBe(false)
  await ui.setWindowFocused(false)
  await ui.advance(250)
  expect(await look()).toBe(second)
  await ui.setWindowFocused(true)
  await ui.setMotionReduced(true)
  const still = await look()
  await ui.advance(1000)
  expect(await look()).toBe(still)
  await ui.unmount()
})

test('bisa digeser, menghadap ke tengah, dan pulang sambil ganti mode warna saat diklik', async ($, on) => {
  const { sets, stored, schemes } = watch(on)
  await start($)
  const ui = (await $.ui.mount({ plugin: 'great-wave-papercraft', surface: 'desktop', component: 'BesidePrompt', props: { maxColumns: 4, floatRows: 14, floatColumns: 100, isWorking: false, view: {} } } as never)) as unknown as {
    advance: (ms: number) => Promise<void>
    findAll: (query: object) => Promise<{ props: { width?: number; height?: number; backgroundColor?: string } }[]>
    pointer: (event: object) => Promise<void>
    resize: (size: object) => Promise<void>
    unmount: () => Promise<void>
  }
  await ui.resize({ columns: 100, rows: 14 })
  const boxes = async () => (await ui.findAll({ type: 'Box', in: 'pet' })).map(box => box.props)
  // Jarak dari tepi kanan, tinggi dari tepi bawah, dan di sisi mana paruh jingganya.
  const look = async () => {
    const all = await boxes()
    const row = all.findIndex(box => box.backgroundColor === '#f2913d')
    const eye = all.findIndex(box => box.backgroundColor === '#13233f')

    return [all.filter(box => box.width !== undefined && box.height === undefined)[0]?.width, all.at(-1)?.height, row < eye ? 'kiri' : 'kanan']
  }
  expect(await look()).toEqual([6, 0, 'kiri'])
  const drag = async (x: number, y: number) => {
    await ui.pointer({ type: 'down', button: 'left', x: 90, y: 12 })
    await ui.pointer({ type: 'move', button: 'left', x: 90 + x, y: 12 + y })
    await ui.advance(40)
    await ui.pointer({ type: 'up', button: 'left', x: 90 + x, y: 12 + y })
    await ui.advance(40)
  }
  await drag(-60, -5)
  expect(await look()).toEqual([66, 5, 'kanan'])
  expect(stored.at(-1)).toEqual({ x: 60, y: 5 })
  // Tidak bisa keluar dari area.
  await drag(900, 900)
  expect(await look()).toEqual([0, 0, 'kiri'])
  await drag(-30, -3)
  expect(schemes).toEqual([undefined])
  await drag(0, 0)
  await ui.advance(1500)
  expect(await look()).toEqual([6, 0, 'kiri'])
  expect(stored.slice(-2)).toEqual([{ x: 0, y: 0 }, 'gelap'])
  const paintings: boolean[] = []
  for (const _ of [1, 2, 3, 4, 5]) {
    const back = await $.ui.mount({ ...BACKDROP, props: props('great-wave') })
    paintings.push(((await back.find({ type: 'Svg' })) as unknown as { props: { source: string } }).props.source.includes('prefers-color-scheme:light'))
    await back.unmount()
    await drag(0, 0)
  }
  // sistem, gelap, terang, gelap-terang, terang-gelap, lalu berputar lagi. Temanya tetap sama.
  expect(schemes).toEqual([undefined, 'dark', 'light', 'dark', 'light', undefined, 'dark'])
  // Lukisannya dibalik hanya di dua mode campuran.
  expect(paintings).toEqual([false, false, true, true, false])
  expect(new Set(sets).size).toBe(1)
  await ui.unmount()
})

test('lukisan tetap diam selama laptop dalam mode hemat daya', async ($, on) => {
  watch(on)
  const [efficient, balanced] = ['961cc777-2547-4f9d-8174-7d86181b8a7a', '00000000-0000-0000-0000-000000000000']
  let power = { saver: '0x1', ac: balanced, dc: balanced, line: 'terpasang' }
  on('turn.start', () => ({ turnId: 'uji' }) as never)
  on('turn.complete', (_, e) => ({ text: e.answer }) as never)
  const waits: { ms: number; done: () => void }[] = []
  on('clock.after', async (_, e) => {
    await new Promise<void>(done => waits.push({ ms: e.ms, done }))

    return { value: undefined } as never
  })
  on('process.run', (_, e) => {
    const asked = JSON.stringify(e)
    const stdout = asked.includes('EnergySaverState')
      ? `    EnergySaverState    REG_DWORD    ${power.saver}\r\n`
      : asked.includes('PowerSchemes')
        ? `    ActiveOverlayAcPowerScheme    REG_SZ    ${power.ac}\r\n    ActiveOverlayDcPowerScheme    REG_SZ    ${power.dc}\r\n`
        : `${power.line}\r\n`

    return { value: { exitCode: 0, stdout, stderr: '' } } as never
  })
  await start($)
  const isShader = async (next: Partial<typeof power>) => {
    power = { saver: '0x1', ac: balanced, dc: balanced, line: 'terpasang', ...next }
    await $.turn.start({ text: 'x', turnId: 'uji' } as never)
    await new Promise(done => setTimeout(done, 30))
    const ui = await $.ui.mount({ ...BACKDROP, props: props('laut') })
    const found = await ui.find({ type: 'Shader' })
    await ui.unmount()
    await $.turn.complete({ answer: 'x', durationMs: 1, isAborted: false, turnId: 'uji', reason: 'answer' } as never)
    waits.splice(0).forEach(wait => wait.done())
    await new Promise(done => setTimeout(done, 30))

    return found !== undefined
  }
  expect(await isShader({ saver: '0x2' })).toBe(false)
  expect(await isShader({ ac: efficient, dc: efficient })).toBe(false)
  expect(await isShader({ dc: efficient, line: 'lepas' })).toBe(false)
  expect(await isShader({ dc: efficient })).toBe(true)
  expect(await isShader({ ac: efficient })).toBe(false)
  expect(await isShader({})).toBe(true)

  // Charger dicolok lalu dicabut lagi di tengah pekerjaan, tanpa pesan baru.
  const tick = async (ms: number, line: string) => {
    power.line = line
    waits.splice(0).forEach(wait => wait.ms === ms && wait.done())
    await new Promise(done => setTimeout(done, 30))
    const ui = await $.ui.mount({ ...BACKDROP, props: props('laut') })
    const found = (await ui.find({ type: 'Shader' })) as { props: { values: { isMoving: number } } } | undefined
    await ui.unmount()

    return found?.props.values.isMoving
  }
  await tick(6000, 'lepas')
  power = { saver: '0x1', ac: balanced, dc: efficient, line: 'lepas' }
  await $.turn.start({ text: 'x', turnId: 'uji' } as never)
  expect(await tick(0, 'lepas')).toBeUndefined()
  await $.turn.complete({ answer: 'x', durationMs: 1, isAborted: false, turnId: 'uji', reason: 'answer' } as never)
  await $.turn.start({ text: 'x', turnId: 'uji' } as never)
  await new Promise(done => setTimeout(done, 30))
  expect(await tick(5000, 'terpasang')).toBe(1)
  expect(await tick(5000, 'lepas')).toBe(0)
  expect(await tick(6000, 'lepas')).toBeUndefined()
})

for (const [mode, color] of [['gelap', undefined], ['gelap-terang', '#141f45'], ['terang-gelap', '#fff6e3']] as const) {
  test(`alas teks tanpa balon di mode ${mode}`, async ($, on) => {
    watch(on, mode)
    on('ui.render', { component: 'CommandOutput' }, ($$, e) => {
      const { Text } = $$.ui.resolve(e)

      return <Text>hasil</Text>
    })
    await start($)
    const ui = await $.ui.mount({ plugin: 'great-wave-papercraft', surface: 'desktop', component: 'CommandOutput', props: { command: 'x', args: '', text: 'hasil', isErrored: false } } as never)
    const box = (await ui.find({ type: 'Box' })) as unknown as { props: { backgroundColor?: string } } | undefined
    expect(box?.props.backgroundColor).toBe(color)
    await ui.unmount()
  })
}

test('rutinitas menganggur hanya memakai gambar yang ada', () => {
  expect(/^[0-4abc]{64}$/.test(ROUTINE)).toBe(true)
})

test('balasan /start-theme menyebut maskotnya', async ($, on) => {
  watch(on)
  await start($)
  expect(await run($, '4')).toEqual({ text: 'Tema 4: Torii Sakura\nMaskot: Kitsune' })
  expect(await run($, '11')).toEqual({ text: 'Tema 11: Meja Scrapbook\nMaskot: Selo' })
})
