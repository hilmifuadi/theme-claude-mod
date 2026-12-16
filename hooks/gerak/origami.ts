// Dihasilkan oleh build-gerak.mjs. Potongan kertas tema origami bergerak kaku di GPU; satuan = viewBox adegan, y ke bawah.
import { abs, buffer, clamp, cos, dt, floor, max, min, picture, scene, shader, sin, size, smoothstep, sqrt, step, table, time, values, vec2, vec3, vec4 } from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'
const p0x0Edge = table([[1257,125],[1275,233],[1227,192],[1201,209],[1231,205],[1229,194],[1271,252],[1268,255],[1303,285],[1321,270],[1328,265],[1331,267],[1336,264],[1403,209],[1332,240],[1367,144],[1310,218],[1257,125]])
const p1x0Edge = table([[324,102],[338,186],[300,153],[281,166],[304,163],[301,156],[329,193],[333,199],[333,202],[334,204],[360,226],[376,213],[387,209],[438,168],[383,191],[410,116],[374,163],[365,172],[324,102]])
const p2x0Edge = table([[1294,465],[1306,535],[1275,507],[1260,518],[1278,516],[1276,510],[1298,540],[1302,545],[1303,550],[1323,567],[1326,566],[1340,555],[1342,556],[1347,553],[1388,520],[1343,539],[1365,476],[1329,524],[1296,466],[1294,463],[1294,465]])
const p3x0Edge = table([[356,549],[365,603],[340,582],[327,591],[342,589],[341,584],[358,607],[363,616],[380,631],[392,622],[400,618],[433,591],[396,607],[413,558],[384,595],[356,549]])

function dist0x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 17; i++) {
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
  for (let i = 0; i < 18; i++) {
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
  for (let i = 0; i < 20; i++) {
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

function dist3x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 15; i++) {
    const s = p3x0Edge.at(i)
    const e = p3x0Edge.at(i + 1)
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
  return vec4(dist0x0(x, y), dist1x0(x, y), dist2x0(x, y), dist3x0(x, y))
})

// Seberapa dekat titik ini ke potongan di depan lapisan rest (0 = latar).
function covered(a: vec2, rest: number): number {
  const d0 = outline0.sample(mapUv(a))
  let c = 999
  if (rest < 0.5) { c = min(c, d0.x) }
  if (rest < 1.5) { c = min(c, d0.y) }
  if (rest < 2.5) { c = min(c, d0.z) }
  if (rest < 3.5) { c = min(c, d0.w) }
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
  if (id === 4) { edge = d0.w }
  return vec4(push(a, id) * step(id, 3.5), edge, 1)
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
  const wave3 = wake * sin(time * 0.515 + 5.1)
  const at3 = back(q, 380, 631, 0.025 * wave3, 2 * wave3, 9 * wave3)
  sheet(at3, sheetAt(at3, 1, 1))
  const wave2 = wake * sin(time * 0.5818 + 3.4)
  const at2 = back(q, 1324, 567, 0.025 * wave2, 2 * wave2, 9 * wave2)
  sheet(at2, sheetAt(at2, 0, 1))
  const wave1 = wake * sin(time * 0.6684 + 1.7)
  const at1 = back(q, 359, 226, 0.025 * wave1, 2 * wave1, 9 * wave1)
  sheet(at1, sheetAt(at1, 2, 0))
  const wave0 = wake * sin(time * 0.7854 + 0)
  const at0 = back(q, 1302, 285, 0.025 * wave0, 2 * wave0, 9 * wave0)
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
