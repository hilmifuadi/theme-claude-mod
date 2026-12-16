// Dihasilkan oleh build-gerak.mjs. Potongan kertas tema mendung bergerak kaku di GPU; satuan = viewBox adegan, y ke bawah.
import { abs, buffer, clamp, cos, dt, floor, max, min, picture, scene, shader, sin, size, smoothstep, sqrt, step, table, time, values, vec2, vec3, vec4 } from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'
const p0x0Edge = table([[531,5],[515,29],[509,40],[504,53],[502,68],[502,86],[504,101],[512,119],[522,135],[535,148],[550,159],[568,167],[587,171],[615,176],[640,177],[663,174],[677,170],[693,173],[719,175],[743,171],[759,166],[774,168],[792,170],[810,169],[825,165],[834,168],[868,176],[901,172],[930,159],[954,138],[970,111],[976,79],[975,65],[972,51],[967,37],[960,25],[952,14],[937,-90],[533,-90],[531,5]])
const p1x0Edge = table([[1280,32],[1253,39],[1236,48],[1221,58],[1190,57],[1167,62],[1146,71],[1127,85],[1112,103],[1099,131],[1082,154],[1076,166],[1073,180],[1071,197],[1073,214],[1082,239],[1092,255],[1105,268],[1120,279],[1138,287],[1185,296],[1197,297],[1222,296],[1243,291],[1248,290],[1263,293],[1289,295],[1313,291],[1329,286],[1344,288],[1362,290],[1380,289],[1395,285],[1418,293],[1530,296],[1530,62],[1429,57],[1409,53],[1388,51],[1372,53],[1353,42],[1325,33],[1295,30],[1280,32]])
const p2x0Edge = table([[290,207],[269,212],[245,226],[217,226],[199,231],[183,239],[169,251],[158,264],[150,283],[134,306],[129,323],[128,342],[132,360],[141,377],[155,391],[167,399],[186,407],[215,413],[233,414],[251,412],[265,408],[290,412],[308,410],[329,405],[344,407],[364,407],[381,405],[409,412],[428,412],[447,407],[464,399],[478,387],[490,373],[495,361],[498,344],[497,319],[490,302],[483,290],[472,279],[456,268],[440,247],[424,234],[414,229],[397,224],[362,221],[348,214],[326,207],[302,205],[290,207]])
const p3x0Edge = table([[1333,399],[1312,405],[1299,411],[1288,418],[1259,419],[1248,422],[1230,430],[1220,436],[1206,451],[1194,474],[1177,502],[1172,526],[1177,550],[1190,571],[1210,587],[1236,597],[1261,601],[1284,601],[1308,596],[1321,599],[1338,600],[1355,597],[1369,593],[1396,596],[1420,593],[1530,599],[1530,417],[1421,414],[1403,416],[1386,406],[1365,400],[1343,398],[1333,399]])
const p4x0Edge = table([[267,514],[248,520],[228,530],[202,532],[189,536],[177,541],[166,549],[157,559],[147,579],[131,604],[127,625],[131,645],[141,663],[156,677],[177,685],[204,691],[215,692],[230,690],[244,687],[257,689],[271,690],[293,686],[300,684],[323,687],[344,684],[361,689],[375,690],[399,686],[419,675],[434,659],[442,639],[444,617],[436,595],[430,585],[421,577],[408,566],[395,550],[384,541],[372,534],[359,530],[346,527],[328,528],[316,522],[297,515],[277,513],[267,514]])
const p5x0Edge = table([[421,676],[388,684],[367,694],[350,705],[322,704],[305,706],[288,711],[273,718],[258,727],[245,738],[229,759],[218,784],[202,805],[193,821],[188,837],[187,855],[188,873],[195,990],[699,990],[706,871],[707,852],[704,833],[697,815],[687,798],[674,783],[661,772],[646,763],[632,742],[620,729],[607,719],[592,710],[575,704],[557,699],[539,698],[516,699],[486,684],[463,677],[450,676],[421,676]])
const p6x0Edge = table([[1144,643],[1119,648],[1108,652],[1086,662],[1064,676],[1037,674],[1019,676],[1001,681],[983,687],[967,696],[945,715],[930,733],[920,752],[914,767],[896,790],[887,809],[881,830],[879,851],[882,872],[891,990],[1530,990],[1530,773],[1423,757],[1400,741],[1380,714],[1361,696],[1339,683],[1315,674],[1289,669],[1252,670],[1229,657],[1204,647],[1179,643],[1144,643]])
const p7x0Edge = table([[796,764],[773,771],[759,778],[748,785],[718,786],[701,790],[684,797],[673,804],[656,823],[649,833],[641,850],[628,867],[622,881],[618,990],[1025,990],[1023,886],[1017,871],[1006,854],[990,839],[978,832],[966,814],[954,802],[939,793],[923,786],[905,782],[875,781],[862,774],[836,765],[809,763],[796,764]])

function dist0x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 39; i++) {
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
  for (let i = 0; i < 43; i++) {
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
  for (let i = 0; i < 48; i++) {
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
  for (let i = 0; i < 32; i++) {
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

function dist4x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 45; i++) {
    const s = p4x0Edge.at(i)
    const e = p4x0Edge.at(i + 1)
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

function dist5x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 38; i++) {
    const s = p5x0Edge.at(i)
    const e = p5x0Edge.at(i + 1)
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

function dist6x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 33; i++) {
    const s = p6x0Edge.at(i)
    const e = p6x0Edge.at(i + 1)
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

function dist7x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 29; i++) {
    const s = p7x0Edge.at(i)
    const e = p7x0Edge.at(i + 1)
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
const outline1 = buffer({ size: [680, 425], float: 16, once: true }, p => {
  const a = mapAt(p.uv)
  const x = a.x
  const y = a.y
  return vec4(dist4x0(x, y), dist5x0(x, y), dist6x0(x, y), dist7x0(x, y))
})

// Seberapa dekat titik ini ke potongan di depan lapisan rest (0 = latar).
function covered(a: vec2, rest: number): number {
  const d0 = outline0.sample(mapUv(a))
  const d1 = outline1.sample(mapUv(a))
  let c = 999
  if (rest < 0.5) { c = min(c, d0.x) }
  if (rest < 1.5) { c = min(c, d0.y) }
  if (rest < 2.5) { c = min(c, d0.z) }
  if (rest < 3.5) { c = min(c, d0.w) }
  if (rest < 4.5) { c = min(c, d1.x) }
  if (rest < 5.5) { c = min(c, d1.y) }
  if (rest < 6.5) { c = min(c, d1.z) }
  if (rest < 7.5) { c = min(c, d1.w) }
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
const sheets = buffer({ size: [2040, 1275], float: 16, once: true }, p => {
  const col = clamp(floor(p.uv.x * 3), 0, 2)
  const row = clamp(floor(p.uv.y * 3), 0, 2)
  const id = row * 3 + col
  const a = mapAt(vec2(p.uv.x * 3 - col, p.uv.y * 3 - row))
  const d0 = outline0.sample(mapUv(a))
  const d1 = outline1.sample(mapUv(a))
  let edge = -99
  if (id === 1) { edge = d0.x }
  if (id === 2) { edge = d0.y }
  if (id === 3) { edge = d0.z }
  if (id === 4) { edge = d0.w }
  if (id === 5) { edge = d1.x }
  if (id === 6) { edge = d1.y }
  if (id === 7) { edge = d1.z }
  if (id === 8) { edge = d1.w }
  return vec4(push(a, id) * step(id, 7.5), edge, 1)
})
function sheetAt(a: vec2, col: number, row: number): vec4 {
  const uv = mapUv(a)
  return sheets.sample(vec2((clamp(uv.x, 0.003, 0.997) + col) / 3, (clamp(uv.y, 0.003, 0.997) + row) / 3))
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
  const wave7 = wake * sin(time * 0.1396 + 11.9)
  const at7 = back(q, 821, 900, 0 * wave7, -13 * wave7, 2 * wave7)
  sheet(at7, sheetAt(at7, 2, 2))
  const wave6 = wake * sin(time * 0.1496 + 10.2)
  const at6 = back(q, 1160, 900, 0 * wave6, 13 * wave6, 2 * wave6)
  sheet(at6, sheetAt(at6, 1, 2))
  const wave5 = wake * sin(time * 0.1611 + 8.5)
  const at5 = back(q, 447, 900, 0 * wave5, -13 * wave5, 2 * wave5)
  sheet(at5, sheetAt(at5, 0, 2))
  const wave4 = wake * sin(time * 0.1745 + 6.8)
  const at4 = back(q, 286, 692, 0 * wave4, 13 * wave4, 2 * wave4)
  sheet(at4, sheetAt(at4, 2, 1))
  const wave3 = wake * sin(time * 0.1904 + 5.1)
  const at3 = back(q, 1306, 602, 0 * wave3, -13 * wave3, 2 * wave3)
  sheet(at3, sheetAt(at3, 1, 1))
  const wave2 = wake * sin(time * 0.2094 + 3.4)
  const at2 = back(q, 313, 414, 0 * wave2, 13 * wave2, 2 * wave2)
  sheet(at2, sheetAt(at2, 0, 1))
  const wave1 = wake * sin(time * 0.2327 + 1.7)
  const at1 = back(q, 1256, 297, 0 * wave1, -13 * wave1, 2 * wave1)
  sheet(at1, sheetAt(at1, 2, 0))
  const wave0 = wake * sin(time * 0.2618 + 0)
  const at0 = back(q, 739, 177, 0 * wave0, 13 * wave0, 2 * wave0)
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

export default shader({ fps: 30, passes: [outline0, outline1, sheets, level, stage] })
