/*
 * Konten halaman Resume, Lisensi, Privasi, dan Ketentuan Layanan.
 * Format dua bahasa: "Indonesia||English". Teks tanpa "||" dipakai apa adanya.
 * Anda bebas mengubah teks di file ini sesuai kebutuhan kerja sama.
 */
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, TIMEZONE } from "../config.js";
import { jobs, projects, models3d, designs, freebies } from "./content.js";
import { languages, software, design } from "./skills.js";

export const pageTitles = {
  resume: "Resume | Rayden Logs||Resume | Rayden Logs",
  license: "Lisensi | Rayden Logs||License | Rayden Logs",
  privacy: "Kebijakan Privasi | Rayden Logs||Privacy Policy | Rayden Logs",
  terms: "Ketentuan Layanan | Rayden Logs||Terms of Service | Rayden Logs",
  projects: "Semua Proyek | Rayden Logs||All Projects | Rayden Logs",
  models: "Semua Model 3D | Rayden Logs||All 3D Models | Rayden Logs",
  designs: "Semua Desain | Rayden Logs||All Designs | Rayden Logs",
  freebies: "Item Gratis | Rayden Logs||Free Items | Rayden Logs",
};

// Halaman daftar semua kartu per kategori. Urutan tab mengikuti categoryOrder.
export const categoryOrder = ["projects", "models", "designs", "freebies"];

export const categoryPages = {
  projects: {
    label: "Proyek||Projects",
    crumb: "Semua Proyek||All Projects",
    title: "Semua Proyek||All Projects",
    lead: "Semua proyek yang saya bangun sebagai developer, dari game sampai aplikasi dan website.||All the projects I’ve built as a developer, from games to apps and websites.",
    items: projects,
    card: "work",
    anchor: "proyek",
  },
  models: {
    label: "Model 3D||3D Models",
    crumb: "Semua Model 3D||All 3D Models",
    title: "Semua Model 3D||All 3D Models",
    lead: "Semua model 3D yang saya buat di Blender.||All the 3D models I’ve made in Blender.",
    items: models3d,
    card: "work",
    anchor: "model3d",
  },
  designs: {
    label: "Desain||Designs",
    crumb: "Semua Desain||All Designs",
    title: "Semua Desain||All Designs",
    lead: "Semua karya desain grafis dan UI/UX yang saya buat sebagai Rayden Viz.||All the graphic design and UI/UX work I’ve made as Rayden Viz.",
    items: designs,
    card: "design",
    layout: "posts",
    anchor: "desain",
  },
  freebies: {
    label: "Gratis||Free",
    crumb: "Item Gratis||Free Items",
    title: "Item Gratis||Free Items",
    lead: "Proyek dan template gratis yang bisa langsung Anda gunakan.||Free projects and templates you can use right away.",
    items: freebies,
    card: "work",
    free: true,
    anchor: "gratis",
  },
};

export const resumePage = {
  crumb: "Resume||Resume",
  title: "Resume||Resume",
  lead: "Salinan digital ringkas latar belakang saya sebagai Developer dan Desainer Grafis. Anda dapat meninjaunya langsung atau menyimpannya sebagai PDF lewat tombol cetak.||A digital summary of my background as a Developer and Graphic Designer. You can review it below or save a PDF copy using the print button.",
  fileLabel: "muh-rayhan-s-resume",
  printBtn: "Cetak / Simpan PDF||Print / Save PDF",
  openPdfBtn: "Buka PDF||Open PDF",
  downloadPdfBtn: "Unduh PDF||Download PDF",
  summaryTitle: "Ringkasan||Summary",
  summary: "Mahasiswa Informatika di Universitas Sulawesi Barat yang membangun game dan sistem di Roblox Studio (Luau), aplikasi mobile dengan Flutter/Dart, website dengan HTML/CSS/JavaScript/PHP, serta desain grafis, UI/UX di Figma, dan model 3D di Blender.||Informatics student at Universitas Sulawesi Barat building games and systems in Roblox Studio (Luau), mobile apps with Flutter/Dart, websites with HTML/CSS/JavaScript/PHP, along with graphic design, UI/UX in Figma, and 3D models in Blender.",
  skillsTitle: "Keahlian Teknis & Kreatif||Technical & Creative Skills",
  skillGroups: [
    { label: "Bahasa Pemrograman||Languages", items: languages.map((x) => x[0]) },
    { label: "Software & Framework||Software & Frameworks", items: software.map((x) => x[0]) },
    { label: "Desain & Kreatif||Design & Creative", items: design.map((x) => x[0]) },
  ],
  experienceTitle: "Pengalaman & Pendidikan||Experience & Education",
  jobs,
  projectsTitle: "Proyek Pilihan||Selected Projects",
  projects,
  contactLine: {
    name: "Muh Rayhan S",
    aliases: "Rayden Logs (Developer) · Rayden Viz (Graphic Designer)",
    location: "Majene, Sulawesi Barat, Indonesia||Majene, West Sulawesi, Indonesia",
    email: EMAIL,
    website: "https://raydenviz.my.id",
    github: GITHUB_URL,
    instagram: INSTAGRAM_URL,
    timezone: TIMEZONE,
  },
};

const UPDATED = "Terakhir diperbarui: 14 Desember 2026||Last updated: December 14, 2026";

/*
 * Struktur halaman dokumen:
 * lead = pengantar, glance = ringkasan singkat (judul + teks),
 * sections = bagian bernomor otomatis. Opsi bagian: paragraphs, bullets, mit (blok teks lisensi).
 */
export const licensePage = {
  crumb: "Lisensi||License",
  title: "Lisensi||License",
  lead: "Lisensi MIT berlaku untuk kode sumber terbuka yang saya rilis di {github}, serta proyek yang ditandai gratis atau open source di situs ini. Jika sebuah repository menyertakan berkas {licenseChip} sendiri, berkas itulah yang berlaku lebih dulu.||The MIT License applies to the open-source code I publish at {github} and to projects marked as free or open source on this site. If a repository ships its own {licenseChip} file, that file takes priority.",
  glance: [
    { title: "Kode sumber||Source code", text: "Berlisensi MIT: bebas dipakai, diubah, dan disebarkan selama pemberitahuan hak cipta disertakan.||MIT-licensed: free to use, modify, and distribute as long as the copyright notice is included." },
    { title: "Karya visual||Visual work", text: "Desain, ilustrasi, model 3D, dan aset serupa tidak berlisensi MIT. Pemakaian ulang atau komersial perlu izin tertulis.||Designs, illustrations, 3D models, and similar assets are not MIT-licensed. Reuse or commercial use needs written permission." },
    { title: "File mentah||Source files", text: "File yang dapat diedit tidak otomatis ikut diserahkan, kecuali disepakati tertulis sejak awal.||Editable files are not included by default unless agreed in writing upfront." },
  ],
  mit: {
    file: "LICENSE",
    copyright: "Copyright (c) 2026 Muh Rayhan S (Rayden Logs)",
    paragraphs: [
      "Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the \"Software\"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:",
      "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.",
      "THE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.",
    ],
  },
  sections: [
    {
      heading: "Kode sumber terbuka (Lisensi MIT)||Open-source code (MIT License)",
      paragraphs: [
        "Naskah di bawah ini adalah teks resmi Lisensi MIT, ditulis dalam bahasa Inggris sesuai aslinya.||The text below is the official MIT License, reproduced in its original English.",
      ],
      mit: true,
    },
    {
      heading: "Karya desain, aset 3D, dan proyek klien (di luar MIT)||Design work, 3D assets, and client projects (outside MIT)",
      bullets: [
        "Desain grafis, ilustrasi, UI/UX, model 3D, map Roblox, video, dan aset visual lain di bawah nama Rayden Viz atau Rayden Logs tidak dirilis dengan Lisensi MIT, kecuali dinyatakan tertulis.||Graphic designs, illustrations, UI/UX, 3D models, Roblox maps, videos, and other visual assets under the Rayden Viz or Rayden Logs name are not released under the MIT License unless stated in writing.",
        "Anda tidak diperkenankan mengunggah ulang, mengklaim sebagai karya sendiri, menjual kembali, atau memakai aset portofolio maupun karya komisi untuk keperluan komersial tanpa izin tertulis atau tanpa pelunasan sesuai kesepakatan kerja.||You may not re-upload, claim as your own, resell, or use portfolio assets or commissioned work commercially without written permission or full payment under the agreed contract.",
        "File mentah atau file yang dapat diedit (seperti .fig, .cdr, .psd, .blend, .rbxl, dan repository privat) tetap menjadi milik pencipta dan tidak otomatis diserahkan bersama hasil akhir, kecuali disepakati tertulis sejak awal.||Source or editable files (such as .fig, .cdr, .psd, .blend, .rbxl, and private repositories) remain the creator's property and are not included with final deliverables unless agreed in writing upfront.",
      ],
    },
    {
      heading: "Dokumen terkait||Related documents",
      paragraphs: [
        "Halaman ini hanya mengatur lisensi kode sumber dan karya visual. Penggunaan situs serta aturan kerja sama proyek diatur dalam {terms} dan {privacy}.||This page covers only the licensing of source code and visual work. Use of this site and project terms are covered by the {terms} and the {privacy}.",
      ],
    },
  ],
};

export const privacyPage = {
  crumb: "Privasi||Privacy",
  title: "Kebijakan Privasi||Privacy Policy",
  updated: UPDATED,
  lead: "Kebijakan ini berlaku untuk raydenviz.my.id, halaman-halaman di dalamnya, dan proyek publik di {github} yang menautkan ke halaman ini. Jika sebuah proyek memiliki kebijakan privasi sendiri, kebijakan itulah yang berlaku.||This policy applies to raydenviz.my.id, its subpages, and public repositories at {github} that link here. If a project has its own privacy policy, that policy applies instead.",
  glance: [
    { title: "Tanpa akun dan pelacak iklan||No accounts or ad trackers", text: "Situs ini tidak punya sistem akun, pelacak iklan, maupun basis data pengunjung.||This site has no accounts, ad trackers, or visitor database." },
    { title: "Data tidak dijual||Data is never sold", text: "Saya tidak menjual, menyewakan, atau memperdagangkan data pribadi siapa pun.||I do not sell, rent, or trade anyone's personal data." },
    { title: "Formulir diproses di browser||Form stays in your browser", text: "Isi formulir kontak hanya disusun di browser untuk membuka aplikasi email atau WhatsApp Anda.||Contact form content is only composed in your browser to open your email or WhatsApp app." },
  ],
  sections: [
    {
      heading: "Pengelola situs||Who runs this site",
      paragraphs: [
        "Situs ini dikelola secara perorangan oleh Muh Rayhan S, dikenal sebagai Rayden Logs untuk pengembangan perangkat lunak dan Rayden Viz untuk desain grafis. Situs ini tidak dikelola oleh perusahaan atau badan hukum.||This site is run by an individual, Muh Rayhan S, known as Rayden Logs for software development and Rayden Viz for graphic design. It is not operated by a company or legal entity.",
      ],
    },
    {
      heading: "Data yang dikumpulkan||Data I collect",
      paragraphs: [
        "Situs portofolio ini tidak memiliki sistem akun, pelacak iklan, maupun basis data pengunjung. Saya tidak menjual, menyewakan, atau memperdagangkan data pribadi siapa pun.||This portfolio has no user accounts, advertising trackers, or visitor database. I do not sell, rent, or trade anyone's personal data.",
        "Agar tampilan sesuai preferensi Anda, browser menyimpan tiga pengaturan di localStorage perangkat Anda: tema gelap/terang (th), bahasa (lg), dan mode formulir kontak (cm). Pengaturan ini hanya tersimpan di perangkat Anda.||To remember your display preferences, your browser stores three settings in your device's localStorage: theme (th), language (lg), and contact form mode (cm). These settings stay on your device.",
        "Saat Anda mengisi formulir di bagian Kontak lalu menekan Kirim, nama dan pesan Anda hanya disusun di browser untuk membuka aplikasi email atau WhatsApp. Server milik saya tidak menyimpan salinan formulir tersebut.||When you fill out the Contact form and press Send, your name and message are only composed in your browser to open your email or WhatsApp app. No copy of the form is stored on any server I run.",
      ],
    },
    {
      heading: "Layanan pihak ketiga||Third-party services",
      paragraphs: [
        "Situs statis ini di-host di GitHub Pages dan memuat font dari Google Fonts. Kedua penyedia tersebut dapat mencatat log teknis standar, seperti alamat IP, jenis browser, dan waktu akses, sesuai kebijakan privasi masing-masing.||This static site is hosted on GitHub Pages and loads fonts from Google Fonts. Both providers may keep standard technical logs, such as IP addresses, browser type, and access times, in line with their own privacy policies.",
        "Tautan ke platform lain, seperti GitHub, Instagram, Threads, Discord, Trakteer, Roblox, Mediafire, Carrd, atau WhatsApp, tunduk pada ketentuan dan kebijakan privasi platform tujuan.||Links to other platforms, such as GitHub, Instagram, Threads, Discord, Trakteer, Roblox, Mediafire, Carrd, or WhatsApp, are governed by each platform's own terms and privacy policy.",
      ],
    },
    {
      heading: "Kerahasiaan materi klien||Client confidentiality",
      paragraphs: [
        "Brief, aset mentah, kredensial uji coba, dan dokumen yang Anda kirim selama diskusi atau pengerjaan proyek hanya saya gunakan untuk menyelesaikan proyek yang disepakati.||Briefs, raw assets, test credentials, and documents you share during discussions or active project work are used only to complete the agreed project.",
        "Saya tidak membagikan materi klien kepada pihak lain di luar kebutuhan teknis proyek. Meski demikian, saya berhak menampilkan hasil akhir di portofolio, kecuali kedua pihak menyepakati perjanjian kerahasiaan (NDA) tertulis sebelum pekerjaan dimulai.||I do not share client materials beyond what the project technically requires. However, I may showcase finished work in my portfolio unless both parties agree to a written non-disclosure agreement (NDA) before work begins.",
      ],
    },
    {
      heading: "Tanggung jawab Anda||Your responsibilities",
      paragraphs: [
        "Baca kebijakan privasi layanan pihak ketiga yang dipakai dalam proyek sebelum Anda membuat akun atau mengunggah data. Jangan mengirim kata sandi utama, kunci API produksi, atau informasi pembayaran yang sensitif melalui formulir publik atau pesan singkat tanpa proses pengamanan yang disepakati.||Review the privacy policy of any third-party service used in a project before creating an account or uploading data. Do not send primary passwords, production API keys, or sensitive payment information through public forms or unencrypted chat without an agreed security process.",
      ],
    },
    {
      heading: "Perubahan kebijakan||Changes to this policy",
      paragraphs: [
        "Kebijakan ini dapat diperbarui sewaktu-waktu tanpa pemberitahuan terpisah. Tanggal pembaruan terakhir tertera di bagian atas halaman. Dengan tetap menggunakan situs setelah perubahan berlaku, Anda dianggap menyetujui pembaruan tersebut.||This policy may be updated at any time without separate notice. The latest update date appears at the top of this page, and continuing to use the site after a change means you accept it.",
      ],
    },
    {
      heading: "Kontak||Contact",
      paragraphs: [
        "Untuk pertanyaan tentang privasi atau permintaan penghapusan catatan komunikasi proyek, hubungi saya melalui:||For privacy questions, or to request removal of project communication records, contact me via:",
      ],
      bullets: [
        "Email langsung ke {email}||Email me directly at {email}",
        "Isu pada repository terkait di {github}||Open an issue on the relevant repository at {github}",
      ],
    },
  ],
};

export const termsPage = {
  crumb: "Ketentuan||Terms",
  title: "Ketentuan Layanan||Terms of Service",
  updated: UPDATED,
  lead: "Ketentuan ini berlaku untuk raydenviz.my.id dan proyek publik di {github} yang menautkan ke halaman ini. Ketentuan ini juga menjadi dasar kesepakatan kerja jasa Developer dan Desainer Grafis selama belum ada kontrak tertulis tersendiri.||These terms apply to raydenviz.my.id and to public projects at {github} that link here. They also set the baseline for Developer and Graphic Design engagements until a separate written agreement is signed.",
  glance: [
    { title: "DP di awal||Deposit first", text: "Pengerjaan dimulai setelah ruang lingkup disepakati tertulis dan DP diterima.||Work starts once the scope is agreed in writing and the deposit is received." },
    { title: "Revisi sesuai kesepakatan||Revisions as agreed", text: "Revisi minor mengikuti kesepakatan awal; perubahan besar atau permintaan di luar lingkup dikenai biaya tambahan.||Minor revisions follow the initial agreement; major changes or out-of-scope requests are billed extra." },
    { title: "Hak pakai setelah lunas||Rights after full payment", text: "Hasil akhir diserahkan dan hak pakai diberikan setelah pelunasan penuh.||Final files are delivered and usage rights granted after full payment." },
  ],
  sections: [
    {
      heading: "Penerimaan ketentuan||Acceptance of terms",
      paragraphs: [
        "Dengan mengakses situs ini, menggunakan proyek publik saya, atau memesan jasa saya, Anda menyetujui ketentuan di halaman ini. Jika kedua pihak menandatangani perjanjian kerja tertulis, ketentuan dalam perjanjian itu diutamakan untuk hal-hal yang diaturnya.||By accessing this site, using my public projects, or engaging my services, you agree to these terms. If both parties sign a separate written contract, that contract takes precedence on any conflicting points.",
      ],
    },
    {
      heading: "Ruang lingkup kerja dan diskusi awal||Project scope and early discussions",
      paragraphs: [
        "Obrolan awal, konsultasi singkat, dan estimasi harga belum mengikat jadwal maupun mewajibkan saya memulai pekerjaan. Proyek dianggap aktif setelah ruang lingkup (daftar fitur, jumlah atau ukuran desain, tenggat, dan biaya) disepakati tertulis lewat email atau chat resmi, dan uang muka sudah diterima.||Initial chats, brief consultations, and price estimates do not reserve my schedule or oblige me to start work. A project becomes active once its scope (features, number or sizes of deliverables, timeline, and fee) is agreed in writing by email or official chat and the deposit is received.",
        "Permintaan di luar kesepakatan awal, seperti fitur baru, halaman tambahan, variasi ukuran desain, atau perubahan konsep, tidak termasuk dalam biaya awal. Permintaan tersebut dihitung sebagai pekerjaan tambahan, dan biaya serta tenggatnya disepakati ulang sebelum dikerjakan.||Requests outside the initial agreement, such as new features, extra pages, additional design formats, or concept changes, are not covered by the original fee. They are quoted as additional work, and the cost and timeline are agreed again before work proceeds.",
      ],
    },
    {
      heading: "Pembayaran, uang muka (DP), dan pembatalan||Payment, deposits, and cancellation",
      paragraphs: [
        "Setiap proyek berbayar atau komisi memerlukan uang muka (DP) sesuai kesepakatan sebelum sketsa, desain awal, atau kode mulai dibuat. Tanpa DP, saya tidak wajib menyediakan slot kerja maupun memulai pengerjaan.||Every paid project or commission requires an agreed deposit before sketching, draft designs, or coding begin. Without a deposit, I am not obliged to reserve time or start production.",
        "DP mengamankan slot kerja dan menutup biaya riset awal, sehingga tidak dapat dikembalikan jika klien membatalkan setelah pengerjaan dimulai. Jika klien membatalkan di tengah proyek, total pembayaran minimal harus mencakup porsi pekerjaan yang sudah selesai.||The deposit reserves production time and covers initial research, so it is non-refundable if the client cancels after work has started. If the client cancels mid-project, payments made must at least cover the portion of work already completed.",
        "File akhir beresolusi penuh, build aplikasi siap pakai, akses deploy, dan kode sumber produksi baru diserahkan setelah pelunasan 100% diterima. Sebelum itu, pratinjau diberikan berupa tangkapan layar, video demo, tautan uji terbatas, atau file ber-watermark.||Full-resolution final files, production-ready app builds, deployment access, and production source code are delivered only after 100% payment is received. Until then, previews are shared as screenshots, demo videos, restricted staging links, or watermarked files.",
      ],
    },
    {
      heading: "Revisi dan umpan balik klien||Revisions and client feedback",
      paragraphs: [
        "Jumlah revisi minor ditetapkan dalam kesepakatan awal tiap proyek. Revisi minor mencakup penyesuaian kecil, seperti perbaikan teks, warna, tata letak ringan, atau bug pada fitur yang sudah disepakati, dan tidak mencakup pembuatan konsep baru dari nol.||The number of minor revision rounds is set in each project's initial agreement. Minor revisions cover small adjustments, such as copy edits, color tweaks, light layout changes, or bug fixes within the agreed scope, not creating a new concept from scratch.",
        "Jika klien sudah menyetujui suatu tahap (misalnya wireframe, sketsa, atau arah utama) lalu meminta perubahan arah yang besar, perubahan itu dihitung sebagai revisi mayor dengan biaya tambahan.||If the client approves a milestone (such as wireframes, sketches, or the main direction) and later requests a major change in direction, it is billed as a major revision.",
        "Keterlambatan materi atau umpan balik dari klien menggeser tanggal selesai secara proporsional. Jika klien tidak merespons lebih dari 14 hari kalender sejak draf atau permintaan konfirmasi terakhir dikirim, tanpa pemberitahuan, proyek dapat dinyatakan selesai pada tahap terakhir atau dijeda tanpa pengembalian DP. Kelanjutannya mengikuti ketersediaan jadwal baru.||Delays in client materials or feedback shift the delivery date proportionally. If a client does not respond for more than 14 calendar days after the latest draft or confirmation request, without notice, the project may be closed at its current stage or paused without a deposit refund. Resuming it depends on my new availability.",
      ],
    },
    {
      heading: "Hak cipta, kepemilikan, dan file mentah||Intellectual property and source files",
      paragraphs: [
        "Sebelum pembayaran lunas, seluruh hak cipta atas draf, desain, aset 3D, dan kode tetap menjadi milik saya (Muh Rayhan S). Draf atau pratinjau yang ditolak maupun belum dibayar tidak boleh digunakan, dipublikasikan, atau diserahkan kepada pihak lain untuk dilanjutkan.||Until payment is complete, all copyright in drafts, designs, 3D assets, and code remains with me (Muh Rayhan S). Rejected or unpaid drafts and previews may not be used, published, or handed to third parties to continue.",
        "Setelah pelunasan penuh, klien menerima hak pakai atas hasil akhir sesuai perjanjian (penggunaan pribadi atau komersial). File mentah atau file sumber yang dapat diedit (.fig, .cdr, .psd, .blend, .rbxl, atau kode sumber lengkap) hanya diserahkan jika disebutkan jelas dalam kesepakatan awal, dengan atau tanpa biaya tambahan sesuai kesepakatan.||After full payment, the client receives usage rights to the final deliverables as agreed (personal or commercial). Editable source files (.fig, .cdr, .psd, .blend, .rbxl, or full source code) are transferred only if explicitly included in the initial agreement, with or without an additional fee as agreed.",
        "Saya tetap berhak menampilkan karya yang sudah selesai di portofolio dan media sosial sebagai bukti kerja, kecuali kedua pihak menyepakati NDA tertulis sebelum proyek dimulai.||I may still showcase completed work in my portfolio and on social media as proof of work, unless a written NDA is agreed before the project starts.",
      ],
    },
    {
      heading: "Proyek open source dan batasan garansi||Open-source projects and warranty limits",
      paragraphs: [
        "Proyek publik di {github} dirilis di bawah {license}, kecuali berkas LICENSE pada repository terkait menyatakan lain. Demo yang dijalankan secara publik tetap tunduk pada ketentuan ini dan {privacy}.||Public projects at {github} are released under the {license} unless a repository's own LICENSE file says otherwise. Publicly hosted demos remain subject to these terms and the {privacy}.",
        "Proyek pribadi dan kode open source disediakan apa adanya (\"as is\"), tanpa jaminan uptime, dukungan jangka panjang, atau kesesuaian untuk kebutuhan tertentu. Untuk proyek klien, perbaikan bug teknis pada file yang saya serahkan ditangani selama masa garansi singkat yang disepakati setelah serah terima. Garansi ini tidak mencakup kerusakan akibat perubahan oleh pihak ketiga, pembaruan platform eksternal, atau permintaan fitur baru.||Personal projects and open-source code are provided \"as is\", without any warranty of uptime, long-term support, or fitness for a particular purpose. For client projects, technical bugs in delivered files are fixed within a short warranty period agreed at handover. This warranty excludes issues caused by third-party changes, external platform updates, or new feature requests.",
      ],
    },
    {
      heading: "Layanan pihak ketiga dan batas tanggung jawab||Third-party services and limitation of liability",
      paragraphs: [
        "Proyek perangkat lunak dan game kerap bergantung pada layanan pihak ketiga, seperti hosting, domain, basis data, API eksternal, Roblox, atau toko aplikasi. Saya tidak bertanggung jawab atas gangguan layanan, perubahan harga langganan, penangguhan akun, atau perubahan kebijakan dari pihak ketiga tersebut.||Software and game projects often depend on third-party services such as hosting, domains, databases, external APIs, Roblox, or app stores. I am not responsible for outages, subscription price changes, account suspensions, or policy changes by those providers.",
        "Sejauh diizinkan oleh hukum yang berlaku, total tanggung jawab saya atas klaim yang timbul dari situs ini atau proyek klien tidak melebihi biaya yang benar-benar telah dibayarkan klien untuk proyek tersebut.||To the fullest extent permitted by applicable law, my total liability for any claim arising from this site or a client project will not exceed the fees the client has actually paid for that project.",
      ],
    },
    {
      heading: "Penggunaan yang dilarang dan materi klien||Prohibited use and client materials",
      paragraphs: [
        "Anda dilarang memakai situs, kode, atau hasil desain saya untuk tujuan yang melanggar hukum, penipuan, pelanggaran hak kekayaan intelektual pihak lain, atau upaya mengganggu maupun mengeksploitasi infrastruktur situs.||You may not use this site, my code, or my designs for unlawful purposes, fraud, infringement of others' intellectual property, or attempts to disrupt or exploit the site's infrastructure.",
        "Teks, foto, logo, font, dan aset lain yang Anda berikan untuk dikerjakan sepenuhnya menjadi tanggung jawab hukum Anda, termasuk soal kepemilikan dan izin penggunaannya.||Text, photos, logos, fonts, and any other assets you supply for a project remain your legal responsibility, including ownership and licensing.",
      ],
    },
    {
      heading: "Hukum yang berlaku dan perubahan ketentuan||Governing law and changes",
      paragraphs: [
        "Ketentuan ini diatur dan ditafsirkan berdasarkan hukum Republik Indonesia. Saya dapat memperbarui ketentuan ini sewaktu-waktu. Tanggal pembaruan terakhir tertera di bagian atas halaman, dan perubahan berlaku untuk penggunaan atau kesepakatan baru setelahnya.||These terms are governed by and interpreted under the laws of the Republic of Indonesia. I may update them at any time. The latest revision date appears at the top of this page, and changes apply to later use and new agreements.",
      ],
    },
    {
      heading: "Kontak||Contact",
      paragraphs: [
        "Untuk pertanyaan tentang ketentuan ini atau sebelum memulai kerja sama, hubungi saya melalui:||For questions about these terms, or before starting a project, contact me via:",
      ],
      bullets: [
        "Email langsung ke {email}||Email me directly at {email}",
        "Bagian {contact} di beranda||The {contact} section on the home page",
        "Repository publik di {github}||Public repositories at {github}",
      ],
    },
  ],
};
