import { $, $$ } from "../lib/dom.js";
import { t } from "../i18n.js";
import { about, loves, jobs, projects, models3d, designs, freebies, posts } from "../data/content.js";
import { languages, software, design } from "../data/skills.js";
import { heroSocials, contactSocials } from "../data/socials.js";
import { hasLink } from "../lib/links.js";
import { GITHUB_URL } from "../config.js";
import { ic } from "./icons.js";

const pill = (s) => `<span class="pill">${ic(s[1])}${s[0]}</span>`;
const chip = (s) => `<div class="chip">${ic(s[1])}${s[0]}</div>`;
const tags = (a) => `<div class="tags">${a.map((x) => `<span class="tag">${t(x)}</span>`).join("")}</div>`;
const toolTags = (a) => `<div class="tags">${a.map((x) => `<span class="tag">${ic(x[1])}${x[0]}</span>`).join("")}</div>`;
// Kartu karya dengan preview, judul, deskripsi, tag alat, dan tombol bebas teks
const workCard = (p, free) => `<article class="card"><div class="top"><s></s><s></s><s></s>&nbsp;${p[3]}${free ? `<span class="free">${t("GRATIS||FREE")}</span>` : ""}</div>${media("preview 16:9")}<div class="bd"><h3>${t(p[0])}</h3><p>${t(p[1])}</p>${toolTags(p[2])}<div class="lk">${p[4].map((l) => `<a href="${l[1]}">${t(l[0])}</a>`).join("")}</div></div></article>`;
const media = (label) => `<figure class="slot" data-label="${label}"></figure>`;

export function render() {
  $("#s1").innerHTML = languages.map(pill).join("");
  $("#s2").innerHTML = software.map(pill).join("");
  $("#s3").innerHTML = design.map(pill).join("");
  $("#chips").innerHTML = [...languages, ...software].map(chip).join("");
  $("#chips2").innerHTML = design.map(chip).join("");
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

  $("#jobs").innerHTML = jobs.map((j) => `<div class="job"><button aria-expanded="false"><span class="t">${t(j[0])} <span>/ ${j[1]}</span></span><span class="d">${t(j[2])}</span></button><div class="panel"><div><div class="in"><ul class="pts">${j[3].map((x) => `<li>${t(x)}</li>`).join("")}</ul>${tags(j[4])}</div></div></div></div>`).join("");
  $$(".job>button").forEach((b) => (b.onclick = () => b.setAttribute("aria-expanded", b.nextElementSibling.classList.toggle("open"))));

  $("#projects").innerHTML = projects.map((p) => workCard(p)).join("");
  $("#models").innerHTML = models3d.map((p) => workCard(p)).join("");
  $("#free").innerHTML = freebies.map((p) => workCard(p, true)).join("");
  $("#donateIc").innerHTML = ic("trakteer");
  $("#designs").innerHTML = designs.map((p) => `<a class="card" href="#">${media("desain / design 16:9")}<div class="bd"><h3>${t(p[0])}</h3><p>${t(p[1])}</p>${toolTags(p[2])}</div></a>`).join("");
  $("#posts").innerHTML = posts.map((p) => `<a class="card" href="#">${media("cover 16:9")}<div class="bd"><h3>${t(p[0])}</h3><p>${t(p[1])}</p>${tags(p[2])}</div></a>`).join("");

  // Hanya sosmed yang punya link. Jika tidak ada satu pun, seluruh grid disembunyikan
  const live = heroSocials.filter((s) => hasLink(s.href));
  const grid = $("#heroSocials");
  grid.hidden = live.length === 0;
  grid.innerHTML = live.map((s) => `<a class="sb" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}" title="${s.name}">${ic(s.icon)}</a>`).join("");
  $$("[data-gh]").forEach((a) => { a.innerHTML = ic("github"); a.href = GITHUB_URL; });
  $("#soc").innerHTML = contactSocials.map((s) => `<a href="${s.href}">${s.name}</a>`).join("");
  $("#fsoc").innerHTML = contactSocials.slice(0, 4).map((s) => `<a href="${s.href}">${s.name}</a>`).join("");
}
