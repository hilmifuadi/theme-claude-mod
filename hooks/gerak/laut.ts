// Dihasilkan oleh build-gerak.mjs. Potongan kertas tema laut bergerak kaku di GPU; satuan = viewBox adegan, y ke bawah.
import { abs, buffer, clamp, cos, dt, floor, max, min, picture, scene, shader, sin, size, smoothstep, sqrt, step, table, time, values, vec2, vec3, vec4 } from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'
const p0x0Edge = table([[309,699],[297,731],[292,754],[293,772],[300,791],[304,809],[301,831],[294,866],[293,889],[296,990],[326,990],[328,889],[327,862],[318,820],[316,803],[318,788],[324,769],[326,750],[321,728],[313,704],[309,699]])
const p1x0Edge = table([[357,757],[346,790],[347,805],[353,823],[355,836],[353,852],[347,875],[347,893],[348,990],[372,990],[373,882],[364,831],[366,820],[370,804],[371,788],[366,769],[360,749],[357,757]])
const p2x0Edge = table([[1404,680],[1390,719],[1386,738],[1387,756],[1398,786],[1398,796],[1398,818],[1387,870],[1387,885],[1390,990],[1423,990],[1426,879],[1425,859],[1416,817],[1413,794],[1415,776],[1424,745],[1424,734],[1422,723],[1413,693],[1406,676],[1404,680]])
const p3x0Edge = table([[1181,797],[1175,818],[1177,829],[1180,839],[1182,850],[1181,862],[1176,886],[1176,990],[1197,990],[1195,874],[1190,846],[1196,819],[1195,808],[1186,783],[1181,797]])
const p4x0Edge = table([[1243,715],[1238,720],[1236,724],[1236,737],[1238,758],[1251,803],[1251,846],[1239,837],[1232,823],[1228,803],[1226,774],[1223,769],[1219,766],[1214,766],[1210,768],[1207,772],[1206,778],[1207,800],[1203,796],[1200,790],[1196,768],[1192,763],[1185,761],[1181,762],[1178,766],[1176,776],[1181,797],[1187,808],[1201,822],[1210,825],[1216,838],[1225,852],[1238,862],[1251,868],[1252,875],[1185,872],[1107,872],[1077,874],[953,886],[897,888],[642,883],[495,871],[439,869],[438,859],[449,854],[460,846],[467,834],[471,822],[481,816],[491,806],[496,792],[497,780],[495,776],[490,773],[484,775],[482,779],[478,795],[472,803],[472,783],[469,774],[466,772],[463,771],[459,772],[455,776],[456,805],[453,824],[446,836],[438,841],[437,815],[427,779],[425,755],[421,750],[417,749],[411,751],[409,755],[408,769],[412,789],[421,822],[422,840],[421,856],[411,848],[406,840],[403,827],[399,794],[397,792],[391,791],[387,794],[385,796],[385,818],[379,810],[376,794],[374,788],[369,786],[364,788],[361,791],[360,797],[362,810],[368,825],[379,835],[389,840],[395,854],[402,863],[412,871],[281,881],[282,875],[297,865],[302,857],[305,848],[315,842],[320,835],[323,828],[324,821],[323,815],[317,813],[313,816],[310,828],[307,833],[304,814],[300,811],[295,812],[294,816],[292,849],[288,856],[282,862],[280,843],[272,812],[271,800],[268,796],[264,795],[261,797],[259,801],[259,808],[269,849],[269,873],[262,869],[258,861],[255,849],[253,832],[251,827],[246,826],[243,828],[242,846],[239,841],[234,824],[230,822],[228,823],[225,827],[224,829],[226,839],[229,849],[236,856],[245,862],[251,874],[258,881],[-90,889],[-90,990],[1436,990],[1530,990],[1530,888],[1530,881],[1352,878],[1353,871],[1363,866],[1372,857],[1377,847],[1378,841],[1388,835],[1394,828],[1399,819],[1400,810],[1399,804],[1394,801],[1390,802],[1388,805],[1384,820],[1381,824],[1379,808],[1376,800],[1371,799],[1367,802],[1364,843],[1359,851],[1353,856],[1350,836],[1343,808],[1340,784],[1344,767],[1344,752],[1343,748],[1338,745],[1332,745],[1327,748],[1321,771],[1314,780],[1313,757],[1311,746],[1309,744],[1303,742],[1299,743],[1294,746],[1293,753],[1294,784],[1291,805],[1288,813],[1284,819],[1273,827],[1271,798],[1258,754],[1255,722],[1251,715],[1243,715]])
const p4x1Edge = table([[1323,799],[1312,805],[1304,828],[1304,832],[1308,839],[1309,821],[1310,817],[1315,816],[1318,817],[1320,821],[1322,841],[1326,856],[1331,865],[1338,869],[1337,838],[1327,798],[1323,799]])
const p4x2Edge = table([[1288,842],[1272,849],[1272,876],[1324,877],[1318,870],[1314,862],[1310,855],[1303,851],[1291,840],[1288,842]])
const p5x0Edge = table([[1286,222],[1268,231],[1258,240],[1250,250],[1266,268],[1280,276],[1296,280],[1312,278],[1327,272],[1348,254],[1381,279],[1377,255],[1377,238],[1381,221],[1348,246],[1334,233],[1319,224],[1302,220],[1286,222]])
const p5x1Edge = table([[1314,402],[1302,407],[1290,420],[1297,428],[1305,434],[1313,438],[1322,440],[1331,438],[1340,434],[1354,423],[1375,439],[1372,421],[1375,402],[1354,417],[1343,408],[1332,402],[1320,401],[1314,402]])
const p6x0Edge = table([[367,308],[356,313],[342,326],[315,307],[318,317],[318,330],[318,343],[316,351],[316,352],[342,334],[356,346],[365,351],[375,354],[385,354],[395,351],[408,344],[420,330],[409,317],[401,311],[393,308],[384,306],[376,306],[367,308]])
const p6x1Edge = table([[359,507],[346,518],[332,508],[330,508],[332,520],[330,532],[338,528],[346,522],[356,531],[363,534],[370,535],[377,534],[384,531],[390,526],[395,520],[385,510],[380,507],[370,505],[359,507]])

function dist0x0(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 20; i++) {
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
  for (let i = 0; i < 21; i++) {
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
  for (let i = 0; i < 14; i++) {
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
  for (let i = 0; i < 64; i++) {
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
  for (let i = 64; i < 128; i++) {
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
  for (let i = 128; i < 192; i++) {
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
  for (let i = 192; i < 210; i++) {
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
  for (let i = 0; i < 16; i++) {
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

function dist4x2(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 9; i++) {
    const s = p4x2Edge.at(i)
    const e = p4x2Edge.at(i + 1)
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
  for (let i = 0; i < 18; i++) {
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

function dist5x1(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 17; i++) {
    const s = p5x1Edge.at(i)
    const e = p5x1Edge.at(i + 1)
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
  for (let i = 0; i < 22; i++) {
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

function dist6x1(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 18; i++) {
    const s = p6x1Edge.at(i)
    const e = p6x1Edge.at(i + 1)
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
  return vec4(min(min(dist4x0(x, y), dist4x1(x, y)), dist4x2(x, y)), min(dist5x0(x, y), dist5x1(x, y)), min(dist6x0(x, y), dist6x1(x, y)), 999)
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
  return vec4(push(a, id) * step(id, 6.5), edge, 1)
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
  const wave6 = wake * sin(time * 0.3927 + 10.2)
  const at6 = back(q, 368, 535, 0 * wave6, 15 * wave6, 3 * wave6)
  sheet(at6, sheetAt(at6, 1, 2))
  const wave5 = wake * sin(time * 0.4189 + 8.5)
  const at5 = back(q, 1315, 440, 0 * wave5, -15 * wave5, 3 * wave5)
  sheet(at5, sheetAt(at5, 0, 2))
  const keep4 = dim
  sheet(q, sheetAt(q, 2, 1))
  dim = keep4
  const wave3 = wake * sin(time * 0.6283 + 5.1)
  const at3 = back(q, 1186, 900, 0.06 * wave3, 0 * wave3, 0 * wave3)
  sheet(at3, sheetAt(at3, 1, 1))
  const wave2 = wake * sin(time * 0.6981 + 3.4)
  const at2 = back(q, 1406, 900, 0.06 * wave2, 0 * wave2, 0 * wave2)
  sheet(at2, sheetAt(at2, 0, 1))
  const wave1 = wake * sin(time * 0.7854 + 1.7)
  const at1 = back(q, 360, 900, 0.06 * wave1, 0 * wave1, 0 * wave1)
  sheet(at1, sheetAt(at1, 2, 0))
  const wave0 = wake * sin(time * 0.8976 + 0)
  const at0 = back(q, 310, 900, 0.06 * wave0, 0 * wave0, 0 * wave0)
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
