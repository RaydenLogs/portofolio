# Portfolio Rayden Logs / Rayden Viz

Portfolio bergaya terminal monokrom. Kode dipecah per modul, lalu dibundle jadi **satu file HTML** (`dist/portfolio.html`).

## Struktur

```
.
├─ index.html              template halaman (markup + penanda /*@css*/ dan /*@js*/)
├─ build.mjs               bundle src/ -> dist/portfolio.html (esbuild)
├─ scripts/gen-icons.mjs   ambil ikon dari simple-icons -> icons.generated.js
├─ assets/                 tempat media Anda: banner/ avatar/ projects/ designs/ posts/
└─ src/
   ├─ styles/              tokens, base, layout, header, components, hero, glass, effects, responsive
   └─ js/
      ├─ main.js           titik masuk, urutan inisialisasi
      ├─ config.js         EMAIL, RESUME_URL, TIMEZONE
      ├─ i18n.js           bahasa ID/EN ("Indonesia||English")
      ├─ lib/              dom.js, pointer.js
      ├─ data/             content.js (teks), skills.js, socials.js, ikon
      ├─ ui/               icons.js, render.js
      └─ features/         theme, background, cursor, palette, banner, quotes, contact, resume, clock
```

## Perintah

```
npm install
npm run icons       # buat ulang icons.generated.js (opsional)
npm run build       # dist/portfolio.html (minify)
npm run build:dev   # tanpa minify
```

## Cara mengubah

- **Teks dan proyek**: `src/js/data/content.js`. Teks tombol proyek bebas, mis. `[["Roblox","https://..."],["Link","..."]]`.
- **Software dan bahasa**: `src/js/data/skills.js`. Kunci ikon `""` = wadah kosong, `"t:Ps"` = monogram, atau data URI gambar.
- **Sosmed hero**: `src/js/data/socials.js` (grid 2×3, isi `href`). Ikon Trakteer masih cangkir sementara (`icons.custom.js`).
- **Email dan resume**: `src/js/config.js`.
- **Gambar/video**: ganti `<figure class="slot">` di `index.html`/`render.js` dengan `<img>` atau `<video autoplay muted loop playsinline>`. Untuk halaman terbit satu file, gunakan data URI; untuk hosting biasa, taruh file di `assets/` dan rujuk relatif.

## Deploy ke GitHub Pages

Alamat live: `https://USERNAME.github.io/NAMA-REPO/` (atau `https://USERNAME.github.io/` jika repo bernama `USERNAME.github.io`).

### Cara A — otomatis (disarankan)

Setiap `git push` ke `main`, GitHub membangun dan menerbitkan ulang lewat `.github/workflows/deploy.yml`.

1. Buat repo kosong di GitHub (mis. `portfolio`).
2. Di folder project:
   ```
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/portfolio.git
   git push -u origin main
   ```
3. Di GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Buka tab **Actions**, tunggu workflow hijau. Alamat situs tampil di Settings → Pages.

### Cara B — tanpa Node/Actions

1. `npm run build` (atau pakai `dist/index.html` yang sudah ada di zip).
2. Buat repo, upload isi folder `dist/` (`index.html` dan `assets/`) ke root repo.
3. **Settings → Pages → Source: Deploy from a branch → main / (root)**.

### Setelah live

- Isi `GITHUB_URL`, `TRAKTEER_URL`, `RESUME_URL`, dan `href` sosmed, lalu push ulang.
- Gambar: simpan di `assets/` lalu pakai jalur relatif, mis. `<img src="assets/avatar/foto.jpg" alt="">`.
- Domain sendiri: Settings → Pages → Custom domain.
