// Dihasilkan oleh build-gerak.mjs. Potongan kertas tema kanbara bergerak kaku di GPU; satuan = viewBox adegan, y ke bawah.
import { abs, buffer, clamp, cos, dt, floor, fract, length, max, min, picture, scene, shader, sin, size, smoothstep, sqrt, step, table, time, values, vec2, vec3, vec4 } from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'
const p0x0Edge = table([[1164,589],[1159,590],[1158,593],[1154,591],[1150,592],[1143,593],[1142,595],[1145,602],[1144,612],[1150,629],[1151,643],[1146,637],[1134,630],[1135,633],[1126,635],[1124,627],[1115,619],[1119,627],[1116,627],[1121,632],[1121,634],[1110,631],[1108,636],[1106,636],[1104,629],[1100,625],[1106,625],[1099,621],[1098,652],[1097,660],[1094,665],[1091,667],[1087,664],[1086,668],[1083,669],[1080,662],[1078,670],[1077,663],[1076,662],[1073,667],[1073,660],[1071,660],[1069,667],[1068,685],[1068,689],[1071,692],[1068,694],[1066,699],[1064,697],[1061,691],[1059,694],[1053,694],[1051,696],[1050,690],[1048,693],[1045,675],[1043,672],[1040,677],[1039,682],[1038,698],[1040,705],[1041,711],[1044,710],[1045,717],[1050,724],[1057,726],[1060,725],[1069,719],[1071,713],[1073,721],[1076,721],[1076,727],[1079,732],[1083,734],[1091,732],[1093,728],[1089,716],[1086,694],[1090,699],[1094,696],[1106,691],[1108,676],[1109,648],[1112,646],[1115,649],[1117,643],[1124,644],[1127,637],[1136,636],[1139,637],[1144,643],[1148,643],[1151,649],[1150,653],[1147,654],[1135,648],[1134,652],[1132,658],[1123,663],[1122,671],[1125,685],[1135,683],[1151,676],[1144,699],[1145,707],[1148,709],[1150,708],[1164,674],[1163,672],[1159,670],[1166,661],[1163,663],[1165,656],[1163,651],[1158,658],[1147,664],[1166,641],[1170,636],[1173,626],[1173,615],[1170,605],[1166,598],[1160,594],[1161,594],[1166,596],[1170,588],[1169,587],[1164,589]])
const p0x1Edge = table([[578,620],[583,626],[581,629],[569,623],[569,630],[567,633],[563,632],[566,630],[561,624],[560,624],[560,628],[557,627],[562,634],[568,638],[570,644],[559,636],[553,638],[554,632],[546,623],[545,625],[551,633],[546,631],[543,627],[548,637],[539,631],[535,633],[531,627],[528,625],[537,642],[540,642],[537,635],[537,633],[551,650],[559,645],[562,645],[561,648],[554,653],[557,658],[557,661],[555,660],[553,656],[551,656],[548,658],[546,665],[544,664],[543,660],[540,665],[542,657],[539,652],[536,649],[525,631],[524,632],[529,642],[534,650],[534,651],[532,650],[532,651],[536,658],[539,666],[544,678],[545,679],[546,676],[543,670],[543,665],[550,677],[553,678],[555,676],[555,674],[550,666],[555,666],[552,660],[557,664],[558,668],[560,666],[558,662],[561,661],[564,662],[566,668],[567,665],[571,669],[574,662],[579,665],[577,662],[582,662],[586,655],[588,659],[588,656],[592,659],[588,651],[584,649],[582,652],[579,647],[576,645],[574,647],[575,645],[587,645],[601,649],[597,646],[598,642],[592,637],[602,644],[604,643],[603,636],[596,627],[587,621],[581,619],[578,620]])
const p0x2Edge = table([[585,670],[566,675],[550,684],[549,687],[553,703],[558,706],[569,710],[573,732],[577,736],[594,748],[613,750],[621,748],[622,744],[621,740],[616,735],[615,729],[611,728],[614,725],[614,716],[612,713],[614,707],[610,707],[613,699],[606,700],[604,697],[600,698],[599,693],[596,690],[589,691],[591,686],[585,684],[591,681],[587,670],[585,670]])
const p0x3Edge = table([[1133,689],[1127,692],[1126,697],[1116,726],[1119,727],[1123,725],[1139,697],[1141,692],[1140,688],[1137,687],[1133,689]])
const p0x4Edge = table([[1081,737],[1072,744],[1069,747],[1065,763],[1066,766],[1068,766],[1069,768],[1072,767],[1078,760],[1087,741],[1087,739],[1085,739],[1084,736],[1081,737]])
const p0x5Edge = table([[574,748],[573,765],[585,786],[588,795],[586,796],[585,793],[580,796],[582,798],[581,800],[582,804],[572,800],[573,801],[578,805],[586,806],[591,808],[593,808],[594,805],[592,799],[594,786],[592,772],[588,765],[583,761],[585,756],[578,746],[576,746],[574,748]])

function dist0x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 64; i++) {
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
  for (let i = 64; i < 127; i++) {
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

function dist0x1(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 64; i++) {
    const s = p0x1Edge.at(i)
    const e = p0x1Edge.at(i + 1)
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
  for (let i = 64; i < 106; i++) {
    const s = p0x1Edge.at(i)
    const e = p0x1Edge.at(i + 1)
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

function dist0x2(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 33; i++) {
    const s = p0x2Edge.at(i)
    const e = p0x2Edge.at(i + 1)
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

function dist0x3(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 10; i++) {
    const s = p0x3Edge.at(i)
    const e = p0x3Edge.at(i + 1)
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

function dist0x4(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 13; i++) {
    const s = p0x4Edge.at(i)
    const e = p0x4Edge.at(i + 1)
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

function dist0x5(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 25; i++) {
    const s = p0x5Edge.at(i)
    const e = p0x5Edge.at(i + 1)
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
const outline0 = buffer({ size: [720, 450], float: 16, once: true }, p => {
  const a = mapAt(p.uv)
  const x = a.x
  const y = a.y
  return vec4(min(min(min(min(min(dist0x0(x, y), dist0x1(x, y)), dist0x2(x, y)), dist0x3(x, y)), dist0x4(x, y)), dist0x5(x, y)), 999, 999, 999)
})

// Seberapa dekat titik ini ke potongan di depan lapisan rest (0 = latar).
function covered(a: vec2, rest: number): number {
  const d0 = outline0.sample(mapUv(a))
  let c = 999
  if (rest < 0.5) { c = min(c, d0.x) }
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
const sheets = buffer({ size: [1440, 450], float: 16, once: true }, p => {
  const col = clamp(floor(p.uv.x * 2), 0, 1)
  const row = clamp(floor(p.uv.y * 1), 0, 0)
  const id = row * 2 + col
  const a = mapAt(vec2(p.uv.x * 2 - col, p.uv.y * 1 - row))
  const d0 = outline0.sample(mapUv(a))
  let edge = -99
  if (id === 1) { edge = d0.x }
  return vec4(push(a, id) * step(id, 0.5), edge, 1)
})
function sheetAt(a: vec2, col: number, row: number): vec4 {
  const uv = mapUv(a)
  return sheets.sample(vec2((clamp(uv.x, 0.003, 0.997) + col) / 2, (clamp(uv.y, 0.003, 0.997) + row) / 1))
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
  const wave0 = wake * sin(time * 0.6981 + 0)
  const at0 = back(q, 849, 808, 0 * wave0, 5 * wave0, 1.5 * wave0)
  sheet(at0, sheetAt(at0, 1, 0))
  const base = sheetAt(q, 0, 0)
  if (found < 0.5) { at = vec2(q + base.xy) }
  let px = abs((at.x - 720) * scale + size.x / 2)
  let py = abs(size.y / 2 - (at.y - 450) * scale)
  px = size.x - abs(size.x - px)
  py = size.y - abs(size.y - py)
  // Label kredit diam di pojok, dan tidak ikut terbaca oleh bagian yang bergerak.
  const label = max(size.x - 204 - p.point.x, p.point.y - 64)
  if (label > 0 && px > size.x - 206 && py < 66) { py = 67 }
  if (label < 0) {
    px = p.point.x
    py = p.point.y
    dim = 1
  }
  let col = vec3(scene.sample(vec2(clamp(px / size.x, 0.001, 0.999), clamp(py / size.y, 0.001, 0.999))).rgb * dim)
  // Butir salju: tiap butir punya kecepatan, ayunan, dan ukuran sendiri.
  for (let i = 0; i < 44; i++) {
    const r = fract(i * 0.6180340)
    const k = fract(i * 0.7548777)
    const v = fract(i * 0.5698403)
    const y = fract(v + time * (0.016 + 0.018 * k)) * 940 - 20
    const x = r * 1440 + 16 * sin(time * 0.5 + i) - y * 0.04
    const ring = length(vec2(q.x - x, q.y - y)) - 1.8 - 4 * k
    const on = smoothstep(0.8, -0.8, ring) * wake
    col = vec3(col * (1 - on) + on)
  }
  if (label < 0) { col = scene.sample(p.uv).rgb }
  return vec4(col, 1)
})

export default shader({ fps: 30, passes: [outline0, sheets, level, stage] })
