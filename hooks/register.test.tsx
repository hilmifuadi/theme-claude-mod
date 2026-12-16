import type { On } from 'claude-code'
import { expect, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

import { lookArgs, LOOKS } from './themes'

const BACKDROP = { plugin: 'great-wave-papercraft', surface: 'desktop', component: 'Backdrop' } as const
const props = (scene: string, plugin = 'great-wave-papercraft') => ({ scene, plugin, glass: false }) as const

// Mencatat tiap theme.set beserta ada tidaknya `style`, yang hilang kalau aturan balonnya ditolak.
const watch = (on: On, saved?: number | string) => {
  const sets: string[] = []
  const stored: unknown[] = []
  on('theme.set', (_, e) => {
    sets.push(`${(e.backdrop as { scene?: string } | undefined)?.scene} ${e.style !== undefined}`)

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

  return { sets, stored }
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

test('gerak hanya lewat shader, tidak ada SVG beranimasi yang digambar ulang CPU', async $ => {
  for (const look of LOOKS) {
    const ui = await $.ui.mount({ ...BACKDROP, props: props(look.scene) })
    expect(/animation|@keyframes|<animate/.test(look.source)).toBe(false)
    expect((await ui.find({ type: 'Shader' })) !== undefined).toBe(look.scene !== 'meja')
    await ui.unmount()
  }
})

test('kertas balon tidak diulang, karena sambungan ubinnya tampak sebagai garis', () => {
  for (const look of LOOKS) {
    expect(JSON.stringify([look.user, look.assistant])).not.toContain('"repeat"')
  }
})

test('karakter tampil sesuai temanya, posenya beda tiap kegiatan', async ($, on) => {
  watch(on)
  on('ui.render', { component: 'Spinner' }, ($$, e) => {
    const { Text } = $$.ui.resolve(e)

    return <Text>Working</Text>
  })
  await start($)
  const draw = async (mode: string) => {
    const ui = await $.ui.mount({ plugin: 'great-wave-papercraft', surface: 'desktop', component: 'Spinner', props: { word: 'Working', message: null, suffix: '…', mode } } as never)
    const found = (await ui.find({ type: 'Svg' })) as { props: { source: string } } | undefined
    await ui.unmount()

    return found?.props.source
  }
  const seen = new Set<string | undefined>()
  for (const theme of ['0', '1', '2']) {
    await run($, theme)
    for (const mode of ['thinking', 'tool-use', 'responding']) {
      seen.add(await draw(mode))
    }
  }
  expect(seen.size).toBe(9)
  expect(seen.has(undefined)).toBe(false)
  await run($, '3')
  expect(await draw('thinking')).toBeUndefined()
  await run($, '0')
  await run($, 'off')
  expect(await draw('thinking')).toBeUndefined()
})
