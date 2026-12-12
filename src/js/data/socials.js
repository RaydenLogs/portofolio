// Ikon sosmed di hero (kanan blok info): kolom kanan diisi dulu dari atas ke bawah, 3 baris per kolom.
// href kosong atau "#" = tombolnya tidak ditampilkan, dan jika semua kosong grid ikut hilang.
export const heroSocials = [
  { name: "YouTube", icon: "youtube", href: "" },
  { name: "Instagram", icon: "instagram", href: "" },
  { name: "Discord", icon: "discord", href: "" },
  { name: "X", icon: "x", href: "" },
  { name: "Threads", icon: "threads", href: "" },
  { name: "LinkedIn", icon: "linkedin", href: "" },
];
// Daftar teks di section kontak dan footer
export const contactSocials = ["GitHub", "Instagram", "Roblox", "LinkedIn", "Discord", "YouTube", "X", "Threads"].map((name) => ({ name, href: "#" }));
