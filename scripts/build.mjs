// Build : CSS Tailwind → synchronisation des partials → dist/ → sitemap.xml
import { execSync } from "node:child_process";
import { cpSync, rmSync, mkdirSync, writeFileSync, existsSync, readdirSync, readFileSync } from "node:fs";
import { syncPartials } from "./sync-partials.mjs";

const SITE = "https://jcicomee.org";
const DIST = "dist";

execSync("npx tailwindcss -i ./css/input.css -o ./css/site.css --minify", { stdio: "inherit" });
syncPartials();

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST);
const pages = readdirSync(".").filter((f) => f.endsWith(".html"));
for (const f of pages) cpSync(f, `${DIST}/${f}`);
for (const f of ["robots.txt", "site.webmanifest", "_headers"]) if (existsSync(f)) cpSync(f, `${DIST}/${f}`);
for (const d of ["assets", "css", "js"]) if (existsSync(d)) cpSync(d, `${DIST}/${d}`, { recursive: true });
rmSync(`${DIST}/css/input.css`, { force: true });

const jour = new Date().toISOString().slice(0, 10);
// Pages « en attente » (repère <!-- stub) et 404 : hors sitemap
const enAttente = (f) => readFileSync(f, "utf8").includes("<!-- stub");
const urls = pages.filter((f) => f !== "404.html" && !enAttente(f)).map((f) => {
  const chemin = f === "index.html" ? "/" : "/" + f.replace(".html", "");
  return `  <url>\n    <loc>${SITE}${chemin}</loc>\n    <lastmod>${jour}</lastmod>\n    <priority>${f === "index.html" ? "1.0" : "0.7"}</priority>\n  </url>`;
});
writeFileSync(`${DIST}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
console.log(`dist/ prêt : ${pages.length} page(s).`);
