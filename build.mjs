// Bundle CSS + JS dari src/ lalu inline ke index.html -> dist/index.html (satu file) + dist/assets/
import { build } from "esbuild";
import { readFile, writeFile, mkdir, cp } from "node:fs/promises";

const minify = !process.argv.includes("--dev");
const [css, js] = await Promise.all([
  build({ entryPoints: ["src/styles/index.css"], bundle: true, minify, write: false }),
  build({ entryPoints: ["src/js/main.js"], bundle: true, format: "iife", target: "es2020", minify, write: false }),
]);

const html = (await readFile("index.html", "utf8"))
  .replace("/*@css*/", () => css.outputFiles[0].text)
  .replace("/*@js*/", () => js.outputFiles[0].text.replace(/<\/script/gi, "<\\/script"));

await mkdir("dist", { recursive: true });
await writeFile("dist/index.html", html);      // dipakai GitHub Pages
await writeFile("dist/portfolio.html", html);  // salinan dengan nama lama
await cp("assets", "dist/assets", { recursive: true }); // media: rujuk sebagai assets/... dari HTML
console.log(`dist/index.html  ${(html.length / 1024).toFixed(1)} KB  (${minify ? "min" : "dev"})`);
