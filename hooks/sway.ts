// Dihasilkan oleh build-sway.mjs. Tiap potongan kertas bergerak KAKU (geser dan miring utuh), tidak ditekuk.
// Satuan x dan y: viewBox di scene.ts, y ke bawah. Jarak negatif berarti di dalam potongan.
import { abs, buffer, clamp, cos, dt, floor, max, min, picture, scene, shader, sin, size, smoothstep, sqrt, step, table, time, values, vec2, vec3, vec4 } from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'

const bigEdge = table([[410,66],[399,67],[381,72],[350,74],[336,78],[299,94],[269,113],[241,127],[195,167],[175,182],[134,225],[118,243],[108,253],[95,261],[69,270],[47,271],[30,270],[8,264],[-80,260],[-80,596],[46,595],[127,590],[213,581],[233,577],[274,560],[316,536],[326,525],[373,468],[382,458],[389,454],[419,466],[484,562],[496,574],[530,577],[532,576],[531,572],[535,574],[543,572],[576,562],[565,568],[506,591],[504,592],[506,594],[528,598],[556,598],[571,595],[601,585],[604,578],[602,566],[594,562],[582,560],[578,558],[531,518],[498,479],[478,441],[465,421],[452,388],[446,364],[445,353],[451,302],[454,291],[465,276],[478,263],[481,262],[483,263],[482,268],[484,269],[495,263],[500,255],[505,254],[513,256],[518,258],[519,261],[519,264],[513,271],[513,275],[515,276],[519,275],[527,275],[529,279],[527,287],[520,295],[528,295],[533,293],[537,287],[542,287],[547,290],[548,304],[550,304],[556,291],[556,287],[551,279],[551,276],[559,272],[565,272],[569,277],[568,288],[573,285],[576,279],[579,278],[585,284],[588,295],[595,297],[597,299],[599,304],[597,310],[591,316],[589,320],[607,316],[609,319],[610,325],[609,329],[606,331],[607,332],[613,330],[619,321],[627,320],[630,324],[633,331],[636,326],[635,321],[631,314],[626,310],[629,303],[634,301],[636,292],[640,292],[646,295],[649,299],[649,305],[653,303],[654,301],[653,294],[649,287],[643,282],[637,280],[636,277],[639,259],[651,244],[648,238],[649,234],[633,217],[623,210],[620,206],[621,201],[632,202],[633,201],[634,198],[631,195],[616,190],[606,190],[598,192],[589,190],[554,170],[543,157],[538,149],[540,148],[542,141],[546,141],[542,135],[543,132],[551,129],[553,126],[543,117],[530,114],[525,112],[508,95],[486,86],[470,84],[462,74],[449,71],[435,66],[410,66]])
const rightEdge = table([[1104,348],[1074,373],[983,461],[979,459],[982,454],[1009,424],[1027,401],[1027,398],[1022,398],[1015,408],[987,433],[983,433],[976,430],[966,437],[955,440],[950,446],[943,447],[939,454],[927,461],[897,495],[896,497],[898,504],[895,507],[870,520],[854,519],[809,545],[705,556],[694,555],[688,551],[675,548],[640,558],[604,564],[580,559],[555,539],[552,536],[543,536],[428,547],[427,596],[455,624],[506,624],[585,593],[596,595],[621,602],[718,620],[771,620],[824,617],[850,614],[926,596],[1004,574],[1240,526],[1240,335],[1104,348]])
const midEdge = table([[1090,506],[969,553],[864,581],[831,589],[812,591],[768,595],[742,596],[640,577],[583,560],[487,598],[462,573],[461,573],[461,576],[465,585],[460,581],[454,575],[458,570],[461,569],[468,569],[466,567],[462,567],[465,565],[499,575],[526,578],[531,577],[532,575],[520,557],[517,554],[493,562],[492,546],[489,543],[486,542],[438,543],[437,551],[430,551],[425,555],[418,566],[416,585],[416,619],[418,651],[420,662],[427,672],[454,704],[493,731],[505,738],[522,743],[555,752],[567,880],[677,880],[743,752],[815,741],[845,732],[873,721],[882,715],[884,681],[889,684],[936,684],[1001,631],[1031,602],[1071,557],[1099,538],[1098,503],[1090,506]])
const boatEdge = table([[461,572],[463,580],[479,620],[497,643],[518,664],[570,694],[635,721],[647,721],[703,719],[790,711],[811,706],[840,697],[872,683],[836,702],[799,715],[778,719],[725,727],[679,731],[637,732],[584,729],[561,722],[556,722],[607,743],[633,746],[659,746],[742,742],[799,737],[825,732],[870,719],[902,704],[933,686],[932,645],[909,661],[904,651],[843,652],[798,663],[790,669],[773,684],[647,682],[594,667],[538,644],[508,620],[484,596],[463,572],[461,572]])
const swellEdge = table([[1114,496],[1078,512],[1051,530],[978,606],[937,641],[909,662],[840,701],[806,713],[775,720],[699,729],[649,732],[625,731],[623,732],[622,736],[622,880],[1240,880],[1240,495],[1240,492],[1114,496]])
const frontEdge = table([[369,427],[350,442],[307,495],[291,512],[259,531],[210,553],[187,557],[124,564],[27,571],[-80,571],[-80,880],[646,880],[646,737],[642,733],[584,729],[554,721],[525,712],[485,685],[475,676],[451,648],[445,640],[443,634],[440,590],[447,581],[462,567],[468,565],[496,574],[526,578],[531,577],[528,569],[442,441],[385,419],[380,420],[369,427]])

function bigDist(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 64; i++) {
    const s = bigEdge.at(i)
    const e = bigEdge.at(i + 1)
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
    const s = bigEdge.at(i)
    const e = bigEdge.at(i + 1)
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
  for (let i = 128; i < 172; i++) {
    const s = bigEdge.at(i)
    const e = bigEdge.at(i + 1)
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

function rightDist(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 51; i++) {
    const s = rightEdge.at(i)
    const e = rightEdge.at(i + 1)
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

function midDist(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 62; i++) {
    const s = midEdge.at(i)
    const e = midEdge.at(i + 1)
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

function boatDist(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 44; i++) {
    const s = boatEdge.at(i)
    const e = boatEdge.at(i + 1)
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

function swellDist(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 18; i++) {
    const s = swellEdge.at(i)
    const e = swellEdge.at(i + 1)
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

function frontDist(x: number, y: number): number {
  let near = 1000000
  let wind = 0
  for (let i = 0; i < 33; i++) {
    const s = frontEdge.at(i)
    const e = frontEdge.at(i + 1)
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

// Peta jarak ke tepi tiap potongan, dihitung sekali: 1 texel = 2 satuan, mulai x -60.
const outline = buffer({ size: [550, 380], float: 16, once: true }, p => {
  const x = p.uv.x * 1100 - 60
  const y = (1 - p.uv.y) * 760
  return vec4(bigDist(x, y), rightDist(x, y), midDist(x, y), frontDist(x, y))
})
const outline2 = buffer({ size: [550, 380], float: 16, once: true }, p => {
  const x = p.uv.x * 1100 - 60
  const y = (1 - p.uv.y) * 760
  return vec4(boatDist(x, y), swellDist(x, y), 0, 1)
})
function mapUv(a: vec2): vec2 {
  return vec2((a.x + 60) / 1100, 1 - a.y / 760)
}

// Bagian yang tadinya tertutup potongan di depannya tidak ada di lukisan: geser ke titik terdekat yang kelihatan.
// rest: 0 langit, 1 ombak kanan, 2 ombak besar, 3 tengah, 4 perahu, 5 gelombang kanan bawah.
function covered(a: vec2, rest: number): number {
  const d = outline.sample(mapUv(a))
  const e = outline2.sample(mapUv(a))
  let c = d.w
  if (rest < 4.5) { c = min(c, e.y) }
  if (rest < 3.5) { c = min(c, e.x) }
  if (rest < 2.5) { c = min(c, d.z) }
  if (rest < 1.5) { c = min(c, d.x) }
  if (rest < 0.5) { c = min(c, d.y) }
  return c
}
function push(a: vec2, rest: number): vec2 {
  let q = vec2(a)
  for (let i = 0; i < 2; i++) {
    const c = covered(q, rest)
    if (c < 6) {
      const gx = covered(vec2(q.x + 1.5, q.y), rest) - covered(vec2(q.x - 1.5, q.y), rest)
      const gy = covered(vec2(q.x, q.y + 1.5), rest) - covered(vec2(q.x, q.y - 1.5), rest)
      const g = max(sqrt(gx * gx + gy * gy), 0.2)
      q = vec2(q.x + (gx / g) * (6.5 - c), q.y + (gy / g) * (6.5 - c))
    }
  }
  return vec2(q.x - a.x, q.y - a.y)
}
function mapAt(uv: vec2): vec2 {
  return vec2(uv.x * 1100 - 60, (1 - uv.y) * 760)
}
// Satu petak per lapisan (0 langit sampai 6 ombak depan): x dan y = geseran, z = jarak ke tepinya.
const sheets = buffer({ size: [1650, 1140], float: 16, once: true }, p => {
  const col = clamp(floor(p.uv.x * 3), 0, 2)
  const row = clamp(floor(p.uv.y * 3), 0, 2)
  const id = row * 3 + col
  const a = mapAt(vec2(p.uv.x * 3 - col, p.uv.y * 3 - row))
  const d = outline.sample(mapUv(a))
  const e = outline2.sample(mapUv(a))
  let edge = -99
  if (id === 1) { edge = d.y }
  if (id === 2) { edge = d.x }
  if (id === 3) { edge = d.z }
  if (id === 4) { edge = e.x }
  if (id === 5) { edge = e.y }
  if (id === 6) { edge = d.w }
  return vec4(push(a, id) * step(id, 5.5), edge, 1)
})
function sheetAt(a: vec2, col: number, row: number): vec4 {
  const uv = mapUv(a)
  return sheets.sample(vec2((clamp(uv.x, 0.002, 0.998) + col) / 3, (clamp(uv.y, 0.002, 0.998) + row) / 3))
}

// Balik gerak kaku: posisi di layar ke posisi asal di potongan. Putar sebesar turn di sekitar (cx, cy), lalu geser.
function back(q: vec2, cx: number, cy: number, turn: number, mx: number, my: number): vec2 {
  const ox = q.x - cx - mx
  const oy = q.y - cy - my
  return vec2(cx + ox * cos(turn) + oy * sin(turn), cy + oy * cos(turn) - ox * sin(turn))
}
function paintUv(a: vec2, scale: number): vec2 {
  // Garis lipatan pantulan ada di x = 0: jangan diambil.
  let px = (max(abs(a.x), 5) - 445) * scale + size.x / 2
  let py = size.y / 2 - (a.y - 382) * scale
  // Label kredit menutupi pojok kanan bawah lukisan: ambil warna dari tepi luarnya.
  if (px > size.x - 206 && py < 66) {
    if (px - (size.x - 206) < 66 - py) { px = size.x - 207 } else { py = 67 }
  }
  return vec2(clamp(px / size.x, 0.001, 0.999), clamp(py / size.y, 0.001, 0.999))
}
// Kekuatan gerak, 0 (persis lukisan diam) sampai 1. Naik atau turun selama 4 detik mengikuti `isMoving`.
const { isMoving } = values({ isMoving: [0, 1] })
const level: Buffer = buffer({ size: [1, 1], float: 32 }, () => vec4(clamp(level.at(vec2(0)).x + ((isMoving > 0.5 ? 1 : -1) * dt) / 4, 0, 1)))

const stage = picture(p => {
  const scale = max(size.x / 1166, size.y / 736)
  const soft = 0.8 / scale
  // Sisi kiri adalah pantulan, jadi geraknya juga dipantulkan.
  const q = vec2(abs((p.point.x - size.x / 2) / scale + 445), (size.y / 2 - p.point.y) / scale + 382)

  // Potongan bawah hanya turun dari posisi asalnya (geser y tidak negatif) supaya tepi bawah jendela tidak bolong.
  // Mulai persis dari lukisan diam yang tampil selama shader disiapkan, lalu hidup pelan-pelan.
  const wake = smoothstep(0, 1, level.at(vec2(0)).x)
  const bigTurn = wake * 0.026 * sin(time * 0.7)
  const rightTurn = wake * 0.014 * sin(time * 0.6 + 2)
  const midX = wake * (8 + 8 * sin(time * 0.75 + 1))
  const midY = wake * (4 + 4 * cos(time * 0.75 + 1))
  const boatTurn = wake * 0.045 * sin(time * 0.95)
  const swellX = wake * (7 + 7 * sin(time * 0.65 + 3.4))
  const swellY = wake * (4 + 4 * cos(time * 0.65 + 3.4))
  const frontX = wake * 11 * sin(time * 0.85 + 4.2)
  const frontY = wake * (4 + 4 * cos(time * 0.85 + 4.2))

  const rightAt = back(q, 1060, 760, rightTurn, 4 * wake, 4 * wake)
  const bigAt = back(q, 120, 740, bigTurn, 0, 0)
  const midAt = vec2(q.x - midX, q.y - midY)
  const boatAt = back(q, 660, 690, boatTurn, midX, midY)
  const swellAt = vec2(q.x - swellX, q.y - swellY)
  const frontAt = vec2(q.x - frontX, q.y - frontY)

  // Dari lapisan terdepan ke belakang: berhenti di lembar pertama yang menutupi piksel ini.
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
        // Belum tertutup: lembar ini menjatuhkan bayangan ke yang di belakangnya.
        const near = smoothstep(15, -1, map.z)
        dim *= 1 - 0.5 * near * near * wake
      }
    }
  }
  sheet(frontAt, sheetAt(frontAt, 0, 2))
  sheet(swellAt, sheetAt(swellAt, 2, 1))
  sheet(boatAt, sheetAt(boatAt, 1, 1))
  sheet(midAt, sheetAt(midAt, 0, 1))
  sheet(bigAt, sheetAt(bigAt, 2, 0))
  sheet(rightAt, sheetAt(rightAt, 1, 0))
  // Langit: baca tepat di tengah texel, supaya dua arah geser yang berlawanan tidak tercampur jadi retakan.
  const sky = sheetAt(vec2(floor(q.x / 2) * 2 + 1, floor(q.y / 2) * 2 + 1), 0, 0)
  if (found < 0.5) { at = vec2(q + sky.xy) }

  // Label kredit diam di pojok, dengan bayangannya sendiri.
  const label = max(size.x - 204 - p.point.x, p.point.y - 64)
  let uv = paintUv(at, scale)
  if (label < 0) { uv = vec2(p.uv) }
  let col = scene.sample(uv).rgb
  if (label > 0) {
    // Tepi kertas putih yang kelihatan tebal, lalu bayangan dari lembar di depannya.
    const rim = wake * 0.55 * smoothstep(-3.6, -2, edge)
    col = vec3((col * (1 - rim) + vec3(1, 0.99, 0.95) * rim) * dim * (1 - 0.4 * wake * smoothstep(-soft, soft, edge + 1)) * (1 - 0.35 * wake * smoothstep(10, 0, label)))
  }
  return vec4(col, 1)
})

export default shader({ fps: 30, passes: [outline, outline2, sheets, level, stage] })
