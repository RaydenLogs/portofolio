export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const reduceMotion = matchMedia("(prefers-reduced-motion:reduce)").matches;
export const finePointer = matchMedia("(hover:hover) and (pointer:fine)").matches;

let timer;
export function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("on");
  clearTimeout(timer);
  timer = setTimeout(() => el.classList.remove("on"), 1800);
}
