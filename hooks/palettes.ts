// Dihasilkan oleh build-themes.mjs. s1 sidebar, s2 kertas, code halaman, t1-t3 teks, u balon chat, ut teksnya, u2 lapis kedua.
export type Palette = { s1: `#${string}`; s2: `#${string}`; code: `#${string}`; t1: `#${string}`; t2: `#${string}`; t3: `#${string}`; accent: `#${string}`; ok: `#${string}`; u: `#${string}`; ut: `#${string}`; u2: `#${string}` }

export const PALETTES: Record<string, { light: Palette; dark: Palette }> = {
  lembah: {
    light: { s1: '#fff1dc', s2: '#fffaf1', code: '#fdebd2', t1: '#3a1c26', t2: '#6a4048', t3: '#80555a', accent: '#b8323f', ok: '#0d7468', u: '#0c6a74', ut: '#ffffff', u2: '#ffb020' },
    dark: { s1: '#22235a', s2: '#2c2d6b', code: '#1e1f50', t1: '#f6f0ff', t2: '#cfcbef', t3: '#b3b0dc', accent: '#ffb870', ok: '#6fe0c4', u: '#ffcf70', ut: '#2b1d3d', u2: '#f0736a' },
  },
  meja: {
    light: { s1: '#fdf6e6', s2: '#fffdf6', code: '#f3efe0', t1: '#25302e', t2: '#4b5a57', t3: '#5d6b68', accent: '#c72a62', ok: '#0e7560', u: '#ffe066', ut: '#3a2c05', u2: '#f0bd1f' },
    dark: { s1: '#1d2c3f', s2: '#26384f', code: '#1a2839', t1: '#f5eddd', t2: '#cdd0d2', t3: '#a9b4c0', accent: '#ffa0b8', ok: '#7fe0b8', u: '#f2c14e', ut: '#2e2105', u2: '#c4902a' },
  },
  origami: {
    light: { s1: '#f3f8ff', s2: '#ffffff', code: '#eaf2fd', t1: '#142443', t2: '#3c4f74', t3: '#556789', accent: '#c22a2e', ok: '#0e7469', u: '#d93a36', ut: '#ffffff', u2: '#ff8b7a' },
    dark: { s1: '#1c2548', s2: '#263160', code: '#19213f', t1: '#f0f4ff', t2: '#c4cef0', t3: '#a3b0da', accent: '#ff9d8c', ok: '#74dcc8', u: '#f2685a', ut: '#1d0a0c', u2: '#ffb0a2' },
  },
  memphis: {
    light: { s1: '#fff6fb', s2: '#ffffff', code: '#f4ecff', t1: '#2b1748', t2: '#55407a', t3: '#6b578c', accent: '#c81e68', ok: '#08745f', u: '#2f5fe8', ut: '#ffffff', u2: '#ff4f93' },
    dark: { s1: '#1f1240', s2: '#33215f', code: '#1c1039', t1: '#faf3ff', t2: '#d6c6f2', t3: '#b9a6dd', accent: '#ff9cc8', ok: '#5fe6c6', u: '#ffd23f', ut: '#2a1a05', u2: '#ff5fa2' },
  },
  laut: {
    light: { s1: '#e6fbf8', s2: '#fbffff', code: '#def5f5', t1: '#0a2f4a', t2: '#2f5670', t3: '#466a80', accent: '#c2305a', ok: '#08735f', u: '#ffd166', ut: '#3b2500', u2: '#ff7d8f' },
    dark: { s1: '#0a2746', s2: '#103559', code: '#08203c', t1: '#eafaff', t2: '#b7d7e8', t3: '#94bcd2', accent: '#ff9fb4', ok: '#5fe3c8', u: '#ff8fa5', ut: '#36050f', u2: '#ffb347' },
  },
  mendung: {
    light: { s1: '#fff4e4', s2: '#fffbf3', code: '#fcebd3', t1: '#2a1633', t2: '#573c5a', t3: '#6f5470', accent: '#b81f3f', ok: '#0f7063', u: '#1c4fae', ut: '#ffffff', u2: '#84bbfa' },
    dark: { s1: '#2b1533', s2: '#3a1f42', code: '#24112b', t1: '#fff2df', t2: '#e2c9d0', t3: '#c5a8b6', accent: '#f9c877', ok: '#79dcc0', u: '#f5d48a', ut: '#321326', u2: '#b8434a' },
  },
  ombak: {
    light: { s1: '#fff6e3', s2: '#fffbf0', code: '#f9eed6', t1: '#13233f', t2: '#3b4c69', t3: '#57657d', accent: '#c4262a', ok: '#0d6f66', u: '#1d4c9c', ut: '#ffffff', u2: '#a9d2f7' },
    dark: { s1: '#141f45', s2: '#1d2c5c', code: '#101a3a', t1: '#f6f1e3', t2: '#cbd2e6', t3: '#a5b1d2', accent: '#ff9a86', ok: '#79dcc6', u: '#ffe0a0', ut: '#1c1a33', u2: '#ee5a4a' },
  },
  torii: {
    light: { s1: '#fff1ee', s2: '#fffafa', code: '#fdebee', t1: '#3a1638', t2: '#643f60', t3: '#7b5675', accent: '#c41f3a', ok: '#0d7064', u: '#c9232f', ut: '#ffffff', u2: '#ffc861' },
    dark: { s1: '#1c1740', s2: '#2a2358', code: '#16122f', t1: '#fbf1ff', t2: '#d8cbee', t3: '#b5a8d6', accent: '#ff9cc2', ok: '#78dec6', u: '#ff9cc2', ut: '#33102a', u2: '#ffc861' },
  },
  koi: {
    light: { s1: '#f1fbf4', s2: '#fffdf6', code: '#eaf6ee', t1: '#14302f', t2: '#3c5856', t3: '#506b68', accent: '#c4261c', ok: '#0c7050', u: '#cf2a1f', ut: '#ffffff', u2: '#ffb21f' },
    dark: { s1: '#102a38', s2: '#173848', code: '#0c212d', t1: '#f3f7ee', t2: '#c0d4d6', t3: '#9dbac0', accent: '#ffab8f', ok: '#78dfb8', u: '#ffc04d', ut: '#2c1a05', u2: '#f0533f' },
  },
  redfuji: {
    light: { s1: '#fff5e2', s2: '#fffbf0', code: '#faecd3', t1: '#1b2a44', t2: '#44536d', t3: '#59677f', accent: '#bf2f20', ok: '#0d6f66', u: '#cf3b28', ut: '#ffffff', u2: '#ffc24a' },
    dark: { s1: '#121c46', s2: '#1c2a5c', code: '#0f1838', t1: '#f3f1ff', t2: '#c8cfec', t3: '#a3afd6', accent: '#ffa58f', ok: '#79dcc6', u: '#ffb27a', ut: '#2c1220', u2: '#c2415a' },
  },
  kanbara: {
    light: { s1: '#f5f3ff', s2: '#fffdfa', code: '#eef0fb', t1: '#232850', t2: '#4a5078', t3: '#5f658c', accent: '#c33a28', ok: '#0d6f66', u: '#353a7c', ut: '#ffffff', u2: '#f5a59a' },
    dark: { s1: '#151a40', s2: '#212758', code: '#111533', t1: '#f2f3ff', t2: '#c6cbea', t3: '#a3aad2', accent: '#ffa98c', ok: '#79dcc6', u: '#ffcf6a', ut: '#2a1d12', u2: '#f0684e' },
  },
}
