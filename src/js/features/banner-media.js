import { $, reduceMotion } from "../lib/dom.js";
import { BANNER_VIDEO } from "../config.js";
import { startRain, stopRain } from "./rain.js";

const LOAD_TIMEOUT = 6000; // ms, lewat dari ini dianggap gagal dimuat

/*
 * Video banner. Ukuran sumber bebas (mis. 1920×1080), di-crop otomatis
 * lewat object-fit: cover dan mengikuti ukuran banner.
 * Video gagal dimuat = animasi rain di canvas.
 */
export function initBannerMedia() {
  const box = $("#banner"), video = $("#bannerVideo"), fx = $("#bannerFx");
  if (!box || !video || !fx) return;

  let timer = 0;
  const useRain = () => {
    clearTimeout(timer);
    video.classList.add("off");
    fx.hidden = false;
    startRain(fx, box);
  };
  const useVideo = () => {
    clearTimeout(timer);
    stopRain();
    fx.hidden = true;
    video.classList.remove("off");
  };

  if (!BANNER_VIDEO) return useRain();

  video.addEventListener("error", useRain);
  video.addEventListener("loadeddata", useVideo);
  timer = setTimeout(() => { if (video.readyState < 2) useRain(); }, LOAD_TIMEOUT);

  if (reduceMotion) video.autoplay = false;
  video.src = BANNER_VIDEO;

  // Video dijeda saat banner tidak terlihat.
  new IntersectionObserver(([e]) => {
    if (reduceMotion || video.classList.contains("off")) return;
    if (e.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }).observe(box);
}
