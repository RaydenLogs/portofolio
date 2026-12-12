// Semua teks konten. Format dua bahasa: "Indonesia||English"
export const bannerLines = [
  "Semua orang sibuk terlihat.||Everyone is busy being seen.",
  "Saya sibuk membangun sesuatu yang bekerja.||I am busy building something that works.",
];

export const about = [
  "Saya <b>Rayden Logs</b>, developer dan mahasiswa Informatika yang membangun game dan aplikasi, dari sistem di balik layar sampai tampilan yang dipakai orang.||I’m <b>Rayden Logs</b>, a developer and Informatics student building games and apps, from the systems behind the scenes to the interface people use.",
  "Di Roblox Studio saya mengerjakan <b>GUI, ekonomi, dan sistem shop</b> untuk game NGOBROL.||In Roblox Studio I build the <b>GUI, economy, and shop systems</b> for the game NGOBROL.",
  "Di kampus saya belajar <b>pemrograman web</b> dan <b>Flutter/Dart</b> untuk aplikasi mobile.||At university I study <b>web programming</b> and <b>Flutter/Dart</b> for mobile apps.",
  "Sebagai <b>Rayden Viz</b>, saya mengerjakan desain grafis dan UI. Itu keahlian pendukung yang membuat hasil kerja developer saya enak dilihat.||As <b>Rayden Viz</b>, I do graphic and UI design. It’s the supporting skill that makes my developer work look good.",
];

export const loves = [
  ["Hal yang layak dibagi||Things worth sharing", ["Sistem game yang rapi dan mudah diubah||Game systems that are tidy and easy to change", "Antarmuka terminal dan CLI||Terminal and CLI interfaces", "Musik saat ngoding||Music while coding"]],
  ["Hal yang tak mau hilang||Things I don’t want to lose", ["Catatan desain game||Game design notes", "Potongan kode lama yang masih berguna||Old code snippets that still help", "Proyek yang belum selesai||Unfinished projects"]],
];

// [jabatan, tempat, periode, [poin], [tag]]
export const jobs = [
  ["Roblox Developer", "NGOBROL 🔊", "2026 – sekarang||2026 – present", ["Membangun GUI, infrastruktur ekonomi, dan mekanik shop di Roblox Studio.||Building the GUI, economy infrastructure, and shop mechanics in Roblox Studio."], ["Luau", "GUI", "Ekonomi||Economy", "Shop"]],
  ["Graphic Designer", "Rayden Viz", "sekarang||present", ["Mengerjakan desain grafis dan UI, termasuk desain aplikasi di Figma.||Doing graphic and UI design, including app design in Figma."], ["Figma", "UI"]],
  ["Mahasiswa Informatika||Informatics Student", "Universitas Sulawesi Barat", "2025 – sekarang||2025 – present", ["Fakultas Teknik, Majene. Mengambil Pemrograman Web, DDP, dan Pemrograman Mobile.||Faculty of Engineering, Majene. Taking Web Programming, DDP, and Mobile Programming."], ["Web", "Flutter", "Dart"]],
];

// [judul, deskripsi, bahasa [[nama, ikon]], nama file, tombol [[teks, url]]]
// Teks tombol bebas, mis. "Roblox" atau "Link"
export const projects = [
  ["NGOBROL 🔊", "Game Roblox dengan sistem shop, GUI, dan ekonomi.||Roblox game with a shop system, GUI, and economy.", [["Luau", ""]], "ngobrol.rbxl", [["Roblox", "#"]]],
  ["Kastok", "Aplikasi kasir mobile: kasir, stok, dan laporan.||Mobile POS app: cashier, stock, and reports.", [["Dart", "dart"], ["Flutter", "flutter"]], "kastok.app", [["GitHub", "#"], ["Link", "#"]]],
  ["TrashHub", "Desain UI platform sampah anorganik rumah tangga untuk RT/RW.||UI design for a household inorganic waste platform for neighborhood units (RT/RW).", [["Figma", "figma"]], "trashhub.fig", [["Figma", "#"]]],
  ["First Counter", "Aplikasi penentu urutan mahasiswa yang angkat tangan untuk asdos.||App that sets the order of students raising their hands for teaching assistants.", [["Dart", "dart"], ["Flutter", "flutter"]], "first-counter.app", [["GitHub", "#"]]],
];

// Model 3D. Format sama dengan projects: [judul, deskripsi, alat [[nama, ikon]], nama file, tombol [[teks, url]]]
export const models3d = [
  ["Karakter Low-Poly||Low-Poly Character", "Model karakter untuk game Roblox.||Character model for a Roblox game.", [["Blender", "blender"]], "character.blend", [["Sketchfab", "#"]]],
  ["Set Properti Tycoon||Tycoon Prop Set", "Kumpulan properti dan dekorasi untuk game tycoon.||A collection of props and decor for a tycoon game.", [["Blender", "blender"], ["Roblox Studio", "roblox"]], "props.fbx", [["Download", "#"]]],
  ["Aset Lingkungan||Environment Assets", "Aset ruangan dan lingkungan untuk map game.||Room and environment assets for game maps.", [["Blender", "blender"]], "environment.blend", [["Link", "#"]]],
];

// Gratis digunakan langsung (template desain, proyek open source). Format sama dengan projects.
export const freebies = [
  ["Template Postingan Instagram||Instagram Post Templates", "Template desain gratis untuk postingan Instagram, siap diedit.||Free, ready-to-edit templates for Instagram posts.", [["Figma", "figma"], ["CorelDRAW", "coreldraw"]], "ig-template.fig", [["Pakai||Use", "#"], ["Download", "#"]]],
  ["Roblox GUI Kit (Open Source)||Roblox GUI Kit (Open Source)", "Panel GUI responsif siap pakai untuk Roblox Studio.||Ready-to-use responsive GUI panels for Roblox Studio.", [["Luau", ""], ["Roblox Studio", "roblox"]], "gui-kit.rbxm", [["GitHub", "#"]]],
  ["Proyek Open Source Lain||More Open-Source Projects", "Proyek gratis lainnya akan dibagikan di sini.||More free projects will be shared here.", [["GitHub", "github"]], "coming-soon", [["GitHub", "#"]]],
];

// [judul, deskripsi, alat [[nama, ikon]]]
export const designs = [
  ["Poster Event||Event Poster", "Desain poster untuk acara kampus.||Poster design for a campus event.", [["CorelDRAW", "coreldraw"]]],
  ["Thumbnail Game||Game Thumbnail", "Ikon dan thumbnail untuk game Roblox.||Icon and thumbnail art for a Roblox game.", [["Blender", "blender"]]],
  ["UI TrashHub||TrashHub UI", "Layar aplikasi untuk warga dan petugas.||App screens for residents and officers.", [["Figma", "figma"]]],
];

// [judul, deskripsi, [tag]]
export const posts = [
  ["Membangun sistem shop di Roblox||Building a shop system in Roblox", "Catatan memisahkan data, server, dan GUI.||Notes on separating data, server, and GUI.", ["Roblox", "Luau"]],
  ["Panel GUI yang responsif||Responsive GUI panels", "Scale, UISizeConstraint, dan layar yang berbeda-beda.||Scale, UISizeConstraint, and different screen sizes.", ["GUI", "Studio"]],
  ["Dari ide ke aplikasi kasir||From idea to cashier app", "Proses merancang halaman kasir dan stok.||Designing the cashier and stock pages.", ["Mobile", "Desain||Design"]],
];

export const quotes = [
  ["Kode yang jalan itu awal.||Working code is the start.", "Kode yang mudah diubah itu tujuan.||Code that’s easy to change is the goal."],
  ["Mulai dari yang kecil dan jelas.||Start small and clear.", "Yang besar akan menyusul.||The big things will follow."],
  ["Game yang bagus terasa mudah.||A good game feels easy.", "Di baliknya selalu ada banyak keputusan.||Behind it are always many decisions."],
  ["Rapikan hari ini.||Tidy up today.", "Kamu di masa depan akan berterima kasih.||Future you will thank you."],
];
