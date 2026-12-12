import { $, $$ } from "./lib/dom.js";

// Format teks dua bahasa: "Indonesia||English"
let lang = "id";
const subs = [];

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
  if (save) try { localStorage.setItem("lg", l); } catch {}
  apply();
}

export function initLang() {
  try { if (localStorage.getItem("lg") === "en") lang = "en"; } catch {}
  $("#lg").onclick = () => setLang(lang === "id" ? "en" : "id");
  apply();
}
