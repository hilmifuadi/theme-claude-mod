// Chidori, burung cerek kertas di baris "sedang bekerja" tema 0.
// Gerakannya patah-patah (steps) supaya ringan dan terasa seperti boneka kertas.
type Mode = 'think' | 'tool' | 'write'

const svg = (css: string, body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="84" height="48" viewBox="0 0 84 48"><style>*{transform-box:fill-box}${css}@media (prefers-reduced-motion:reduce){*{animation:none!important;opacity:1!important}}</style>${body}</svg>`

// Kipas seigaiha setengah lingkaran, kakinya di (x, y).
const fan = (x: number, y: number, r: number): string =>
  `<path d="M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0Z" fill="#fbfdff" stroke="#1f5fae" stroke-width="1.5"/>${[0.68, 0.36]
    .map(k => `<path d="M${x - r * k} ${y}a${r * k} ${r * k} 0 0 1 ${2 * r * k} 0" fill="none" stroke="#1f5fae" stroke-width="1.4"/>`)
    .join('')}`

const BODY = 'M12 25C12 14 20 8 30 8C39 8 45 13 46 20C47 30 40 37 29 37C21 37 15 34 12 30L3 27Z'
const bird = `<g class="bird"><path d="${BODY}" fill="#0f2a5c" transform="translate(1.2 1.6)"/><path d="${BODY}" fill="#fffaf0" stroke="#15326c" stroke-width="1.3" stroke-linejoin="round"/><path d="M24 9C33 5 44 10 46 19C39 17 30 16 24 9Z" fill="#1d4c9c"/><path d="M45 19L54 22L45 25Z" fill="#f2913d"/><circle cx="39" cy="20" r="2.1" fill="#13233f"/><circle cx="39.7" cy="19.3" r=".7" fill="#fff"/><circle cx="35" cy="26" r="2.4" fill="#f7b7a3"/><path class="wing" d="M13 23C20 20 29 22 32 28C26 34 17 32 13 23Z" fill="#2c6dc4" stroke="#15326c" stroke-width="1"/></g>`
const legs = '<path d="M26 36V43M32 36V43M26 43H29.5M32 43H35.5" stroke="#f2913d" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
const puff = [[56, 17, 2], [63, 11, 3], [72, 5.5, 4]]
  .map(([x, y, r], i) => `<circle class="p p${i}" cx="${x}" cy="${y}" r="${r}" fill="#fbfdff" stroke="#1f5fae" stroke-width="1.3"/>`)
  .join('')
const step = (x: number, i: number): string => `<path class="p p${i}" d="M${x} 43l5 -2.6M${x} 43h6M${x} 43l5 2.6" stroke="#5b92dc" stroke-width="1.6" stroke-linecap="round"/>`
const APPEAR = '@keyframes p{0%,20%{opacity:.12}35%,85%{opacity:1}100%{opacity:.12}}.p{animation:p 1.8s steps(6) infinite}.p1{animation-delay:.3s}.p2{animation-delay:.6s}'

const chidori: Record<Mode, string> = {
  // Mengapung di atas ombak sambil melamun.
  think: svg(
    `${APPEAR}@keyframes b{50%{transform:translateY(2px) rotate(-4deg)}}.bird{transform-origin:50% 100%;animation:b 2.4s steps(6) infinite}`,
    `${bird}${puff}${fan(12, 47, 11)}${fan(52, 47, 11)}${fan(32, 47, 13)}`,
  ),
  // Mematuk gulungan kertas, seperti sedang mengerjakan sesuatu.
  tool: svg(
    '@keyframes b{0%,35%,100%{transform:none}50%,62%{transform:rotate(17deg)}75%{transform:rotate(4deg)}}.bird{transform-origin:45% 100%;animation:b 1s steps(8) infinite}@keyframes s{50%{transform:translateY(1.5px)}}.s{animation:s 1s steps(4) infinite}',
    `${legs}${bird}<g class="s"><path d="M56 34H76V44H56Z" fill="#fff6e3" stroke="#15326c" stroke-width="1.2"/><path d="M60 37.5H72M60 40.5H69" stroke="#5b92dc" stroke-width="1.3"/><path d="M54 32h4v14h-4ZM75 32h4v14h-4Z" fill="#d8292c"/></g>`,
  ),
  // Berjalan, jejak kakinya muncul satu per satu seperti huruf yang diketik.
  write: svg(
    `${APPEAR}@keyframes b{50%{transform:translateY(-3px) rotate(3deg)}}.walk{animation:b .6s steps(4) infinite}`,
    `${step(2, 0)}${step(12, 1)}${step(22, 2)}<g transform="translate(28 0)"><g class="walk">${legs}${bird}</g></g>`,
  ),
}

const ALT: Record<Mode, string> = { think: 'Sedang berpikir', tool: 'Sedang memakai alat', write: 'Sedang menulis' }
const MODES: Record<string, Mode> = { thinking: 'think', requesting: 'think', 'tool-use': 'tool', 'tool-input': 'tool', responding: 'write' }

export const indicator = (spinner: string): { source: string; alt: string } => {
  const mode = MODES[spinner] ?? 'think'

  return { source: chidori[mode], alt: ALT[mode] }
}
