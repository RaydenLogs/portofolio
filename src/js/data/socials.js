import { waLink } from "../lib/links.js";

/*
 * Sosmed di hero. Kolom kanan terisi dulu, 3 baris per kolom.
 * href kosong atau "#" = tombol tidak tampil. Semua kosong = grid hilang.
 */
export const heroSocials = [
  { name: "YouTube", icon: "youtube", href: "" },
  { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/rayden.logs/" },
  { name: "Discord", icon: "discord", href: "https://discord.gg/PdnNvXv7k" },
  { name: "X", icon: "x", href: "" },
  { name: "Threads", icon: "threads", href: "https://www.threads.com/@rayden.logs" },
  { name: "LinkedIn", icon: "linkedin", href: "" },
];
// Daftar teks di section kontak dan footer. WhatsApp mengikuti WHATSAPP_NUMBER di config.js.
export const contactSocials = ["GitHub", "Instagram", "WhatsApp", "Roblox", "LinkedIn", "Discord", "YouTube", "X", "Threads"].map((name) => ({
  name,
  href: name === "WhatsApp" ? waLink() || "#" : "#",
}));
