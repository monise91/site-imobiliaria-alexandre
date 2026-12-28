/** Domínio oficial (canonical, sitemap, Open Graph). */
export const SITE_URL = "https://www.joseamimalexandre.com.br";

export function urlAbsoluta(caminho) {
  if (!caminho) return `${SITE_URL}/assets/logo-marca.png`;
  if (/^https?:\/\//i.test(caminho)) return caminho;
  return `${SITE_URL}/${String(caminho).replace(/^\//, "")}`;
}

const ORG_ID = `${SITE_URL}/#organization`;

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

/** JSON-LD inicial na home (HTML estático / agentes sem JS). */
export function jsonLdGrafoSite() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "José Amim Alexandre",
        url: SITE_URL,
        inLanguage: "pt-BR",
        description:
          "Corretor de imóveis em Conchas, SP. Imóveis à venda, para alugar e permuta. CRECI 31.552-F.",
        publisher: { "@id": ORG_ID }
      },
      {
        "@type": ["Organization", "RealEstateAgent", "LocalBusiness"],
        "@id": ORG_ID,
        name: "José Amim Alexandre",
        legalName: "José Amim Alexandre",
        url: SITE_URL,
        image: urlAbsoluta("assets/logo-marca.png"),
        logo: urlAbsoluta("assets/logo-marca.png"),
        description:
          "Corretor de imóveis em Conchas, SP, com mais de 40 anos no mercado. Aluguel, compra, permuta e avaliação. CRECI 31.552-F.",
        telephone: "+5514981066430",
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: "+5514981066430",
            availableLanguage: ["Portuguese"],
            areaServed: "BR"
          }
        ],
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
      }
    ]
  };
}

export function htmlFallbackAgente() {
  const u = SITE_URL;
  return `<main class="agent-static" id="agent-static">
  <h1>Corretor de imóveis em Conchas — José Amim Alexandre</h1>
  <p>Mais de 40 anos no mercado. CRECI 31.552-F. Aluguel, compra, permuta e avaliação de imóveis em Conchas e região.</p>
  <nav aria-label="Institucional">
    <ul>
      <li><a href="${u}/sobre/">Sobre nós</a> (<a href="${u}/about/" rel="about">about</a>)</li>
      <li><a href="${u}/contato/">Contato</a> (<a href="${u}/contact/" rel="contact">contact</a>)</li>
      <li><a href="${u}/politica-de-privacidade">Política de privacidade</a></li>
    </ul>
  </nav>
  <h2>Imóveis</h2>
  <ul>
    <li><a href="${u}/comprar">Imóveis à venda</a></li>
    <li><a href="${u}/alugar">Imóveis para alugar</a></li>
    <li><a href="${u}/permuta">Permuta</a></li>
    <li><a href="${u}/anunciar">Anunciar imóvel</a></li>
  </ul>
  <h2>Sobre o escritório</h2>
  <p id="escritorio">Escritório no Centro de Conchas. Tradição, confiança e atendimento direto com o corretor.</p>
  <h2 id="contato">Contato</h2>
  <p>Endereço: Rua São Paulo, 309 — Centro, Conchas — SP</p>
  <p>Telefone: <a href="tel:+5514981066430">(14) 98106-6430</a></p>
  <p>WhatsApp: <a href="https://wa.me/5514981066430">+55 14 98106-6430</a></p>
  <p>Horário: segunda a sexta, 8h30–12h e 13h–17h30.</p>
  <h2>Legal</h2>
  <p><a href="${u}/politica-de-privacidade">Política de privacidade</a></p>
  <p><a href="${u}/llms.txt">llms.txt</a> · <a href="${u}/index.md">Versão em Markdown</a> · <a href="${u}/sitemap.xml">Sitemap</a></p>
</main>`;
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