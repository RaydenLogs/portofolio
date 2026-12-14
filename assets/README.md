# Aset

Semua gambar dan video diletakkan di folder ini.
Jalur ditulis relatif dari `index.html`, contoh: `assets/projects/ngobrol.jpg`.

## Aturan nama file

- Huruf kecil semua.
- Kata dipisah tanda hubung (`-`). Tanpa spasi, garis bawah, atau karakter khusus.
- Nama diambil dari judul kartu: hapus emoji dan simbol, ubah ke huruf kecil, ganti spasi dengan `-`.
- Ekstensi huruf kecil: `.jpg`, `.webp`, `.png`, `.mp4`, `.webm`.
- GitHub Pages membedakan huruf besar dan kecil. `Ngobrol.JPG` tidak sama dengan `ngobrol.jpg`.

| Judul kartu                  | Nama file                      |
| ---------------------------- | ------------------------------ |
| NGOBROL 🔊                   | `ngobrol.jpg`                  |
| First Counter                | `first-counter.jpg`            |
| Template Postingan Instagram | `instagram-post-templates.jpg` |
| Karakter Low-Poly            | `low-poly-character.jpg`       |

## Folder

| Folder      | Isi                         | Nama file                | Format dan ukuran                                  |
| ----------- | --------------------------- | ------------------------ | -------------------------------------------------- |
| `banner/`   | media banner hero           | `banner.gif` / `banner.mp4` | GIF, JPG, PNG, WebP, atau MP4 H.264                 |
| `avatar/`   | foto profil                 | `avatar.jpg`             | rasio 1:1, minimal 600×600, maks 200 KB            |
| `projects/` | preview kartu Developer     | `<judul>.jpg`            | rasio 16:9, 1280×720, maks 300 KB                  |
| `models/`   | preview kartu Model 3D      | `<judul>.jpg`            | sama seperti `projects/`                           |
| `designs/`  | preview kartu Desain        | `<judul>.jpg`            | sama seperti `projects/`                           |
| `free/`     | preview kartu Gratis        | `<judul>.jpg`            | sama seperti `projects/`                           |

## Banner gambar atau video

- Ukuran sumber bebas, mis. 1920×1080. Media di-crop otomatis dari tengah mengikuti ukuran banner.
- Titik crop diubah lewat `--banner-pos` (lihat `instruksi.md`).
- Video gagal dimuat = banner menampilkan animasi rain.
- Kompres sebelum dipakai:

```
ffmpeg -i sumber.mp4 -an -vf "scale=1280:-2" -c:v libx264 -crf 28 -preset slow -movflags +faststart banner.mp4
```

## Video di kartu

- Ekstensi `.mp4` atau `.webm` pada `media` otomatis dipasang sebagai video (autoplay, loop, tanpa suara).
- Pakai video pendek, maks 3 MB. Untuk animasi, `.mp4` lebih kecil dari `.gif`.

## Memasang di kartu

Tulis jalur file di field `media` pada `src/js/data/content.js`.
File tidak ada atau gagal dimuat = kartu menampilkan placeholder.
