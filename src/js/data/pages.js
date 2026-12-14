/*
 * Konten halaman Resume, Lisensi, Privasi, dan Ketentuan Layanan.
 * Format dua bahasa: "Indonesia||English". Teks tanpa "||" dipakai apa adanya.
 * Anda bebas mengubah teks di file ini sesuai kebutuhan kerja sama.
 */
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, TIMEZONE } from "../config.js";
import { jobs, projects } from "./content.js";
import { languages, software, design } from "./skills.js";

export const pageTitles = {
  resume: "Resume | Rayden Logs||Resume | Rayden Logs",
  license: "Lisensi | Rayden Logs||License | Rayden Logs",
  privacy: "Kebijakan Privasi | Rayden Logs||Privacy Policy | Rayden Logs",
  terms: "Ketentuan Layanan | Rayden Logs||Terms of Service | Rayden Logs",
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
    location: "Majene, Sulawesi Barat||Majene, West Sulawesi",
    email: EMAIL,
    website: "https://raydenviz.my.id",
    github: GITHUB_URL,
    instagram: INSTAGRAM_URL,
    timezone: TIMEZONE,
  },
};

export const licensePage = {
  crumb: "Lisensi||License",
  title: "Lisensi||License",
  lead: "Lisensi MIT di bawah ini berlaku untuk kode sumber terbuka yang saya publikasikan di {github} dan proyek yang secara eksplisit ditandai gratis atau open source di situs ini. Jika sebuah repository memiliki berkas {licenseChip} sendiri, ketentuan di berkas repository tersebut yang berlaku lebih dulu.||The MIT License below applies to open-source code I publish under {github} and items explicitly marked free or open source on this site. If a repository includes its own {licenseChip} file, that repository file always takes priority.",
  mitTitle: "MIT License",
  copyright: "Copyright (c) 2026 Muh Rayhan S (Rayden Logs)",
  mitParagraphs: [
    "Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the \"Software\"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:",
    "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.",
    "THE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.",
  ],
  creativeTitle: "Karya Desain, Aset 3D, dan Proyek Klien (Non-MIT)||Design Work, 3D Assets, and Client Projects (Non-MIT)",
  creativePoints: [
    "Desain grafis, ilustrasi, UI/UX, model 3D, map Roblox, video, serta aset visual di bawah nama Rayden Viz atau Rayden Logs tidak dirilis dengan lisensi MIT kecuali dinyatakan tertulis.||Graphic design, illustrations, UI/UX, 3D models, Roblox maps, videos, and visual assets under Rayden Viz or Rayden Logs are not released under the MIT License unless stated in writing.",
    "Anda tidak boleh mengunduh ulang, mengklaim sebagai karya sendiri, menjual kembali, atau memakai aset portofolio maupun karya komisi untuk kebutuhan komersial tanpa izin tertulis atau pelunasan kesepakatan kerja.||You may not re-upload, claim as your own, resell, or use portfolio assets or commissioned work commercially without written permission or full completion of an agreed contract.",
    "File mentah atau file yang dapat diedit (seperti .fig, .cdr, .psd, .blend, .rbxl, dan repository privat) tetap menjadi milik pencipta dan tidak otomatis diserahkan bersama hasil akhir, kecuali disepakati secara tertulis sejak awal.||Source or editable files (such as .fig, .cdr, .psd, .blend, .rbxl, and private repositories) remain the creator's property and are not automatically included with final deliverables unless agreed in writing upfront.",
  ],
  note: "Catatan: halaman ini hanya mengatur lisensi kode sumber dan karya visual. Penggunaan situs ini serta aturan kerja sama proyek diatur pada {terms} dan {privacy}.||Note: this page governs code and visual asset licensing only. Website usage and project work agreements are governed by the {terms} and {privacy}.",
};

export const privacyPage = {
  crumb: "Privasi||Privacy",
  title: "Kebijakan Privasi||Privacy Policy",
  updated: "Terakhir diperbarui: 14 Desember 2026||Last updated: December 14, 2026",
  lead: "Kebijakan ini berlaku untuk raydenviz.my.id beserta halaman terkait dan proyek publik di {github} yang menautkan ke halaman ini. Jika proyek tertentu memiliki kebijakan privasi sendiri, kebijakan proyek tersebut yang berlaku.||This policy applies to raydenviz.my.id, its subpages, and public repositories under {github} that link here. If a specific project has its own privacy policy, that project's policy applies.",
  sections: [
    {
      heading: "Siapa pengelola situs ini||Who runs this site",
      paragraphs: [
        "Situs ini dikelola secara perorangan oleh Muh Rayhan S (dikenal sebagai Rayden Logs untuk pengembangan perangkat lunak dan Rayden Viz untuk desain grafis), bukan oleh perusahaan atau badan hukum.||This site is operated individually by Muh Rayhan S (known as Rayden Logs for software development and Rayden Viz for graphic design), not by a company or corporate entity.",
      ],
    },
    {
      heading: "Data yang dikumpulkan||What data gets collected",
      paragraphs: [
        "Situs portofolio ini tidak memiliki sistem akun, pelacak iklan, ataupun basis data pengunjung. Saya tidak menjual, menyewakan, atau memperdagangkan data pribadi siapa pun.||This portfolio has no user accounts, advertising trackers, or visitor database. I do not sell, rent, or trade anyone's personal data.",
        "Untuk kenyamanan tampilan, browser Anda menyimpan tiga pengaturan lokal di localStorage perangkat Anda sendiri: pilihan tema gelap/terang (th), bahasa (lg), dan mode formulir kontak (cm).||For display preferences, your browser stores three local settings in your device's localStorage: theme mode (th), language (lg), and contact form mode (cm).",
        "Saat Anda mengisi formulir di section Kontak dan menekan tombol Kirim, nama dan pesan hanya disusun di browser untuk membuka aplikasi email atau WhatsApp Anda. Tidak ada salinan formulir yang disimpan oleh server milik saya.||When you fill out the Contact form and press Send, your name and message are formatted locally in the browser to open your email or WhatsApp app. No copy of the form is stored by a server I run.",
      ],
    },
    {
      heading: "Layanan pihak ketiga||Third-party services",
      paragraphs: [
        "Situs statis ini di-host di GitHub Pages dan memuat font dari Google Fonts. Penyedia infrastruktur tersebut dapat mencatat log teknis standar (seperti alamat IP, jenis browser, atau waktu akses) sesuai kebijakan privasi masing-masing.||This static site is hosted on GitHub Pages and loads fonts from Google Fonts. Those infrastructure providers may keep standard access logs (such as IP addresses, browser type, or request timestamps) under their own privacy policies.",
        "Tautan eksternal ke GitHub, Instagram, Threads, Discord, Trakteer, Roblox, Mediafire, Carrd, atau WhatsApp tunduk pada aturan dan kebijakan privasi platform tujuan.||External links to GitHub, Instagram, Threads, Discord, Trakteer, Roblox, Mediafire, Carrd, or WhatsApp are governed by each destination platform's own terms and privacy policy.",
      ],
    },
    {
      heading: "Kerahasiaan materi klien||Client project confidentiality",
      paragraphs: [
        "Brief, aset mentah, kredensial uji coba, atau dokumen yang Anda kirim saat berdiskusi maupun bekerja sama dengan saya hanya digunakan untuk menyelesaikan proyek yang disepakati.||Briefs, raw assets, test credentials, or documents you share during discussions or active project work are used solely to complete the agreed project.",
        "Saya tidak membagikan data klien ke pihak lain di luar kebutuhan teknis proyek. Namun saya berhak menampilkan hasil karya akhir pada portofolio saya, kecuali kedua pihak menyepakati perjanjian kerahasiaan (NDA) tertulis sebelum pekerjaan dimulai.||I do not share client materials outside what is technically required for the project. I retain the right to showcase finished deliverables in my portfolio unless both parties agree to a written NDA before work begins.",
      ],
    },
    {
      heading: "Tanggung jawab Anda||Your responsibility",
      paragraphs: [
        "Periksa kebijakan privasi layanan pihak ketiga yang dipakai dalam suatu proyek sebelum membuat akun atau mengunggah data. Jangan mengirim kata sandi utama, kunci API produksi, atau informasi pembayaran rahasia melalui formulir publik atau pesan singkat tanpa pengamanan yang disepakati.||Review the privacy policy of any third-party service used in a project before creating accounts or uploading data. Do not send primary passwords, production API keys, or sensitive payment credentials through public forms or unencrypted chat without an agreed process.",
      ],
    },
    {
      heading: "Perubahan kebijakan||Changes to this policy",
      paragraphs: [
        "Kebijakan ini dapat diperbarui sewaktu-waktu tanpa pemberitahuan terpisah. Tanggal pembaruan terbaru dicantumkan di bagian atas halaman, dan penggunaan situs setelah perubahan berarti Anda menyetujui pembaruan tersebut.||This policy may be updated at any time without separate notice. The latest update date is shown at the top of this page, and continued use after changes implies acceptance.",
      ],
    },
    {
      heading: "Kontak||Contact",
      paragraphs: [
        "Jika ada pertanyaan mengenai privasi atau permintaan penghapusan data komunikasi proyek, hubungi saya melalui:||If you have questions about privacy or want project communication records removed, reach me through:",
      ],
      bullets: [
        "Email langsung ke {email}||Direct email to {email}",
        "Isu pada repository terkait di {github}||An issue on the relevant repository at {github}",
      ],
    },
  ],
};

export const termsPage = {
  crumb: "Ketentuan||Terms",
  title: "Ketentuan Layanan||Terms of Service",
  updated: "Terakhir diperbarui: 14 Desember 2026||Last updated: December 14, 2026",
  lead: "Ketentuan ini berlaku untuk situs raydenviz.my.id, proyek publik di {github} yang menautkan ke halaman ini, serta menjadi acuan dasar kesepakatan kerja jasa Developer dan Desainer Grafis sebelum kontrak tertulis terpisah disepakati.||These terms apply to raydenviz.my.id, public projects under {github} linking here, and serve as the baseline working terms for Developer and Graphic Design engagements unless replaced by a separate signed agreement.",
  sections: [
    {
      heading: "1. Penerimaan ketentuan||1. Acceptance",
      paragraphs: [
        "Dengan mengakses situs ini, menjalankan proyek publik saya, atau menyepakati pengerjaan jasa, Anda menyetujui ketentuan di halaman ini. Jika ada perjanjian kerja tertulis yang ditandatangani kedua pihak, ketentuan khusus pada perjanjian tersebut berlaku lebih tinggi untuk poin yang diatur di dalamnya.||By accessing this site, using my public projects, or engaging my services, you agree to these terms. If both parties sign a separate written contract, that contract overrides any conflicting terms here.",
      ],
    },
    {
      heading: "2. Ruang lingkup kerja dan diskusi awal||2. Project scope and early discussions",
      paragraphs: [
        "Obrolan awal, konsultasi singkat, atau estimasi harga belum mengikat jadwal pengerjaan maupun pemesanan waktu kerja. Pekerjaan baru dianggap aktif setelah ruang lingkup (daftar fitur, jumlah/ukuran desain, tenggat waktu, dan biaya) disepakati secara tertulis lewat email atau chat resmi serta uang muka diterima.||Initial chats, brief consultations, or price estimates do not lock my schedule or obligate work to start. A project becomes active only after scope (features, deliverable count or sizes, timeline, and fee) is agreed in writing and the initial deposit is received.",
        "Permintaan fitur baru, halaman tambahan, variasi ukuran desain, atau perubahan konsep di luar kesepakatan awal tidak otomatis masuk dalam biaya pertama. Penambahan tersebut dihitung sebagai pekerjaan tambahan dengan penyesuaian biaya dan tenggat waktu yang disepakati ulang sebelum dikerjakan.||Requests for new features, extra pages, additional design formats, or concept pivots outside the initial brief are not included in the original fee. Additions are quoted as extra scope with updated cost and timeline approval before work proceeds.",
      ],
    },
    {
      heading: "3. Pembayaran, uang muka (DP), dan pembatalan||3. Payment, deposits, and cancellation",
      paragraphs: [
        "Setiap proyek berbayar atau komisi memerlukan uang muka (DP) di awal sesuai kesepakatan sebelum sketsa, desain awal, atau kode mulai dibuat. Tanpa DP, saya tidak berkewajiban menahan slot waktu atau memulai produksi.||Paid projects and commissions require an agreed upfront deposit before sketching, design drafts, or coding begin. Without a deposit, I am not obligated to reserve schedule capacity or start production.",
        "Uang muka mengamankan slot waktu dan menutup riset awal sehingga tidak dapat dikembalikan apabila pembatalan berasal dari pihak klien setelah pengerjaan dimulai. Jika pembatalan terjadi di tengah proyek, total pembayaran minimal harus menutup persentase pekerjaan yang sudah diselesaikan.||Deposits reserve production time and cover initial research, so they are non-refundable if the client cancels after work has started. If a project is canceled mid-way by the client, payments made must at least cover the completed portion of work.",
        "File akhir resolusi penuh, build aplikasi siap pakai, akses deploy, maupun kode sumber produksi hanya diserahkan setelah pelunasan 100% diterima. Sebelum pelunasan, pratinjau diberikan dalam bentuk tangkapan layar, video demo, tautan uji terbatas, atau file ber-watermark.||Final full-resolution assets, production app builds, deployment access, or production source code are delivered only after 100% full payment is received. Prior to final payment, previews are shared as screenshots, demo videos, restricted staging links, or watermarked previews.",
      ],
    },
    {
      heading: "4. Revisi dan umpan balik klien||4. Revisions and client feedback",
      paragraphs: [
        "Jumlah revisi minor ditentukan pada kesepakatan awal setiap proyek. Revisi minor mencakup penyesuaian kecil seperti perbaikan teks, warna, tata letak ringan, atau bug pada fitur yang sudah disepakati, bukan pembuatan konsep baru dari nol.||The number of minor revision rounds is set in each project's initial agreement. Minor revisions cover small adjustments such as copy edits, color tweaks, light layout adjustments, or bug fixes within the agreed scope, not starting over with a new concept.",
        "Jika klien sudah menyetujui suatu tahap (misalnya wireframe, sketsa, atau konsep utama) lalu meminta perubahan arah besar setelahnya, perubahan tersebut dihitung sebagai revisi mayor dengan biaya tambahan.||If the client approves a milestone (such as wireframes, sketches, or main direction) and later requests a major direction change, that change is billed as a major revision.",
        "Keterlambatan pengiriman materi atau umpan balik dari klien akan menggeser jadwal selesai secara proporsional. Apabila klien tidak memberikan tanggapan selama lebih dari 14 hari kalender sejak pengiriman draf atau permintaan konfirmasi terakhir tanpa pemberitahuan, proyek dapat dianggap selesai pada tahap terakhir atau dijeda tanpa pengembalian DP, dan kelanjutannya mengikuti ketersediaan jadwal baru.||Delays in client materials or feedback shift the delivery deadline proportionally. If a client becomes unresponsive for more than 14 calendar days after a draft or confirmation request without notice, the project may be closed at the current stage or paused without deposit refund, with resumption subject to new scheduling.",
      ],
    },
    {
      heading: "5. Hak cipta, kepemilikan, dan file mentah||5. Intellectual property and source files",
      paragraphs: [
        "Selama pembayaran belum lunas sepenuhnya, seluruh hak cipta atas draf, desain, aset 3D, maupun kode tetap berada pada saya (Muh Rayhan S). Draf atau pratinjau yang ditolak maupun belum dilunasi tidak boleh digunakan, dipublikasikan, atau diserahkan ke pihak lain untuk dilanjutkan.||Until full payment is completed, all copyright over drafts, designs, 3D assets, and code remains with me (Muh Rayhan S). Unpaid or rejected drafts may not be used, published, or handed to third parties to continue.",
        "Setelah pelunasan penuh, klien menerima hak pakai atas hasil akhir sesuai perjanjian (penggunaan pribadi atau komersial). Penyerahan file mentah atau file sumber yang dapat diedit (.fig, .cdr, .psd, .blend, .rbxl, atau source code penuh) hanya diberikan apabila tercantum eksplisit di kesepakatan awal (dengan atau tanpa biaya tambahan yang disepakati).||Upon full payment, the client receives usage rights to the final deliverables as agreed (personal or commercial). Editable source files (.fig, .cdr, .psd, .blend, .rbxl, or full source code) are transferred only if explicitly included in the initial agreement.",
        "Saya tetap berhak menampilkan hasil karya yang telah selesai di portofolio dan media sosial saya sebagai bukti karya, kecuali ada kesepakatan kerahasiaan (NDA) tertulis sebelum proyek dimulai.||I retain the right to showcase completed work in my portfolio and social channels as proof of work, unless a written NDA is agreed before the project starts.",
      ],
    },
    {
      heading: "6. Proyek open source dan batasan garansi||6. Open-source projects and no warranty",
      paragraphs: [
        "Proyek publik di {github} dirilis di bawah {license} kecuali berkas LICENSE di repository terkait menyatakan lain. Versi demo yang dijalankan secara publik tetap tunduk pada ketentuan halaman ini dan {privacy}.||Public projects at {github} are governed by the {license} unless a repository's own LICENSE file states otherwise. Hosted demos remain subject to these terms and the {privacy}.",
        "Proyek pribadi dan kode open source disediakan apa adanya (\"as is\") tanpa jaminan uptime, pemeliharaan jangka panjang, atau kesesuaian untuk kebutuhan tertentu. Untuk proyek klien, perbaikan bug teknis dari kode atau file yang saya serahkan ditangani dalam masa garansi singkat yang disepakati setelah serah terima, dan tidak mencakup kerusakan akibat modifikasi oleh pihak ketiga, pembaruan platform eksternal, atau penambahan fitur baru.||Personal projects and open-source code are provided \"as is\" without warranties of uptime, long-term support, or fitness for a particular purpose. For client projects, technical bug fixes in delivered files are handled within an agreed short post-handover window and exclude issues caused by third-party edits, external platform updates, or new feature requests.",
      ],
    },
    {
      heading: "7. Layanan pihak ketiga dan batas tanggung jawab||7. Third-party services and limitation of liability",
      paragraphs: [
        "Proyek perangkat lunak dan game sering bergantung pada layanan pihak ketiga seperti hosting, domain, basis data, API eksternal, Roblox, atau toko aplikasi. Saya tidak bertanggung jawab atas gangguan layanan, perubahan biaya langganan, penghapusan akun, atau perubahan kebijakan dari pihak ketiga tersebut.||Software and game projects often rely on third-party services such as hosting, domains, databases, external APIs, Roblox, or app stores. I am not responsible for outages, pricing changes, account suspensions, or policy changes from those providers.",
        "Sejauh diizinkan oleh hukum yang berlaku, total tanggung jawab saya atas klaim kerugian yang timbul dari situs atau proyek klien tidak akan melebihi jumlah biaya yang benar-benar telah dibayarkan klien untuk proyek tersebut.||To the fullest extent permitted by applicable law, my total liability for any claim arising from this site or a client project will not exceed the fees actually paid by the client for that specific project.",
      ],
    },
    {
      heading: "8. Larangan penyalahgunaan dan materi klien||8. Acceptable use and client materials",
      paragraphs: [
        "Anda dilarang menggunakan situs, kode, maupun hasil desain saya untuk kegiatan yang melanggar hukum, penipuan, pelanggaran hak kekayaan intelektual pihak lain, atau mencoba mengganggu maupun mengeksploitasi infrastruktur situs.||You may not use this site, my code, or my designs for unlawful purposes, fraud, infringement of third-party intellectual property, or attempting to disrupt or exploit site infrastructure.",
        "Setiap teks, foto, logo, font, atau aset lain yang diberikan klien untuk diolah menjadi tanggung jawab hukum penuh pihak klien dalam hal kepemilikan dan izin penggunaannya.||All text, photos, logos, fonts, or other assets supplied by a client for use in a project remain the legal responsibility of the client regarding ownership and licensing rights.",
      ],
    },
    {
      heading: "9. Hukum yang berlaku dan perubahan ketentuan||9. Governing law and changes",
      paragraphs: [
        "Ketentuan ini diatur dan ditafsirkan berdasarkan hukum yang berlaku di Republik Indonesia. Saya dapat memperbarui ketentuan ini sewaktu-waktu; tanggal pembaruan tertera di bagian atas halaman dan berlaku untuk penggunaan atau kesepakatan baru setelahnya.||These terms are governed by and construed under the laws of the Republic of Indonesia. I may update these terms at any time; the latest revision date is listed at the top of the page and applies to subsequent use or new agreements.",
      ],
    },
    {
      heading: "10. Kontak||10. Contact",
      paragraphs: [
        "Untuk pertanyaan terkait ketentuan ini atau sebelum memulai kesepakatan kerja, hubungi saya melalui:||For questions about these terms or before starting a project agreement, contact me at:",
      ],
      bullets: [
        "Email langsung ke {email}||Direct email to {email}",
        "Bagian Kontak di halaman utama ({contact})||The Contact section on the home page ({contact})",
        "Repository publik di {github}||Public repositories on {github}",
      ],
    },
  ],
};
