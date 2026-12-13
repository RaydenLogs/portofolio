import { ICONS } from "../data/icons.generated.js";
import { CUSTOM } from "../data/icons.custom.js";
import { RASTER } from "../data/raster-icons.js";

const PATHS = { ...ICONS, ...CUSTOM };

const mono = (letters) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.7"/><text x="12" y="16.2" text-anchor="middle" font-size="10.5" font-weight="700" font-family="Arial,sans-serif" fill="currentColor">${letters}</text></svg>`;

/*
 * Kunci ikon menjadi HTML.
 * "" = wadah kosong, "t:Xx" = monogram, selain itu path, raster, atau data URI.
 */
export const ic = (k) =>
  PATHS[k] ? `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${PATHS[k]}"/></svg>`
  : RASTER[k] ? `<span class="ic mk" style="--m:url(${RASTER[k]})"></span>`
  : k.startsWith("t:") ? mono(k.slice(2))
  : k ? `<img class="ic" src="${k}" alt="">`
  : `<span class="ic ph"></span>`;
