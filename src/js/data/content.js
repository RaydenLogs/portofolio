/*
 * Semua teks konten.
 * Teks dua bahasa ditulis "Indonesia||English". Teks tanpa "||" dipakai apa adanya.
 * Cara menambah kartu: instruksi.md.
 */

export const bannerLines = [
  "Semua orang sibuk terlihat.||Everyone is busy being seen.",
  "Saya sibuk membangun sesuatu yang bekerja.||I am busy building something that works.",
];

export const about = [
  "Saya <b>Rayhan</b>, dikenal juga sebagai <b>Rayden Logs</b>. Saya developer dan mahasiswa Informatika yang membangun game dan aplikasi, dari sistem di balik layar sampai tampilan yang dipakai orang.||I’m <b>Rayhan</b>, Also known as <b>Rayden Logs</b>. I'm a developer and Informatics student building games and apps, from the systems behind the scenes to the interface people use.",
  "Di Roblox Studio saya mengerjakan <b>Map, GUI, animasi sederhana, dan scripting Luau</b>, bersama tim di JosJis Studio dan Gameform Studio. Proyek saya antara lain <b>INDO CLUB</b> dan <b>NGOBROL</b>.||In Roblox Studio I build <b>Maps, GUIs, simple animations, and Luau scripts</b> with the teams at JosJis Studio and Gameform Studio. My projects include <b>INDO CLUB</b> and <b>NGOBROL</b>.",
  "Di luar Roblox saya membuat <b>aplikasi mobile dengan Flutter/Dart</b>, seperti <b>Kastok</b>, dan <b>website</b> dengan HTML, CSS, dan JavaScript. Di Universitas Sulawesi Barat saya juga belajar Java, PHP, dan MySQL.||Beyond Roblox, I build <b>mobile apps with Flutter/Dart</b>, such as <b>Kastok</b>, and <b>websites</b> with HTML, CSS, and JavaScript. At Universitas Sulawesi Barat I also study Java, PHP, and MySQL.",
  "Sebagai <b>Rayden Viz</b>, saya mengerjakan <b>desain grafis dan UI/UX</b>: logo, banner, poster, dan desain aplikasi di Figma. Saya juga membuat model 3D di Blender dan belajar editing video.||As <b>Rayden Viz</b>, I do <b>graphic design and UI/UX</b>: logos, banners, posters, and app designs in Figma. I also make 3D models in Blender and am learning video editing.",
];

// Hal yang saya suka. Format: [judul tab, [isi]].
export const loves = [
  [
    "Hal yang layak dibagi||Things worth sharing",
    [
      "Proyek sederhana yang membantu keseharian||Simple projects that help with daily life",
      "Sistem game yang rapi dan mudah diubah||Game systems that are tidy and easy to change",
      "Musik saat ngoding||Music while coding",
    ],
  ],
  [
    "Hal yang tak mau hilang||Things I don’t want to lose",
    [
      "Aset desain yang telah dibuat||Design assets that have been created",
      "Potongan kode lama yang masih berguna||Old code snippets that still help",
      "Proyek yang belum selesai||Unfinished projects",
    ],
  ],
];

// Jejak. Format: { role, place, period, points: [teks], tags: [teks] }.
export const jobs = [
  {
    role: "Roblox Developer",
    place: "JosJis Studio, Gameform Studio (Community)",
    type: "Pengembangan Komunitas||Community Development",
    period: "2025 – sekarang||2025 – present",
    points: [
      "Mengerjakan desain map (3D model), Gui, Animasi sederhana, dan scripting di Roblox Studio.||Working on map designs (3D models), GUIs, simple animations, and scripting in Roblox Studio.",
    ],
    tags: ["Roblox Studio", "Luau", "GUI", "Build", "Animation"],
  },
  {
    role: "Graphic Designer",
    place: "Rayden Viz - Instagram",
    type: "Desainer Grafis||Graphic Designer",
    period: "2025 - sekarang||2025 - present",
    points: [
      "Mengerjakan desain grafis seperti logo, banner, backgorund,dll. saya juga mengerjakan UI/UX, termasuk desain aplikasi di Figma.||Working on graphic designs such as logos, banners, backgrounds, etc. I also work on UI/UX, including application design in Figma.",
    ],
    tags: ["Figma", "CorelDraw", "Photoshop"],
  },
  {
    role: "Video Editing",
    place: "Rayden Viz - Hobby",
    type: "Hobi||Hobby",
    period: "Sekarang||Present",
    points: [
      "Saya belajar klipping video di Premiere Pro dan belajar motion graphic di After Effects.||I am learning video editing in Premiere Pro and motion graphics in After Effects.",
    ],
    tags: ["Premiere Pro", "After Effects"],
  },
  {
    role: "Mahasiswa Informatika||Informatics Student",
    place: "Universitas Sulawesi Barat",
    type: "Pendidikan||Education",
    period: "2025 – sekarang||2025 – present",
    points: [
      "Fakultas Teknik, Majene. Mengambil Pemrograman Web, Pemrograman Berbasis Objek, Pemrograman Mobile, dll.||Faculty of Engineering, Majene. Taking Web Programming, Object Oriented Programming, Mobile Programming, etc.",
    ],
    tags: [
      "Web",
      "Flutter",
      "Java",
      "Html",
      "CSS",
      "Js",
      "PHP",
      "Dart",
      "MySql",
      "C",
      "C++",
    ],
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
    title: "INDO CLUB [In Progress]",
    desc: "Map Klub Musik Roblox. Bangunan bergaya modern dan mewah. Ruangan yang didesain untuk dance sekaligus berfoto. \nKredit: @itsMeLioGT - Co-Worker||Roblox Music Club Map. Features modern, luxurious architecture. Spaces designed for both dancing and taking photos. \nCredit: @itsMeLioGT - Co-Worker",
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
    title: "NGOBROL - Will be replaced [Paused]",
    desc: "Game Sosialisasi yang bertemakan alam dengan kualitas grafis yang baik dilengkapi sistem ekonomi, shop, dan fitur untuk hiburan bersama teman. \nKredit: @itsMeLioGT - Co-Worker||A nature-themed social game featuring high-quality graphics, an integrated economic system, a shop, and various features for socializing and having fun with friends. \nCredit: @itsMeLioGT - Co-Worker",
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
    desc: "Aplikasi kasir mobile: kasir, stok, dan laporan.||Mobile POS app: cashier, stock, and reports.",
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
    title: "Simple Commission Web",
    desc: "Website komisi Live2D/Art dengan UI bergaya Neumorphism yang terasa soft.\nNote: Disesuaikan dengna keinginan dan budget klien||Live2D/Art commission website featuring a soft, Neumorphism-style UI. \nNote: Tailored to the client's preferences and budget.",
    tools: [
      ["HTML", "html5"],
      ["CSS", "css"],
      ["Javascript", "javascript"],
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
    desc: "Mengubah logo vektor 2D menjadi model 3D.||Turning 2D vector logo into 3D model",
    tools: [["Blender", "blender"]],
    file: "informatic_study_club.blend",
    links: [],
    media: "assets/models/informatic-study-club-3d.jpeg",
  },
  {
    title: "Pokeball||Pokeball",
    desc: "Model 3D pokeball dari kartun pokemon||3D model pokeball from pokemon cartoon",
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
    desc: "Poster layanan komisi ilustrasi bergaya anime dan Live2D.||Poster for anime-style illustration and Live2D commission services.",
    tools: [["CorelDRAW", "coreldraw"]],
    href: "https://www.instagram.com/share/FTuq6JyZN",
    media: "assets/designs/rennartl2d-commission-poster.jpeg",
  },
  {
    title: "Banner Kuliner - Minuman",
    desc: "banner promosi produk untuk pemasaran bisnis F&B bergaya modern playful dengan nuansa earth-tone.||Product promotional banner for F&B business marketing, featuring a modern, playful style with an earth-tone color palette.",
    tools: [
      ["CorelDRAW", "coreldraw"],
      ["Photoshop", "t:Ps"],
    ],
    href: "https://www.instagram.com/share/IiptATLSd",
    media: "assets/designs/es-kopi-susu-banner.jpeg",
  },
  {
    title: "Banner Kuliner - Makanan",
    desc: "desain banner promosi menu seafood untuk pemasaran bisnis F&B bergaya dark & moody.||Dark and moody-style promotional banner design for a seafood menu, created for F&B business marketing.",
    tools: [
      ["CorelDRAW", "coreldraw"],
      ["Photoshop", "t:Ps"],
    ],
    href: "https://www.instagram.com/share/GHY1TVjLR",
    media: "assets/designs/seafood-banner.jpeg",
  },
  {
    title: "Desain Carrd Komisi L2D||L2D Commission Carrd Design",
    desc: "Desain carrd untuk komisi model Live2D dan Art||Carrd design for Live2D model and art commissions",
    tools: [["Carrd", "carrd"]],
    href: "https://rennartl2d.carrd.co/?utm_source=ig&utm_medium=social&utm_content=link_in_bio",
    media: "assets/designs/rennartl2d-commission-carrd.jpeg",
  },
];

// Gratis digunakan langsung. Format sama dengan projects, ditambah lencana GRATIS.
export const freebies = [
  {
    title: "Wi-Fi QR Card Generator||Wi-Fi QR Card Generator",
    desc: "Generator kartu QR Wi-Fi interaktif 3D berbasis client-side yang mendukung cetak ukuran A6 serta ekspor PNG, JPG, dan PDF.||Instant, 100% client-side, 3D interactive Wi-Fi QR card generator for printable ISO A6 cards and PNG/JPG/PDF exports.",
    tools: [
      ["HTML", "html5"],
      ["CSS", "css"],
      ["Tailwind CSS", "tailwind"],
      ["Alpine.js", "alpinejs"],
      ["Javascript", "javascript"],
    ],
    file: "raydenlogs.github.io/wifi-qr-card-generator",
    links: [
      ["Live Demo", "https://raydenlogs.github.io/wifi-qr-card-generator/"],
      ["GitHub", "https://github.com/RaydenLogs/wifi-qr-card-generator"],
    ],
    media: "assets/free/wifi-qr-card-generator.png",
  },
  {
    title: "Template Postingan Quotes||Quotes Post Templates",
    desc: "Template desain gratis untuk postingan quotes Instagram, siap diedit.||Free, ready-to-edit templates for Instagram quotes post.",
    tools: [
      ["HTML", "html5"],
      ["CSS", "css"],
      ["Javascript", "javascript"],
    ],
    file: "quotes-template.github.io",
    links: [
      ["Maintenance", "#"],
    ],
    media: "assets/free/maintenance.jpeg",
  },
];

export const quotes = [
  [
    "Kode yang jalan hanyalah pembuka||Working code is only the opening",
    "Kode yang rapi adalah akhirnya||Clean code is the ending",
  ],
  [
    "Mulai dari yang kecil||Start small",
    "Yang besar akan menyusul||The big will follows",
  ],
  [
    "Rapikan hari ini||Tidy up today",
    "Masa depan akan bertepuk tangan||The future will applaud",
  ],
  [
    "AI cuma bantu nulis||AI only helps you write",
    "Bukan gantiin mikir||Not replace your thinking"
  ],
  [
    "Detail yang dirapikan tidak terlihat||The refined details are not visible",
    "Tapi kualitasnya tetap terasa||But the quality is still felt",
  ],
  [
    "Karya terbaik lahir dalam sunyi||The best work is born in silence",
    "Tepuk tangan akan datang di akhir||The applause will come at the end",
  ],
  [
    "Semua programmer berawal dari||All programmers started from",
    "'Hello World.'||'Hello World.'",
  ],
  [
    "Sunyi bukanlah sia-sia||Silence is not in vain",
    "Legenda bekerja tanpa penonton||Legends work without an audience",
  ],
  [
    "Visual tidak pernah bersuara||Visuals never make a sound",
    "Maknanya sampai tanpa bicara||The meaning lands without words",
  ],
  [
    "Kode bisa minta ke AI||You can ask AI for code",
    "Nalar tidak bisa digenerate||Reasoning can't be generated"
  ],
  [
    "AI hanya menggantikan tenaga||AI only replaces the effort",
    "Bukan tanggung jawab!||Not the responsibility!"
  ],
  [
    "Semua memuji hasilnya||Everyone praises the result",
    "Tak ada yang tahu siapa di baliknya||No one knows who is behind it"
  ],
];