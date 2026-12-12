import { $, toast } from "../lib/dom.js";
import { t, getLang } from "../i18n.js";
import { EMAIL, TRAKTEER_URL } from "../config.js";

export async function copyMail() {
  try { await navigator.clipboard.writeText(EMAIL); toast(t("email disalin||email copied")); }
  catch { toast(EMAIL); }
}

export function initContact() {
  $("#mail").textContent = EMAIL;
  $("#donate").href = TRAKTEER_URL;
  $("#copy").onclick = copyMail;
  $("#nm").addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const name = e.target.value.trim();
    if (!name) { $("#out").textContent = t("nama belum diisi.||name is empty."); return; }
    $("#out").textContent = t("> halo, {n}. membuka email…||> hi, {n}. opening email…").replace("{n}", name);
    const subject = (getLang() === "en" ? "Hello from " : "Halo dari ") + name;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
  });
}
