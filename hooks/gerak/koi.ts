// Dihasilkan oleh build-gerak.mjs. Potongan kertas tema koi bergerak kaku di GPU; satuan = viewBox adegan, y ke bawah.
import { abs, buffer, clamp, cos, dt, floor, max, min, picture, scene, shader, sin, size, smoothstep, sqrt, step, table, time, values, vec2, vec3, vec4 } from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'
const p0x0Edge = table([[1307,276],[1301,279],[1292,290],[1280,293],[1272,300],[1260,299],[1250,301],[1244,306],[1246,306],[1258,303],[1269,304],[1264,319],[1264,339],[1268,362],[1278,386],[1263,399],[1253,414],[1248,431],[1247,444],[1249,458],[1249,459],[1256,456],[1270,448],[1284,433],[1295,418],[1303,434],[1322,458],[1316,467],[1312,477],[1311,489],[1314,500],[1314,501],[1317,501],[1325,494],[1337,478],[1368,515],[1363,542],[1363,576],[1367,595],[1375,611],[1381,618],[1391,601],[1397,583],[1399,560],[1399,558],[1408,565],[1419,570],[1431,573],[1530,574],[1530,542],[1417,524],[1386,506],[1380,459],[1402,461],[1413,458],[1407,448],[1398,441],[1388,436],[1375,433],[1369,406],[1364,387],[1377,390],[1398,389],[1417,384],[1424,380],[1414,368],[1397,357],[1377,352],[1352,352],[1338,328],[1326,311],[1309,297],[1297,292],[1298,289],[1303,283],[1313,276],[1312,274],[1307,276]])
const p1x0Edge = table([[392,224],[400,230],[405,239],[386,247],[381,251],[369,265],[355,289],[337,285],[317,288],[303,296],[291,307],[300,313],[313,317],[329,318],[341,317],[342,318],[330,356],[321,357],[308,361],[300,368],[296,374],[309,378],[324,377],[315,417],[286,435],[268,450],[258,466],[252,481],[252,482],[258,481],[278,476],[289,471],[302,462],[305,482],[311,494],[324,513],[331,500],[335,482],[335,454],[331,426],[359,397],[368,410],[377,419],[381,409],[381,398],[376,380],[399,347],[408,362],[417,372],[433,384],[435,385],[437,382],[439,367],[437,352],[432,338],[416,321],[425,301],[431,280],[431,262],[428,251],[442,252],[448,255],[449,253],[443,249],[427,247],[420,241],[410,238],[403,229],[397,224],[393,223],[392,224]])
const p2x0Edge = table([[1318,528],[1314,541],[1315,557],[1322,591],[1305,616],[1295,606],[1288,601],[1287,607],[1287,615],[1290,623],[1295,630],[1279,658],[1273,650],[1264,641],[1249,634],[1247,636],[1248,653],[1252,663],[1260,672],[1269,680],[1265,695],[1263,711],[1266,733],[1260,735],[1251,734],[1254,737],[1269,737],[1275,740],[1281,741],[1291,749],[1297,752],[1298,750],[1291,746],[1286,741],[1298,735],[1304,728],[1312,715],[1319,698],[1335,698],[1347,694],[1358,687],[1366,677],[1361,674],[1349,672],[1336,672],[1326,675],[1332,643],[1338,642],[1346,638],[1353,631],[1355,625],[1333,627],[1336,596],[1352,583],[1366,568],[1374,552],[1377,539],[1356,548],[1341,559],[1338,549],[1330,535],[1319,524],[1318,528]])
const p3x0Edge = table([[346,474],[342,487],[341,505],[324,498],[302,497],[306,506],[316,516],[331,527],[351,538],[357,565],[346,565],[337,568],[342,574],[347,578],[361,582],[371,610],[361,608],[352,609],[333,616],[343,625],[355,631],[367,632],[380,631],[398,655],[407,662],[416,666],[406,676],[407,677],[410,676],[419,667],[427,664],[432,659],[442,658],[448,655],[446,654],[433,657],[434,647],[434,633],[432,625],[424,607],[433,596],[439,585],[441,574],[439,564],[438,561],[436,561],[425,569],[420,574],[412,586],[394,564],[397,556],[398,549],[398,541],[396,536],[388,544],[383,552],[362,531],[364,509],[361,487],[357,477],[349,467],[346,474]])
const p4x0Edge = table([[291,500],[287,503],[281,499],[280,512],[273,512],[281,521],[270,528],[282,525],[282,537],[285,535],[288,533],[297,542],[300,535],[309,533],[303,526],[313,517],[305,515],[310,507],[296,507],[296,497],[291,500]])
const p4x1Edge = table([[1406,579],[1402,586],[1393,579],[1392,592],[1384,594],[1395,605],[1391,611],[1404,610],[1404,624],[1411,611],[1417,616],[1421,619],[1421,611],[1435,608],[1430,602],[1435,591],[1424,592],[1423,576],[1414,584],[1411,574],[1406,579]])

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
  for (let i = 64; i < 77; i++) {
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
  for (let i = 64; i < 70; i++) {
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
  for (let i = 0; i < 62; i++) {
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
  for (let i = 0; i < 61; i++) {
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
  for (let i = 0; i < 20; i++) {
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

function dist4x1(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 20; i++) {
    const s = p4x1Edge.at(i)
    const e = p4x1Edge.at(i + 1)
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
  return vec4(min(dist4x0(x, y), dist4x1(x, y)), 999, 999, 999)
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
  const d1 = outline1.sample(mapUv(a))
  let edge = -99
  if (id === 1) { edge = d0.x }
  if (id === 2) { edge = d0.y }
  if (id === 3) { edge = d0.z }
  if (id === 4) { edge = d0.w }
  if (id === 5) { edge = d1.x }
  return vec4(push(a, id) * step(id, 4.5), edge, 1)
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
  const keep4 = dim
  sheet(q, sheetAt(q, 2, 1))
  dim = keep4
  const wave3 = wake * sin(time * 0.528 + 5.1)
  const at3 = back(q, 375, 677, 0.03 * wave3, 3 * wave3, 8 * wave3)
  sheet(at3, sheetAt(at3, 1, 1))
  const wave2 = wake * sin(time * 0.5928 + 3.4)
  const at2 = back(q, 1312, 752, 0.03 * wave2, 2 * wave2, -8 * wave2)
  sheet(at2, sheetAt(at2, 0, 1))
  const wave1 = wake * sin(time * 0.6756 + 1.7)
  const at1 = back(q, 351, 513, 0.03 * wave1, -4 * wave1, 9 * wave1)
  sheet(at1, sheetAt(at1, 2, 0))
  const wave0 = wake * sin(time * 0.7854 + 0)
  const at0 = back(q, 1342, 618, 0.03 * wave0, 3 * wave0, 9 * wave0)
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
