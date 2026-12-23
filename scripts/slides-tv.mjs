import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";
import { imoveis, imovelNaVitrine } from "../src/dados/imoveis.js";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const saida = path.join(raiz, "Slide_tv");
const edge =
  process.env.EDGE_PATH ||
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

function arquivoUrl(relativo) {
  return pathToFileURL(path.join(raiz, relativo)).href;
}

function seloTipo(imovel) {
  if (imovel.operacao === "Alugar") {
    if (imovel.tipo === "Casa") return "CASA PARA\nALUGAR";
    return `${String(imovel.tipo || "IMÓVEL").toUpperCase()} PARA\nALUGAR`;
  }
  if (imovel.tipo === "Terreno") return "LOTE À\nVENDA";
  if (imovel.tipo === "Comercial") return "COMERCIAL\nÀ VENDA";
  if (imovel.tipo === "Casa") return "CASA À\nVENDA";
  return `${String(imovel.tipo || "IMÓVEL").toUpperCase()} À\nVENDA`;
}

function formatarPreco(preco) {
  const bruto = String(preco || "").trim();
  if (!bruto) return "Valor sob consulta";
  if (/sob consulta/i.test(bruto)) return "Valor sob consulta";
  if (/,\d{2}\s*$/.test(bruto)) return bruto;
  const soNumero = bruto.replace(/[^\d]/g, "");
  if (!soNumero) return bruto;
  const inteiro = Number(soNumero).toLocaleString("pt-BR");
  return `R$ ${inteiro},00`;
}

function quebrarEndereco(endereco) {
  const limpo = String(endereco || "")
    .replace(/\s*-\s*SP\s*$/i, "")
    .trim();
  const partes = limpo.split(/\s*-\s*/);
  if (partes.length >= 2) {
    const linha1 = partes[0].trim();
    let resto = partes.slice(1).join(" - ").trim();
    if (/^Conchas$/i.test(resto)) {
      return { linha1, linha2: "Conchas/SP" };
    }
    resto = resto.replace(/,?\s*Conchas\s*$/i, "").trim();
    return {
      linha1,
      linha2: resto ? `${resto}, Conchas/SP` : "Conchas/SP"
    };
  }
  const semCidade = limpo.replace(/,?\s*Conchas\s*$/i, "").trim();
  if (semCidade && semCidade !== limpo) {
    return { linha1: semCidade, linha2: "Conchas/SP" };
  }
  return { linha1: limpo || "Conchas", linha2: "Conchas/SP" };
}

function htmlSlide(imovel, chave) {
  const fotos = (imovel.imagens || []).map((img) => arquivoUrl(img.src));
  const capa = fotos[0] || "";
  const thumbs = fotos.slice(1, 4);
  const { linha1, linha2 } = quebrarEndereco(imovel.endereco);
  const preco = formatarPreco(imovel.preco);
  const selo = seloTipo(imovel).split("\n");
  const lista = imovel.caracteristicas || [];
  const fonteLista = lista.length > 12 ? 28 : lista.length > 9 ? 32 : lista.length > 7 ? 36 : 40;

  const thumbsHtml = thumbs
    .map(
      (src) => `
      <div class="thumb">
        <img src="${src}" alt="">
      </div>`
    )
    .join("");

  const itensHtml = lista
    .map((item) => `<li><span class="bolinha"></span><span>${item}</span></li>`)
    .join("");

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&display=swap");

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1920px;
    height: 1080px;
    overflow: hidden;
    background: #fff;
    font-family: "Montserrat", "Segoe UI", sans-serif;
  }
  .slide {
    width: 1920px;
    height: 1080px;
    display: grid;
    grid-template-columns: 1fr 560px;
    position: relative;
    background: #fff;
  }
  .fotos {
    position: relative;
    overflow: hidden;
    background: #1a1f2e;
  }
  .capa {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
  .marca {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    pointer-events: none;
    z-index: 2;
  }
  .marca span {
    color: rgba(255, 255, 255, 0.34);
    font-size: 92px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-shadow: 0 2px 18px rgba(0, 0, 0, 0.18);
    white-space: nowrap;
  }
  .selo {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 3;
    width: 268px;
    min-height: 168px;
    padding: 28px 24px 22px;
    background: #2e3192;
    color: #fff;
    border-radius: 0 0 28px 0;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .selo__topo {
    display: flex;
    align-items: flex-start;
    gap: 14px;
  }
  .selo svg {
    width: 42px;
    height: 42px;
    flex: 0 0 auto;
    margin-top: 2px;
  }
  .selo__tipo {
    font-size: 28px;
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }
  .selo__cod {
    font-size: 22px;
    font-weight: 700;
    opacity: 0.95;
    margin-top: 4px;
  }
  .thumbs {
    position: absolute;
    left: 36px;
    right: 36px;
    bottom: 34px;
    z-index: 3;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
  }
  .thumb {
    height: 168px;
    border-radius: 18px;
    overflow: hidden;
    border: 5px solid rgba(255, 255, 255, 0.92);
    box-shadow: 0 10px 22px rgba(0, 0, 0, 0.28);
    background: #0f172a;
  }
  .thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .info {
    position: relative;
    background: #fff;
    padding: 58px 48px 48px;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .endereco {
    display: grid;
    grid-template-columns: 34px 1fr;
    gap: 14px;
    align-items: start;
    color: #2e3192;
  }
  .endereco svg {
    width: 34px;
    height: 34px;
    margin-top: 6px;
  }
  .endereco__rua {
    font-family: "Source Serif 4", Georgia, serif;
    font-size: 36px;
    font-weight: 700;
    line-height: 1.15;
  }
  .endereco__cidade {
    font-family: "Source Serif 4", Georgia, serif;
    font-size: 32px;
    font-weight: 600;
    line-height: 1.2;
    margin-top: 4px;
  }
  .traco {
    height: 3px;
    width: 100%;
    background: #2e3192;
    margin: 28px 0 26px;
    opacity: 0.85;
  }
  .lista {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 14px;
    color: #2e3192;
    font-family: "Source Serif 4", Georgia, serif;
    font-size: ${fonteLista}px;
    font-weight: 600;
    line-height: 1.15;
    overflow: hidden;
    flex: 1;
    min-height: 0;
  }
  .lista li {
    display: grid;
    grid-template-columns: 18px 1fr;
    gap: 12px;
    align-items: start;
  }
  .bolinha {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #2e3192;
    margin-top: 0.42em;
  }
  .valor {
    margin-top: auto;
    margin-left: -48px;
    margin-right: -48px;
    margin-bottom: -48px;
    background: #2e3192;
    color: #fff;
    border-radius: 28px 0 0 0;
    padding: 34px 42px 38px;
    display: grid;
    grid-template-columns: 48px 1fr;
    gap: 18px;
    align-items: center;
    box-shadow: 0 -8px 24px rgba(46, 49, 146, 0.18);
  }
  .valor svg {
    width: 48px;
    height: 48px;
  }
  .valor__rotulo {
    font-size: 22px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 0.95;
  }
  .valor__preco {
    font-size: ${preco.length > 18 ? 42 : 52}px;
    font-weight: 800;
    line-height: 1.05;
    margin-top: 4px;
  }
</style>
</head>
<body>
  <article class="slide" data-chave="${chave}">
    <section class="fotos">
      ${capa ? `<img class="capa" src="${capa}" alt="">` : ""}
      <div class="marca" aria-hidden="true"><span>ALEXANDRE</span></div>
      <div class="selo">
        <div class="selo__topo">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 11.5 12 4l9 7.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6 10.5V20h12v-9.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M10 20v-5h4v5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div class="selo__tipo">${selo.map((l) => `<div>${l}</div>`).join("")}</div>
        </div>
        <div class="selo__cod">cód.${imovel.codigo}</div>
      </div>
      ${thumbs.length ? `<div class="thumbs">${thumbsHtml}</div>` : ""}
    </section>
    <aside class="info">
      <div class="endereco">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" stroke="#2e3192" stroke-width="2.2"/>
          <circle cx="12" cy="10" r="2.4" fill="#2e3192"/>
        </svg>
        <div>
          <div class="endereco__rua">${linha1}</div>
          <div class="endereco__cidade">${linha2}</div>
        </div>
      </div>
      <div class="traco"></div>
      <ul class="lista">${itensHtml}</ul>
      <div class="valor">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12.5 3.2 20.8 11.5a1.2 1.2 0 0 1 0 1.7l-7.5 7.5a1.2 1.2 0 0 1-1.7 0L3.2 12.5V3.2h9.3Z" stroke="#fff" stroke-width="2"/>
          <circle cx="9" cy="9" r="1.5" fill="#fff"/>
        </svg>
        <div>
          <div class="valor__rotulo">Valor</div>
          <div class="valor__preco">${preco}</div>
        </div>
      </div>
    </aside>
  </article>
</body>
</html>`;
}

async function main() {
  await mkdir(saida, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: edge,
    headless: true,
    defaultViewport: { width: 1920, height: 1080, deviceScaleFactor: 1 },
    args: ["--hide-scrollbars", "--disable-gpu", "--font-render-hinting=none"]
  });

  const page = await browser.newPage();
  const entradas = Object.entries(imoveis)
    .filter(([, imovel]) => imovelNaVitrine(imovel))
    .sort((a, b) => String(a[1].codigo).localeCompare(String(b[1].codigo), "pt-BR"));

  for (const [chave, imovel] of entradas) {
    const html = htmlSlide(imovel, chave);
    const temp = path.join(saida, `_temp-${imovel.codigo}.html`);
    await writeFile(temp, html, "utf8");
    await page.goto(pathToFileURL(temp).href, { waitUntil: "networkidle0", timeout: 120000 });
    await page.evaluateHandle("document.fonts.ready");
    await new Promise((r) => setTimeout(r, 400));

    const nome = `${imovel.codigo}-${chave}.jpg`;
    const destino = path.join(saida, nome);
    await page.screenshot({
      path: destino,
      type: "jpeg",
      quality: 92,
      clip: { x: 0, y: 0, width: 1920, height: 1080 }
    });
    console.log("ok", nome);
  }

  await browser.close();

  // limpa HTMLs temporários
  const { unlink } = await import("node:fs/promises");
  for (const [chave, imovel] of entradas) {
    try {
      await unlink(path.join(saida, `_temp-${imovel.codigo}.html`));
    } catch {
      /* ignore */
    }
  }
}

main().catch((erro) => {
  console.error(erro);
  process.exit(1);
});
