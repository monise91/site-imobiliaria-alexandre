/**
 * Redimensiona fotos de imóveis (lado maior ~1600px) e comprime JPEG/PNG.
 * Uso: npm run comprimir-imagens
 */
import { readdirSync, renameSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { join, extname, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pastas = ["assets/venda", "assets/aluguel", "assets/categorias"];
const maxLado = 1600;
const minBytes = 180_000;

function* arquivos(dir) {
  for (const nome of readdirSync(dir)) {
    const caminho = join(dir, nome);
    const info = statSync(caminho);
    if (info.isDirectory()) yield* arquivos(caminho);
    else if (/\.(jpe?g|png|webp)$/i.test(nome)) yield caminho;
  }
}

let alterados = 0;

for (const pasta of pastas) {
  let lista;
  try {
    lista = [...arquivos(join(raiz, pasta))];
  } catch {
    continue;
  }
  for (const arquivo of lista) {
    const { size } = statSync(arquivo);
    const meta = await sharp(arquivo).metadata();
    const grande = size >= minBytes || (meta.width || 0) > maxLado || (meta.height || 0) > maxLado;
    if (!grande) continue;

    const ext = extname(arquivo).toLowerCase();
    let pipeline = sharp(arquivo).rotate().resize({
      width: maxLado,
      height: maxLado,
      fit: "inside",
      withoutEnlargement: true
    });

    if (ext === ".png") {
      pipeline = pipeline.png({ compressionLevel: 9, palette: true });
    } else {
      pipeline = pipeline.jpeg({ quality: 82, mozjpeg: true });
    }

    const buf = await pipeline.toBuffer();
    if (buf.length < size) {
      const tmp = arquivo + ".tmp";
      writeFileSync(tmp, buf);
      try {
        unlinkSync(arquivo);
      } catch {
        /* */
      }
      renameSync(tmp, arquivo);
      alterados++;
      console.log(`${arquivo.replace(raiz, "")}: ${(size / 1024).toFixed(0)} KB → ${(buf.length / 1024).toFixed(0)} KB`);
    }
  }
}

console.log(`comprimir-imagens: ${alterados} arquivo(s) otimizado(s).`);