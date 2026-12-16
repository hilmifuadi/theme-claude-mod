// Dihasilkan oleh build-gerak.mjs. Potongan kertas tema memphis bergerak kaku di GPU; satuan = viewBox adegan, y ke bawah.
import { abs, buffer, clamp, cos, dt, floor, max, min, picture, scene, shader, sin, size, smoothstep, sqrt, step, table, time, values, vec2, vec3, vec4 } from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'
const p0x0Edge = table([[435,283],[425,299],[394,279],[374,308],[343,290],[322,319],[292,300],[295,313],[299,318],[326,335],[346,306],[377,324],[397,294],[428,314],[447,284],[445,267],[435,283]])
const p1x0Edge = table([[1236,333],[1234,347],[1254,376],[1285,356],[1306,384],[1335,365],[1357,394],[1386,373],[1388,365],[1390,357],[1359,377],[1338,349],[1309,368],[1287,339],[1257,359],[1237,332],[1236,331],[1236,333]])
const p2x0Edge = table([[437,235],[434,241],[470,262],[473,264],[474,263],[480,253],[440,230],[437,235]])

function dist0x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 16; i++) {
    const s = p0x0Edge.at(i)
    const e = p0x0Edge.at(i + 1)
    const ex = e.x - s.x
    const ey = e.y - s.y
    const wx = x - s.x
    const wy = y - s.y
    const t = clamp((wx * ex + wy * ey) / max(ex * ex + ey * ey, 1), 0, 1)
    const gx = wx - ex * t
    const gy = wy - ey * t
    near = min(near, gx * gx + gy * gy)
    const cross = ex * wy - ey * wx
    if (s.y <= y && e.y > y && cross > 0) { wind += 1 }
    if (s.y > y && e.y <= y && cross < 0) { wind -= 1 }
  }
  return sqrt(near) * (abs(wind) > 0.5 ? -1 : 1)
}

function dist1x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 17; i++) {
    const s = p1x0Edge.at(i)
    const e = p1x0Edge.at(i + 1)
    const ex = e.x - s.x
    const ey = e.y - s.y
    const wx = x - s.x
    const wy = y - s.y
    const t = clamp((wx * ex + wy * ey) / max(ex * ex + ey * ey, 1), 0, 1)
    const gx = wx - ex * t
    const gy = wy - ey * t
    near = min(near, gx * gx + gy * gy)
    const cross = ex * wy - ey * wx
    if (s.y <= y && e.y > y && cross > 0) { wind += 1 }
    if (s.y > y && e.y <= y && cross < 0) { wind -= 1 }
  }
  return sqrt(near) * (abs(wind) > 0.5 ? -1 : 1)
}

function dist2x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 7; i++) {
    const s = p2x0Edge.at(i)
    const e = p2x0Edge.at(i + 1)
    const ex = e.x - s.x
    const ey = e.y - s.y
    const wx = x - s.x
    const wy = y - s.y
    const t = clamp((wx * ex + wy * ey) / max(ex * ex + ey * ey, 1), 0, 1)
    const gx = wx - ex * t
    const gy = wy - ey * t
    near = min(near, gx * gx + gy * gy)
    const cross = ex * wy - ey * wx
    if (s.y <= y && e.y > y && cross > 0) { wind += 1 }
    if (s.y > y && e.y <= y && cross < 0) { wind -= 1 }
  }
  return sqrt(near) * (abs(wind) > 0.5 ? -1 : 1)
}

function mapAt(uv: vec2): vec2 {
  return vec2(uv.x * 1520 - 40, (1 - uv.y) * 980 - 40)
}
function mapUv(a: vec2): vec2 {
  return vec2((a.x + 40) / 1520, 1 - (a.y + 40) / 980)
}
// Jarak ke tepi tiap potongan (negatif = di dalam), dihitung sekali.
const outline0 = buffer({ size: [680, 425], float: 16, once: true }, p => {
  const a = mapAt(p.uv)
  const x = a.x
  const y = a.y
  return vec4(dist0x0(x, y), dist1x0(x, y), dist2x0(x, y), 999)
})

// Seberapa dekat titik ini ke potongan di depan lapisan rest (0 = latar).
function covered(a: vec2, rest: number): number {
  const d0 = outline0.sample(mapUv(a))
  let c = 999
  if (rest < 0.5) { c = min(c, d0.x) }
  if (rest < 1.5) { c = min(c, d0.y) }
  if (rest < 2.5) { c = min(c, d0.z) }
  return c
}
// Bagian yang tadinya tertutup diisi pantulan dari luar tepinya.
function push(a: vec2, rest: number): vec2 {
  let q = vec2(a)
  for (let i = 0; i < 2; i++) {
    const c = covered(q, rest)
    if (c < 4) {
      const gx = covered(vec2(q.x + 2, q.y), rest) - covered(vec2(q.x - 2, q.y), rest)
      const gy = covered(vec2(q.x, q.y + 2), rest) - covered(vec2(q.x, q.y - 2), rest)
      const g = max(sqrt(gx * gx + gy * gy), 0.2)
      const far = 5 - c + max(0 - c, 0)
      q = vec2(q.x + (gx / g) * far, q.y + (gy / g) * far)
    }
  }
  return vec2(q.x - a.x, q.y - a.y)
}
// Satu petak per lapisan: x dan y = geseran isi, z = jarak ke tepi lapisan itu.
const sheets = buffer({ size: [2040, 850], float: 16, once: true }, p => {
  const col = clamp(floor(p.uv.x * 3), 0, 2)
  const row = clamp(floor(p.uv.y * 2), 0, 1)
  const id = row * 3 + col
  const a = mapAt(vec2(p.uv.x * 3 - col, p.uv.y * 2 - row))
  const d0 = outline0.sample(mapUv(a))
  let edge = -99
  if (id === 1) { edge = d0.x }
  if (id === 2) { edge = d0.y }
  if (id === 3) { edge = d0.z }
  return vec4(push(a, id) * step(id, 2.5), edge, 1)
})
function sheetAt(a: vec2, col: number, row: number): vec4 {
  const uv = mapUv(a)
  return sheets.sample(vec2((clamp(uv.x, 0.003, 0.997) + col) / 3, (clamp(uv.y, 0.003, 0.997) + row) / 2))
}
// Balik gerak kaku: putar di sekitar (cx, cy), lalu geser.
function back(q: vec2, cx: number, cy: number, turn: number, mx: number, my: number): vec2 {
  const ox = q.x - cx - mx
  const oy = q.y - cy - my
  return vec2(cx + ox * cos(turn) + oy * sin(turn), cy + oy * cos(turn) - ox * sin(turn))
}

// Kekuatan gerak, 0 (persis lukisan diam) sampai 1. Naik atau turun selama 4 detik mengikuti `isMoving`.
const { isMoving } = values({ isMoving: [0, 1] })
const level: Buffer = buffer({ size: [1, 1], float: 32 }, () => vec4(clamp(level.at(vec2(0)).x + ((isMoving > 0.5 ? 1 : -1) * dt) / 4, 0, 1)))

const stage = picture(p => {
  const scale = max(size.x / 1440, size.y / 900)
  const q = vec2((p.point.x - size.x / 2) / scale + 720, (size.y / 2 - p.point.y) / scale + 450)
  // Mulai persis dari lukisan diam yang tampil selama shader disiapkan.
  const wake = smoothstep(0, 1, level.at(vec2(0)).x)
  const soft = 0.8 / scale
  let found = 0
  let dim = 1
  let at = vec2(q)
  let edge = -99
  const sheet = (to: vec2, map: vec4): void => {
    if (found < 0.5) {
      if (map.z < soft - 1) {
        at = vec2(to + map.xy)
        edge = map.z
        found = 1
      } else {
        const near = smoothstep(13, -1, map.z)
        dim *= 1 - 0.42 * near * near * wake
      }
    }
  }
  const keep2 = dim
  sheet(q, sheetAt(q, 0, 1))
  dim = keep2
  const wave1 = wake * sin(time * 0.5712 + 1.7)
  const at1 = back(q, 1312, 394, 0.03 * wave1, 0 * wave1, 8 * wave1)
  sheet(at1, sheetAt(at1, 2, 0))
  const wave0 = wake * sin(time * 0.6981 + 0)
  const at0 = back(q, 370, 335, 0.03 * wave0, 0 * wave0, 8 * wave0)
  sheet(at0, sheetAt(at0, 1, 0))
  const base = sheetAt(q, 0, 0)
  if (found < 0.5) { at = vec2(q + base.xy) }
  let px = abs((at.x - 720) * scale + size.x / 2)
  let py = abs(size.y / 2 - (at.y - 450) * scale)
  px = size.x - abs(size.x - px)
  py = size.y - abs(size.y - py)
  let col = vec3(scene.sample(vec2(clamp(px / size.x, 0.001, 0.999), clamp(py / size.y, 0.001, 0.999))).rgb * dim)
  return vec4(col, 1)
})

export default shader({ fps: 30, passes: [outline0, sheets, level, stage] })
