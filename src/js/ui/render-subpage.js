import { $, $$, toast } from "../lib/dom.js";
import { t } from "../i18n.js";
import { EMAIL, GITHUB_URL, RESUME_URL, TRAKTEER_URL } from "../config.js";
import { hasLink } from "../lib/links.js";
import { contactSocials } from "../data/socials.js";
import { ic } from "./icons.js";
import { workCard, linkCard } from "./cards.js";
import { pageTitles, categoryOrder, categoryPages, resumePage, licensePage, privacyPage, termsPage } from "../data/pages.js";

const copyIcon = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>`;
const chevIcon = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;

const docIcon = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>`;
const printIcon = `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>`;

function fillTokens(str, root) {
  const map = {
    "{github}": `<a href="${GITHUB_URL}" target="_blank" rel="noopener">github.com/RaydenLogs</a>`,
    "{licenseChip}": `<code class="code-pill">LICENSE</code>`,
    "{license}": `<a href="${root}license/">${t("Lisensi MIT||MIT License")}</a>`,
    "{privacy}": `<a href="${root}privacy/">${t("Kebijakan Privasi||Privacy Policy")}</a>`,
    "{terms}": `<a href="${root}terms/">${t("Ketentuan Layanan||Terms of Service")}</a>`,
    "{email}": `<a href="mailto:${EMAIL}">${EMAIL}</a>`,
    "{contact}": `<a href="${root}#kontak">${t("Kontak||Contact")}</a>`,
  };
  return t(str).replace(/\{(github|licenseChip|license|privacy|terms|email|contact)\}/g, (m) => map[m] || m);
}

function renderResume(root) {
  const r = resumePage;
  const pdfActions = hasLink(RESUME_URL)
    ? `<a class="btn" href="${RESUME_URL}" target="_blank" rel="noopener">${t(r.openPdfBtn)}</a><a class="btn" href="${RESUME_URL}" download>${t(r.downloadPdfBtn)}</a>`
    : "";
  const c = r.contactLine;
  const ghName = c.github.replace(/^https?:\/\//, "");
  const siteName = c.website.replace(/^https?:\/\//, "");

  return {
    crumb: t(r.crumb),
    title: t(r.title),
    updated: "",
    lead: t(r.lead),
    body: `
      <div class="doc-viewer">
        <div class="doc-bar">
          <span class="doc-file">${docIcon}<span>${r.fileLabel}${hasLink(RESUME_URL) ? ".pdf" : ".html"}</span></span>
          <div class="doc-actions">
            ${pdfActions}
            <button type="button" class="btn pri" id="printResume" data-ripple>${printIcon}<span>${t(r.printBtn)}</span></button>
          </div>
        </div>
        <div class="doc-frame">
          <article class="resume-sheet" aria-label="${t(r.title)}">
            <div class="resume-top">
              <div>
                <div class="resume-name">${c.name}</div>
                <p class="resume-sub">${c.aliases} · ${t(c.location)}</p>
              </div>
              <div class="resume-links">
                <a href="mailto:${c.email}">${c.email}</a>
                <a href="${root}">${siteName}</a>
                <a href="${c.github}" target="_blank" rel="noopener">${ghName}</a>
              </div>
            </div>

            <div class="resume-block">
              <h2>${t(r.summaryTitle)}</h2>
              <p class="resume-copy">${t(r.summary)}</p>
            </div>

            <div class="resume-block">
              <h2>${t(r.skillsTitle)}</h2>
              <div class="resume-skills">
                ${r.skillGroups.map((g) => `<div class="resume-skill-row"><strong>${t(g.label)}</strong><span>${g.items.join(", ")}</span></div>`).join("")}
              </div>
            </div>

            <div class="resume-block">
              <h2>${t(r.experienceTitle)}</h2>
              <div class="resume-items">
                ${r.jobs.map((j) => `
                  <div class="resume-item">
                    <div class="resume-item-head">
                      <strong>${t(j.role)} <span>/ ${j.place}</span></strong>
                      <time>${t(j.period)}</time>
                    </div>
                    <div class="resume-item-type">${t(j.type || "Pengalaman||Experience")}</div>
                    <ul class="pts">${j.points.map((p) => `<li>${t(p)}</li>`).join("")}</ul>
                    ${j.tags?.length ? `<div class="resume-tags">${j.tags.map((x) => t(x)).join(" · ")}</div>` : ""}
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="resume-block">
              <h2>${t(r.projectsTitle)}</h2>
              <div class="resume-items">
                ${r.projects.map((p) => `
                  <div class="resume-item">
                    <div class="resume-item-head">
                      <strong>${t(p.title)}</strong>
                      <time>${p.tools.map((x) => x[0]).join(", ")}</time>
                    </div>
                    <p class="resume-copy">${t(p.desc).replace(/\n/g, " ")}</p>
                  </div>
                `).join("")}
              </div>
            </div>
          </article>
        </div>
      </div>
    `,
  };
}

const docTabs = [
  ["license", "Lisensi||License"],
  ["privacy", "Privasi||Privacy"],
  ["terms", "Ketentuan||Terms"],
];

const mitBlock = (m) => `
  <figure class="mit-box">
    <div class="mit-bar">
      <span class="doc-file">${docIcon}<span>${m.file}</span></span>
      <button type="button" class="btn" id="copyMit" data-ripple>${copyIcon}<span>${t("Salin teks||Copy text")}</span></button>
    </div>
    <div class="mit-body" id="mitText">
      <p class="mit-copy">${m.copyright}</p>
      ${m.paragraphs.map((p) => `<p>${p}</p>`).join("")}
    </div>
  </figure>`;

function renderCategory(slug, root) {
  const data = categoryPages[slug];
  const tabs = categoryOrder.map((key) => {
    const item = categoryPages[key];
    return key === slug
      ? `<span aria-current="page">${t(item.label)}</span>`
      : `<a href="${root}${key}/">${t(item.label)}</a>`;
  }).join("");

  const cards = data.items.length
    ? `<div class="grid${data.layout === "posts" ? " posts" : ""}">${data.items.map((p) => (data.card === "design" ? linkCard(p, root) : workCard(p, data.free, root))).join("")}</div>`
    : `<div class="cat-empty"><p>${t("Belum ada karya di kategori ini.||No work in this category yet.")}</p><a class="btn" href="${root}#${data.anchor}">${t("Kembali ke beranda||Back to home")}</a></div>`;

  return {
    crumb: t(data.crumb),
    title: t(data.title),
    updated: "",
    lead: t(data.lead),
    body: `<nav class="cat-bar" aria-label="${t("Kategori karya||Work categories")}"><div class="cat-tabs">${tabs}</div></nav><h2 class="sr-only">${t("Daftar karya||List of work")}</h2>${cards}`,
  };
}

function renderDoc(data, page, root) {
  const secs = data.sections;
  const id = (i) => `${page}-${i + 1}`;
  const no = (i) => String(i + 1).padStart(2, "0");

  const tabs = `
    <nav class="doc-tabs" aria-label="${t("Dokumen hukum||Legal documents")}">
      ${docTabs.map(([slug, label]) => slug === page
        ? `<span class="on" aria-current="page">${t(label)}</span>`
        : `<a href="${root}${slug}/">${t(label)}</a>`).join("")}
    </nav>`;

  const glance = data.glance?.length ? `
    <div class="doc-glance" role="group" aria-label="${t("Ringkasan singkat||At a glance")}">
      <p class="glance-label">${t("Ringkasan singkat||At a glance")}</p>
      <div class="glance-grid">
        ${data.glance.map((g) => `<div class="glance-card"><strong>${t(g.title)}</strong><p>${t(g.text)}</p></div>`).join("")}
      </div>
    </div>` : "";

  const toc = `
    <nav class="toc" aria-label="${t("Daftar isi||Table of contents")}">
      <button type="button" class="toc-toggle" aria-expanded="false" aria-controls="tocList">
        <span>${t("Daftar isi||Table of contents")}</span><span class="toc-n">${secs.length}</span>${chevIcon}
      </button>
      <p class="toc-title">${t("Daftar isi||Table of contents")}</p>
      <ol id="tocList">
        ${secs.map((s, i) => `<li><a href="#${id(i)}"><span>${no(i)}</span>${t(s.heading)}</a></li>`).join("")}
      </ol>
    </nav>`;

  const body = secs.map((s, i) => `
    <section class="doc-sec" id="${id(i)}">
      <h2><span class="sec-no" aria-hidden="true">${no(i)}</span>${t(s.heading)}</h2>
      ${(s.paragraphs || []).map((p) => `<p>${fillTokens(p, root)}</p>`).join("")}
      ${s.mit ? mitBlock(data.mit) : ""}
      ${s.bullets ? `<ul class="pts">${s.bullets.map((b) => `<li>${fillTokens(b, root)}</li>`).join("")}</ul>` : ""}
    </section>`).join("");

  return {
    crumb: t(data.crumb),
    title: t(data.title),
    updated: data.updated ? t(data.updated) : "",
    lead: fillTokens(data.lead, root),
    body: `
      ${tabs}
      ${glance}
      <div class="doc-layout">
        ${toc}
        <div class="doc-main">
          ${body}
          <a class="to-top" href="#top">↑ ${t("Kembali ke atas||Back to top")}</a>
        </div>
      </div>`,
  };
}

let spy;
let hashDone = false;

// Interaksi halaman dokumen: buka-tutup daftar isi, penanda bagian aktif, salin lisensi.
function initDocUi() {
  spy?.disconnect();
  const toc = $(".toc");
  if (!toc) return;

  const toggle = $(".toc-toggle", toc);
  toggle.onclick = () => {
    const open = toc.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  };

  const links = $$("#tocList a", toc);
  const mark = (hash) => links.forEach((a) => {
    const on = a.getAttribute("href") === hash;
    a.classList.toggle("on", on);
    if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
  });
  links.forEach((a) => a.addEventListener("click", () => {
    mark(a.getAttribute("href"));
    toc.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  const secs = $$(".doc-sec");
  if ("IntersectionObserver" in window) {
    spy = new IntersectionObserver((entries) => {
      const hit = entries.filter((e) => e.isIntersecting).sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top)[0];
      if (hit) mark(`#${hit.target.id}`);
    }, { rootMargin: "-80px 0px -65% 0px" });
    secs.forEach((el) => spy.observe(el));
  }

  const copy = $("#copyMit");
  if (copy) copy.onclick = async () => {
    const text = $("#mitText").innerText.trim();
    try { await navigator.clipboard.writeText(text); toast(t("lisensi disalin||license copied")); }
    catch { toast(t("gagal menyalin||copy failed")); }
  };

  // Konten dibuat lewat JS, jadi lompatan ke #bagian dilakukan manual saat pertama dimuat.
  if (!hashDone && location.hash) {
    hashDone = true;
    try { $(decodeURIComponent(location.hash))?.scrollIntoView(); } catch {}
  }
}

export function renderSubpage() {
  const page = document.body.dataset.page;
  const root = document.body.dataset.root || "";
  if (pageTitles[page]) document.title = t(pageTitles[page]);

  let view;
  if (page === "resume") view = renderResume(root);
  else if (categoryPages[page]) view = renderCategory(page, root);
  else if (page === "license") view = renderDoc(licensePage, page, root);
  else if (page === "privacy") view = renderDoc(privacyPage, page, root);
  else view = renderDoc(termsPage, page, root);

  $("#crumbCur").textContent = view.crumb;
  $("#pageTitle").textContent = view.title;
  const meta = $("#pageMeta");
  meta.hidden = !view.updated;
  meta.textContent = view.updated;
  $("#pageLead").innerHTML = view.lead;
  $("#pageBody").innerHTML = view.body;

  // Media yang gagal dimuat dihapus agar placeholder tampil lagi.
  $$("#pageBody .card .slot > :is(img,video)").forEach((el) => el.addEventListener("error", () => el.remove(), { once: true }));

  const printBtn = $("#printResume");
  if (printBtn) printBtn.onclick = () => window.print();
  initDocUi();

  $("#donateIc").innerHTML = ic("trakteer");
  const donate = $("#donate");
  if (donate) {
    donate.hidden = !hasLink(TRAKTEER_URL);
    if (hasLink(TRAKTEER_URL)) donate.href = TRAKTEER_URL;
  }
  $$("[data-gh]").forEach((a) => { a.innerHTML = ic("github"); a.href = GITHUB_URL; });
  const liveContacts = contactSocials.filter((s) => hasLink(s.href));
  $("#fsoc").innerHTML = liveContacts.slice(0, 4).map((s) => `<a href="${s.href}" target="_blank" rel="noopener">${s.name}</a>`).join("");
}
