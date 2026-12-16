// Dihasilkan oleh build-gerak.mjs. Potongan kertas tema torii bergerak kaku di GPU; satuan = viewBox adegan, y ke bawah.
import { abs, buffer, clamp, cos, dt, fract, length, max, picture, scene, shader, sin, size, smoothstep, time, values, vec2, vec3, vec4 } from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'

// Kekuatan gerak, 0 (persis lukisan diam) sampai 1. Naik atau turun selama 4 detik mengikuti `isMoving`.
const { isMoving } = values({ isMoving: [0, 1] })
const level: Buffer = buffer({ size: [1, 1], float: 32 }, () => vec4(clamp(level.at(vec2(0)).x + ((isMoving > 0.5 ? 1 : -1) * dt) / 4, 0, 1)))

const stage = picture(p => {
  const scale = max(size.x / 1440, size.y / 900)
  const q = vec2((p.point.x - size.x / 2) / scale + 720, (size.y / 2 - p.point.y) / scale + 450)
  // Mulai persis dari lukisan diam yang tampil selama shader disiapkan.
  const wake = smoothstep(0, 1, level.at(vec2(0)).x)
  const at = vec2(q)
  let dim = 1
  let px = abs((at.x - 720) * scale + size.x / 2)
  let py = abs(size.y / 2 - (at.y - 450) * scale)
  px = size.x - abs(size.x - px)
  py = size.y - abs(size.y - py)
  let col = vec3(scene.sample(vec2(clamp(px / size.x, 0.001, 0.999), clamp(py / size.y, 0.001, 0.999))).rgb * dim)
  // Kelopak sakura yang jatuh sambil berputar, lengkap dengan bayangannya.
  for (let i = 0; i < 16; i++) {
    const r = fract(i * 0.6180340 + 0.1)
    const k = fract(i * 0.7548777)
    const v = fract(i * 0.5698403 + 0.3)
    const y = fract(v + time * (0.014 + 0.012 * k)) * 980 - 40
    const x = r * 1440 + 34 * sin(time * 0.42 + i * 2) + 22
    const turn = time * (0.3 + 0.4 * k) * (r > 0.5 ? 1 : -1) + i
    const size1 = 9 + 7 * k
    const lx = (q.x - x) * cos(turn) + (q.y - y) * sin(turn)
    const ly = (q.y - y) * cos(turn) - (q.x - x) * sin(turn)
    // irisan dua lingkaran = bentuk daun
    const leaf = length(vec2(abs(lx) + size1 * 0.75, ly)) - size1 * 1.25
    const shade = smoothstep(4, -2, length(vec2(abs(lx) + size1 * 0.75, ly - 2)) - size1 * 1.25) * 0.22 * wake
    const on = smoothstep(0.7, -0.7, leaf) * wake
    const pink = vec3(1, 0.62 + 0.28 * k, 0.76 + 0.16 * k)
    col = vec3(col * (1 - shade) * (1 - on) + pink * on)
  }
  return vec4(col, 1)
})

export default shader({ fps: 30, passes: [level, stage] })
