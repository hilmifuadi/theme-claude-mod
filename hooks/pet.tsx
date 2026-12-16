import type { ClientPointerEvent, ClientSurface } from 'claude-code'

import type { Spot } from '../types'
import { COLUMNS, framesOf, ROUTINE, ROWS, TALL, WIDE } from './sprites'
import type { Pose } from './sprites'

// `home`: jarak tempat asalnya dari tepi kanan area geraknya.
type Props = { scene: string; pose: Pose; spot: Spot; home: number }
// Posisi dihitung dalam sel dari tempat asalnya: x ke kiri, y ke atas.
type Pet = Spot & { props: Props; tick: number; draws: number; grab?: { x: number; y: number; from: Spot; isMoved: boolean }; stopGlide?: () => void }

const TICK = 250
// Gerakan di bawah setengah sel dianggap klik, bukan geser.
const SLOP = 0.5

const pets = new WeakMap<object, Pet>()
const idleAt = (tick: number): string => ROUTINE[tick % ROUTINE.length] ?? '0'
const round = (cells: number): number => Number(cells.toFixed(2))
const clamp = (value: number, least: number, most: number): number => Math.max(Math.min(value, most), least)
// Tetap di dalam area gerak, walau jendelanya mengecil setelah ditaruh. Sebelum diukur, ukuran areanya masih 0.
const fit = ({ x, y }: Spot, home: number, { columns, rows }: ClientSurface<number>): Spot =>
  columns === 0 ? { x, y } : { x: round(clamp(x, -home, columns - COLUMNS * WIDE - home)), y: round(clamp(y, 0, rows - ROWS * TALL)) }

function wake(props: Props, surface: ClientSurface<number>): Pet {
  const pet: Pet = { ...props.spot, props, tick: 0, draws: 0 }
  const draw = (): void => surface.setState((pet.draws += 1))
  const moveTo = (x: number, y: number): void => {
    Object.assign(pet, fit({ x, y }, pet.props.home, surface))
    draw()
  }
  const goHome = (): void => {
    surface.post({ x: 0, y: 0, isClick: true })
    if (surface.isMotionReduced) {
      moveTo(0, 0)

      return
    }
    pet.stopGlide = surface.every(33, () => {
      const isNear = Math.hypot(pet.x, pet.y) < 0.3
      moveTo(isNear ? 0 : pet.x * 0.7, isNear ? 0 : pet.y * 0.7)
      if (isNear) {
        pet.stopGlide?.()
      }
    })
  }

  surface.setState(0)
  surface.every(TICK, () => {
    if (!surface.isWindowFocused || surface.isMotionReduced) {
      return
    }
    pet.tick += 1
    // Menganggur: hanya digambar ulang saat gambarnya memang berganti.
    if (pet.props.pose !== 'idle' || idleAt(pet.tick) !== idleAt(pet.tick - 1)) {
      draw()
    }
  })
  surface.onPointer((event: ClientPointerEvent) => {
    const at = event.fine ?? event
    if (event.type === 'down' && event.button === 'left') {
      pet.stopGlide?.()
      pet.grab = { x: at.x, y: at.y, from: { x: pet.x, y: pet.y }, isMoved: false }
    }
    const { grab } = pet
    if (grab === undefined) {
      return
    }
    if (event.type === 'move') {
      const [left, up] = [grab.x - at.x, grab.y - at.y]
      grab.isMoved ||= Math.hypot(left, up * 2) > SLOP
      if (grab.isMoved) {
        moveTo(grab.from.x + left, grab.from.y + up)
      }
    }
    if (event.type === 'up') {
      delete pet.grab
      if (grab.isMoved) {
        surface.post({ x: pet.x, y: pet.y })
      } else {
        goHome()
      }
    }
  })
  pets.set(surface, pet)

  return pet
}

export default function Pet(props: Props, surface: ClientSurface<number>) {
  const { Box } = surface.elements
  const pet = pets.get(surface) ?? wake(props, surface)
  pet.props = props
  const frames = framesOf(props.scene, props.pose)
  const act = props.pose === 'idle' && !surface.isMotionReduced ? idleAt(pet.tick) : '0'
  const isLookingBack = 'abc'.includes(act)
  const step = props.pose === 'idle' ? (isLookingBack ? 'abc'.indexOf(act) : Number(act)) : pet.tick % frames.length
  const frame = frames[surface.isMotionReduced ? 0 : step] ?? []
  const { x, y } = fit(pet, props.home, surface)
  const right = props.home + x
  // Gambarnya menghadap kanan; di separuh kanan dibalik, supaya selalu melihat ke tengah.
  const isOnRight = surface.columns === 0 || right + (COLUMNS * WIDE) / 2 <= surface.columns / 2
  const isFlipped = isOnRight !== isLookingBack

  return (
    <Box flexDirection="column" justifyContent="flex-end" width="100%" height="100%">
      {frame.map(row => (
        <Box flexDirection="row" justifyContent="flex-end" height={TALL} flexShrink={0}>
          {(isFlipped ? row.toReversed() : row).map(([width, color]) => (
            <Box width={round(width * WIDE)} height={TALL} flexShrink={0} backgroundColor={color} />
          ))}
          <Box width={round(right)} flexShrink={0} />
        </Box>
      ))}
      <Box height={round(y)} flexShrink={0} />
    </Box>
  )
}
