/*
 * Semua teks konten.
 * Teks dua bahasa ditulis "Indonesia||English". Teks tanpa "||" dipakai apa adanya.
 * Cara menambah kartu: instruksi.md.
 */

export const bannerLines = [
  "Semua orang sibuk ingin dilihat.||Everyone is busy trying to be seen.",
  "Saya sibuk membangun sesuatu yang bekerja.||I’m busy building something that works.",
];

export const about = [
  "Saya <b>Rayhan</b>, dikenal juga sebagai <b>Rayden Logs</b>. Saya developer dan mahasiswa Informatika. Saya membuat game dan aplikasi, dari sistem di balik layar sampai tampilan yang dipakai pengguna.||I’m <b>Rayhan</b>, also known as <b>Rayden Logs</b>. I’m a developer and an Informatics student. I build games and apps, from the systems behind the scenes to the interface people use.",
  "Saya membuat game di Roblox dan Godot. Proyek Roblox saya kerjakan sendirian atau bersama <b>@itsMeLioGT</b>, partner kerja saya di komunitas JosJis Studio dan Gameform. Di Godot, saya mengerjakan game sendirian atau bersama tim <b>Zonu Games</b> yang saya pimpin.||I make games in Roblox and Godot. On Roblox, I work on projects alone or with <b>@itsMeLioGT</b>, my project partner in the JosJis Studio and Gameform community. In Godot, I build games alone or with the <b>Zonu Games</b> team I lead.",
  "Di luar pembuatan game, saya membuat aplikasi mobile dengan Flutter/Dart, seperti <b>Kastok</b>. Saya juga membuat website dengan HTML, CSS, dan JavaScript. Di Universitas Sulawesi Barat, saya belajar Java, PHP, dan MySQL.||Beyond game development, I build mobile apps with Flutter/Dart, such as <b>Kastok</b>. I also build websites with HTML, CSS, and JavaScript. At Universitas Sulawesi Barat, I study Java, PHP, and MySQL.",
  "Di kampus, saya anggota <b>UKM Robotika</b> divisi <b>Pemrograman dan AI</b> periode 2026–2027. Sejak 2025, saya juga member <b>Informatics Study Club (ISC)</b>, organisasi Universitas Sulawesi Barat, di divisi Mobile. Di ISC saya fokus belajar Flutter dan Dart.||On campus, I’m a member of <b>UKM Robotika</b> in the <b>Programming and AI</b> division for 2026–2027. Since 2025, I’ve also been a member of the <b>Informatics Study Club (ISC)</b>, an organization at Universitas Sulawesi Barat, in the Mobile division. At ISC, I focus on learning Flutter and Dart.",
  "Sebagai <b>Rayden Viz</b>, saya mengerjakan desain grafis dan UI/UX: logo, banner, poster, dan desain aplikasi di Figma. Saya juga membuat model 3D di Blender dan sedang belajar editing video.||As <b>Rayden Viz</b>, I work on graphic design and UI/UX: logos, banners, posters, and app designs in Figma. I also make 3D models in Blender and am learning video editing.",
];

// Jejak. Format: { role, place, period, points: [teks], tags: [teks] }.
export const jobs = [
  {
    role: "Game Developer",
    place: "JosJis Studio, Gameform Studio (Community)",
    type: "Pengembangan Komunitas||Community Development",
    period: "2025 – sekarang||2025 – present",
    points: [
      "Mendesain map 3D, GUI, dan animasi sederhana, serta mengerjakan scripting di Roblox Studio.||Designing 3D maps, GUIs, and simple animations, plus scripting in Roblox Studio.",
    ],
    tags: ["Roblox Studio", "Luau", "GUI", "Build", "Animation"],
  },
  {
    role: "Graphic Designer",
    place: "Rayden Viz - Instagram",
    type: "Desainer Grafis||Graphic Designer",
    period: "2025 – sekarang||2025 – present",
    points: [
      "Membuat desain grafis seperti logo, banner, dan background. Saya juga mengerjakan UI/UX, termasuk desain aplikasi di Figma.||Creating graphic designs such as logos, banners, and backgrounds. I also work on UI/UX, including app design in Figma.",
    ],
    tags: ["Figma", "CorelDRAW", "Photoshop"],
  },
  {
    role: "Video Editing",
    place: "Rayden Viz - Hobby",
    type: "Hobi||Hobby",
    period: "Sekarang||Present",
    points: [
      "Saya sedang belajar mengedit video di Premiere Pro dan membuat motion graphic di After Effects.||I’m learning video editing in Premiere Pro and motion graphics in After Effects.",
    ],
    tags: ["Premiere Pro", "After Effects"],
  },
  {
    role: "Mahasiswa Informatika||Informatics Student",
    place: "Universitas Sulawesi Barat",
    type: "Pendidikan||Education",
    period: "2025 – sekarang||2025 – present",
    points: [
      "Fakultas Teknik, Majene. Mata kuliah yang saya ambil antara lain Pemrograman Web, Pemrograman Berbasis Objek, dan Pemrograman Mobile.||Faculty of Engineering, Majene. My courses include Web Programming, Object-Oriented Programming, and Mobile Programming.",
    ],
    tags: [
      "Web",
      "Flutter",
      "Java",
      "HTML",
      "CSS",
      "JS",
      "PHP",
      "Dart",
      "MySQL",
      "C",
      "C++",
    ],
  },
  {
    role: "Informatics Study Club (ISC)",
    place: "Universitas Sulawesi Barat",
    type: "Organisasi Kampus||Campus Organization",
    period: "2025 – sekarang||2025 – present",
    points: [
      "Anggota divisi Mobile sejak 2025. Saya fokus belajar Flutter dan bahasa Dart.||Member of the Mobile division since 2025. I focus on learning Flutter and the Dart language.",
    ],
    tags: ["Flutter", "Dart", "Mobile"],
  },
  {
    role: "UKM Robotika",
    place: "Universitas Sulawesi Barat",
    type: "Organisasi Kampus||Campus Organization",
    period: "2026 – 2027",
    points: [
      "Anggota UKM Robotika Universitas Sulawesi Barat periode 2026–2027 di divisi Pemrograman dan AI.||Member of UKM Robotika, the Robotics Student Activity Unit at Universitas Sulawesi Barat, for the 2026–2027 period, in the Programming and AI division.",
    ],
    tags: ["Pemrograman||Programming", "AI"],
  },
];

/*
 * Kartu karya (projects, models3d, freebies).
 * Format: { title, desc, tools: [[nama, ikon]], file, links: [[teks, url]], media }
 * file: nama file di bilah judul kartu.
 * links: teks tombol bebas, mis. "Roblox" atau "Link".
 * media: jalur gambar atau video. Kosong atau file tidak ada = placeholder.
 */
export const projects = [
  {
    title: "INDO CLUB [Dalam Pengerjaan]||INDO CLUB [In Progress]",
    desc: "Map klub musik Roblox bergaya modern dan mewah. Ruang-ruangnya dirancang untuk menari dan berfoto. \nKredit: @itsMeLioGT, rekan kerja.||A modern, luxurious Roblox music club map. Its rooms are designed for dancing and taking photos. \nCredit: @itsMeLioGT, co-worker.",
    tools: [
      ["Roblox Studio", "roblox"],
      ["Blender", "blender"],
    ],
    file: "indo-club.rbxl",
    links: [
      ["Roblox", "https://www.roblox.com/games/87404784302392/INDO-CLUB"],
    ],
    media: "assets/projects/indo-club-roblox.png",
  },
  {
    title: "NGOBROL - Akan Diganti [Dijeda]||NGOBROL - Will Be Replaced [Paused]",
    desc: "Game sosial bertema alam dengan grafis yang bagus, lengkap dengan sistem ekonomi, toko, dan fitur untuk bersenang-senang bersama teman. \nKredit: @itsMeLioGT, rekan kerja.||A nature-themed social game with high-quality graphics, an in-game economy, a shop, and features for having fun with friends. \nCredit: @itsMeLioGT, co-worker.",
    tools: [
      ["Roblox Studio", "roblox"],
      ["Luau", "lua"],
      ["Blender", "blender"],
    ],
    file: "ngobrol.rbxl",
    links: [["Roblox", "https://www.roblox.com/games/96225850155652/NGOBROL"]],
    media: "assets/projects/ngobrol-roblox.png",
  },
  {
    title: "Kastok",
    desc: "Aplikasi kasir mobile untuk mencatat penjualan, memantau stok, dan membuat laporan.||A mobile cashier app for recording sales, tracking stock, and generating reports.",
    tools: [
      ["Dart", "dart"],
      ["Flutter", "flutter"],
    ],
    file: "kastok.apk",
    links: [
      ["GitHub", "https://github.com/RaydenLogs/kastok/tags"],
      ["Mediafire", "https://www.mediafire.com/folder/n63nd45ewmkfk/Kastok"],
    ],
    media: "assets/projects/kastok-mobile.jpeg",
  },
  {
    title: "Website Komisi Sederhana||Simple Commission Web",
    desc: "Website komisi Live2D dan art dengan tampilan Neumorphism yang lembut. \nCatatan: Disesuaikan dengan keinginan dan anggaran klien.||A Live2D and art commission website with a soft Neumorphism UI. \nNote: Tailored to the client’s preferences and budget.",
    tools: [
      ["HTML", "html5"],
      ["CSS", "css"],
      ["JavaScript", "javascript"],
    ],
    file: "www.pupuycard.my.id",
    links: [["Visit", "http://www.pupuycard.my.id/"]],
    media: "assets/projects/l2d-commission-web.png",
  },
];

// Model 3D. Format sama dengan projects.
export const models3d = [
  {
    title: "Logo 3D||3D Logo",
    desc: "Mengubah logo vektor 2D menjadi model 3D.||Turning a 2D vector logo into a 3D model.",
    tools: [["Blender", "blender"]],
    file: "informatic_study_club.blend",
    links: [],
    media: "assets/models/informatic-study-club-3d.jpeg",
  },
  {
    title: "Pokéball||Pokéball",
    desc: "Model 3D Pokéball dari kartun Pokémon.||A 3D Pokéball model from the Pokémon cartoon.",
    tools: [["Blender", "blender"]],
    file: "pokeball.blend",
    links: [],
    media: "assets/models/pokeball.jpg",
  },
];

/*
 * Kartu desain (klik membuka href).
 * Format: { title, desc, tools: [[nama, ikon]], href, media }
 */
export const designs = [
  {
    title: "Poster Komisi L2D||L2D Commission Poster",
    desc: "Poster layanan komisi ilustrasi bergaya anime dan Live2D.||A poster for anime-style illustration and Live2D commission services.",
    tools: [["CorelDRAW", "coreldraw"]],
    href: "https://www.instagram.com/share/FTuq6JyZN",
    media: "assets/designs/rennartl2d-commission-poster.jpeg",
  },
  {
    title: "Banner Kuliner - Minuman||F&B Banner - Drinks",
    desc: "Banner promosi produk untuk bisnis F&B bergaya modern dan playful dengan palet warna earth-tone.||A product promo banner for an F&B business, with a modern, playful look and an earth-tone palette.",
    tools: [
      ["CorelDRAW", "coreldraw"],
      ["Photoshop", "t:Ps"],
    ],
    href: "https://www.instagram.com/share/IiptATLSd",
    media: "assets/designs/es-kopi-susu-banner.jpeg",
  },
  {
    title: "Banner Kuliner - Makanan||F&B Banner - Food",
    desc: "Banner promosi menu seafood untuk bisnis F&B bergaya dark dan moody.||A seafood menu promo banner for an F&B business, in a dark, moody style.",
    tools: [
      ["CorelDRAW", "coreldraw"],
      ["Photoshop", "t:Ps"],
    ],
    href: "https://www.instagram.com/share/GHY1TVjLR",
    media: "assets/designs/seafood-banner.jpeg",
  },
  {
    title: "Desain Carrd Komisi L2D||L2D Commission Carrd Design",
    desc: "Halaman Carrd untuk layanan komisi model Live2D dan art.||A Carrd page for Live2D model and art commission services.",
    tools: [["Carrd", "carrd"]],
    href: "https://rennartl2d.carrd.co/?utm_source=ig&utm_medium=social&utm_content=link_in_bio",
    media: "assets/designs/rennartl2d-commission-carrd.jpeg",
  },
];

// Gratis digunakan langsung. Format sama dengan projects, ditambah lencana GRATIS.
export const freebies = [
  {
    title: "Generator Kartu QR Wi-Fi||Wi-Fi QR Card Generator",
    desc: "Generator kartu QR Wi-Fi 3D interaktif yang instan dan berjalan sepenuhnya di browser. Kartunya bisa dicetak dalam ukuran ISO A6, atau diekspor ke PNG, JPG, dan PDF.||An instant, fully client-side 3D interactive Wi-Fi QR card generator. Print cards at ISO A6 size, or export them as PNG, JPG, or PDF.",
    tools: [
      ["HTML", "html5"],
      ["CSS", "css"],
      ["Tailwind CSS", "tailwind"],
      ["Alpine.js", "alpinejs"],
      ["JavaScript", "javascript"],
    ],
    file: "raydenlogs.github.io/wifi-qr-card-generator",
    links: [
      ["Visit", "https://raydenlogs.github.io/wifi-qr-card-generator/"],
      ["GitHub", "https://github.com/RaydenLogs/wifi-qr-card-generator"],
    ],
    media: "assets/free/wifi-qr-card-generator.png",
  },
  {
    title: "Template Postingan Kutipan||Quote Post Templates",
    desc: "Template desain gratis untuk postingan kutipan di Instagram, siap diedit.||Free design templates for Instagram quote posts, ready to edit.",
    tools: [
      ["HTML", "html5"],
      ["CSS", "css"],
      ["JavaScript", "javascript"],
    ],
    file: "quotes-template.github.io",
    links: [
      ["Dalam Perbaikan||Under Maintenance", "#"],
    ],
    media: "assets/free/maintenance.jpeg",
  },
];

export const quotes = [
  [
    "Kode yang jalan baru langkah awal||Working code is only the first step",
    "Tujuannya adalah kode yang rapi||The goal is clean code",
  ],
  [
    "Mulai dari yang kecil||Start small",
    "Yang besar akan menyusul||Big things will follow",
  ],
  [
    "Rapikan hari ini||Tidy up today",
    "Masa depan akan berterima kasih||Your future self will thank you",
  ],
  [
    "AI cuma membantu menulis||AI only helps with the writing",
    "Bukan pengganti caramu berpikir||It doesn’t do your thinking for you",
  ],
  [
    "Detail yang dirapikan tak terlihat||The polished details go unseen",
    "Tapi kualitasnya tetap terasa||But the quality still comes through",
  ],
  [
    "Karya terbaik lahir dalam sunyi||The best work is born in silence",
    "Tepuk tangan menyusul di akhir||The applause comes at the end",
  ],
  [
    "Semua programmer berawal dari||Every programmer starts with",
    "‘Hello World.’||‘Hello World.’",
  ],
  [
    "Sunyi bukan waktu yang terbuang||Silence is not wasted time",
    "Legenda bekerja tanpa penonton||Legends work without an audience",
  ],
  [
    "Visual tak pernah bersuara||Visuals never make a sound",
    "Maknanya sampai tanpa kata||Their meaning lands without words",
  ],
  [
    "Kode bisa kamu minta ke AI||You can ask AI for code",
    "Nalar tidak bisa dibuat otomatis||You can’t automate reasoning",
  ],
  [
    "AI hanya menggantikan tenaga||AI only replaces the effort",
    "Tanggung jawab tetap di tanganmu||The responsibility stays with you",
  ],
];
