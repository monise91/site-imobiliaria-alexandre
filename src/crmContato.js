/** Extrai código, título e slug do imóvel a partir do botão de WhatsApp no card ou na ficha. */
export function imovelDoClique(link) {
  if (!link) return { codigo: "", rotulo: "", slug: "" };

  const card = link.closest(".card");
  if (card) {
    const codigo = (card.dataset.codigo || "").trim();
    const rotulo = card.querySelector("h3")?.textContent?.trim() || "";
    const hrefFoto = card.querySelector("a.card__foto")?.getAttribute("href") || "";
    const slug = slugDoHref(hrefFoto);
    return { codigo, rotulo, slug };
  }

  const ficha = link.closest(".ficha");
  if (ficha) {
    const codigoBruto = ficha.querySelector(".ficha__codigo")?.textContent || "";
    const codigo = codigoBruto.replace(/^C[oó]d\.?\s*/i, "").trim();
    const rotulo = ficha.querySelector("h1")?.textContent?.trim() || "";
    let slug = "";
    try {
      slug = new URL(location.href).searchParams.get("id") || "";
    } catch {
      slug = "";
    }
    return { codigo, rotulo, slug };
  }

  return { codigo: "", rotulo: "", slug: "" };
}

function slugDoHref(href) {
  if (!href) return "";
  try {
    const url = new URL(href, location.href);
    return url.searchParams.get("id") || "";
  } catch {
    const par = href.match(/[?&]id=([^&]+)/);
    return par ? decodeURIComponent(par[1]) : "";
  }
}

export function payloadCrmMini({ nome, telefone, href, assunto, empresa, imovel }) {
  const alvo = imovel || { codigo: "", rotulo: "", slug: "" };
  return {
    nome,
    telefone,
    origem: "WhatsApp",
    tipo: "mini",
    assunto,
    pagina: location.href,
    detalhes: "",
    imovel_codigo: alvo.codigo,
    imovel_rotulo: alvo.rotulo,
    imovel_slug: alvo.slug,
    empresa: empresa || ""
  };
}

export function payloadCrmFormulario(dados) {
  return {
    ...dados,
    tipo: "formulario",
    imovel_codigo: "",
    imovel_rotulo: "",
    imovel_slug: ""
  };
}

export function enviarCrm(dados) {
  return fetch("crm/salvar.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  })
    .then((resposta) => resposta.json())
    .then((corpo) => !!(corpo && corpo.ok))
    .catch(() => false);
}