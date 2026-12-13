import { $, reduceMotion } from "../lib/dom.js";
import { t, onLang } from "../i18n.js";
import { bannerLines } from "../data/content.js";

let token = 0;
const setFinal = () => { token++; $(".q1").textContent = t(bannerLines[0]); $(".q2").textContent = t(bannerLines[1]); };

export const initBanner = () => onLang(setFinal);

// Efek ketik, dijalankan sekali saat halaman dibuka.
export async function playBanner() {
  if (reduceMotion) return;
  const my = ++token, els = [$(".q1"), $(".q2")];
  els.forEach((e) => (e.textContent = ""));
  for (let i = 0; i < 2; i++)
    for (const c of t(bannerLines[i])) {
      if (my !== token) return;
      els[i].textContent += c;
      await new Promise((r) => setTimeout(r, 28));
    }
}
