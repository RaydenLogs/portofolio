import { $, $$ } from "../lib/dom.js";
import { t } from "../i18n.js";
import { about, loves, jobs, projects, models3d, designs, freebies } from "../data/content.js";
import { languages, software, design } from "../data/skills.js";
import { heroSocials, contactSocials } from "../data/socials.js";
import { hasLink } from "../lib/links.js";
import { GITHUB_URL, TRAKTEER_URL } from "../config.js";
import { ic } from "./icons.js";

const VIDEO = /\.(mp4|webm)$/i;

const pill = (s) => `<span class="pill">${ic(s[1])}${s[0]}</span>`;
const tags = (a) => `<div class="tags">${a.map((x) => `<span class="tag">${t(x)}</span>`).join("")}</div>`;
const toolTags = (a) => `<div class="tags">${a.map((x) => `<span class="tag">${ic(x[1])}${x[0]}</span>`).join("")}</div>`;
const jobMark = (role) => {
  if (role === "Graphic Designer") return `<svg class="job-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.4L7.5 1.9C7.1 1.5 6.5 1.5 6.1 1.9L1.9 6.1C1.5 6.5 1.5 7.1 1.9 7.5L6.4 12L7.8 10.6L4 6.8L6.8 4L8.2 5.4L6.8 6.8L8.2 8.2L9.6 6.8L10.6 7.8L12 6.4ZM12 17.6L16.5 22.1C16.9 22.5 17.5 22.5 17.9 22.1L22.1 17.9C22.5 17.5 22.5 16.9 22.1 16.5L17.6 12L16.2 13.4L20 17.2L17.2 20L15.8 18.6L17.2 17.2L15.8 15.8L14.4 17.2L13.4 16.2L12 17.6ZM4.4 17.2L15.6 6L18.6 9L7.4 20.2L6.8 19.8L6.8 18.6L5.6 18.6L5.6 17.4L4.4 17.2ZM16.8 4.8L18.4 3.2C19.3 2.3 20.7 2.3 21.6 3.2C22.5 4.1 22.5 5.5 21.6 6.4L20 8L16.8 4.8ZM2.5 21.7C2.3 21.5 2.2 21.2 2.4 20.9L3.6 18.5L5.9 20.8L3.5 22C3.2 22.1 2.8 22 2.5 21.7Z"/><circle cx="6.5" cy="6.5" r="1.5"/></svg>`;
  if (role === "Video Editing") return `<svg class="job-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3H20C21.1 3 22 3.9 22 5V17.2L17.8 13H14.5C13.67 13 13 13.67 13 14.5V17.8L16.2 21H4C2.9 21 2 20.1 2 19V5C2 3.9 2.9 3 4 3ZM4.5 5C4.22 5 4 5.22 4 5.5V6.5C4 6.78 4.22 7 4.5 7H5.5C5.78 7 6 6.78 6 6.5V5.5C6 5.22 5.78 5 5.5 5H4.5ZM4.5 9C4.22 9 4 9.22 4 9.5V10.5C4 10.78 4.22 11 4.5 11H5.5C5.78 11 6 10.78 6 10.5V9.5C6 9.22 5.78 9 5.5 9H4.5ZM4.5 13C4.22 13 4 13.22 4 13.5V14.5C4 14.78 4.22 15 4.5 15H5.5C5.78 15 6 14.78 6 14.5V13.5C6 13.22 5.78 13 5.5 13H4.5ZM4.5 17C4.22 17 4 17.22 4 17.5V18.5C4 18.78 4.22 19 4.5 19H5.5C5.78 19 6 18.78 6 18.5V17.5C6 17.22 5.78 17 5.5 17H4.5ZM18.5 5C18.22 5 18 5.22 18 5.5V6.5C18 6.78 18.22 7 18.5 7H19.5C19.78 7 20 6.78 20 6.5V5.5C20 5.22 19.78 5 19.5 5H18.5ZM18.5 9C18.22 9 18 9.22 18 9.5V10.5C18 10.78 18.22 11 18.5 11H19.5C19.78 11 20 10.78 20 10.5V9.5C20 9.22 19.78 9 19.5 9H18.5ZM15 15H17.1L21.1 19L19 21.1L15 17.1V15ZM21.7 19.6L22.5 20.4C23.1 21 23.1 21.9 22.5 22.5C21.9 23.1 21 23.1 20.4 22.5L19.6 21.7L21.7 19.6Z"/></svg>`;
  return `<span class="job-code" aria-hidden="true">&lt;/&gt;</span>`;
};

// Preview kartu. Gambar atau video sesuai ekstensi, tanpa media = placeholder.
const media = (src, label, alt) => {
  if (!src) return `<figure class="slot" data-label="${label}"></figure>`;
  const el = VIDEO.test(src)
    ? `<video src="${src}" autoplay muted loop playsinline preload="metadata"></video>`
    : `<img src="${src}" alt="${alt}" loading="lazy" decoding="async">`;
  return `<figure class="slot" data-label="${label}">${el}</figure>`;
};

const workCard = (p, free) => `<article class="card"><div class="top"><s></s><s></s><s></s>&nbsp;${p.file}${free ? `<span class="free">${t("GRATIS||FREE")}</span>` : ""}</div>${media(p.media, "preview 16:9", t(p.title))}<div class="bd"><h3>${t(p.title)}</h3><p>${t(p.desc)}</p>${toolTags(p.tools)}<div class="lk">${p.links.map((l) => `<a href="${l[1]}">${t(l[0])}</a>`).join("")}</div></div></article>`;

const linkCard = (p, tagHtml) => `<a class="card" href="${p.href}">${media(p.media, "cover 16:9", t(p.title))}<div class="bd"><h3>${t(p.title)}</h3><p>${t(p.desc)}</p>${tagHtml}</div></a>`;

export function render() {
  $("#s1").innerHTML = languages.map(pill).join("");
  $("#s2").innerHTML = software.map(pill).join("");
  $("#s3").innerHTML = design.map(pill).join("");
  $("#about").innerHTML = about.map((x) => `<li>${t(x)}</li>`).join("");

  $("#loves").innerHTML = loves.map((l, i) => `<button class="tab" aria-expanded="false" data-i="${i}">${t(l[0])}<i>›</i></button>`).join("");
  $("#lovep").innerHTML = `<div class="panel"><div><div class="in"><ul class="pts"></ul></div></div></div>`;
  $$("#loves .tab").forEach((b) => (b.onclick = () => {
    const panel = $("#lovep .panel"), wasOpen = b.getAttribute("aria-expanded") === "true";
    $$("#loves .tab").forEach((x) => x.setAttribute("aria-expanded", "false"));
    if (wasOpen) return panel.classList.remove("open");
    b.setAttribute("aria-expanded", "true");
    $("#lovep ul").innerHTML = loves[b.dataset.i][1].map((x) => `<li>${t(x)}</li>`).join("");
    panel.classList.add("open");
  }));

  const chevron = `<svg class="job-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>`;
  $("#jobs").innerHTML = jobs.length
    ? jobs.map((j) => {
        const hasTags = Array.isArray(j.tags) && j.tags.length > 0;
        const hasPoints = Array.isArray(j.points) && j.points.length > 0;
        return `<article class="job"><div class="job-rail" aria-hidden="true"><span class="job-mark">${jobMark(j.role)}</span>${hasTags ? `<span class="job-line"></span>` : ""}</div><div class="job-card"><button type="button" aria-expanded="false"${hasPoints ? "" : " disabled"}><span class="job-main"><span class="t">${t(j.role)} <span>/ ${j.place}</span></span><span class="job-meta"><span>${t(j.type || "Pengalaman||Experience")}</span><span class="d">${t(j.period)}</span></span></span>${hasPoints ? chevron : ""}</button>${hasPoints ? `<div class="panel"><div><div class="in"><ul class="pts">${j.points.map((x) => `<li>${t(x)}</li>`).join("")}</ul></div></div></div>` : ""}</div>${hasTags ? `<span class="job-elbow" aria-hidden="true"></span>${tags(j.tags)}` : ""}</article>`;
      }).join("")
    : `<p class="hint">${t("Belum ada jejak yang ditampilkan.||No journey entries yet.")}</p>`;
  $$(".job-card > button").forEach((b) => {
    const panel = b.nextElementSibling;
    if (panel) b.onclick = () => b.setAttribute("aria-expanded", String(panel.classList.toggle("open")));
  });

  $("#projects").innerHTML = projects.map((p) => workCard(p)).join("");
  $("#models").innerHTML = models3d.map((p) => workCard(p)).join("");
  $("#free").innerHTML = freebies.map((p) => workCard(p, true)).join("");
  $("#designs").innerHTML = designs.map((p) => linkCard(p, toolTags(p.tools))).join("");
  $("#donateIc").innerHTML = ic("trakteer");
  const donate = $("#donate");
  if (donate) {
    donate.hidden = !hasLink(TRAKTEER_URL);
    if (hasLink(TRAKTEER_URL)) donate.href = TRAKTEER_URL;
  }

  // Media yang gagal dimuat dihapus agar placeholder tampil lagi.
  $$(".card .slot > :is(img,video)").forEach((el) => el.addEventListener("error", () => el.remove(), { once: true }));

  // Hanya sosmed dengan link yang tampil. Semua kosong = grid disembunyikan.
  const live = heroSocials.filter((s) => hasLink(s.href));
  const grid = $("#heroSocials");
  grid.hidden = live.length === 0;
  grid.innerHTML = live.map((s) => `<a class="sb" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}" title="${s.name}">${ic(s.icon)}</a>`).join("");
  $$("[data-gh]").forEach((a) => { a.innerHTML = ic("github"); a.href = GITHUB_URL; });
  $$("[data-ic]").forEach((el) => { el.innerHTML = ic(el.dataset.ic); });
  const liveContacts = contactSocials.filter((s) => hasLink(s.href));
  $("#soc").innerHTML = liveContacts.map((s) => `<a href="${s.href}" target="_blank" rel="noopener">${ic(s.icon)}<span>${s.name}</span><i aria-hidden="true">↗</i></a>`).join("");
  $("#fsoc").innerHTML = liveContacts.slice(0, 4).map((s) => `<a href="${s.href}" target="_blank" rel="noopener">${s.name}</a>`).join("");
}
