import { $, reduceMotion, finePointer } from "../lib/dom.js";
import { pointer } from "../lib/pointer.js";
import { onTheme } from "./theme.js";

// Titik background bergelombang, bereaksi pada kursor dan klik.
export function initBackground() {
  const cv = $("#bg"), cx = cv.getContext("2d"), G = 28, ripples = [];
  let W, H, rgb = "190,190,190";

  const drawStatic = () => {
    cx.clearRect(0, 0, W, H);
    cx.fillStyle = `rgba(${rgb},.12)`;
    for (let x = G / 2; x < W; x += G) for (let y = G / 2; y < H; y += G) cx.fillRect(x, y, 1.5, 1.5);
  };
  const fit = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5); // DPR dibatasi agar ringan.
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduceMotion) drawStatic();
  };
  onTheme((th) => { rgb = th === "light" ? "20,20,20" : "190,190,190"; if (reduceMotion && W) drawStatic(); });
  fit();
  addEventListener("resize", fit);
  if (reduceMotion) return;
  addEventListener("click", (e) => ripples.push({ x: e.clientX, y: e.clientY, r: 0 }));

  const root = document.documentElement;
  const frame = (tm) => {
    if (root.classList.contains("vt")) { requestAnimationFrame(frame); return; } // Jeda saat transisi tema.
    const { x: mx, y: my } = pointer;
    cx.clearRect(0, 0, W, H);
    for (const q of ripples) q.r += 9;
    for (let i = ripples.length - 1; i >= 0; i--) if (ripples[i].r > 420) ripples.splice(i, 1);
    for (let x = G / 2; x < W; x += G)
      for (let y = G / 2; y < H; y += G) {
        const w = Math.sin(x * .008 + y * .004 - tm * .0012) + Math.sin(x * .0035 - y * .007 + tm * .0009) * .7, wv = (w + 1.7) / 3.4;
        const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy);
        let f = Math.max(0, 1 - d / 170), px = x, py = y + w * 13;
        if (f > 0) { const k = f * f * 12 / (d || 1); px += dx * k; py += dy * k; }
        for (const q of ripples) { const dd = Math.abs(Math.hypot(x - q.x, y - q.y) - q.r); f = Math.max(f, Math.max(0, 1 - dd / 46) * (1 - q.r / 420)); }
        cx.fillStyle = `rgba(${rgb},${.04 + wv * wv * .2 + f * .5})`;
        cx.beginPath(); cx.arc(px, py, .8 + wv * .7 + f * 1.5, 0, 6.283); cx.fill();
      }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
