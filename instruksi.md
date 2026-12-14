# Instruksi

Panduan mengubah isi portfolio. Semua perintah dijalankan dari folder project.

## 1. Menjalankan

```
npm install
npm run build
```

- Hasil build: `dist/index.html`. Buka langsung di browser.
- `npm run build:dev` membuat build tanpa minify.
- Setiap perubahan di `src/`, `index.html`, atau `assets/` perlu build ulang.

## 2. Lokasi file

| Yang diubah                              | File                          |
| ---------------------------------------- | ----------------------------- |
| Email, nomor WhatsApp, link GitHub, Trakteer, resume | `src/js/config.js` |
| Template pesan form kontak               | `src/js/data/templates.js`    |
| Jalur video banner dan foto profil       | `src/js/config.js`            |
| Kartu, teks, jejak, kutipan              | `src/js/data/content.js`      |
| Bahasa dan software                      | `src/js/data/skills.js`       |
| Sosmed                                   | `src/js/data/socials.js`      |
| Struktur section                         | `index.html`                  |
| Warna dan tema                           | `src/styles/tokens.css`       |
| Gambar dan video                         | `assets/`                     |

## 3. Teks dua bahasa

Teks ditulis `"Indonesia||English"`. Teks tanpa `||` dipakai apa adanya di kedua bahasa.

```js
desc: "Aplikasi kasir mobile.||Mobile POS app."
```

## 4. Aset

- Aturan nama dan ukuran: `assets/README.md`.
- Nama file huruf kecil, kata dipisah `-`, contoh `first-counter.jpg`.
- Jalur di kode selalu diawali `assets/`, contoh `assets/projects/first-counter.jpg`.

### Foto profil

1. Simpan sebagai `assets/avatar/avatar.jpg` (rasio 1:1).
2. Jalur diatur di `AVATAR_IMAGE` pada `config.js`.

Foto tampil di hero dan di header setelah halaman discroll.

### Banner gambar atau video

1. Simpan sebagai `assets/banner/banner.gif`, `banner.mp4`, atau format gambar lain yang didukung.
2. Jalur diatur di `BANNER_MEDIA` pada `config.js`.
3. Media di-crop otomatis dari tengah dan mengikuti ukuran banner saat layar berubah.
4. Geser titik crop lewat `--banner-pos` di `index.html`:

```html
<figure class="slot banner" id="banner" style="--banner-pos: 50% 30%">
```

Nilai pertama = horizontal, nilai kedua = vertikal (0% atas, 100% bawah).

5. Media gagal dimuat (file tidak ada, format tidak didukung, atau lebih dari 6 detik tanpa data) = banner menampilkan animasi rain.
6. Kosongkan `BANNER_MEDIA` untuk selalu memakai animasi rain.

Kompres video sebelum dipakai:

```
ffmpeg -i sumber.mp4 -an -vf "scale=1280:-2" -c:v libx264 -crf 28 -preset slow -movflags +faststart banner.mp4
```

## 5. Menambah kartu

Semua kartu ada di `src/js/data/content.js`. Tambahkan satu objek ke array section terkait, lalu build ulang.
Kartu baru otomatis muncul di akhir daftar.

### 5.1 Kartu Developer (`projects`)

Section "Yang Sudah Saya Bangun".

```js
{
  title: "Nama Proyek",
  desc: "Deskripsi singkat.||Short description.",
  tools: [["Dart", "dart"], ["Flutter", "flutter"]],
  file: "nama-proyek.app",
  links: [["GitHub", "https://github.com/user/repo"], ["Link", "https://contoh.com"]],
  media: "assets/projects/nama-proyek.jpg",
},
```

| Field   | Fungsi                                                                 |
| ------- | ---------------------------------------------------------------------- |
| `title` | Judul kartu.                                                           |
| `desc`  | Deskripsi.                                                             |
| `tools` | Tag bahasa atau software: `[nama, kunci ikon]`. Ikon `""` = wadah kosong. |
| `file`  | Teks di bilah judul kartu.                                             |
| `links` | Tombol: `[teks, url]`. Teks bebas dan jumlah tombol bebas.             |
| `media` | Gambar atau video preview. Kosong atau file tidak ada = placeholder.   |

### 5.2 Kartu Model 3D (`models3d`)

Format sama dengan 5.1. Gambar di `assets/models/`.

```js
{ title: "Nama Model", desc: "Deskripsi.||Description.", tools: [["Blender", "blender"]], file: "model.blend", links: [["Sketchfab", "https://..."]], media: "assets/models/nama-model.jpg" },
```

### 5.3 Kartu Desain (`designs`)

Seluruh kartu bisa diklik dan membuka `href`.

```js
{
  title: "Nama Desain",
  desc: "Deskripsi.||Description.",
  tools: [["Figma", "figma"]],
  href: "https://contoh.com/desain",
  media: "assets/designs/nama-desain.jpg",
},
```

### 5.4 Kartu Gratis Digunakan Langsung (`freebies`)

Format sama dengan 5.1. Kartu otomatis mendapat lencana GRATIS/FREE. Gambar di `assets/free/`.

```js
{ title: "Template Baru", desc: "Deskripsi.||Description.", tools: [["Figma", "figma"]], file: "template.fig", links: [["Pakai||Use", "https://..."], ["Download", "https://..."]], media: "assets/free/template-baru.jpg" },
```

### 5.5 Kartu Jejak (`jobs`)

Kartu yang bisa dibuka. Section "Tempat Saya Belajar & Bekerja".

```js
{
  role: "Posisi||Role",
  place: "Nama Tempat",
  period: "2026 – sekarang||2026 – present",
  points: ["Poin pekerjaan.||Work point."],
  tags: ["Luau", "GUI"],
},
```

### 5.6 Tab "Hal yang Saya Suka" (`loves`)

Satu tab = satu pasangan `[judul, [isi]]`.

```js
["Judul Tab||Tab title", ["Isi pertama||First item", "Isi kedua||Second item"]],
```

### 5.7 Kutipan (`quotes`)

Satu kutipan = dua baris. Baris pertama redup, baris kedua tebal.

```js
["Baris pertama.||First line.", "Baris kedua.||Second line."],
```

### 5.8 Software dan bahasa (`skills.js`)

Satu item = `[nama, kunci ikon]`. Tambahkan ke array yang sesuai:

- `languages`: bahasa pemrograman.
- `software`: software dan framework.
- `design`: Creative Software.

```js
["Laravel", "laravel"],
```

Kunci ikon:

| Nilai          | Hasil                                                                  |
| -------------- | ---------------------------------------------------------------------- |
| kunci terdaftar | Ikon dari library. Daftar: `MAP` di `scripts/gen-icons.mjs`.          |
| `""`           | Wadah kosong.                                                          |
| `"t:Xx"`       | Monogram dengan huruf `Xx`, mis. `"t:Ps"`.                             |
| data URI       | Gambar sendiri, mis. `"data:image/svg+xml,..."`.                       |

Menambah ikon dari library:

1. Cari slug ikon di https://simpleicons.org.
2. Tambahkan ke `MAP` di `scripts/gen-icons.mjs`, mis. `laravel: "laravel"`.
3. Jalankan `npm run icons`, lalu `npm run build`.

### 5.9 Sosmed hero

Isi `href` di `src/js/data/socials.js` (`heroSocials`). Tombol dengan `href` kosong atau `"#"` tidak ditampilkan. Semua kosong = grid hilang.

```js
{ name: "Twitch", icon: "twitch", href: "https://twitch.tv/user" },
```

Ikon baru ditambahkan lewat langkah di 5.8.

### 5.10 Kontak dan WhatsApp

Nomor WhatsApp diisi di `src/js/config.js`:

```js
export const WHATSAPP_NUMBER = "6281234567890";
```

Format internasional tanpa `+`, spasi, atau tanda hubung.

- **Terhubung**: baris WhatsApp otomatis memakai nomor yang sama.
- **Toggle Email/WhatsApp** di form kontak memilih tujuan kirim. Pilihan terakhir tersimpan di browser.
- **Tombol Kirim** membuka aplikasi email atau WhatsApp dengan pesan yang sudah terisi. Nama dan pesan wajib diisi.
- **Pratinjau** di bawah form menampilkan teks persis seperti yang akan dikirim.

Template teks ada di `src/js/data/templates.js`:

```js
waText: "Halo Rayden, saya {name}.\n\n{message}||Hello Rayden, I’m {name}.\n\n{message}",
```

| Penanda     | Diganti dengan                |
| ----------- | ----------------------------- |
| `{name}`    | nama yang diketik pengirim    |
| `{message}` | pesan yang diketik pengirim   |

`emailSubject` untuk subjek email, `emailBody` untuk isi email, `waText` untuk teks WhatsApp. `\n` = baris baru.

Efek riak kecil dipasang dengan atribut `data-ripple` pada elemen mana pun:

```html
<button data-ripple>Tombol</button>
```

## 6. Menambah section kartu baru

Contoh: section "Sertifikat" dengan format kartu seperti `projects`.

1. Tambah data di `content.js`:

```js
export const certificates = [
  { title: "Nama Sertifikat", desc: "Deskripsi.", tools: [], file: "sertifikat.pdf", links: [["Lihat", "https://..."]], media: "assets/certificates/nama-sertifikat.jpg" },
];
```

2. Tambah section di `index.html`, sebelum `<section id="kontak">`:

```html
<section id="sertifikat">
  <h2 data-t="Sertifikat||Certificates"></h2>
  <div class="grid" id="certs"></div>
</section>
```

3. Render di `src/js/ui/render.js`:

```js
import { certificates } from "../data/content.js"; // tambahkan ke import yang ada
...
$("#certs").innerHTML = certificates.map((p) => workCard(p)).join("");
```

4. Daftarkan di menu Section, `src/js/features/palette.js`:

```js
["Sertifikat||Certificates", "#sertifikat", go("#sertifikat")],
```

5. Buat folder `assets/certificates/` dan jalankan `npm run build`.

Bentuk kartu yang bisa dipakai di `render.js`:

- `workCard(p)`: kartu dengan bilah judul dan tombol (seperti `projects`).
- `workCard(p, true)`: sama, dengan lencana GRATIS.
- `linkCard(p, toolTags(p.tools))`: kartu yang bisa diklik dengan tag ikon (seperti `designs`).
- `linkCard(p, tags(p.tags))`: kartu yang bisa diklik dengan tag teks (field `tags` berisi array teks).

## 7. Publikasi

Lihat bagian "Deploy ke GitHub Pages" di `README.md`. Ringkasnya:

```
git add .
git commit -m "update"
git push
```

Situs diperbarui otomatis setelah workflow di tab Actions selesai.

## 8. Pemecahan masalah

| Gejala                                | Penyebab dan solusi                                                                     |
| ------------------------------------- | --------------------------------------------------------------------------------------- |
| Gambar kartu tidak tampil             | Nama atau jalur tidak sama persis (huruf besar/kecil). Cek `media` dan nama file.       |
| Banner menampilkan animasi rain       | Media tidak ditemukan atau formatnya tidak didukung. Atur `BANNER_MEDIA` ke GIF atau MP4 yang tersedia. |
| Perubahan tidak muncul                | Jalankan `npm run build` lagi, lalu muat ulang halaman.                                 |
| Kirim di mode WhatsApp tidak membuka chat | `WHATSAPP_NUMBER` kosong atau terlalu pendek. Isi nomor lengkap di `config.js`.    |
| Tombol sosmed hero tidak tampil       | `href` masih kosong atau `"#"`. Isi dengan link lengkap.                                |
| Ikon berupa kotak putus-putus         | Kunci ikon `""` atau belum ada di `MAP`. Lihat 5.8.                                     |
