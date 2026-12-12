import { $, reduceMotion } from "../lib/dom.js";

const subs = [];
export const theme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
// Langsung dipanggil sekali dengan tema saat ini
export const onTheme = (fn) => { subs.push(fn); fn(theme()); };

const AMP = 26;   // kekuatan distorsi gelombang (px)
const DUR = 950;  // ms, sinkron dengan animasi wave di effects.css

// Animasikan filter SVG #waveFx (feDisplacementMap): naik lalu turun mengikuti gelombang tema
function distort() {
  const turb = $("#waveT"), disp = $("#waveD");
  if (!turb || !disp) return;
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min((now - t0) / DUR, 1);
    disp.setAttribute("scale", (Math.sin(p * Math.PI) * AMP).toFixed(1));
    turb.setAttribute("baseFrequency", `${(.007 + p * .006).toFixed(4)} ${(.014 + p * .01).toFixed(4)}`);
    if (p < 1) requestAnimationFrame(step); else disp.setAttribute("scale", "0");
  };
  requestAnimationFrame(step);
}

const SOFT = 100; // lebar tepi lembut gelombang (px), sinkron dengan effects.css
function apply(next) {
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("th", next); } catch {}
  subs.forEach((fn) => fn(next));
}

// Gelombang tema dari tombol ke seluruh layar (View Transitions, cadangan: overlay)
export async function toggleTheme() {
  const next = theme() === "light" ? "dark" : "light";
  if (reduceMotion) return apply(next);
  const b = $("#thm").getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)), root = document.documentElement;
  root.style.setProperty("--tx", x + "px");
  root.style.setProperty("--ty", y + "px");
  root.style.setProperty("--R", reach + SOFT + 10 + "px");
  if (document.startViewTransition) {
    try {
      const vt = document.startViewTransition(() => apply(next));
      vt.ready.then(distort).catch(() => {});
      await vt.finished;
    } catch { apply(next); }
    return;
  }
  const o = document.createElement("div");
  o.className = "ov";
  o.style.background = next === "light" ? "#f6f6f6" : "#050505";
  document.body.append(o);
  const main = $("main");
  main.style.filter = "url(#waveFx)";
  distort();
  o.onanimationend = () => { apply(next); o.remove(); main.style.filter = ""; };
}

export const initTheme = () => { $("#thm").onclick = toggleTheme; };
