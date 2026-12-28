/**
 * Injeta JSON-LD, links alternates e HTML legível sem JS no dist/index.html.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, jsonLdGrafoSite, htmlFallbackAgente } from "../src/seoDados.js";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const alvo = resolve(raiz, "dist/index.html");

const jsonLd = JSON.stringify(jsonLdGrafoSite());
const headExtra = [
  `<script type="application/ld+json" id="jsonld-site">${jsonLd}</script>`,
  `<link rel="alternate" type="text/markdown" href="${SITE_URL}/index.md" title="Markdown">`,
  `<link rel="describedby" href="${SITE_URL}/llms.txt">`
].join("\n  ");

let html = readFileSync(alvo, "utf8");

if (!html.includes("id=\"jsonld-site\"")) {
  html = html.replace("</head>", `  ${headExtra}\n</head>`);
}

const fallback = htmlFallbackAgente();
if (!html.includes('id="agent-static"')) {
  html = html.replace(
    '<div id="root"></div>',
    `${fallback}\n  <div id="root"></div>`
  );
}

writeFileSync(alvo, html, "utf8");
console.log("agent-ready: JSON-LD, fallback HTML e links alternates em dist/index.html");