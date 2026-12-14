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
  if (role === "Graphic Designer") return `<svg class="job-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10l5 5v10l-5 5H7l-5-5V7zm1.5 2L4 7.5V16l4.5 4H16l4-4V8l-4-4zM8 16.5V14l7.8-7.8 2.8 2.8L10.8 16.8H8zm2-1h.5l5.8-5.8-.5-.5-5.8 5.8zm7.7-8.7.8-.8c.4-.4 1-.4 1.4 0l.1.1c.4.4.4 1 0 1.4l-.8.8z"/><circle cx="6.5" cy="6.5" r="1.5"/></svg>`;
  if (role === "Video Editing") return `<svg class="job-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zm2 2v10h14V7zm2.5 2 7 3.5-7 3.5zm2 2v3l3-1.5z"/></svg>`;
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
