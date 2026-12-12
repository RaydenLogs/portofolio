// Ambil path ikon monokrom dari simple-icons -> src/js/data/icons.generated.js
// Tambah ikon baru: isi MAP (kunci pakai di data : slug simple-icons), lalu `npm run icons`
import * as si from "simple-icons";
import { writeFileSync } from "node:fs";

const MAP = {
  roblox: "roblox", flutter: "flutter", dart: "dart", html5: "html5", css: "css", javascript: "javascript",
  figma: "figma", git: "git", github: "github", java: "openjdk", c: "c", cpp: "cplusplus", mysql: "mysql",
  php: "php", python: "python", godot: "godotengine", intellij: "intellijidea", androidstudio: "androidstudio",
  arduino: "arduino", coreldraw: "coreldraw", blender: "blender", beekeeper: "beekeeperstudio",
  youtube: "youtube", instagram: "instagram", discord: "discord", x: "x", threads: "threads", linkedin: "linkedin",
};
const all = Object.values(si).filter((i) => i && i.slug);
const out = {};
for (const [key, slug] of Object.entries(MAP)) {
  const icon = all.find((i) => i.slug === slug);
  if (icon) out[key] = icon.path; else console.warn("ikon tidak ada:", slug);
}
writeFileSync("src/js/data/icons.generated.js", `// GENERATED oleh scripts/gen-icons.mjs, jangan diedit manual\nexport const ICONS = ${JSON.stringify(out)};\n`);
console.log(Object.keys(out).length, "ikon ditulis");
