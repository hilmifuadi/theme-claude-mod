<p align="center">
  <img src="assets/banner.png" alt="Tema kertas buat Claude. Dua belas adegan potongan kertas berjejer, The Great Wave paling lebar, dengan perintah /start-theme 0." width="100%">
</p>

<p align="center">
  <a href="README.md">English</a> · <b>Bahasa Indonesia</b>
</p>

# theme-claude-mod

pernah ga seharian buka Claude desktop, terus lama-lama bosen sama jendelanya yg polos gitu2 aja?

nah iseng-iseng gw bikin mod yg naruh pemandangan dari potongan kertas di belakang chat kalian. warnanya ikut ganti juga, dari sidebar, tulisan, balon chat sampai judul

```
/start-theme        The Great Wave
/start-theme 5      Kolam Koi
/start-theme off    balik ke tampilan asli Claude
```

## Temanya

![Kedua belas tema versi terang, nomor 0 sampai 11](assets/themes.png)

ini gambar latarnya doang ya, bukan screenshot aplikasinya. aslinya nanti ketutup sebagian sama panel Claude

| No. | Tema | Yang gerak |
| --- | --- | --- |
| 0 | The Great Wave | ombak, perahu, sama cipratannya |
| 1 | Red Fuji | awan |
| 2 | Salju Kanbara | salju turun, orang jalan |
| 3 | Diorama Laut | ikan sama rumput laut |
| 4 | Torii Sakura | kelopak sakura jatuh |
| 5 | Kolam Koi | ikan koi |
| 6 | Lembah Kirigami | awan |
| 7 | Origami Jepang | bangau |
| 8 | Mega Mendung | awan batik Cirebon |
| 9 | Ombak Ukiyo-e | dua ombak sama awan |
| 10 | Memphis Pop | dua zigzag |
| 11 | Meja Scrapbook | ga ada, yg ini emang diem |

semuanya punya versi terang dan gelap, tinggal ngikut mode Claude kalian

## Cara pasang

**Dari aplikasi desktop:** klik **+** di sebelah kotak chat, pilih **Plugins**, terus **Add marketplace**. isi `hilmifuadi/theme-claude-mod`, lanjut **Add plugin**

**Dari Claude Code di terminal:**

```
/plugin install great-wave-papercraft --marketplace hilmifuadi/theme-claude-mod
```

**Pakai git**, langsung ke folder skills (PowerShell):

```powershell
git clone https://github.com/hilmifuadi/theme-claude-mod "$HOME\.claude\skills\great-wave-papercraft"
```

habis itu restart Claude atau buka sesi baru. The Great Wave langsung nongol sendiri

## Cara pakai

- `/start-theme N` buat ganti tema di sesi yg lagi kalian buka, N nya 0 sampai 11
- pilihan terakhir diinget, jadi sesi baru ikut tema itu. `off` juga diinget
- salah ketik angka? tenang, temanya ga berubah, cuma dikasih daftar pilihannya

## Berat ga?

versi awalnya boros CPU. sekarang geraknya dikerjain kartu grafis, 30 fps

| Diukur di browser tanpa jendela | Animasi CSS (dulu) | Versi sekarang |
| --- | --- | --- |
| CPU, tema 1 sampai 10 | 99 sampai 173% satu inti | 16 sampai 22% satu inti |

ngukurnya di satu laptop Windows, ukuran 1530 x 1030, pakai Microsoft Edge dan bukan di dalam Claude nya langsung. jadi di tempat kalian angkanya bisa beda. udah dicoba ganti tema 132 kali juga, memorinya ga naik terus

## Privasi dan biaya

mod ini ga nyambung ke internet dan ga baca chat kalian. yg disimpen cuma satu, nomor tema terakhir. ganti tema juga ga manggil model

## Kekurangannya

- dibuat buat Claude desktop dan baru dicoba di Windows. macOS, Linux, sama HP blm dites
- pasang lewat marketplace udh gw coba pakai `claude plugin install` di Windows, jalan. yg lewat tombol di aplikasi desktop blm gw coba. gw sendiri pakai yg folder skills
- di beberapa kartu grafis, aplikasinya bisa aja milih nampilin gambar diem

## FAQ

<details>
<summary>Udah dipasang tp kok ga berubah?</summary>

tutup Claude sampai bener-bener keluar, terus buka lagi. tema dipasang pas sesi mulai, jadi sesi yg udah kebuka duluan masih pakai tampilan lama. kalau masih polos juga, ketik `/start-theme 0`

</details>

<details>
<summary>Gambarnya muncul tp ga gerak</summary>

kalau nomor 11 emang diem ya. sisanya tunggu beberapa detik dulu, soalnya aplikasinya nampilin gambar diem sebelum mulai gerak

masih diem? bisa jadi lagi ditahan sama aplikasinya. kalau Claude ditutup pas latarnya lagi gerak, kadang dikira kartu grafisnya crash, terus geraknya ditahan 5 menit. tunggu 5 menit, habis itu buka lagi sesinya

</details>

<details>
<summary>Cara jalanin perintah git gimana? blm pernah buka PowerShell</summary>

1. pencet tombol Windows, ketik `powershell`, terus Enter. nanti kebuka jendela isinya tulisan
2. ketik `git --version` terus Enter. kalau keluar angka versi, lanjut. kalau error, pasang Git dulu dari [git-scm.com](https://git-scm.com), terus buka ulang PowerShell nya
3. copy baris `git clone` dari bagian Cara pasang, klik kanan di jendela PowerShell buat paste, Enter
4. restart Claude

</details>

<details>
<summary>Cara hapusnya?</summary>

kalau cuma mau balik polos, ketik `/start-theme off` aja

kalau mau dibuang beneran dan dulu masangnya pakai git, hapus folder `.claude\skills\great-wave-papercraft` di folder user kalian, terus restart Claude. kalau masangnya lewat plugin, hapus dari daftar Plugins

</details>

<details>
<summary>Bisa pakai gambar sendiri ga?</summary>

blm bisa. tema Claude cuma nerima gambar vektor, foto ga bisa. makanya tiap pemandangan di sini dipotong dan dijiplak jadi bentuk dulu (peer bgt wkwk)

</details>

## Kredit

- tema 0 dan 1 dari cetakan karya Katsushika Hokusai, tema 2 karya Utagawa Hiroshige. gambarnya dari [koleksi Open Access The Met](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access). nama pelukisnya ada di pojok tiap tema itu
- `hooks/make-colors.js` itu alat warna bawaan Claude Code yg emang disediain buat disalin ke mod

ini project pribadi, bukan buatan Anthropic

## Lisensi

[MIT](LICENSE)
