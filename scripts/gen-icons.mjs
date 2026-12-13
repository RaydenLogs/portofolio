/*
 * Mengambil path ikon dari simple-icons ke src/js/data/icons.generated.js.
 * Ikon baru: tambah ke MAP (kunci = nama di data, nilai = slug simple-icons),
 * lalu jalankan `npm run icons`.
 */
import * as si from "simple-icons";
import { writeFileSync } from "node:fs";

const MAP = {
  roblox: "roblox", flutter: "flutter", dart: "dart", html5: "html5", css: "css", javascript: "javascript",
  figma: "figma", git: "git", github: "github", java: "openjdk", c: "c", cpp: "cplusplus", mysql: "mysql",
  php: "php", python: "python", godot: "godotengine", intellij: "intellijidea", androidstudio: "androidstudio",
  arduino: "arduino", coreldraw: "coreldraw", blender: "blender", beekeeper: "beekeeperstudio",
  youtube: "youtube", instagram: "instagram", discord: "discord", x: "x", threads: "threads", linkedin: "linkedin", bootstrap: "bootstrap", mariadb: "mariadb", whatsapp: "whatsapp",
};
const all = Object.values(si).filter((i) => i && i.slug);
const out = {};
for (const [key, slug] of Object.entries(MAP)) {
  const icon = all.find((i) => i.slug === slug);
  if (icon) out[key] = icon.path; else console.warn("ikon tidak ada:", slug);
}
writeFileSync("src/js/data/icons.generated.js", `/* Dibuat oleh scripts/gen-icons.mjs. Jangan diedit manual. */\nexport const ICONS = ${JSON.stringify(out)};\n`);
console.log(Object.keys(out).length, "ikon ditulis");
