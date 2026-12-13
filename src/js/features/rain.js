import { reduceMotion } from "../lib/dom.js";
import { onTheme } from "./theme.js";

const SIZE = 14; // ukuran huruf (px)
const LINE = 18; // tinggi baris (px)
const FRAME_MS = 40; // jeda antar frame, sekitar 25 fps
const CHARS = ["*", "+", ".", "·", "'"];

let rgb = "212,212,212";
let job = null;

onTheme((th) => { rgb = th === "light" ? "20,20,20" : "212,212,212"; });

const pick = () => CHARS[(Math.random() * CHARS.length) | 0];

function makeDrop(rows, scatter) {
  const len = 5 + ((Math.random() * 9) | 0);
  return {
    y: scatter ? Math.random() * rows : -Math.random() * rows * 0.6,
    speed: 5 + Math.random() * 11, // baris per detik
    len,
    chars: Array.from({ length: len }, pick),
  };
}

function step(j, dt) {
  for (const d of j.drops) {
    d.y += d.speed * dt;
    if (Math.random() < 0.12) d.chars[(Math.random() * d.len) | 0] = pick();
    if (d.y - d.len > j.rows) Object.assign(d, makeDrop(j.rows, false));
  }
}

function draw(j) {
  const { cx, w, h } = j;
  cx.clearRect(0, 0, w, h);
  cx.font = `${SIZE}px "JetBrains Mono", ui-monospace, monospace`;
  for (let i = 0; i < j.drops.length; i++) {
    const d = j.drops[i], head = Math.floor(d.y), x = i * j.cw;
    for (let k = 0; k < d.len; k++) {
      const row = head - k;
      if (row < 0 || row >= j.rows) continue;
      const a = k === 0 ? 1 : Math.pow(1 - k / d.len, 1.6) * 0.8;
      cx.fillStyle = `rgba(${rgb},${a.toFixed(2)})`;
      cx.fillText(k === 0 ? "*" : d.chars[k], x, (row + 1) * LINE - 4);
    }
  }
}

function fit(j) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  j.w = j.box.clientWidth;
  j.h = j.box.clientHeight;
  j.canvas.width = j.w * dpr;
  j.canvas.height = j.h * dpr;
  j.cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  j.cx.font = `${SIZE}px "JetBrains Mono", ui-monospace, monospace`;
  j.cw = j.cx.measureText("M").width || 8;
  j.rows = Math.ceil(j.h / LINE);
  const cols = Math.ceil(j.w / j.cw);
  j.drops.length = Math.min(j.drops.length, cols);
  while (j.drops.length < cols) j.drops.push(makeDrop(j.rows, true));
  if (reduceMotion) draw(j);
}

// Memulai animasi di canvas. Ukuran mengikuti box.
export function startRain(canvas, box) {
  stopRain();
  const j = { canvas, box, cx: canvas.getContext("2d"), drops: [], w: 0, h: 0, cw: 8, rows: 0, last: 0, visible: true, raf: 0 };
  job = j;
  fit(j);
  j.ro = new ResizeObserver(() => fit(j));
  j.ro.observe(box);
  if (reduceMotion) return;

  j.io = new IntersectionObserver(([e]) => { j.visible = e.isIntersecting; });
  j.io.observe(box);
  const loop = (now) => {
    j.raf = requestAnimationFrame(loop);
    if (!j.visible || document.hidden) { j.last = 0; return; }
    if (j.last && now - j.last < FRAME_MS) return;
    const dt = j.last ? Math.min((now - j.last) / 1000, 0.1) : 0;
    j.last = now;
    step(j, dt);
    draw(j);
  };
  j.raf = requestAnimationFrame(loop);
}

export function stopRain() {
  if (!job) return;
  cancelAnimationFrame(job.raf);
  job.ro?.disconnect();
  job.io?.disconnect();
  job.cx.clearRect(0, 0, job.w, job.h);
  job = null;
}
