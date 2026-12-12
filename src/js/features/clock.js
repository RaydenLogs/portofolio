import { $ } from "../lib/dom.js";
import { TIMEZONE } from "../config.js";

export function initClock() {
  const tick = () => {
    try { $("#clk").textContent = new Date().toLocaleTimeString("id-ID", { timeZone: TIMEZONE, hour: "2-digit", minute: "2-digit", hour12: false }).replace(".", ":"); } catch {}
  };
  tick();
  setInterval(tick, 30000);
}
