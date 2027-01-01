/** Lazy-load e prioridade da imagem principal (LCP). */
export function aplicarCarregamentoImagens(raiz) {
  if (!raiz) return;

  const heroLcp = raiz.querySelector(".hero__fundo img");
  if (heroLcp) {
    heroLcp.loading = "eager";
    heroLcp.decoding = "async";
    heroLcp.fetchPriority = "high";
  }

  raiz.querySelectorAll(".card img, .categoria img, .mosaico__lado img, .galeria__miniaturas img").forEach((img) => {
    img.loading = "lazy";
    img.decoding = "async";
  });

  const destaque = raiz.querySelector(".galeria__destaque");
  if (destaque) {
    destaque.loading = "eager";
    destaque.decoding = "async";
    destaque.fetchPriority = "high";
  }
}