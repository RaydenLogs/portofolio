import { $, $$ } from "../lib/dom.js";
import { t } from "../i18n.js";
import { EMAIL, GITHUB_URL, RESUME_URL, TRAKTEER_URL } from "../config.js";
import { hasLink } from "../lib/links.js";
import { contactSocials } from "../data/socials.js";
import { ic } from "./icons.js";
import { pageTitles, resumePage, licensePage, privacyPage, termsPage } from "../data/pages.js";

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

function renderLicense(root) {
  const l = licensePage;
  return {
    crumb: t(l.crumb),
    title: t(l.title),
    updated: "",
    lead: fillTokens(l.lead, root),
    body: `
      <div class="legal-wrap">
        <hr class="legal-sep">
        <div class="legal-card">
          <h2>${l.mitTitle}</h2>
          <p class="legal-copy">${l.copyright}</p>
          ${l.mitParagraphs.map((p) => `<p>${p}</p>`).join("")}
        </div>
        <div class="prose-stack">
          <section class="prose-sec">
            <h2>${t(l.creativeTitle)}</h2>
            <ul class="pts">${l.creativePoints.map((p) => `<li>${t(p)}</li>`).join("")}</ul>
          </section>
        </div>
        <p class="legal-note">${fillTokens(l.note, root)}</p>
      </div>
    `,
  };
}

function renderProsePage(data, root) {
  return {
    crumb: t(data.crumb),
    title: t(data.title),
    updated: t(data.updated),
    lead: fillTokens(data.lead, root),
    body: `
      <div class="legal-wrap prose-stack">
        ${data.sections.map((s) => `
          <section class="prose-sec">
            <h2>${t(s.heading)}</h2>
            ${s.paragraphs.map((p) => `<p>${fillTokens(p, root)}</p>`).join("")}
            ${s.bullets ? `<ul class="pts">${s.bullets.map((b) => `<li>${fillTokens(b, root)}</li>`).join("")}</ul>` : ""}
          </section>
        `).join("")}
      </div>
    `,
  };
}

export function renderSubpage() {
  const page = document.body.dataset.page;
  const root = document.body.dataset.root || "";
  if (pageTitles[page]) document.title = t(pageTitles[page]);

  let view;
  if (page === "resume") view = renderResume(root);
  else if (page === "license") view = renderLicense(root);
  else if (page === "privacy") view = renderProsePage(privacyPage, root);
  else view = renderProsePage(termsPage, root);

  $("#crumbCur").textContent = view.crumb;
  $("#pageTitle").textContent = view.title;
  const meta = $("#pageMeta");
  meta.hidden = !view.updated;
  meta.textContent = view.updated;
  $("#pageLead").innerHTML = view.lead;
  $("#pageBody").innerHTML = view.body;

  const printBtn = $("#printResume");
  if (printBtn) printBtn.onclick = () => window.print();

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
