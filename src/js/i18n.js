import { $, $$ } from "./lib/dom.js";

// Teks dua bahasa: "Indonesia||English".
const LANG_KEY = "lg";
const ID_ZONES = new Set(["Asia/Jakarta", "Asia/Pontianak", "Asia/Makassar", "Asia/Jayapura", "Asia/Ujung_Pandang"]);
let lang = "id";
const subs = [];

const savedLang = () => {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return v === "id" || v === "en" ? v : null;
  } catch {
    return null;
  }
};

// Lokasi diperkirakan dari zona waktu perangkat, lalu locale sebagai cadangan.
const detectLang = () => {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (zone) return ID_ZONES.has(zone) ? "id" : "en";
  } catch {}
  return /^id(?:[-_]|$)/i.test(navigator.language || "") ? "id" : "en";
};

export const getLang = () => lang;
export const t = (s) => { const p = s.split("||"); return lang === "en" && p[1] !== undefined ? p[1] : p[0]; };
export const onLang = (fn) => { subs.push(fn); };

function apply() {
  document.documentElement.lang = lang;
  $$("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t)));
  $$("[data-p]").forEach((e) => (e.placeholder = t(e.dataset.p)));
  $$("#lg b").forEach((b) => b.classList.toggle("on", b.dataset.l === lang));
  subs.forEach((fn) => fn(lang));
}

export function setLang(l, save = true) {
  lang = l;
  if (save) try { localStorage.setItem(LANG_KEY, l); } catch {}
  apply();
}

export function initLang() {
  lang = savedLang() || detectLang();
  $("#lg").onclick = () => setLang(lang === "id" ? "en" : "id");
  apply();
}
