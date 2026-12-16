// Karakter kertas di baris "sedang bekerja", satu per tema.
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

// Tema 0: chidori, burung cerek yang di motif Jepang berpasangan dengan ombak.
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

// Tema 1: nasubi, terong pendaki. Mimpi tahun baru paling beruntung di Jepang: Fuji, elang, terong.
const EGG = 'M24 9C31 9 33 15 35 22C38 31 34 40 24 40C14 40 10 31 13 22C15 15 17 9 24 9Z'
const nasu = `<path d="M20 38V43.5H16.5M28 38V43.5H31.5" stroke="#7a4526" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${EGG}" fill="#2a1145" transform="translate(1.2 1.4)"/><path d="${EGG}" fill="#7443ad" stroke="#fff6e3" stroke-width="1.2"/><path d="M16 24C16.5 20 17.5 17 19 15" stroke="#b893e0" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M24 9C23.5 6 24.5 4 27.5 2.5" stroke="#2f8a55" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14.5 15C16 7.5 32 7.5 33.5 15L29.5 13.500L27.5 18L24 14L20.5 18L18.5 13.500Z" fill="#3fa469"/><path d="M13 31.500C20 34.5 28 34.5 35.5 31.500L35.3 34.500C28 37.5 20 37.5 13 34.500Z" fill="#e2452c"/><path d="M33 33L39 38L33.5 38.500Z" fill="#e2452c"/><circle cx="21.5" cy="24" r="1.9" fill="#1b0b2e"/><circle cx="29" cy="24" r="1.9" fill="#1b0b2e"/><circle cx="22.1" cy="23.3" r=".7" fill="#fff"/><circle cx="29.6" cy="23.3" r=".7" fill="#fff"/><circle cx="18.3" cy="27.5" r="1.7" fill="#f58fa8"/><circle cx="32" cy="27.5" r="1.7" fill="#f58fa8"/><path d="M23.5 27C24.5 28.5 26.2 28.5 27.2 27" stroke="#1b0b2e" stroke-width="1.2" fill="none" stroke-linecap="round"/>`
const cloud = (x: number, y: number, w: number, cls: string): string => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="4.5" rx="2.25" fill="#8cc4ec"/>`
const nasubi: Record<Mode, string> = {
  // Duduk di puncak sambil melihat awan lewat.
  think: svg(
    '@keyframes b{50%{transform:rotate(5deg)}}.n{transform-origin:50% 100%;animation:b 2.4s steps(6) infinite}@keyframes d{0%,100%{transform:translateX(-4px)}50%{transform:translateX(5px)}}.d{animation:d 3.6s steps(9) infinite}.e{animation:d 3.6s steps(9) infinite reverse}',
    `<g transform="translate(22 -1) scale(.8)"><g class="n">${nasu}</g></g><path d="M4 48C22 45 29 38 34 32H50C55 38 62 45 80 48Z" fill="#ee5540"/><path d="M30 36L34 32H50L54 36L50 35.500L47 40L43 35.500L39 41L35 35.500Z" fill="#fff6e3"/>${cloud(2, 37, 24, 'd')}${cloud(58, 40, 24, 'e')}${cloud(62, 12, 18, 'd')}`,
  ),
  // Mengayun beliung ke batu.
  tool: svg(
    '@keyframes k{0%,30%,100%{transform:rotate(-38deg)}48%,60%{transform:rotate(22deg)}}.k{transform-box:view-box;transform-origin:36px 33px;animation:k 1s steps(8) infinite}@keyframes c{0%,45%,100%{opacity:0}52%,75%{opacity:1}}.c{animation:c 1s steps(4) infinite}',
    `${nasu}<path d="M54 46L60 33L67 30L76 37L80 46Z" fill="#f08a4a"/><path d="M60 33L67 30L69 38L62 41Z" fill="#ffc861"/><g class="k"><path d="M34 34L56 22" stroke="#9a5a2e" stroke-width="2.8" stroke-linecap="round"/><path d="M50 13C56 15 60 22 60.5 30" stroke="#b9c6dc" stroke-width="3.6" fill="none" stroke-linecap="round"/></g><path class="c" d="M58 27L55 23M64 25L65 20M70 27L74 23" stroke="#ffc861" stroke-width="1.8" stroke-linecap="round"/>`,
  ),
  // Mendaki, titik jalurnya muncul satu per satu seperti huruf yang diketik.
  write: svg(
    `${APPEAR}@keyframes b{50%{transform:translateY(-3px) rotate(3deg)}}.walk{animation:b .6s steps(4) infinite}`,
    `${[4, 15, 26].map((x, i) => `<circle class="p p${i}" cx="${x}" cy="${42.5 - i}" r="2.6" fill="#f08a4a"/>`).join('')}<g transform="translate(30 5.5) scale(.86)"><g class="walk">${nasu}<path d="M40 19L43.5 43.5" stroke="#9a5a2e" stroke-width="2.6" stroke-linecap="round"/><path d="M34 29L41 27" stroke="#7443ad" stroke-width="3.4" stroke-linecap="round"/></g></g><path d="M30 46L84 40.500V48H30Z" fill="#ee5540"/>`,
  ),
}

// Tema 2: yuki-usagi, kelinci salju Jepang bertelinga daun dan bermata buah merah.
const MOUND = 'M5 43C3 27 13 17 27 17C42 17 51 27 49 43C49 45 47 45.5 45 45.5H9C7 45.5 5 45 5 43Z'
// Telinga kelinci dari salju, bagian dalamnya sehelai daun.
const ear = (x: number, tilt: number): string => `<g transform="translate(${x} 22) rotate(${tilt})"><path d="M-4.5 3C-7 -8 -5 -19 0 -19.5C5 -19 7 -8 4.5 3Z" fill="#fff" stroke="#4a5699" stroke-width="1.2"/><path d="M0 1C-4 -5 -3.5 -13 0 -16.5C3.5 -13 4 -5 0 1Z" fill="#3fa469"/><path d="M0 0V-12" stroke="#1f6b45" stroke-width=".9"/></g>`
const usagi = `<circle cx="5.5" cy="38" r="4.5" fill="#fff" stroke="#4a5699" stroke-width="1.2"/>${ear(22, -20)}${ear(36, 16)}<path d="${MOUND}" fill="#8fa9d8" transform="translate(1.2 1.2)"/><path d="${MOUND}" fill="#fff" stroke="#4a5699" stroke-width="1.2"/><path d="M6 38C14 42.5 26 44 48 40C49 44 49 45 45 45.5H9C6 45.5 5 43 6 38Z" fill="#d5e1f7"/><circle cx="29" cy="29.5" r="2.5" fill="#d8292c"/><circle cx="41" cy="29.5" r="2.5" fill="#d8292c"/><circle cx="29.8" cy="28.6" r=".8" fill="#fff"/><circle cx="41.8" cy="28.6" r=".8" fill="#fff"/><circle cx="25" cy="34" r="2.2" fill="#f9b4c0"/><circle cx="45" cy="34" r="2.2" fill="#f9b4c0"/><path d="M32.8 33.2C33.8 34.8 35 34.8 35.2 33.200C35.5 34.8 36.8 34.8 37.6 33.2" stroke="#4a5699" stroke-width="1.2" fill="none" stroke-linecap="round"/>`
const track = (x: number, i: number): string => `<g class="p p${i}" fill="#5f7fca"><ellipse cx="${x + 5}" cy="40" rx="3" ry="1.5"/><ellipse cx="${x + 5}" cy="44.5" rx="3" ry="1.5"/><circle cx="${x}" cy="42.2" r="1.2"/></g>`
const yukiUsagi: Record<Mode, string> = {
  // Diam di bawah salju yang turun.
  think: svg(
    '@keyframes b{50%{transform:scaleY(.95)}}.n{transform-origin:50% 100%;animation:b 2.4s steps(6) infinite}@keyframes f{from{transform:translateY(-6px);opacity:0}15%,80%{opacity:1}to{transform:translateY(34px);opacity:0}}.f{animation:f 2.6s steps(13) infinite}.f1{animation-delay:.9s}.f2{animation-delay:1.7s}',
    `<path d="M0 48C12 43 72 43 84 48Z" fill="#b3c8ec"/><g transform="translate(14 1)"><g class="n">${usagi}</g></g>${[[7, 6, 2.2], [72, 3, 2.6], [79, 12, 1.8], [12, 16, 1.6]].map(([x, y, r], i) => `<circle class="f f${i % 3}" cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#8fa9d8" stroke-width=".9"/>`).join('')}`,
  ),
  // Menyekop salju.
  tool: svg(
    '@keyframes k{0%,25%,100%{transform:rotate(14deg)}50%,65%{transform:rotate(-24deg)}}.k{transform-box:view-box;transform-origin:48px 36px;animation:k 1.1s steps(8) infinite}@keyframes c{0%,42%{opacity:0;transform:translate(0,10px)}50%{opacity:1}80%{opacity:1;transform:translate(4px,-4px)}100%{opacity:0;transform:translate(8px,6px)}}.c{animation:c 1.1s steps(10) infinite}',
    `<path d="M56 48C58 40 66 37 72 40C78 38 84 42 84 48Z" fill="#fff" stroke="#8fa9d8" stroke-width="1.1"/>${usagi}<g class="k"><path d="M42 37L60 36" stroke="#9a5a2e" stroke-width="2.8" stroke-linecap="round"/><path d="M59 31.500H69C71 33 71 39 69 40.500H59Z" fill="#d8292c"/></g><g class="c"><circle cx="70" cy="18" r="3" fill="#fff" stroke="#8fa9d8"/><circle cx="76" cy="23" r="2" fill="#fff" stroke="#8fa9d8"/><circle cx="64" cy="22" r="1.8" fill="#fff" stroke="#8fa9d8"/></g>`,
  ),
  // Melompat, jejak kelincinya muncul satu per satu seperti huruf yang diketik.
  write: svg(
    `${APPEAR}@keyframes b{0%,100%{transform:scaleY(.94)}45%,55%{transform:translateY(-4px)}}.walk{transform-origin:50% 100%;animation:b .7s steps(6) infinite}`,
    `${[2, 14, 26].map(track).join('')}<g transform="translate(37 5) scale(.88)"><g class="walk">${usagi}</g></g>`,
  ),
}

const CHARACTERS: Record<string, Record<Mode, string>> = { 'great-wave': chidori, redfuji: nasubi, kanbara: yukiUsagi }

const ALT: Record<Mode, string> = { think: 'Sedang berpikir', tool: 'Sedang memakai alat', write: 'Sedang menulis' }
const MODES: Record<string, Mode> = { thinking: 'think', requesting: 'think', 'tool-use': 'tool', 'tool-input': 'tool', responding: 'write' }

export const indicator = (scene: string, spinner: string): { source: string; alt: string } | undefined => {
  const character = CHARACTERS[scene]
  const mode = MODES[spinner] ?? 'think'

  return character === undefined ? undefined : { source: character[mode], alt: ALT[mode] }
}
