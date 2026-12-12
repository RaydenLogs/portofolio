import { $, $$, toast } from "../lib/dom.js";
import { t } from "../i18n.js";
import { RESUME_URL } from "../config.js";

// Salin foto profil hero ke header (jika Anda mengisi <img>/<video> di .avatar)
function syncAvatar() {
  const src = $(".avatar > :is(img,video)"), dst = $("#hdrAv");
  if (src && dst) dst.replaceChildren(src.cloneNode(true));
}

export function initHeader() {
  $$("[data-resume]").forEach((a) => (a.onclick = (e) => {
    e.preventDefault();
    if (RESUME_URL) open(RESUME_URL, "_blank", "noopener");
    else toast(t("isi RESUME_URL di config.js||set RESUME_URL in config.js"));
  }));

  syncAvatar();

  // Resume, foto profil, dan GitHub di header baru muncul setelah blok info hero terscroll lewat (di atas layar)
  const items = $$("[data-reveal]"), zone = $(".id");
  if (!items.length || !zone || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(
    ([e]) => items.forEach((el) => el.classList.toggle("off", e.isIntersecting || e.boundingClientRect.top > 0)),
    { rootMargin: "-60px 0px 0px 0px" },
  ).observe(zone);
}
