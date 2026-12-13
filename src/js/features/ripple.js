import { reduceMotion } from "../lib/dom.js";

// Riak kecil dari titik klik pada elemen dengan atribut data-ripple.
export function initRipple() {
  if (reduceMotion) return;
  document.addEventListener("pointerdown", (e) => {
    const el = e.target.closest("[data-ripple]");
    if (!el) return;
    const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
    const wave = document.createElement("span");
    wave.className = "rp";
    wave.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:${d}px;height:${d}px`;
    wave.addEventListener("animationend", () => wave.remove());
    el.append(wave);
  });
}
