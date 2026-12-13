/*
 * Bundle CSS dan JS dari src/, lalu inline ke index.html.
 * Output: dist/index.html dan dist/assets/.
 */
import { build } from "esbuild";
import { readFile, writeFile, mkdir, cp } from "node:fs/promises";

const minify = !process.argv.includes("--dev");
const [css, js] = await Promise.all([
  build({ entryPoints: ["src/styles/index.css"], bundle: true, minify, write: false }),
  build({ entryPoints: ["src/js/main.js"], bundle: true, format: "iife", target: "es2020", minify, write: false }),
]);

// Penanda /*@css*/ dan /*@js*/ di index.html diganti hasil bundle.
const html = (await readFile("index.html", "utf8"))
  .replace("/*@css*/", () => css.outputFiles[0].text)
  .replace("/*@js*/", () => js.outputFiles[0].text.replace(/<\/script/gi, "<\\/script"));

await mkdir("dist", { recursive: true });
await writeFile("dist/index.html", html); // Dipakai GitHub Pages.
await writeFile("dist/portfolio.html", html); // Salinan nama lama.
// Salin aset. File .md dan .gitkeep dilewati.
await cp("assets", "dist/assets", { recursive: true, filter: (src) => !/\.(md|gitkeep)$/i.test(src) });
console.log(`dist/index.html  ${(html.length / 1024).toFixed(1)} KB  (${minify ? "min" : "dev"})`);
