import { $, reduceMotion, finePointer } from "../lib/dom.js";
import { pointer } from "../lib/pointer.js";

const HOVER = "a,button,.chip,.pill,.card,.job,.sb,input";

// Kursor titik + cincin. Motion blur halus: cincin memanjang dan sedikit buram sesuai kecepatan
export function initCursor() {
  if (!finePointer) return;
  document.documentElement.classList.add("cc");
  const dot = $(".cur-dot"), ring = $(".cur-ring");
  let rx = -999, ry = -999;

  const loop = () => {
    const { x, y, target } = pointer;
    if (rx === -999 && x !== -999) { rx = x; ry = y; }
    rx += (x - rx) * .16; ry += (y - ry) * .16;
    dot.style.transform = `translate(${x}px,${y}px)`;
    let tf = `translate(${rx}px,${ry}px)`, blur = 0;
    if (!reduceMotion) {
      const vx = x - rx, vy = y - ry, sp = Math.hypot(vx, vy), st = 1 + Math.min(sp * .02, .4);
      tf += ` rotate(${Math.atan2(vy, vx) * 57.3}deg) scale(${st},${1 / Math.sqrt(st)})`;
      blur = Math.min(sp * .04, 2);
    }
    ring.style.transform = tf;
    ring.style.filter = blur > .1 ? `blur(${blur}px)` : "";
    dot.style.filter = blur > .1 ? `blur(${blur * .4}px)` : "";
    ring.classList.toggle("h", !!target?.closest?.(HOVER));
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
