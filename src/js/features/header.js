import { $, $$, toast } from "../lib/dom.js";
import { t } from "../i18n.js";
import { RESUME_URL } from "../config.js";

export function initHeader() {
  $$("[data-resume]").forEach((a) => (a.onclick = (e) => {
    e.preventDefault();
    if (RESUME_URL) open(RESUME_URL, "_blank", "noopener");
    else toast(t("isi RESUME_URL di config.js||set RESUME_URL in config.js"));
  }));

  // Resume, foto profil, dan GitHub muncul setelah blok info hero lewat dari layar.
  const items = $$("[data-reveal]"), zone = $(".id");
  if (!items.length || !zone || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(
    ([e]) => items.forEach((el) => el.classList.toggle("off", e.isIntersecting || e.boundingClientRect.top > 0)),
    { rootMargin: "-60px 0px 0px 0px" },
  ).observe(zone);
}
