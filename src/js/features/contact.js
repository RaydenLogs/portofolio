import { $, $$, toast } from "../lib/dom.js";
import { t, onLang } from "../i18n.js";
import { EMAIL } from "../config.js";
import { templates } from "../data/templates.js";
import { waLink } from "../lib/links.js";

const MODE_KEY = "cm";
let mode = "email";

export async function copyMail() {
  try { await navigator.clipboard.writeText(EMAIL); toast(t("email disalin||email copied")); }
  catch { toast(EMAIL); }
}

const fill = (tpl, v) => t(tpl).replaceAll("{name}", v.name).replaceAll("{message}", v.message);

// Nilai form. Pratinjau memakai penanda jika kolom masih kosong.
function read(preview) {
  const name = $("#nm").value.trim(), message = $("#msg").value.trim();
  return {
    name: name || (preview ? t("[nama]||[name]") : ""),
    message: message || (preview ? t("[pesan]||[message]") : ""),
  };
}

function compose(v) {
  return mode === "email"
    ? { subject: fill(templates.emailSubject, v), body: fill(templates.emailBody, v) }
    : { text: fill(templates.waText, v) };
}

function refresh() {
  const c = compose(read(true));
  $("#preview").textContent = mode === "email" ? `${t("Subjek||Subject")}: ${c.subject}\n\n${c.body}` : c.text;
  $("#hint").textContent = mode === "email"
    ? t("Membuka aplikasi email dengan pesan terisi.||Opens your email app with the message filled in.")
    : t("Membuka WhatsApp dengan pesan terisi.||Opens WhatsApp with the message filled in.");
}

export function setMode(next, save = true) {
  mode = next === "wa" ? "wa" : "email";
  $("#mode").dataset.mode = mode;
  $$("#mode button").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.mode === mode)));
  if (save) try { localStorage.setItem(MODE_KEY, mode); } catch {}
  refresh();
}

function send(e) {
  e.preventDefault();
  const v = read(false), out = $("#out");
  if (!v.name || !v.message) { out.textContent = t("isi nama dan pesan dulu.||fill in your name and message first."); return; }
  const c = compose(v);
  if (mode === "email") {
    out.textContent = t("> membuka email…||> opening email…");
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(c.body)}`;
    return;
  }
  const link = waLink(c.text);
  if (!link) { toast(t("isi WHATSAPP_NUMBER di config.js||set WHATSAPP_NUMBER in config.js")); return; }
  out.textContent = t("> membuka WhatsApp…||> opening WhatsApp…");
  open(link, "_blank", "noopener");
}

export function initContact() {
  $("#mail").textContent = EMAIL;
  $("#copy").onclick = copyMail;

  $$("#mode button").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
  $("#msgForm").addEventListener("submit", send);
  $("#msgForm").addEventListener("input", refresh);
  $("#msg").addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") $("#msgForm").requestSubmit();
  });
  onLang(refresh);

  let saved = "email";
  try { saved = localStorage.getItem(MODE_KEY) || "email"; } catch {}
  setMode(saved, false);

}
