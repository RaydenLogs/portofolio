import { $$ } from "../lib/dom.js";
import { AVATAR_IMAGE } from "../config.js";

// Memasang foto profil di hero dan header. Gagal dimuat = placeholder tetap tampil.
export function initAvatar() {
  if (!AVATAR_IMAGE) return;
  const root = document.body.dataset.root || "";
  const src = /^(https?:)?\//.test(AVATAR_IMAGE) ? AVATAR_IMAGE : root + AVATAR_IMAGE;
  $$(".avatar, #hdrAv").forEach((box) => {
    const img = new Image();
    img.alt = box.id === "hdrAv" ? "" : "Foto profil";
    img.width = 1;
    img.height = 1;
    img.decoding = "async";
    img.onload = () => box.append(img);
    img.src = src;
  });
}
