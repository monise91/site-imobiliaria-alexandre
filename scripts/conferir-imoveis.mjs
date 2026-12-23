/**
 * Confere códigos de imóveis (único em todo o escritório), pastas NN-slug e cards HTML.
 * Uso: npm run conferir-imoveis
 * Saída com --proximo: imprime só o próximo código livre (ex.: 13).
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { imoveis, imovelNaVitrine } from "../src/dados/imoveis.js";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const htmlDir = resolve(raiz, "src/conteudo");
const soProximo = process.argv.includes("--proximo");

const porCodigo = new Map();
for (const [id, reg] of Object.entries(imoveis)) {
  const cod = String(reg.codigo || "").padStart(2, "0");
  if (!cod || cod === "00") {
    console.error(`Imóvel "${id}" sem codigo válido.`);
    process.exit(1);
  }
  if (porCodigo.has(cod)) {
    console.error(`Código ${cod} duplicado: "${porCodigo.get(cod)}" e "${id}".`);
    process.exit(1);
  }
  porCodigo.set(cod, { id, reg });
}

const usados = [...porCodigo.keys()].map((c) => Number(c)).sort((a, b) => a - b);
const max = usados.length ? Math.max(...usados) : 0;
let proximo = 1;
for (const n of usados) {
  if (n === proximo) proximo += 1;
  else if (n > proximo) break;
}
const proximoFmt = String(proximo).padStart(2, "0");

if (soProximo) {
  console.log(proximoFmt);
  process.exit(0);
}

let erros = 0;

function falha(msg) {
  console.error(msg);
  erros += 1;
}

for (const [cod, { id, reg }] of porCodigo) {
  const pastas = (reg.imagens || [])
    .map((img) => img.src?.match(/assets\/(?:venda|aluguel)\/(\d{2}-[^/]+)\//)?.[1])
    .filter(Boolean);
  const unicas = [...new Set(pastas)];
  const pasta = unicas[0];
  if (unicas.length > 1) {
    falha(`${id}: fotos em pastas diferentes (${unicas.join(", ")}).`);
  }
  if (pasta && !pasta.startsWith(`${cod}-`)) {
    falha(`${id}: codigo ${cod} mas pasta "${pasta}" (esperado ${cod}-...).`);
  }
  if (pasta) {
    const tipo = reg.operacao === "Alugar" ? "aluguel" : "venda";
    const caminho = resolve(raiz, "assets", tipo, pasta);
    if (!existsSync(caminho)) {
      falha(`${id}: pasta não existe: assets/${tipo}/${pasta}`);
    }
  }
}

const cardsPorCodigo = new Map();
const arquivosHtml = readdirSync(htmlDir).filter((f) => f.endsWith(".html"));
for (const arquivo of arquivosHtml) {
  const texto = readFileSync(resolve(htmlDir, arquivo), "utf8");
  const regex = /data-codigo="(\d{2})"/g;
  let m;
  while ((m = regex.exec(texto))) {
    const cod = m[1];
    const lista = cardsPorCodigo.get(cod) || [];
    lista.push(arquivo);
    cardsPorCodigo.set(cod, lista);
  }
}

for (const [cod, arqs] of cardsPorCodigo) {
  if (!porCodigo.has(cod)) {
    falha(`Card com codigo ${cod} em ${[...new Set(arqs)].join(", ")} sem entrada em imoveis.js.`);
    continue;
  }
  const { id } = porCodigo.get(cod);
  for (const arquivo of [...new Set(arqs)]) {
    const slice = readFileSync(resolve(htmlDir, arquivo), "utf8");
    const blocos = slice.match(
      new RegExp(`<article[^>]*data-codigo="${cod}"[\\s\\S]*?</article>`, "gi")
    );
    if (!blocos) continue;
    for (const bloco of blocos) {
      const img = bloco.match(/assets\/(?:venda|aluguel)\/(\d{2}-[^/]+)\//);
      if (img && !img[1].startsWith(`${cod}-`)) {
        falha(`Card codigo ${cod} (${id}) em ${arquivo} usa pasta "${img[1]}".`);
      }
    }
  }
}

for (const [cod, { id, reg }] of porCodigo) {
  if (!imovelNaVitrine(reg)) continue;
  const op = reg.operacao;
  const paginas = cardsPorCodigo.get(cod) || [];
  if (op === "Alugar" && !paginas.includes("alugar.html")) {
    falha(`${id} (cod ${cod}): falta card em alugar.html.`);
  }
  if (op === "Comprar" && !paginas.includes("comprar.html")) {
    falha(`${id} (cod ${cod}): falta card em comprar.html.`);
  }
  if (op === "Comprar e alugar") {
    if (!paginas.includes("alugar.html")) {
      falha(`${id} (cod ${cod}): falta card em alugar.html.`);
    }
    if (!paginas.includes("comprar.html")) {
      falha(`${id} (cod ${cod}): falta card em comprar.html.`);
    }
  }
}

console.log("Códigos em uso:", usados.map((n) => String(n).padStart(2, "0")).join(", "));
console.log("Próximo código livre para imóvel novo:", proximoFmt);

if (erros) {
  console.error(`\n${erros} problema(s) encontrado(s).`);
  process.exit(1);
}

console.log("Conferência ok.");