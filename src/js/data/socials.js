import { waLink } from "../lib/links.js";
import {
  DISCORD_URL,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  ROBLOX_URL,
  THREADS_URL,
  X_URL,
  YOUTUBE_URL,
} from "../config.js";

/*
 * Sosmed di hero. Kolom kanan terisi dulu, 3 baris per kolom.
 * href kosong atau "#" = tombol tidak tampil. Semua kosong = grid hilang.
 */
export const heroSocials = [
  { name: "YouTube", icon: "youtube", href: YOUTUBE_URL },
  { name: "Instagram", icon: "instagram", href: INSTAGRAM_URL },
  { name: "Discord", icon: "discord", href: DISCORD_URL },
  { name: "X", icon: "x", href: X_URL },
  { name: "Threads", icon: "threads", href: THREADS_URL },
  { name: "LinkedIn", icon: "linkedin", href: LINKEDIN_URL },
];
// Daftar sosial di section kontak. Nama platform dan href disimpan di satu tempat.
export const contactSocials = [
  { name: "GitHub", icon: "github", href: GITHUB_URL },
  { name: "LinkedIn", icon: "linkedin", href: LINKEDIN_URL },
  { name: "Instagram", icon: "instagram", href: INSTAGRAM_URL },
  { name: "X", icon: "x", href: X_URL },
  { name: "Discord", icon: "discord", href: DISCORD_URL },
  { name: "YouTube", icon: "youtube", href: YOUTUBE_URL },
  { name: "Threads", icon: "threads", href: THREADS_URL },
  { name: "WhatsApp", icon: "whatsapp", href: waLink() || "#" },
  { name: "Roblox", icon: "roblox", href: ROBLOX_URL },
];
