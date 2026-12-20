/*
 * Bundle CSS dan JS dari src/, lalu inline ke index.html dan subpage.html.
 * Output: dist/index.html, dist/{resume,license,privacy,terms,projects,models,designs,freebies}/index.html, dan dist/assets/.
 */
import { build } from "esbuild";
import { readFile, writeFile, mkdir, cp } from "node:fs/promises";

const minify = !process.argv.includes("--dev");
const [css, mainJs, subJs] = await Promise.all([
  build({ entryPoints: ["src/styles/index.css"], bundle: true, minify, write: false }),
  build({ entryPoints: ["src/js/main.js"], bundle: true, format: "iife", target: "es2020", minify, write: false }),
  build({ entryPoints: ["src/js/subpage.js"], bundle: true, format: "iife", target: "es2020", minify, write: false }),
]);

const cssText = css.outputFiles[0].text;
const mainJsText = mainJs.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const subJsText = subJs.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

// Penanda /*@css*/ dan /*@js*/ di index.html diganti hasil bundle.
const html = (await readFile("index.html", "utf8"))
  .replace("/*@css*/", () => cssText)
  .replace("/*@js*/", () => mainJsText);

await mkdir("dist", { recursive: true });
await writeFile("dist/index.html", html); // Dipakai GitHub Pages.
await writeFile("dist/portfolio.html", html); // Salinan nama lama.

const subTpl = await readFile("subpage.html", "utf8");
const subpages = [
  ["resume", "Resume | Rayden Logs"],
  ["license", "Lisensi | Rayden Logs"],
  ["privacy", "Kebijakan Privasi | Rayden Logs"],
  ["terms", "Ketentuan Layanan | Rayden Logs"],
  ["projects", "Semua Proyek | Rayden Logs"],
  ["models", "Semua Model 3D | Rayden Logs"],
  ["designs", "Semua Desain | Rayden Logs"],
  ["freebies", "Item Gratis | Rayden Logs"],
];

for (const [slug, title] of subpages) {
  const out = subTpl
    .replace("/*@title*/", () => title)
    .replace("/*@page*/", () => slug)
    .replace("/*@css*/", () => cssText)
    .replace("/*@js*/", () => subJsText);
  await mkdir(`dist/${slug}`, { recursive: true });
  await writeFile(`dist/${slug}/index.html`, out);
}

// Salin aset. File .md dan .gitkeep dilewati.
await cp("assets", "dist/assets", { recursive: true, filter: (src) => !/\.(md|gitkeep)$/i.test(src) });
console.log(`dist/index.html  ${(html.length / 1024).toFixed(1)} KB  + ${subpages.length} subpages (${minify ? "min" : "dev"})`);
