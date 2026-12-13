# Portfolio Rayden Logs / Rayden Viz

Portfolio bergaya terminal monokrom. Kode dipecah per modul, lalu dibundle menjadi satu file HTML.

Panduan mengubah isi, menambah kartu, dan memasang aset: [instruksi.md](instruksi.md).
Aturan nama file aset: [assets/README.md](assets/README.md).

## Struktur

```
.
├─ index.html              template halaman (penanda /*@css*/ dan /*@js*/ diisi saat build)
├─ build.mjs               bundle src/ menjadi dist/index.html (esbuild)
├─ instruksi.md            panduan penggunaan
├─ assets/                 gambar dan video (banner, avatar, projects, models, designs, free)
├─ scripts/
│  ├─ gen-icons.mjs        membuat icons.generated.js dari simple-icons
│  └─ source/              sumber gambar ikon raster
└─ src/
   ├─ styles/              tokens, base, layout, header, components, hero, glass, effects, responsive
   └─ js/
      ├─ main.js           titik masuk dan urutan inisialisasi
      ├─ config.js         email, link, nomor WhatsApp, jalur banner dan foto profil
      ├─ i18n.js           bahasa ID/EN
      ├─ lib/              dom, pointer, links
      ├─ data/             content, skills, socials, templates, ikon
      ├─ ui/               icons, render
      └─ features/         theme, background, cursor, palette, banner, banner-media, rain,
                           avatar, quotes, contact, ripple, header, clock
```
## Perintah

```
npm install
npm run icons       # buat ulang icons.generated.js (opsional)
npm run build       # dist/index.html (minify)
npm run build:dev   # tanpa minify
```

## Deploy ke GitHub Pages

Alamat live: `https://USERNAME.github.io/NAMA-REPO/`. Untuk repo bernama `USERNAME.github.io`, alamatnya `https://USERNAME.github.io/`.

### Cara A: otomatis

Setiap push ke `main` membangun dan menerbitkan ulang lewat `.github/workflows/deploy.yml`.

1. Buat repo kosong di GitHub.
2. Di folder project:

```
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

3. Di GitHub: Settings → Pages → Source: GitHub Actions.
4. Tunggu workflow di tab Actions selesai.

### Cara B: tanpa Node

1. Jalankan `npm run build`.
2. Upload isi folder `dist/` (`index.html` dan `assets/`) ke root repo.
3. Settings → Pages → Deploy from a branch → main / (root).
