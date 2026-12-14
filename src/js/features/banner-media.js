import { $, reduceMotion } from "../lib/dom.js";
import { BANNER_MEDIA } from "../config.js";
import { startRain, stopRain } from "./rain.js";

const LOAD_TIMEOUT = 6000; // ms, lewat dari ini dianggap gagal dimuat
const IMAGE_MEDIA = /\.(gif|jpe?g|png|webp)$/i;

/*
 * Banner gambar atau video. Ukuran sumber bebas, di-crop otomatis lewat
 * object-fit: cover dan mengikuti ukuran banner.
 * Media gagal dimuat = animasi rain di canvas.
 */
export function initBannerMedia() {
  const box = $("#banner"), image = $("#bannerImage"), video = $("#bannerVideo"), fx = $("#bannerFx");
  if (!box || !image || !video || !fx) return;

  let timer = 0;
  const useRain = () => {
    clearTimeout(timer);
    video.classList.add("off");
    image.hidden = true;
    fx.hidden = false;
    startRain(fx, box);
  };
  const useMedia = () => {
    clearTimeout(timer);
    stopRain();
    fx.hidden = true;
  };

  if (!BANNER_MEDIA) return useRain();

  if (IMAGE_MEDIA.test(BANNER_MEDIA)) {
    image.addEventListener("load", () => {
      useMedia();
      image.hidden = false;
      video.classList.add("off");
    });
    image.addEventListener("error", useRain);
    timer = setTimeout(() => { if (!image.naturalWidth) useRain(); }, LOAD_TIMEOUT);
    image.src = BANNER_MEDIA;
  } else {
    image.hidden = true;
    const showVideo = () => {
      useMedia();
      video.classList.remove("off");
      if (video.paused) video.play().catch(() => {});
    };
    video.addEventListener("error", useRain);
    video.addEventListener("loadeddata", showVideo);
    video.addEventListener("canplay", showVideo);
    video.addEventListener("playing", showVideo);
    timer = setTimeout(() => { if (video.readyState < 2) useRain(); }, LOAD_TIMEOUT);

    if (reduceMotion) video.autoplay = false;
    video.muted = true;
    video.src = BANNER_MEDIA;
    video.load();
  }

  // Video dijeda saat banner tidak terlihat.
  new IntersectionObserver(([e]) => {
    if (reduceMotion || video.classList.contains("off")) return;
    if (e.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }).observe(box);
}
