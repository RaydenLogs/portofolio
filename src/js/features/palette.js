import { $ } from "../lib/dom.js";
import { t, getLang, setLang } from "../i18n.js";
import { toggleTheme } from "./theme.js";
import { copyMail } from "./contact.js";

const root = () => document.body.dataset.root || "";
const go = (id) => () => {
  const el = $(id);
  if (el) el.scrollIntoView();
  else location.href = root() + id;
};
const goPage = (p) => () => { location.href = root() + p; };
const commands = () => [
  ["Ke atas||Top", "home", () => scrollTo(0, 0)],
  ...(root() ? [["Beranda||Home", "/", goPage("")]] : []),
  ["Resume||Resume", "/resume", goPage("resume/")],
  ["Bahasa & Software||Languages & Software", "#stack", go("#stack")],
  ["Tentang||About", "#tentang", go("#tentang")],
  ["Jejak||Journey", "#jejak", go("#jejak")],
  ["Proyek||Projects", "#proyek", go("#proyek")],
  ["Semua Proyek||All Projects", "/projects", goPage("projects/")],
  ["Model 3D||3D Models", "#model3d", go("#model3d")],
  ["Semua Model 3D||All 3D Models", "/models", goPage("models/")],
  ["Desain||Designs", "#desain", go("#desain")],
  ["Semua Desain||All Designs", "/designs", goPage("designs/")],
  ["Gratis||Free To Use", "#gratis", go("#gratis")],
  ["Item Gratis||Free Items", "/freebies", goPage("freebies/")],
  ["Kontak||Contact", "#kontak", go("#kontak")],
  ["Lisensi||License", "/license", goPage("license/")],
  ["Kebijakan Privasi||Privacy Policy", "/privacy", goPage("privacy/")],
  ["Ketentuan Layanan||Terms of Service", "/terms", goPage("terms/")],
  ["Salin email||Copy email", "copy", copyMail],
  ["Ganti tema||Toggle theme", "theme", toggleTheme],
  ["Ganti bahasa||Switch language", "ID/EN", () => setLang(getLang() === "id" ? "en" : "id")],
];

export function initPalette() {
  const pal = $("#pal"), input = $("#pi"), list = $("#pl");
  let sel = 0, cur = [];
  const rend = () => {
    const q = input.value.toLowerCase();
    cur = commands().filter((c) => t(c[0]).toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(cur.length - 1, 0));
    list.innerHTML = cur.map((c, i) => `<li class="${i === sel ? "sel" : ""}" data-i="${i}">${t(c[0])}<em>${c[1]}</em></li>`).join("");
  };
  const toggle = (open) => { pal.classList.toggle("open", open); if (open) { input.value = ""; sel = 0; rend(); input.focus(); } };
  const run = (i) => { const c = cur[i]; if (!c) return; toggle(false); c[2](); };

  list.onclick = (e) => { const li = e.target.closest("li"); if (li) run(+li.dataset.i); };
  pal.onclick = (e) => { if (e.target === pal) toggle(false); };
  input.oninput = () => { sel = 0; rend(); };
  input.onkeydown = (e) => {
    if (e.key === "ArrowDown") { sel = Math.min(sel + 1, cur.length - 1); rend(); e.preventDefault(); }
    if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); rend(); e.preventDefault(); }
    if (e.key === "Enter") run(sel);
  };
  addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); toggle(!pal.classList.contains("open")); }
    if (e.key === "Escape") toggle(false);
  });
  $("#kbd").onclick = () => toggle(true);
}
