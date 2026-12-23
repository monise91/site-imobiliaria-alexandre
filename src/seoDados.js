/** Domínio oficial (canonical, sitemap, Open Graph). */
export const SITE_URL = "https://www.joseamimalexandre.com.br";

export function urlAbsoluta(caminho) {
  if (!caminho) return `${SITE_URL}/assets/logo-marca.png`;
  if (/^https?:\/\//i.test(caminho)) return caminho;
  return `${SITE_URL}/${String(caminho).replace(/^\//, "")}`;
}

export function jsonLdCorretor() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "José Amim Alexandre",
    description:
      "Corretor de imóveis em Conchas, SP, com mais de 40 anos no mercado. Aluguel, compra, permuta e avaliação. CRECI 31.552-F.",
    telephone: "+5514981066430",
    image: urlAbsoluta("assets/logo-marca.png"),
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua São Paulo, 309",
      addressLocality: "Conchas",
      addressRegion: "SP",
      addressCountry: "BR"
    },
    areaServed: ["Conchas", "Pereiras", "Laranjal Paulista"],
    sameAs: [
      "https://www.instagram.com/joseamimalexandre/",
      "https://www.facebook.com/jose.amim.alexandre/"
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "12:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "13:00",
        closes: "17:30"
      }
    ]
  };
}

export function jsonLdImovel(imovel, id, urlPagina) {
  const fotos = (imovel.imagens || []).map((img) => urlAbsoluta(img.src)).slice(0, 8);
  const oferta = {
    "@type": "Offer",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock"
  };
  const precoBruto = String(imovel.preco || "").replace(/[^\d]/g, "");
  if (precoBruto && !/sob consulta/i.test(imovel.preco || "")) {
    oferta.price = precoBruto;
  }

  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: imovel.titulo,
    description: imovel.descricao,
    url: urlPagina,
    image: fotos.length ? fotos : [urlAbsoluta("assets/logo-marca.png")],
    address: {
      "@type": "PostalAddress",
      streetAddress: imovel.endereco,
      addressLocality: imovel.cidade || "Conchas",
      addressRegion: "SP",
      addressCountry: "BR"
    },
    offers: oferta
  };
}