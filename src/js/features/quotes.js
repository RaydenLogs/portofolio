import { $, $$ } from "../lib/dom.js";
import { t, onLang } from "../i18n.js";
import { quotes } from "../data/content.js";

let idx = 0, timer;
const html = (i) => `<span>${t(quotes[i][0])}</span><b>${t(quotes[i][1])}</b>`;

function show(i, instant) {
  idx = i;
  const p = $("#qs p");
  $$("#qs .dots button").forEach((b, k) => b.classList.toggle("on", k === i));
  if (instant) { p.innerHTML = html(i); p.style.opacity = 1; return; }
  p.style.opacity = 0;
  setTimeout(() => { p.innerHTML = html(i); p.style.opacity = 1; }, 200);
}
const auto = () => { clearInterval(timer); timer = setInterval(() => show((idx + 1) % quotes.length), 6000); };

function build() {
  const dots = $("#qs .dots");
  dots.innerHTML = quotes.map((_, i) => `<button aria-label="quote ${i + 1}"></button>`).join("");
  $$("button", dots).forEach((b, i) => (b.onclick = () => { show(i); auto(); }));
  show(idx, true);
}

export function initQuotes() { onLang(build); auto(); }
