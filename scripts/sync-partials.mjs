// Recopie partials/*.html dans chaque page, entre les repères
//   <!-- partial:header --> ... <!-- /partial:header -->
// Les pages restent ainsi complètes et s'ouvrent directement dans le navigateur
// (double-clic sur index.html), sans serveur ni build.
// Usage : npm run sync   (aussi exécuté automatiquement par npm run build)
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export function syncPartials(dir = ".") {
  const maj = [];
  for (const f of readdirSync(dir).filter((n) => n.endsWith(".html"))) {
    const avant = readFileSync(`${dir}/${f}`, "utf8");
    const apres = avant.replace(/<!-- partial:(\w+) -->[\s\S]*?<!-- \/partial:\1 -->/g, (_, nom) =>
      `<!-- partial:${nom} -->\n${readFileSync(`partials/${nom}.html`, "utf8").trim()}\n<!-- /partial:${nom} -->`);
    if (apres !== avant) { writeFileSync(`${dir}/${f}`, apres); maj.push(f); }
  }
  return maj;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const m = syncPartials();
  console.log(m.length ? `Partials mis à jour dans : ${m.join(", ")}` : "Partials déjà à jour.");
}
