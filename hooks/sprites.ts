// Karakter pixel yang berdiri di tepi kotak chat. Satu huruf satu pixel, titik berarti tembus pandang.
import type { Mode } from '../types'

export type Pose = Mode | 'idle'
export const COLUMNS = 34
export const ROWS = 24
// Satu pixel dalam sel huruf, sekitar 3 x 3 pixel layar (tinggi sel dua kali lebarnya).
export const WIDE = 0.4
export const TALL = 0.2

// Tempelan: gambar, lalu posisi kiri dan atasnya di kanvas.
type Layer = readonly [art: string, x: number, y: number]
type Cast = { name: string; colors: Record<string, string>; poses: Record<Pose, readonly (readonly Layer[])[]> }

const lines = (art: string): string[] => art.split('\n').filter(line => line !== '')
// Satu animasi: tiap langkah 250 milidetik.
const swap = (art: string, from: string, to: string): string => art.replaceAll(from, to)

/* Tema 0: chidori, burung cerek yang di motif Jepang berpasangan dengan ombak. */
const BIRD = `
......nnnnnn.......
....nnbbbbbbnn.....
...nwbbbbbbbbbn....
..nwwwwbbbbbbbbn...
..nwwwwwwwbbbbbn...
.nwwwwwwwwwwkwwnoo.
.nwwwwwwwwwwkwwnooo
nnwmmmmmwwwwwwwnoo.
nwwmmmmmmwwwppwn...
nwwwmmmmmmwwppwn...
.nnwwmmmmwwwwwn....
...nwwwwwwwwwwn....
....nnwwwwwwnn.....
......nnnnnn.......`
const BIRD_BLINK = swap(BIRD, 'wwwwwwwwwwkwwnoo.', 'wwwwwwwwwwwwwnoo.')
const LEGS = `
o...o..
o...o..
oo..oo.`
const LEGS_WALK = `
.o.o...
.o..o..
.oo.oo.`
const WAVES = `
...mmmm......mmmm......mmmm...
.mmwwwwmm..mmwwwwmm..mmwwwwmm.
mmwmmmmwmmmmwmmmmwmmmmwmmmmwmm
mwmmwwmmwmmwmmwwmmwmmwmmwwmmwm
mwmwmmwmwmmwmwmmwmwmmwmwmmwmwm`
const PUFF = `
.mm.
mwwm
mwwm
.mm.`
const DOT = `
mm
mm`
const SCROLL = `
rr........rr
rrccccccccrr
rrcmmmmmmcrr
rrccccccccrr
rrcmmmmcccrr
rrccccccccrr
rr........rr`
const STEP = `
..m
mm.
..m`
const bird = (x: number, y: number, art = BIRD): Layer => [art, x, y]
const stand = (x: number, y: number, legs = LEGS, art = BIRD): Layer[] => [[legs, x + 6, y + 14], bird(x, y, art)]

/* Tema 1: nasubi, terong pendaki. Mimpi tahun baru paling beruntung: Fuji, elang, terong. */
const EGG = `
........GG.......
.......GG........
.....gggggg......
...ggggggggggg...
...nggvggvggvgn..
..nvvvvvvvvvvvvn.
..nvlvvvvvvvvvvn.
.nvvlvvvvvvvvvvvn
.nvvvvkvvvvkvvvvn
.nvvvvkvvvvkvvvvn
.nvvppvvkkvvppvvn
.nvvvvvvvvvvvvvvn
.nrrrrrrrrrrrrrrn
..nvrrrrrrrrrrrrr
...nvvvvvvvvvvnrr
....nnvvvvvvnn...
......nnnnnn.....`
const EGG_BLINK = swap(EGG, '.nvvvvkvvvvkvvvvn\n.nvvvvkvvvvkvvvvn', '.nvvvvvvvvvvvvvvn\n.nvvvvkvvvvkvvvvn')
const BOOTS = `
tt...tt
tt...tt`
const BOOTS_WALK = `
.tt.tt.
.tt..tt`
const PEAK = `
.......ffccccffccccffccf......
......fffcffccffccffccfff.....
....fffffffffffffffffffffff...
..ffffffffffffffffffffffffffff`
const CLOUD = `
..ss...
.ssssss
sssssss`
const PICK_UP = `
iiii...
...iii.
...t.ii
..t...i
.t.....
t......`
const PICK_DOWN = `
......i.
.....ii.
ttttttii
.....ii.
.....i..`
const ROCK = `
..yyyo...
.yyyooo..
yyoooooo.
ooooooooo`
const SPARK = `
y..y
.yy.`
const STICK = `
t
t
t
t
t
t
t
t
t`
const PEBBLE = `
oo
oo`
const egg = (x: number, y: number, boots = BOOTS, art = EGG): Layer[] => [[boots, x + 5, y + 17], [art, x, y]]

/* Tema 2: yuki-usagi, kelinci salju Jepang bertelinga daun dan bermata buah merah. */
const HARE = `
......nn.....nn....
.....nwwn...nwwn...
.....nggn...nggn...
.....nggn...nggn...
.....nggn...nggn...
....nnwwnnnnnwwnn..
...nwwwwwwwwwwwwwn.
..nwwwwwwwwwwwwwwwn
..nwwwwwrrwwwwrrwwn
.nwwwwwwrrwwwwrrwwn
nwnwwwwwwwwnnwwwwwn
nwnwwwwppwwwwwwppwn
.nnsswwwwwwwwwwwssn
..nssssssssssssssn.
...nnnnnnnnnnnnnn..`
const HARE_BLINK = swap(HARE, '..nwwwwwrrwwwwrrwwn', '..nwwwwwwwwwwwwwwwn')
const FLOOR = `
....ssssssssssssssssssssss....
ssssssssssssssssssssssssssssss`
const FLAKE = `
.n.
nwn
.n.`
const SNOW = `
....nnn...
..nnwwwnn.
.nwwwwwwwn
nwwwwwwwwn`
const SHOVEL_UP = `
.....rrr
....rrrr
...trrr.
..t..r..
.t......
t.......`
const SHOVEL_DOWN = `
tt......
..tt.rr.
....trrr
....rrrr
.....rr.`
const TRACK = `
.nn
n..
.nn`

// Menarik napas: perutnya memendek satu pixel.
const HARE_BREATH = swap(HARE, '..nwwwwwwwwwwwwwwwn\n', '')
// Satu telinga terlipat.
const HARE_EAR = swap(swap(HARE, '......nn.....nn....\n.....nwwn...nwwn...\n.....nggn...nggn...', '......nn...........\n.....nwwn..........\n.....nggn....nnnn..'), '.....nggn...nggn...\n.....nggn...nggn...', '.....nggn...nwggn..\n.....nggn...nggnn..')

/* Tema 3: tako, gurita berikat kepala yang menulis dengan tintanya. */
const HEAD = `
......nnnnnnn......
....nnrrrrrrrnn....
...nrrlrrrrrrrrn...
..nrrlrrrrrrrrrrn..
..nrlrrrrrrrrrrrn..
..nwwwwwbbwwwwwwnbb
..nwwwwwbbwwwwwwnb.
..nrrrkrrrrrkrrrn.b
..nrrrkrrrrrkrrrn..
..nrpprroorrpprrn..
..nrrrrroorrrrrrn..
...nrrrrrrrrrrrn...`
const HEAD_BLINK = swap(HEAD, '..nrrrkrrrrrkrrrn.b\n', '..nrrrrrrrrrrrrrn.b\n')
const ARMS = `
..nrrrrrrrrrrrrrn..
.nrrrrrrrrrrrrrrrn.
nrrnnrrrnrrrnnrrrrn
nrrn.nrrn.nrrn.nrrn
.nn...nn...nn...nn.`
const ARMS_WALK = `
..nrrrrrrrrrrrrrn..
.nrrrrrrrrrrrrrrrn.
.nrrnnrrrnrrnnrrrn.
.nrrn.nrrnnrrn.nrn.
..nn...nn..nn...n..`
const WAVE_IN = `
.nn.
nrrn
nrrn
rrn.
rn..`
const WAVE_OUT = `
...nn
.nnrrn
nrrrn.
rrnn..
nn....`
const HAMMER_UP = `
...iiii
...iiii
.....t.
..nntn.
.nrrrn.
nrrnn..
rnn....`
const HAMMER_DOWN = `
nnn...ii
rrrnttii
rrrnttii
nnn...ii`
const SUB = `
.....yyy....
.....oyy....
..yyyyyyyy..
.ywwyywwyyyo
yyssyyssyyyy
yyyyyyyyyyyo
..oooooooo..`
const BUBBLE = `
.ss.
s..s
s..s
.ss.`
const BEAD = `
ss
ss`
const REEF = `
...c.c........................
.c.c.c.....................v.v
.ccccc..ffffffffffffffffff.vvv
...cffffffffffffffffffffffffv.
ffffffffffffffffffffffffffffff`
const INK = `
.tt..
t..tt`
const tako = (x: number, y: number, arms = ARMS, head = HEAD): Layer[] => [[arms, x, y + 12], [head, x, y]]

/* Tema 4: kitsune, rubah putih penjaga kuil Inari dengan kain merah di lehernya. */
const FOX = `
...nn.....nn..
..nwwn...nwwn.
..nwrwn.nwrwn.
..nwrwnnnwrwn.
..nwwwwwwwwwn.
.nwwwwwwwwwwwn
.nwwkwwwwwkwwn
.nwwkwwwwwkwwn
.nrrwwwkwwwrrn
..nwwwwwwwwwn.
...nnwwwwwnn..`
const FOX_BLINK = swap(FOX, '.nwwkwwwwwkwwn\n.nwwkwwwwwkwwn', '.nwwwwwwwwwwwn\n.nwkkkwwwkkkwn')
const COAT = `
...nrrryrrrn..
..nwrrryrrrwn.
..nwwrrrrrwwn.
..nwwwnwnwwwn.
..nwwwnwnwwwn.
...nnn...nnn..`
const COAT_WALK = `
...nrrryrrrn..
..nwrrryrrrwn.
..nwwrrrrrwwn.
..nwwwwnwwwwn.
...nwwwnwwwn..
....nnn.nnn...`
const TAIL = `
..nnn...
.nrrrn..
nrrrwwn.
nwwwwwn.
nwwwwwwn
.nwwwwwn
..nnwwwn
....nnnn`
const TAIL_UP = `
nnn.....
nrrnn...
nrrrwn..
nrwwwwn.
.nwwwwwn
.nwwwwwn
..nnwwwn
....nnnn`
const PETAL = `
.d
dd`
const BLOOM = `
.d.
dyd
.d.`
const FLAME = `
.f..
.ff.
fwff
fwwf
.ff.`
const STONE = `
..ssssssssssssssssssssssss..
ssssssssssssssssssssssssssss`
const BROOM_LEFT = `
......t
.....t.
....t..
...t...
..yt...
.yyy...
yyyy...
yyy....`
const BROOM_RIGHT = `
.t.....
..t....
..t....
...t...
...ty..
...yyy.
...yyyy
....yyy`
const fox = (x: number, y: number, { head = FOX, coat = COAT, tail = TAIL, dip = 0 } = {}): Layer[] => [[tail, x - 5, y + 8], [coat, x, y + 11], [head, x, y + dip]]

/* Tema 5: kappa, makhluk sungai berkepala piring air yang doyan mentimun. */
const KAPPA = `
................
..wsswsssssssw..
..hwwwwwwwwwwh..
.hhhhhhhhhhhhhh.
.hhgghgggghgghh.
.nggggggggggggn.
.nggkggggggkggn.
.nggkggggggkggn.
.npggyyyyyyggpn.
..nggyooooyggn..
...nnnnnnnnnn...`
const KAPPA_BLINK = swap(KAPPA, '.nggkggggggkggn.\n.nggkggggggkggn.', '.nggggggggggggn.\n.ngkkkggggkkkgn.')
const SHELL = `
..cnggyyyyggnc..
.ccnggyyyyggncc.
.ccngyyyyyygncc.
.ccngyyyyyygncc.
..cngggnngggnc..
...nyyn..nyyn...`
const SHELL_WALK = swap(SHELL, '...nyyn..nyyn...', '....nyyn.nyyn...')
const CUCUMBER = `
...GG
..GGl
.GGl.
GGl..`
const BITTEN = `
.....
..G..
.GGl.
GGl..`
const PAD = `
..LLLLLLLLLLLLLLLLLLLLLLLL..
LLLLLLLLLLLLLLLLLLLLLLLLLLLL
.ss..sss.....ssss...sss..ss.`
const DRAGONFLY = `
..s.s
..ss.
rrrrr
.....`
const DRAGONFLY_DOWN = `
.....
.ssss
rrrrr
.....`
const ROD = `
......t
.....t.
....t..
...t...
..t....
.t.....
t......`
const LINE = `
i
i
i
i
i
i`
const CARP = `
.rrww.r
rkrwwrr
.rrww.r`
const POND = `
..ssss..ssss..
ssssssssssssss`
const WEB = `
s.s.s
.sss.`
const kappa = (x: number, y: number, { head = KAPPA, body = SHELL, dip = 0 } = {}): Layer[] => [[body, x, y + 11], [head, x, y + dip]]

/* Tema 6: tanuki, anjing rakun dengan daun ajaib di kepalanya. */
const TANUKI = `
......gg......
..nn.gggg.nn..
.nddn.Gg.nddn.
.ndbnnnnnnbdn.
.nbbbbbbbbbbn.
nbbbbbbbbbbbbn
nbdwdbbbbdwdbn
nbdkdbccbdkdbn
nccdccnnccdccn
.nccccccccccn.
..nnccccccnn..`
const TANUKI_BLINK = swap(TANUKI, 'nbdwdbbbbdwdbn\nnbdkdbccbdkdbn', 'nbdddbbbbdddbn\nnbkkkbccbkkkbn')
const BELLY = `
..nbbccccbbn..
.nbbccccccbbn.
.ndbccccccbdn.
.ndbccccccbdn.
..nbbccccbbn..
..nddnnnnddn..`
const BELLY_PAT = swap(BELLY, '.ndbccccccbdn.\n.ndbccccccbdn.', '.nbddccccddbn.\n.nbbccccccbbn.')
const BELLY_WALK = swap(BELLY, '..nddnnnnddn..', '...nddnnddn...')
const RINGED = `
..nnn..
.nbbbn.
nddbbbn
nbdddbn
nbbbddn
.nbbbbn
..nnnnn`
const FIRE = `
...f...
..ff.f.
.ffyff.
.fyyyf.
.fywyf.
.ttttt.
tt.t.tt`
const FIRE_HIGH = `
..f....
.f.ff..
.ffyff.
.fyyff.
.fywyf.
.ttttt.
tt.t.tt`
const SPROUT = `
.gG
gg.
.t.`
const YOUNG = `
..p..
.ppq.
.ppq.
pppqq
..t..`
const PINE = `
...p...
..ppq..
..ppq..
.pppqq.
..ppq..
.pppqq.
ppppqqq
...t...`
const CAN = `
.mm....
m.mmm.m
m.mmmm.
.mmmm..`
const DROPS = `
i..
..i
.i.`
const LEAF = `
.gg
ggG
G..`
const tanuki = (x: number, y: number, { head = TANUKI, body = BELLY, dip = 0, wag = 0 } = {}): Layer[] => [[RINGED, x - 5, y + 10 - wag], [body, x, y + 11], [head, x, y + dip]]

/* Tema 7: mike-neko, kucing belang tiga pembawa untung yang melipat bangau kertas. */
const NEKO = `
.nn........nn.
.non......ndn.
.npon....ndpn.
.nooonnnndddn.
nooowwwwwwdddn
noowwwwwwwwddn
nwwkwwwwwwkwwn
nwwkwwwwwwkwwn
nppwwwkkwwwppn
.nwwwwwwwwwwn.
..nnwwwwwwnn..`
const NEKO_BLINK = swap(NEKO, 'nwwkwwwwwwkwwn\nnwwkwwwwwwkwwn', 'nwwwwwwwwwwwwn\nnwkkkwwwwkkkwn')
const BIB = `
..nrrryyrrrn..
.nwwrryyrrwwn.
.nwwwwwwwwwwn.
.nwwwwwwwwoon.
..nwwwnnwwon..
..nnnn..nnnn..`
const BIB_WALK = swap(BIB, '..nnnn..nnnn..', '...nnnn.nnnn..')
const PAW = `
.nnn.
nwwwn
npwpn
nwwwn
.nwwn
.nwwn
nwwn.
nwn..`
const CURL = `
.nn..
nddn.
ndon.
.noon
.nwon
..nwn
...nn`
const CRANE = `
..a...b..
..aa.bb..
c..aabb.a
.a.aabbaa
..aaabba.
...abb...`
const CRANE_DOWN = `
.........
c.......a
.a.aabbaa
.aaaabba.
.aaabbb..
aa.ab..bb`
const SHEET = `
..aaaaaa
.aaaaaa.
bbbbbb..`
const FOLD = `
...a...
..aab..
.aaabb.
aaaabbb`
const TINY_CRANE = `
a.b
aab
.b.`
const CUSHION = `
.rrrrrrrrrrrrrrrrrr.
yRRRRRRRRRRRRRRRRRRy`
const neko = (x: number, y: number, { head = NEKO, body = BIB, dip = 0, wag = 0 } = {}): Layer[] => [[CURL, x - 3, y + 10 - wag], [body, x, y + 11], [head, x, y + dip]]

/* Tema 8: Liman, gajah kecil berikat kepala batik. Liman berarti gajah, seperti di kereta Paksi Naga Liman Cirebon. */
const LIMAN = `
......rrrr......
....rryrryrr....
..nnrrrrrrrrnn..
.nggnggggggnggn.
ngppggggggggppgn
ngppgkggggkgppgn
ngppgkggggkgppgn
.nggcggggggcggn.
..ngggGGGGgggn..
..nnggGGGGggnn..
....nnGGGGnn....`
const LIMAN_BLINK = swap(LIMAN, 'ngppgkggggkgppgn\nngppgkggggkgppgn', 'ngppggggggggppgn\nngppkkkggkkkppgn')
const TORSO = `
..nggggggggggn..
.nggggggggggggn.
.nggggggggggggn.
.nggggggggggggn.
..ngggnnnngggn..
..nwwwn..nwwwn..`
const TORSO_WALK = swap(TORSO, '..nwwwn..nwwwn..', '...nwwwnnwwwn...')
const TRUNK = `
.nGGGGn..
.nGGGGn..
..nGGGnnn
..nnGGGGn
....nnnn.`
const TRUNK_UP = `
.......nnn.
.......nGGn
......nGGn.
.nGGGnGGGn.
..nGGGGGn..
...nnnnn...`
const SPLASH = `
.i.i.
i.i.i
..i..`
const MEGA = `
..bbbb..bbbbb..bbbb..
.bssssbbsssssbbssssb.
bsswwsssswwwsssswwssb
bsssssssssssssssssssb
.bbbbbbbbbbbbbbbbbbb.`
const WISP = `
..ss..
.swws.
ssssss`
const CLOTH = `
tttttttttt
.wwwwwwww.
.wwwwwwww.
.wwwwwwww.
.wwwwwwww.
.wwwwwwww.
.wwwwwwww.
.ryryryry.
t........t`
const DOTS = `
........
..b.....
.b......`
const ARC = `
..bbb...
.bsssb..
b.......`
const MOTIF = `
..bbbb..
.bssssb.
bsswwssb
.bbbbbb.`
const CANTING = `
..yt
.y.t
...t
...t`
const liman = (x: number, y: number, { head = LIMAN, body = TORSO, dip = 0, isUp = false } = {}): Layer[] => [[body, x, y + 11], [head, x, y + dip], isUp ? [TRUNK_UP, x + 4, y + 8 + dip] : [TRUNK, x + 4, y + 11 + dip]]

/* Tema 9: Kujira, paus kecil yang menyembur perahu. */
const WHALE = `
.......nnnnnnn......
.....nnbbbbbbbnn....
....nbbbbbbbbbbbn...
...nbbbbbbbbbbbbbn..
..nbbbbbbbbbbbbbbn..
.nbbbbbbbbbbbbkbbbn.
.nbbbbbbbbbbbbkbbbn.
..nbbbbbbbbbbpbbbbn.
..nbbbbbwwwwwwwwwwn.
...nbbBwwlwwlwwlwn..
....nnwwwwwwwwwnn...
......nnnnnnnnn.....`
const WHALE_BLINK = swap(WHALE, '.nbbbbbbbbbbbbkbbbn.\n.nbbbbbbbbbbbbkbbbn.', '.nbbbbbbbbbbbbbbbbn.\n.nbbbbbbbbbbbkkkbbn.')
const FLUKE = `
nn.nn..
nbnbn..
nbbbn..
.nbbnn.
..nbbb.`
const FIN = `
BBBB.
.BBBB
..BBB`
const SPOUT = `
.i.i.
i.i.i
..i..
..i..`
const SPOUT_HIGH = `
.ii.ii.
i..i..i
...i...
...i...
...i...
...i...`
const JET = `
.i.
iii
.i.
.i.`
const SHIP = `
...cr..
..ccrr.
.cccrrr
ttttttt
.ttttt.`
const SEA = `
..ww.....ww.....ww.....ww.....
.sssss.sssssss.sssssss.sssssss
ssssssssssssssssssssssssssssss`
const GULL = `
G...G
.G.G.
..G..`
const GULL_DOWN = `
.....
.GGG.
G...G`
const RIPPLE = `
.ww
sss`
const whale = (x: number, y: number, { body = WHALE, wag = 0 } = {}): Layer[] => [[FLUKE, x - 2, y - wag], [body, x, y], [FIN, x + 6, y + 8 - wag]]

/* Tema 10: Tivi, robot televisi 80-an. Wajahnya gambar di layar, jadi bisa berganti-ganti. */
const TV = `
....n......n......
.....n....n.......
..nnnnnnnnnnnnnn..
.nyyyyyyyyyyyyyyn.
.nykkkkkkkkkkyyyn.
.nykkkkkkkkkkyoyn.
.nykkkkkkkkkkyyyn.
.nykkkkkkkkkkyoyn.
.nykkkkkkkkkkyyyn.
.nykkkkkkkkkkyyyn.
.nyyyyyyyyyyyyyyn.
..nnnnnnnnnnnnnn..`
const SMILE = `
..c....c..
..c....c..
..........
...c..c...
....cc....`
const WINK = `
..........
.ccc..ccc.
..........
...c..c...
....cc....`
const HEART = `
..rr..rr..
..rrrrrr..
..rrrrrr..
...rrrr...
....rr....`
const STAR = `
....yy....
.yyyyyyyy.
...yyyy...
..yy..yy..
..y....y..`
const LOAD = ['cc', 'cc.cc', 'cc.cc.cc', '...cc.cc'].map(row => `\n${row}\n${row}`)
const OVERALL = `
.....nbbbbbbn.....
...pnbbwwwwbbnp...
.....nbbbbbbn.....
.....nnn..nnn.....
....nrrn..nrrn....`
const OVERALL_WALK = swap(OVERALL, '....nrrn..nrrn....', '.....nrrnnrrn.....')
const TRIANGLE = `
..o..
.ooo.
ooooo`
const BALL = `
.gg.
gggg
gggg
.gg.`
const BLOCK = `
rrrr
rrrr
rrrr`
const BASE = `
gggggg
gggggg
gggggg`
const tv = (x: number, y: number, { face = SMILE, body = OVERALL, dip = 0 } = {}): Layer[] => [[body, x, y + 12], [TV, x, y + dip], [face, x + 3, y + 5 + dip]]

/* Tema 11: Selo, siput bercangkang gulungan selotip. */
const ROLL = `
...nnnnnn...
..nrrwrrrn..
.nwrrrrrwrn.
nrrrnnnnrrrn
nrrnccccnwrn
nwrnchhcnrrn
nrrnchhcnrrn
nrrnccccnrwn
nrwrnnnnrrrn
.nrrrrwrrrn.
..nrwrrrrn..
...nnnnnn...`
const SNAIL = `
.nn....nn.
nwwn..nwwn
nwkn..nwkn
.nmn..nmn.
..nmnnmn..
.nmmmmmmn.
nmmmmmmmmn
npmmmmmmpn
nmmnmmnmmn
.nmmnnmmn.
.nmmmmmmn.
.nmmmmmmmn
.nmmmmmmmn`
const SNAIL_BLINK = swap(SNAIL, 'nwwn..nwwn\nnwkn..nwkn', 'nmmn..nmmn\nnkkn..nkkn')
const FOOT = `
..nmmmmmmmmmmmmmmmmmmn..
nmmmmmmmmmmmmmmmmmmmmmn.
nnnnnnnnnnnnnnnnnnnnnnn.`
const FOOT_CREEP = `
...nmmmmmmmmmmmmmmmmmmn.
.nmmmmmmmmmmmmmmmmmmmmmn
.nnnnnnnnnnnnnnnnnnnnnnn`
const TAPE = `
rrwr
RRRR`
const SCISSORS = `
bb.bb
bb.bb
.b.b.
..s..
.s.s.
s...s`
const SCISSORS_SHUT = `
bb.bb
bb.bb
.b.b.
..s..
..s..
..s..`
const SQUARE = `
yyyyyyyy
yyyyyyyy
yyyyyyyy
yyyyyyyy
yyyyyyyy
yyyyyyyy
yyyyyyyy`
const SNIPPED = `
yy....yy
y......y
...yy...
yyyyyyyy
yyyyyyyy
yyyyyyyy
yyyyyyyy`
const PAPER_STAR = `
....y....
...yyy...
yyyyyyyyy
.yyyyyyy.
..yyyyy..
.yyy.yyy.
.y.....y.`
const PENCIL = `
....pp
...yyp
..yyy.
.yyy..
myy...
km....`
const SCRIBBLE = `
.w..
w.w.
...w`
const selo = (x: number, y: number, { head = SNAIL, foot = FOOT, dip = 0 } = {}): Layer[] => [[ROLL, x + 3, y + 2], [head, x + 13, y + dip], [foot, x, y + 13]]

const WALK = [0, 1, 2, 3] as const

// Rutinitas menganggur, satu huruf per 250 milidetik, 16 detik sekali putar. Angkanya nomor gambar di pose `idle`:
// 0 berdiri, 1 berkedip, 2 bernapas, 3 dan 4 tingkah khasnya. a, b dan c sama dengan 0, 1 dan 2 tapi menoleh ke belakang.
export const ROUTINE = '0000222200012222' + '0000343430002222' + '0001aaaaccccbaaa' + '0000222200101222'

const CASTS: Record<string, Cast> = {
  'great-wave': {
    name: 'Chidori',
    colors: { n: '#15326c', w: '#fffaf0', b: '#1d4c9c', m: '#2c6dc4', o: '#f2913d', p: '#f7a996', k: '#13233f', r: '#d8292c', c: '#fff1d6' },
    poses: {
      // Tingkahnya: melompat kecil, lalu mematuk lantai.
      idle: [stand(8, 7), stand(8, 7, LEGS, BIRD_BLINK), [[LEGS, 14, 21], bird(8, 8)], stand(8, 5, LEGS_WALK), [[LEGS, 14, 21], bird(10, 10)]],
      // Mengapung di atas ombak sambil melamun.
      think: [
        [bird(5, 6), [WAVES, 2, 19]],
        [bird(5, 7), [WAVES, 1, 19], [DOT, 25, 9]],
        [bird(5, 8), [WAVES, 0, 19], [DOT, 25, 9], [PUFF, 28, 3]],
        [bird(5, 7), [WAVES, 1, 19], [DOT, 25, 9], [PUFF, 28, 3]],
      ],
      // Mematuk gulungan kertas.
      tool: [
        [...stand(0, 7), [SCROLL, 22, 17]],
        [...stand(0, 6), [SCROLL, 22, 17]],
        [[LEGS, 6, 21], bird(3, 9), [SCROLL, 22, 17]],
        [[LEGS, 6, 21], bird(4, 10), [SCROLL, 22, 17]],
      ],
      // Berjalan, jejak kakinya muncul satu per satu seperti huruf yang diketik.
      write: WALK.map(i => [...stand(14, 7 - (i % 2), i % 2 === 0 ? LEGS : LEGS_WALK), ...[9, 5, 0].slice(0, i).map((x): Layer => [STEP, x, 21])]),
    },
  },
  redfuji: {
    name: 'Nasubi',
    colors: { n: '#2a1145', v: '#7443ad', l: '#b893e0', g: '#3fa469', G: '#2a7a4a', k: '#1b0b2e', p: '#f58fa8', r: '#e2452c', t: '#8a4f2a', c: '#fff6e3', f: '#ee5540', s: '#8cc4ec', i: '#8b9bb8', o: '#f08a4a', y: '#ffc861' },
    poses: {
      // Tingkahnya: bergoyang ke kiri dan kanan.
      idle: [egg(8, 5), egg(8, 5, BOOTS, EGG_BLINK), [[BOOTS, 13, 22], [EGG, 8, 6]], [[BOOTS, 13, 22], [EGG, 6, 5]], [[BOOTS, 13, 22], [EGG, 10, 5]]],
      // Duduk di puncak sambil melihat awan lewat.
      think: WALK.map(i => [[EGG, 8, 3 + (i === 2 ? 1 : 0)], [PEAK, 1, 20], [CLOUD, [0, 1, 2, 1][i] ?? 0, 13], [CLOUD, [27, 26, 25, 26][i] ?? 0, 6]]),
      // Mengayun beliung ke batu.
      tool: [
        [...egg(0, 5), [ROCK, 25, 20], [PICK_UP, 17, 9]],
        [...egg(0, 5), [ROCK, 25, 20], [PICK_UP, 17, 8]],
        [...egg(1, 5), [ROCK, 25, 20], [PICK_DOWN, 18, 16], [SPARK, 27, 16]],
        [...egg(1, 5), [ROCK, 25, 20], [PICK_DOWN, 18, 15], [SPARK, 28, 13]],
      ],
      // Mendaki, kerikil jejaknya muncul satu per satu seperti huruf yang diketik.
      write: WALK.map(i => [...egg(13, 5 - (i % 2), i % 2 === 0 ? BOOTS : BOOTS_WALK), [STICK, 31 + (i % 2), 15], ...[9, 5, 1].slice(0, i).map((x): Layer => [PEBBLE, x, 22])]),
    },
  },
  kanbara: {
    name: 'Yuki-usagi',
    colors: { n: '#4a5699', w: '#ffffff', g: '#3fa469', r: '#d8292c', p: '#f9b4c0', s: '#c3d3f2', t: '#9a5a2e' },
    poses: {
      // Tingkahnya: melipat telinga, lalu melompat kecil.
      idle: [[[HARE, 8, 9]], [[HARE_BLINK, 8, 9]], [[HARE_BREATH, 8, 10]], [[HARE_EAR, 8, 9]], [[HARE, 8, 7]]],
      // Diam di bawah salju yang turun.
      think: WALK.map(i => [[FLOOR, 2, 22], [HARE, 8, 8], [FLAKE, 1, i * 5], [FLAKE, 29, ((i + 2) % 4) * 5], [FLAKE, 17 + (i % 2), i * 2 - 1]]),
      // Menyekop salju.
      tool: [
        [[HARE, 0, 9], [SNOW, 24, 20], [SHOVEL_DOWN, 18, 17]],
        [[HARE, 0, 9], [SNOW, 24, 20], [SHOVEL_DOWN, 18, 18]],
        [[HARE, 0, 9], [SNOW, 24, 20], [SHOVEL_UP, 18, 13], [FLAKE, 27, 8]],
        [[HARE, 0, 9], [SNOW, 24, 20], [SHOVEL_UP, 18, 13], [FLAKE, 30, 4]],
      ],
      // Melompat, jejaknya muncul satu per satu seperti huruf yang diketik.
      write: WALK.map(i => [[HARE, 15, [9, 6, 5, 8][i] ?? 9], ...[10, 5, 0].slice(0, i).map((x): Layer => [TRACK, x, 21])]),
    },
  },
  laut: {
    name: 'Tako',
    colors: { n: '#6b1236', r: '#ff6b80', l: '#ffc0c6', w: '#fffaf0', b: '#1b6fb8', k: '#2a0a1c', p: '#ffb39a', o: '#f2913d', i: '#7f93ad', t: '#3b78d8', s: '#5cc4e6', y: '#ffc738', f: '#f3cf8c', c: '#ff5d7c', v: '#9a63f5' },
    poses: {
      // Tingkahnya: melambaikan tangan.
      idle: [tako(8, 7), tako(8, 7, ARMS, HEAD_BLINK), [[ARMS, 8, 19], [HEAD, 8, 8]], [...tako(8, 7), [WAVE_IN, 24, 13]], [...tako(8, 7), [WAVE_OUT, 24, 13]]],
      // Duduk di karang sambil mengeluarkan gelembung.
      think: [
        [...tako(7, 4), [REEF, 2, 19], [BEAD, 27, 12]],
        [...tako(7, 4), [REEF, 2, 19], [BEAD, 28, 9]],
        [...tako(7, 5), [REEF, 2, 19], [BUBBLE, 28, 4], [BEAD, 26, 14]],
        [...tako(7, 5), [REEF, 2, 19], [BUBBLE, 29, 0], [BEAD, 27, 11]],
      ],
      // Memalu kapal selam kecil.
      tool: [
        [[SUB, 22, 17], ...tako(0, 7), [HAMMER_UP, 17, 9]],
        [[SUB, 22, 17], ...tako(0, 7), [HAMMER_UP, 17, 8]],
        [[SUB, 22, 17], ...tako(0, 8 - 1, ARMS, HEAD_BLINK), [HAMMER_DOWN, 17, 14], [SPARK, 27, 11]],
        [[SUB, 22, 17], ...tako(0, 7), [HAMMER_DOWN, 17, 13], [SPARK, 29, 9]],
      ],
      // Berjalan sambil menulis dengan tinta, coretannya bertambah seperti huruf yang diketik.
      write: WALK.map(i => [...tako(15, 7 - (i % 2), i % 2 === 0 ? ARMS : ARMS_WALK), ...[10, 5, 0].slice(0, i).map((x): Layer => [INK, x, 22])]),
    },
  },
  torii: {
    name: 'Kitsune',
    colors: { n: '#4a2145', w: '#fffafa', r: '#e0303a', y: '#ffc861', k: '#2a0f2a', d: '#ff7fae', f: '#62bdf5', s: '#a79cc0', t: '#9a5a2e' },
    poses: {
      // Tingkahnya: mengibaskan ekor.
      idle: [fox(11, 7), fox(11, 7, { head: FOX_BLINK }), fox(11, 7, { dip: 1 }), fox(11, 7, { tail: TAIL_UP }), fox(11, 7, { head: FOX_BLINK })],
      // Duduk di atas batu ditemani api rubah, kelopak sakura berguguran.
      think: WALK.map(i => [[STONE, 3, 22], ...fox(11, 5, { tail: i < 2 ? TAIL : TAIL_UP }), [FLAME, 27, [8, 7, 6, 7][i] ?? 7], [PETAL, 3 + (i % 2), i * 5], [PETAL, 24 - (i % 2), ((i + 2) % 4) * 5 - 3]]),
      // Menyapu kelopak yang gugur.
      tool: [
        [...fox(5, 7), [BROOM_LEFT, 15, 16], [PETAL, 25, 22], [PETAL, 29, 22]],
        [...fox(5, 7, { dip: 1 }), [BROOM_LEFT, 16, 16], [PETAL, 26, 22], [PETAL, 30, 21]],
        [...fox(5, 7), [BROOM_RIGHT, 17, 16], [PETAL, 28, 19], [PETAL, 31, 15]],
        [...fox(5, 7, { dip: 1 }), [BROOM_RIGHT, 16, 16], [PETAL, 27, 21], [PETAL, 30, 18]],
      ],
      // Berjalan, di tiap jejaknya mekar sekuntum sakura, seperti huruf yang diketik.
      write: WALK.map(i => [...[10, 5, 0].slice(0, i).map((x): Layer => [BLOOM, x, 21]), ...fox(20, 7 - (i % 2), i % 2 === 0 ? {} : { coat: COAT_WALK, tail: TAIL_UP })]),
    },
  },
  koi: {
    name: 'Kappa',
    colors: { n: '#14513a', g: '#62c46f', h: '#1d4a3a', s: '#5fc9ee', w: '#fffaf0', k: '#10281f', p: '#ff9d8a', y: '#ffd25e', o: '#e08a2c', c: '#a5642e', G: '#2f8f3f', l: '#a8dc7a', L: '#1c8c57', r: '#ee3c2a', t: '#9a5a2e', i: '#9fb4c4' },
    poses: {
      // Tingkahnya: mengunyah mentimun.
      idle: [kappa(9, 7), kappa(9, 7, { head: KAPPA_BLINK }), kappa(9, 7, { dip: 1 }), [...kappa(9, 7), [CUCUMBER, 20, 15]], [...kappa(9, 7, { head: KAPPA_BLINK }), [BITTEN, 20, 15]]],
      // Duduk di daun teratai, ditemani capung.
      think: WALK.map(i => [[PAD, 3 - (i % 2), 21], ...kappa(8, 4 + (i === 2 ? 1 : 0), { head: i === 3 ? KAPPA_BLINK : KAPPA }), [i % 2 === 0 ? DRAGONFLY : DRAGONFLY_DOWN, 27, [6, 5, 4, 5][i] ?? 5]]),
      // Memancing, ikannya melompat dari air.
      tool: [
        [...kappa(0, 7), [ROD, 14, 10], [LINE, 21, 10], [LINE, 21, 16], [POND, 18, 22]],
        [...kappa(0, 7, { dip: 1 }), [ROD, 14, 11], [LINE, 21, 11], [LINE, 21, 16], [POND, 19, 22]],
        [...kappa(0, 7), [ROD, 14, 9], [LINE, 21, 9], [CARP, 21, 15], [POND, 18, 22]],
        [...kappa(0, 7, { head: KAPPA_BLINK }), [ROD, 14, 8], [LINE, 21, 7], [CARP, 22, 12], [POND, 19, 22]],
      ],
      // Berjalan, jejak kaki basahnya muncul satu per satu seperti huruf yang diketik.
      write: WALK.map(i => [...[12, 6, 0].slice(0, i).map((x): Layer => [WEB, x, 22]), ...kappa(18, 7 - (i % 2), i % 2 === 0 ? {} : { body: SHELL_WALK })]),
    },
  },
  lembah: {
    name: 'Tanuki',
    colors: { n: '#3b2420', b: '#b9794a', d: '#5e3a2e', c: '#ffe9c9', w: '#ffffff', k: '#1c0f14', g: '#5cc46a', G: '#2f8f55', f: '#ff7a3d', y: '#ffd166', t: '#8a4b32', p: '#2fb5a8', q: '#0c7a78', m: '#8fa9e0', i: '#62c8f5' },
    poses: {
      // Tingkahnya: menepuk-nepuk perutnya seperti gendang.
      idle: [tanuki(10, 7), tanuki(10, 7, { head: TANUKI_BLINK }), tanuki(10, 7, { dip: 1 }), tanuki(10, 7, { body: BELLY_PAT, wag: 1 }), tanuki(10, 7, { head: TANUKI_BLINK, dip: 1 })],
      // Menghangatkan diri di api unggun, bunga apinya naik.
      think: WALK.map(i => [...tanuki(6, 7, { head: i === 3 ? TANUKI_BLINK : TANUKI, wag: i % 2 }), [i % 2 === 0 ? FIRE : FIRE_HIGH, 25, 17], ['y', 28 + (i % 2) * 2, 15 - i * 3], ['f', 27 + (i % 3), 13 - ((i + 2) % 4) * 3]]),
      // Menyiram bibit sampai jadi pohon cemara.
      tool: [
        [...tanuki(5, 7), [CAN, 17, 16], [SPROUT, 28, 21]],
        [...tanuki(5, 7, { dip: 1 }), [CAN, 17, 16], [DROPS, 24, 18], [SPROUT, 28, 21]],
        [...tanuki(5, 7), [CAN, 17, 16], [DROPS, 24, 19], [YOUNG, 27, 19]],
        [...tanuki(5, 7, { head: TANUKI_BLINK, wag: 1 }), [CAN, 17, 17], [PINE, 26, 16]],
      ],
      // Berjalan, daunnya berjatuhan satu per satu seperti huruf yang diketik.
      write: WALK.map(i => [...[10, 5, 0].slice(0, i).map((x): Layer => [LEAF, x, 21]), ...tanuki(20, 7 - (i % 2), i % 2 === 0 ? {} : { body: BELLY_WALK, wag: 1 })]),
    },
  },
  origami: {
    name: 'Mike-neko',
    colors: { n: '#3a2c3f', w: '#fffdf8', o: '#f59a3c', d: '#54455e', p: '#ff9fae', k: '#1d1424', r: '#e03a36', R: '#b3262b', y: '#ffc62e', a: '#7fb0ff', b: '#2f66d0', c: '#ff5a49' },
    poses: {
      // Tingkahnya: mengangkat satu kaki depan, memanggil rezeki.
      idle: [neko(10, 7), neko(10, 7, { head: NEKO_BLINK }), neko(10, 7, { dip: 1 }), [...neko(10, 7), [PAW, 22, 10]], [...neko(10, 7, { head: NEKO_BLINK, wag: 1 }), [PAW, 22, 11]]],
      // Duduk di bantal, memandangi bangau kertas yang terbang.
      think: WALK.map(i => [[CUSHION, 2, 22], ...neko(5, 5, { head: i === 3 ? NEKO_BLINK : NEKO, wag: i % 2 }), [i % 2 === 0 ? CRANE : CRANE_DOWN, 23 + (i === 2 ? 1 : 0), [7, 5, 4, 6][i] ?? 6]]),
      // Melipat selembar kertas sampai jadi bangau yang terbang.
      tool: [
        [...neko(4, 7), [SHEET, 21, 21]],
        [...neko(4, 7, { dip: 1 }), [FOLD, 21, 20]],
        [...neko(4, 7, { wag: 1 }), [CRANE, 21, 18]],
        [...neko(4, 7, { head: NEKO_BLINK, wag: 1 }), [CRANE_DOWN, 23, 9]],
      ],
      // Berjalan, meninggalkan bangau kecil satu per satu seperti huruf yang diketik.
      write: WALK.map(i => [...[10, 5, 0].slice(0, i).map((x): Layer => [TINY_CRANE, x, 21]), ...neko(19, 7 - (i % 2), i % 2 === 0 ? {} : { body: BIB_WALK, wag: 1 })]),
    },
  },
  mendung: {
    name: 'Liman',
    colors: { n: '#2a2350', g: '#9dbdf0', G: '#7d9fdc', p: '#ffb3c0', c: '#ff9fae', k: '#16102e', r: '#c3283f', y: '#ffc65c', w: '#fffaf0', s: '#4f90ea', b: '#1c4fae', i: '#62c8f5', t: '#8a4b32' },
    poses: {
      // Tingkahnya: mengangkat belalai dan menyemprotkan air.
      idle: [liman(8, 7), liman(8, 7, { head: LIMAN_BLINK }), liman(8, 7, { dip: 1 }), [...liman(8, 7, { isUp: true }), [SPLASH, 21, 12]], [...liman(8, 7, { head: LIMAN_BLINK, isUp: true }), [SPLASH, 22, 11]]],
      // Duduk di atas mega mendung, awan-awan kecil lewat di sampingnya.
      think: WALK.map(i => [[MEGA, 2, 19], ...liman(4, 3, { head: i === 3 ? LIMAN_BLINK : LIMAN, dip: i === 2 ? 1 : 0 }), [WISP, 28 - i, 4 + (i % 2)], [WISP, 24 + i, 13]]),
      // Membatik dengan canting sampai motif awannya jadi.
      tool: [
        [...liman(2, 7), [CLOTH, 23, 15], [DOTS, 24, 16], [CANTING, 20, 15]],
        [...liman(2, 7, { dip: 1 }), [CLOTH, 23, 15], [ARC, 24, 16], [CANTING, 21, 13]],
        [...liman(2, 7), [CLOTH, 23, 15], [MOTIF, 24, 17], [CANTING, 20, 16]],
        [...liman(2, 7, { head: LIMAN_BLINK, isUp: true }), [CLOTH, 23, 15], [MOTIF, 24, 17]],
      ],
      // Berjalan, awan kecil muncul satu per satu di belakangnya seperti huruf yang diketik.
      write: WALK.map(i => [...[12, 6, 0].slice(0, i).map((x): Layer => [WISP, x, 21]), ...liman(18, 7 - (i % 2), i % 2 === 0 ? {} : { body: TORSO_WALK })]),
    },
  },
  ombak: {
    name: 'Kujira',
    colors: { n: '#0f2350', b: '#3f82da', B: '#2559ab', w: '#fffdf6', l: '#b9d3ec', k: '#081230', p: '#ff9fae', i: '#6ccbf5', s: '#5b9be5', c: '#fff0d6', r: '#e8402f', t: '#8a4b32', G: '#8a9cc0' },
    poses: {
      // Tingkahnya: menyemburkan air dari punggungnya.
      idle: [whale(8, 12), whale(8, 12, { body: WHALE_BLINK }), whale(8, 12, { wag: 1 }), [...whale(8, 12), [SPOUT, 18, 8]], [...whale(8, 12, { body: WHALE_BLINK, wag: 1 }), [SPOUT_HIGH, 17, 6]]],
      // Mengapung di laut, burung camar lewat di atasnya.
      think: WALK.map(i => [...whale(6, 10 + (i === 2 ? 1 : 0), { body: i === 3 ? WHALE_BLINK : WHALE, wag: i % 2 }), [SEA, 2 - (i % 2), 21], [i % 2 === 0 ? GULL : GULL_DOWN, 27 - i, 4 + (i % 2)]]),
      // Mengangkat perahu dengan semburannya, makin tinggi lalu turun lagi.
      tool: [
        [...whale(7, 12), [SHIP, 14, 7]],
        [...whale(7, 12, { wag: 1 }), [JET, 16, 8], [SHIP, 14, 4]],
        [...whale(7, 12, { body: WHALE_BLINK }), [JET, 16, 8], [JET, 16, 5], [SHIP, 14, 0]],
        [...whale(7, 12, { wag: 1 }), [JET, 16, 8], [SHIP, 14, 3]],
      ],
      // Berenang, riaknya tertinggal satu per satu seperti huruf yang diketik.
      write: WALK.map(i => [...[8, 4, 0].slice(0, i).map((x): Layer => [RIPPLE, x, 22]), ...whale(14, 12 - (i % 2), { wag: i % 2 })]),
    },
  },
  memphis: {
    name: 'Tivi',
    colors: { n: '#6a48cf', y: '#ffd02e', o: '#ff7a3c', k: '#1c1250', c: '#5ff0d6', r: '#ff4f93', b: '#2f7bff', w: '#ffffff', p: '#ffb9d6', g: '#19c2a5' },
    poses: {
      // Tingkahnya: layarnya menampilkan hati, lalu bintang.
      idle: [tv(8, 7), tv(8, 7, { face: WINK }), tv(8, 7, { dip: 1 }), tv(8, 7, { face: HEART }), tv(8, 7, { face: STAR, dip: 1 })],
      // Layarnya memuat, bentuk-bentuk Memphis mengelilinginya.
      think: WALK.map(i => [...tv(8, 7).slice(0, 2), [LOAD[i] ?? '', 12, 13], [TRIANGLE, [1, 14, 28, 14][i] ?? 1, [8, 1, 8, 3][i] ?? 8], [BALL, [29, 28, 1, 1][i] ?? 1, [6, 16, 16, 6][i] ?? 6]]),
      // Menumpuk balok satu per satu.
      tool: [
        [...tv(2, 7), [BASE, 25, 21]],
        [...tv(2, 7, { dip: 1 }), [BASE, 25, 21], [BLOCK, 26, 12]],
        [...tv(2, 7), [BASE, 25, 21], [BLOCK, 26, 18], [TRIANGLE, 26, 9]],
        [...tv(2, 7, { face: HEART }), [BASE, 25, 21], [BLOCK, 26, 18], [TRIANGLE, 26, 15]],
      ],
      // Berjalan, bentuknya tertinggal satu per satu seperti huruf yang diketik.
      write: WALK.map(i => [...([[TRIANGLE, 11, 21], [BALL, 6, 20], [BLOCK, 0, 21]] as const).slice(0, i), ...tv(16, 7 - (i % 2), i % 2 === 0 ? {} : { body: OVERALL_WALK })]),
    },
  },
  meja: {
    name: 'Selo',
    colors: { n: '#43304a', m: '#ffd9a8', p: '#ff9fae', w: '#fffdf6', k: '#2a1a30', r: '#ff6f9f', R: '#d94a7c', c: '#f3e2c4', h: '#8a6a55', y: '#ffd23f', b: '#3f8cff', s: '#dfe7ee' },
    poses: {
      // Tingkahnya: malu, bersembunyi di balik cangkangnya.
      idle: [selo(5, 8), selo(5, 8, { head: SNAIL_BLINK }), selo(5, 8, { dip: 1 }), selo(5, 8, { dip: 5 }), selo(5, 8, { head: SNAIL_BLINK, dip: 7 })],
      // Mencoret-coret ide di udara dengan pensil.
      think: WALK.map(i => [...selo(0, 8, { head: i === 3 ? SNAIL_BLINK : SNAIL, dip: i % 2 }), ...[0, 4, 8].slice(0, i).map((x): Layer => [SCRIBBLE, 14 + x, 4]), [PENCIL, 15 + i * 4, [1, 0, 1, 0][i] ?? 0]]),
      // Menggunting kertas kuning sampai jadi bintang.
      tool: [
        [...selo(0, 8), [SQUARE, 25, 17], [SCISSORS, 26, 9]],
        [...selo(0, 8, { dip: 1 }), [SQUARE, 25, 17], [SCISSORS_SHUT, 26, 12]],
        [...selo(0, 8), [SNIPPED, 25, 17], [SCISSORS, 26, 11]],
        [...selo(0, 8, { head: SNAIL_BLINK }), [PAPER_STAR, 25, 11]],
      ],
      // Merayap, pita selotipnya memanjang di belakang seperti huruf yang diketik.
      write: WALK.map(i => [...[6, 2, -2].slice(0, i).map((x): Layer => [TAPE, x, 22]), ...selo(10, 8, i % 2 === 0 ? {} : { foot: FOOT_CREEP, dip: 1 })]),
    },
  },
}

// Satu baris jadi deretan pita berwarna: [lebar, warna]. Tanpa warna berarti tembus pandang.
export type Run = [width: number, color: string | undefined]
const runs = (row: readonly (string | undefined)[]): Run[] => {
  const found: Run[] = []
  for (const color of row) {
    const last = found.at(-1)
    if (last !== undefined && last[1] === color) {
      last[0] += 1
    } else {
      found.push([1, color])
    }
  }

  return found
}

const paint = (layers: readonly Layer[], colors: Record<string, string>): Run[][] => {
  const grid = Array.from({ length: ROWS }, () => Array<string | undefined>(COLUMNS).fill(undefined))
  for (const [art, left, top] of layers) {
    lines(art).forEach((line, y) => {
      ;[...line].forEach((letter, x) => {
        const row = grid[top + y]
        if (letter !== '.' && row !== undefined && left + x >= 0 && left + x < COLUMNS) {
          row[left + x] = colors[letter]
        }
      })
    })
  }

  return grid.map(runs)
}

export const petName = (scene: string): string | undefined => CASTS[scene]?.name

export const framesOf = (scene: string, pose: Pose): Run[][][] => {
  const cast = CASTS[scene]

  return cast === undefined ? [] : cast.poses[pose].map(layers => paint(layers, cast.colors))
}
