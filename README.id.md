<p align="center">
  <img src="assets/banner.png" alt="Tema kertas buat Claude. Dua belas adegan potongan kertas berjejer, tiap adegan punya maskot pixel yang berdiri di atas kotak chat, dengan perintah /start-theme 0." width="100%">
</p>

<p align="center">
  <a href="README.md">English</a> · <b>Bahasa Indonesia</b>
</p>

# theme-claude-mod

Pernah nggak, seharian buka Claude desktop, terus lama-lama bosan sama jendelanya yang polos gitu-gitu aja?

Nah, iseng-iseng gue bikin mod yang naruh pemandangan dari potongan kertas di belakang chat kalian. Balon chatnya ikut berubah jadi benda dari pemandangan itu, dan ada maskot pixel kecil yang berdiri di atas kotak chat.

```
/start-theme        The Great Wave
/start-theme 5      Kolam Koi
/start-theme off    Balik ke tampilan asli Claude
```

## Temanya

![Kedua belas tema, masing-masing sebagai jendela chat kecil lengkap dengan balon dan maskotnya](assets/themes.id.jpg)

Ini gambar yang dibuat dari gambar asli mod-nya, ya, bukan screenshot aplikasinya. Semua tema punya versi terang dan gelap. Di gambar ini sengaja gue selang-seling.

| No. | Tema | Pesan kalian | Jawaban Claude | Yang bergerak |
| --- | --- | --- | --- | --- |
| 0 | The Great Wave | Kertas biru bermotif ombak | Kertas washi berstempel porselen | Ombak, perahu, dan cipratannya |
| 1 | Red Fuji | Label koper | Kartu pop-up | Awan |
| 2 | Salju Kanbara | Lampion kertas | Rumah bersalju | Salju turun dan orang berjalan |
| 3 | Diorama Laut | Ikan badut | Akuarium | Ikan dan rumput laut |
| 4 | Torii Sakura | Ema, papan doa dari kayu | Gerbang torii | Kelopak sakura jatuh |
| 5 | Kolam Koi | Daun teratai | Bingkai bambu | Ikan koi |
| 6 | Lembah Kirigami | Kartu dengan cemara lipat | Kotak berisi bukit berlapis | Awan |
| 7 | Origami Jepang | Kertas merah terlipat | Lembar terlipat dengan bangau | Bangau |
| 8 | Mega Mendung | Awan batik biru | Awan batik merah-emas | Awan batik Cirebon |
| 9 | Ombak Ukiyo-e | Sepotong laut | Cetakan kayu | Dua ombak dan awan |
| 10 | Memphis Pop | Balon komik | Jendela komputer 80-an | Dua zigzag |
| 11 | Meja Scrapbook | Catatan tempel | Kertas berselotip | Nggak ada, yang ini memang diam |

## Maskotnya

![Dua belas maskot bergantian menganggur, berpikir, memakai alat, dan mengetik](assets/mascots.id.gif)

Maskotnya nunjukin Claude lagi ngapain. Gerakannya beda waktu Claude berpikir, memakai alat, dan mengetik. Kalau lagi nganggur, dia bernapas, berkedip, nengok kanan-kiri, terus ngelakuin kebiasaannya sendiri.

| No. | Maskot | Siapa dia | Waktu Claude memakai alat |
| --- | --- | --- | --- |
| 0 | Chidori | Burung cerek | Mematuk gulungan kertas |
| 1 | Nasubi | Terong, yang di Jepang katanya bawa hoki kalau dimimpiin | Mengayun beliung ke batu |
| 2 | Yuki-usagi | Kelinci salju | Menyekop salju |
| 3 | Tako | Gurita berikat kepala | Memperbaiki kapal selam mungil |
| 4 | Kitsune | Rubah penjaga kuil | Menyapu kelopak sakura |
| 5 | Kappa | Makhluk sungai berkepala piring air | Memancing koi |
| 6 | Tanuki | Anjing rakun dengan daun di kepala | Menyiram bibit sampai jadi cemara |
| 7 | Mike-neko | Kucing belang tiga | Melipat bangau kertas |
| 8 | Liman | Gajah berikat kepala batik | Membatik pakai canting |
| 9 | Kujira | Paus kecil | Mengangkat perahu pakai semburannya |
| 10 | Tivi | Robot berkepala televisi | Menumpuk balok |
| 11 | Selo | Siput yang cangkangnya gulungan selotip | Menggunting bintang kertas |

- **Geser** ke mana aja di atas kotak chat. Tempatnya diingat, dan dia selalu menghadap ke chat.
- **Klik**, terus dia pulang ke tempat asalnya sambil ganti mode warna.

## Mode warna

![Tema yang sama dalam mode terang, gelap, dan dua mode campuran](assets/modes.id.jpg)

Tiap maskotnya diklik, modenya pindah ke yang berikutnya. Ada lima: ikut aplikasi, gelap, terang, tampilan gelap di atas latar terang, dan tampilan terang di atas latar gelap.

## Cara pasang

**Dari aplikasi desktop:** klik **+** di sebelah kotak chat, pilih **Plugins**, terus **Add marketplace**. Isi `hilmifuadi/theme-claude-mod`, lanjut **Add plugin**.

**Dari Claude Code di terminal:**

```
/plugin install great-wave-papercraft --marketplace hilmifuadi/theme-claude-mod
```

**Pakai Git**, langsung ke folder skills (PowerShell):

```powershell
git clone https://github.com/hilmifuadi/theme-claude-mod "$HOME\.claude\skills\great-wave-papercraft"
```

Habis itu, restart Claude atau buka sesi baru. The Great Wave langsung nongol sendiri.

## Cara pakai

- Ketik `/start-theme N` buat ganti tema di sesi yang lagi kalian buka. N-nya dari 0 sampai 11.
- Tema, mode warna, dan posisi maskot terakhir diingat, jadi sesi baru langsung ikut. `off` juga diingat.
- Salah ketik angka? Tenang, temanya nggak berubah, cuma dikasih daftar pilihannya.

## Berat nggak?

Latarnya cuma bergerak selama Claude bekerja. Mulai dan berhentinya pelan, empat detik, terus balik jadi gambar diam.

| Total yang dipakai aplikasi Claude | CPU | GPU |
| --- | --- | --- |
| Tema mati, lagi nganggur | 2,8% | 0,3% |
| Tema nyala, lagi nganggur | 2,2% | 0,5% |
| Tema nyala, Claude bekerja | 11% | 34 sampai 45% |
| Tema nyala, Claude bekerja, mode hemat daya | 6 sampai 12% | 3 sampai 6% |

Ngukurnya di satu laptop Windows, Core i7-1165G7 dengan grafis Iris Xe, cuma beberapa kali dan sebentar-sebentar. Angkanya itu total aplikasi Claude, bukan temanya doang. Di tempat kalian bisa beda.

Di Windows, latarnya juga diam kalau mode dayanya **Best power efficiency** atau battery saver-nya nyala. Charger dicolok atau dicabut waktu Claude lagi bekerja? Dia menyesuaikan sendiri dalam sekitar sepuluh detik. Maskotnya tetap bergerak, kok.

## Privasi dan biaya

Mod ini nggak nyambung ke internet, dan nggak membaca atau menyimpan chat kalian. Yang disimpan di komputer kalian cuma tiga: tema, mode warna, dan posisi maskot. Di Windows, dia ngecek setelan daya tiap lima detik selama Claude bekerja. Ganti tema juga nggak memanggil model.

## Kekurangannya

- Dibuat buat Claude desktop dan baru dicoba di Windows. macOS, Linux, dan HP belum dites.
- Latar yang diam di mode hemat daya udah dites di laptop beneran. Pengecekan battery saver baru lolos uji otomatis.
- Pasang lewat marketplace udah gue coba pakai `claude plugin install` di Windows, dan jalan. Yang lewat tombol di aplikasi desktop belum gue coba. Gue sendiri pakai yang folder skills.
- Di dua mode warna campuran, ada teks kecil bawaan aplikasi yang nempel langsung di gambar, jadi bisa agak susah dibaca.
- Kalau jendelanya pendek atau sempit banget, maskotnya sembunyi.
- Di beberapa kartu grafis, aplikasinya bisa aja milih nampilin gambar diam.

## FAQ

<details>
<summary>Udah dipasang, tapi kok nggak berubah?</summary>

Tutup Claude sampai benar-benar keluar, terus buka lagi. Tema dipasang waktu sesi dimulai, jadi sesi yang udah kebuka duluan masih pakai tampilan lama. Kalau masih polos juga, ketik `/start-theme 0`.

</details>

<details>
<summary>Gambarnya muncul, tapi nggak bergerak</summary>

Latarnya memang diam sampai Claude mulai bekerja, jadi coba kirim pesan dulu. Nomor 11 memang selalu diam, ya. Di Windows, cek juga mode dayanya bukan **Best power efficiency** dan battery saver-nya mati.

Masih diam? Bisa jadi lagi ditahan sama aplikasinya. Kalau Claude ditutup waktu latarnya lagi bergerak, kadang dikira kartu grafisnya crash, terus geraknya ditahan 5 menit. Tunggu 5 menit, habis itu buka lagi sesinya.

</details>

<details>
<summary>Maskotnya bisa disembunyiin nggak?</summary>

Belum ada tombolnya. Geser aja ke tempat yang nggak ganggu, nanti dia diam di situ.

</details>

<details>
<summary>Cara menjalankan perintah Git gimana? Belum pernah buka PowerShell</summary>

1. Pencet tombol Windows, ketik `powershell`, terus Enter. Nanti kebuka jendela yang isinya tulisan.
2. Ketik `git --version`, terus Enter. Kalau keluar angka versi, lanjut. Kalau error, pasang Git dulu dari [git-scm.com](https://git-scm.com), terus buka ulang PowerShell-nya.
3. Salin baris `git clone` dari bagian Cara pasang, klik kanan di jendela PowerShell buat menempel, terus Enter.
4. Restart Claude.

</details>

<details>
<summary>Cara memperbarui atau menghapusnya?</summary>

Kalau dulu masangnya pakai Git, perbarui pakai perintah ini, terus restart Claude:

```powershell
git -C "$HOME\.claude\skills\great-wave-papercraft" pull
```

Kalau cuma mau balik polos, ketik `/start-theme off` aja.

Kalau mau dibuang beneran dan dulu masangnya pakai Git, hapus folder `.claude\skills\great-wave-papercraft` di folder user kalian, terus restart Claude. Kalau masangnya lewat plugin, hapus dari daftar Plugins.

</details>

<details>
<summary>Bisa pakai gambar sendiri nggak?</summary>

Belum bisa. Tema Claude cuma menerima gambar vektor, foto nggak bisa. Makanya, tiap pemandangan di sini dipotong dan dijiplak jadi bentuk dulu. (Peer banget, wkwk.)

</details>

## Kredit

- Tema 0 dan 1 dari cetakan karya Katsushika Hokusai, tema 2 dari karya Utagawa Hiroshige. Gambarnya dari [koleksi Open Access The Met](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access). Di aplikasinya, nama pelukisnya ada di pojok ketiga tema itu.
- `hooks/make-colors.js` itu alat warna bawaan Claude Code yang memang disediakan buat disalin ke mod.

Ini proyek pribadi, bukan buatan Anthropic.

## Lisensi

[MIT](LICENSE)
