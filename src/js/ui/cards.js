import { t } from "../i18n.js";
import { hasLink } from "../lib/links.js";
import { ic } from "./icons.js";

const VIDEO = /\.(mp4|webm)$/i;
const asset = (src, root) => (root && src && !/^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(src) ? root + src : src);

export const toolTags = (a) => `<div class="tags">${a.map((x) => `<span class="tag">${ic(x[1])}${x[0]}</span>`).join("")}</div>`;

// Preview kartu. Gambar atau video sesuai ekstensi, tanpa media = placeholder.
export const media = (src, label, alt) => {
  if (!src) return `<figure class="slot" data-label="${label}"></figure>`;
  const el = VIDEO.test(src)
    ? `<video src="${src}" width="16" height="9" autoplay muted loop playsinline preload="metadata"></video>`
    : `<img src="${src}" alt="${alt}" width="16" height="9" loading="lazy" decoding="async">`;
  return `<figure class="slot" data-label="${label}">${el}</figure>`;
};

export const workCard = (p, free, root = "") => `<article class="card"><div class="top"><s></s><s></s><s></s>&nbsp;${p.file}${free ? `<span class="free">${t("GRATIS||FREE")}</span>` : ""}</div>${media(asset(p.media, root), "preview 16:9", t(p.title))}<div class="bd"><h3>${t(p.title)}</h3><p>${t(p.desc)}</p>${toolTags(p.tools)}<div class="lk">${p.links.map((l) => (hasLink(l[1]) ? `<a href="${l[1]}">${t(l[0])}</a>` : `<span class="lk-off">${t(l[0])}</span>`)).join("")}</div></div></article>`;

export const linkCard = (p, root = "") => `<a class="card" href="${p.href}">${media(asset(p.media, root), "cover 16:9", t(p.title))}<div class="bd"><h3>${t(p.title)}</h3><p>${t(p.desc)}</p>${toolTags(p.tools)}</div></a>`;
