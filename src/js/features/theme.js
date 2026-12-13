import { $, reduceMotion } from "../lib/dom.js";

const subs = [];
export const theme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
// Memanggil fn langsung dengan tema saat ini.
export const onTheme = (fn) => { subs.push(fn); fn(theme()); };

const SOFT = 120; // Lebar tepi lembut (px), samakan dengan mask di effects.css.
function apply(next) {
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("th", next); } catch {}
  subs.forEach((fn) => fn(next));
}

// Gelombang tema dari tombol ke seluruh layar. Cadangan: overlay.
export async function toggleTheme() {
  const next = theme() === "light" ? "dark" : "light";
  if (reduceMotion) return apply(next);
  const b = $("#thm").getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)), root = document.documentElement;
  root.style.setProperty("--tx", x + "px");
  root.style.setProperty("--ty", y + "px");
  root.style.setProperty("--R", reach + SOFT + 10 + "px");
  const doc = document.documentElement;
  doc.classList.add("vt"); // Menjeda animasi background selama transisi.
  const done = () => doc.classList.remove("vt");
  if (document.startViewTransition) {
    try { await document.startViewTransition(() => apply(next)).finished; } catch { apply(next); }
    done();
    return;
  }
  const o = document.createElement("div");
  o.className = "ov";
  o.style.background = next === "light" ? "#f6f6f6" : "#050505";
  document.body.append(o);
  o.onanimationend = () => { apply(next); o.remove(); done(); };
}

export const initTheme = () => { $("#thm").onclick = toggleTheme; };
