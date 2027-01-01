import { useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { jsonLdCorretor, SITE_URL, urlAbsoluta, jsonLdGrafoSite } from "./seoDados";

function upsertMeta(attr, key, content) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertLink(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

function upsertJsonLd(id, data) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function caminhoCanonico(pathname) {
  if (pathname === "/index.html") return "/";
  return pathname || "/";
}

export function Seo({ titulo, descricao, imagem, tipoOg = "website", jsonLdExtra }) {
  const { pathname, search } = useLocation();
  const canonico = useMemo(() => {
    const path = caminhoCanonico(pathname);
    const base = `${SITE_URL}${path === "/" ? "" : path}`;
    const imovel = path === "/imovel" || path === "/imovel.html";
    const sobre = path === "/sobre" || path === "/sobre/";
    const contato = path === "/contato" || path === "/contato/";
    if (imovel && search) return `${base}${search}`;
    if (sobre) return `${SITE_URL}/sobre/`;
    if (contato) return `${SITE_URL}/contato/`;
    return base;
  }, [pathname, search]);

  const imgAbs = urlAbsoluta(imagem || "assets/logo-marca.png");

  useEffect(() => {
    document.title = titulo;
    upsertMeta("name", "description", descricao);
    upsertLink("canonical", canonico);

    upsertMeta("property", "og:locale", "pt_BR");
    upsertMeta("property", "og:type", tipoOg);
    upsertMeta("property", "og:site_name", "José Amim Alexandre");
    upsertMeta("property", "og:title", titulo);
    upsertMeta("property", "og:description", descricao);
    upsertMeta("property", "og:url", canonico);
    upsertMeta("property", "og:image", imgAbs);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", titulo);
    upsertMeta("name", "twitter:description", descricao);
    upsertMeta("name", "twitter:image", imgAbs);

    const path = caminhoCanonico(pathname);
    const grafoHome = path === "/" && !jsonLdExtra;
    const ld = jsonLdExtra || (grafoHome ? jsonLdGrafoSite() : jsonLdCorretor());
    upsertJsonLd("jsonld-site", ld);
    for (const id of ["dados-corretor", "dados-pagina"]) {
      const el = document.getElementById(id);
      if (el) el.remove();
    }
  }, [titulo, descricao, canonico, imgAbs, tipoOg, jsonLdExtra, pathname]);

  return null;
}