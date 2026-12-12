import { finePointer } from "./dom.js";

// Posisi pointer bersama (dipakai kursor dan background)
export const pointer = { x: -999, y: -999, target: null };

export function initPointer() {
  addEventListener("mousemove", (e) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.target = e.target; }, { passive: true });
  if (!finePointer) addEventListener("touchmove", (e) => { pointer.x = e.touches[0].clientX; pointer.y = e.touches[0].clientY; }, { passive: true });
}
