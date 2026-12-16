// Dihasilkan oleh build-gerak.mjs. Potongan kertas tema ombak bergerak kaku di GPU; satuan = viewBox adegan, y ke bawah.
import { abs, buffer, clamp, cos, dt, floor, max, min, picture, scene, shader, sin, size, smoothstep, sqrt, step, table, time, values, vec2, vec3, vec4 } from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'
const p0x0Edge = table([[1203,331],[1193,334],[1182,341],[1165,344],[1137,355],[1174,356],[1296,355],[1285,348],[1274,344],[1261,342],[1247,344],[1239,337],[1226,332],[1211,330],[1203,331]])
const p1x0Edge = table([[1307,399],[1301,403],[1296,410],[1290,409],[1285,410],[1276,418],[1270,414],[1264,414],[1258,417],[1253,422],[1243,423],[1235,428],[1230,438],[1227,448],[1219,458],[1217,466],[1212,468],[1207,472],[1202,480],[1200,489],[1193,498],[1189,506],[1185,504],[1183,506],[1182,513],[1184,516],[1189,516],[1192,532],[1191,546],[1193,554],[1196,560],[1195,574],[1199,588],[1203,578],[1210,570],[1209,562],[1217,550],[1217,539],[1223,532],[1229,517],[1247,509],[1258,508],[1268,510],[1278,515],[1287,523],[1302,545],[1312,568],[1316,580],[1322,607],[1324,645],[1321,688],[1312,734],[1299,782],[1282,831],[1250,990],[1530,990],[1530,472],[1433,470],[1428,463],[1421,458],[1416,445],[1405,436],[1401,429],[1394,421],[1383,419],[1376,421],[1370,418],[1365,416],[1360,418],[1355,422],[1352,413],[1345,406],[1336,404],[1329,407],[1324,402],[1317,399],[1307,399]])
const p2x0Edge = table([[402,435],[393,442],[386,440],[377,440],[370,446],[365,456],[359,452],[354,451],[343,456],[333,454],[324,456],[316,462],[312,470],[306,473],[300,478],[297,485],[295,491],[289,493],[282,501],[275,503],[267,508],[262,518],[259,528],[251,539],[249,554],[243,562],[241,569],[242,577],[248,586],[248,588],[234,636],[226,673],[219,714],[215,760],[211,810],[209,990],[477,990],[447,844],[425,792],[410,742],[401,694],[399,650],[404,612],[409,597],[422,570],[439,549],[448,543],[455,540],[463,538],[479,538],[488,539],[500,545],[504,556],[510,564],[514,579],[521,586],[519,593],[527,600],[531,611],[535,599],[535,585],[540,571],[539,557],[542,544],[548,543],[550,538],[549,535],[547,533],[542,535],[539,528],[530,519],[528,511],[523,503],[513,497],[508,487],[501,481],[500,473],[494,464],[485,458],[473,456],[466,451],[455,449],[449,453],[441,445],[436,444],[429,445],[422,439],[414,435],[406,434],[402,435]])
const p3x0Edge = table([[198,754],[183,761],[172,772],[165,786],[162,801],[165,817],[176,834],[167,846],[164,855],[162,865],[163,875],[166,885],[174,990],[535,990],[542,885],[545,875],[546,865],[544,855],[541,846],[532,834],[541,821],[545,810],[546,799],[544,787],[540,777],[532,767],[520,757],[505,753],[490,753],[476,758],[464,766],[451,785],[450,786],[447,783],[441,772],[435,765],[419,756],[411,753],[402,752],[393,753],[377,760],[363,772],[357,783],[354,786],[339,765],[323,756],[315,753],[306,752],[297,753],[281,760],[267,772],[261,783],[258,786],[247,770],[239,762],[230,757],[220,753],[209,752],[198,754]])
const p3x1Edge = table([[1254,754],[1248,756],[1236,763],[1226,774],[1220,785],[1208,787],[1193,794],[1180,805],[1176,812],[1172,821],[1170,840],[1172,849],[1176,857],[1184,868],[1178,875],[1174,885],[1170,894],[1170,990],[1171,990],[1530,990],[1530,809],[1530,756],[1436,757],[1427,764],[1410,786],[1407,783],[1401,772],[1387,760],[1371,753],[1362,752],[1353,753],[1345,756],[1329,765],[1314,786],[1303,770],[1295,762],[1286,757],[1276,753],[1265,752],[1254,754]])

function dist0x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 14; i++) {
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
  for (let i = 0; i < 64; i++) {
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
  for (let i = 64; i < 76; i++) {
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
  for (let i = 0; i < 64; i++) {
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
  for (let i = 64; i < 89; i++) {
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
  for (let i = 0; i < 58; i++) {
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

function dist3x1(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 39; i++) {
    const s = p3x1Edge.at(i)
    const e = p3x1Edge.at(i + 1)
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
  return vec4(dist0x0(x, y), dist1x0(x, y), dist2x0(x, y), min(dist3x0(x, y), dist3x1(x, y)))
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
  const keep3 = dim
  sheet(q, sheetAt(q, 1, 1))
  dim = keep3
  const wave2 = wake * sin(time * 0.5712 + 3.4)
  const at2 = back(q, 379, 900, 0.028 * wave2, 0 * wave2, 0 * wave2)
  sheet(at2, sheetAt(at2, 0, 1))
  const wave1 = wake * sin(time * 0.6283 + 1.7)
  const at1 = back(q, 1311, 900, -0.028 * wave1, 0 * wave1, 0 * wave1)
  sheet(at1, sheetAt(at1, 2, 0))
  const wave0 = wake * sin(time * 0.2417 + 0)
  const at0 = back(q, 1216, 356, 0 * wave0, 14 * wave0, 0 * wave0)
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
