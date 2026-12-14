import { $, $$ } from "../lib/dom.js";

export function initHeader() {
  const root = document.body.dataset.root || "";
  $$("[data-resume]").forEach((a) => {
    a.href = `${root}resume/`;
    a.removeAttribute("target");
    a.removeAttribute("rel");
  });

  // Resume, foto profil, dan GitHub muncul setelah blok info hero lewat dari layar.
  const items = $$("[data-reveal]"), zone = $(".id");
  if (!items.length || !zone || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(
    ([e]) => items.forEach((el) => el.classList.toggle("off", e.isIntersecting || e.boundingClientRect.top > 0)),
    { rootMargin: "-60px 0px 0px 0px" },
  ).observe(zone);
}
