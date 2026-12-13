import { WHATSAPP_NUMBER } from "../config.js";

// Link valid jika terisi dan bukan "#".
export const hasLink = (href) => typeof href === "string" && href.trim() !== "" && href.trim() !== "#";

// Link wa.me, atau "" jika nomor belum diisi. Teks opsional sebagai pesan awal.
export const waLink = (text) => {
  const n = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (n.length < 8) return "";
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
};
