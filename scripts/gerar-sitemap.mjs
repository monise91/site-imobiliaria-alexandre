import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { imoveis, imovelNaVitrine } from "../src/dados/imoveis.js";
import { SITE_URL } from "../src/seoDados.js";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const hoje = new Date().toISOString().slice(0, 10);

const estaticas = [
  { path: "/", priority: "1.0" },
  { path: "/comprar", priority: "0.9" },
  { path: "/alugar", priority: "0.9" },
  { path: "/permuta", priority: "0.85" },
  { path: "/anunciar", priority: "0.8" },
  { path: "/sobre/", priority: "0.5" },
  { path: "/contato/", priority: "0.55" },
  { path: "/comunicado", priority: "0.45" },
  { path: "/politica-de-privacidade", priority: "0.3" }
];

const entradas = [...estaticas];
for (const [id, reg] of Object.entries(imoveis)) {
  if (!imovelNaVitrine(reg)) continue;
  entradas.push({
    path: `/imovel?id=${encodeURIComponent(id)}`,
    priority: "0.75"
  });
}

function loc(path) {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

const urls = entradas
  .map(
    (e) => `  <url>
    <loc>${loc(e.path)}</loc>
    <lastmod>${hoje}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

for (const pasta of ["public", "dist"]) {
  const dir = resolve(raiz, pasta);
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, "sitemap.xml"), xml, "utf8");
  } catch {
    /* dist pode não existir antes do primeiro build */
  }
}

writeFileSync(resolve(raiz, "public/sitemap.xml"), xml, "utf8");
console.log(`sitemap.xml: ${entradas.length} URLs (${SITE_URL})`);