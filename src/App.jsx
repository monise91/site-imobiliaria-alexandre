import { BrowserRouter, Route, Routes } from "react-router-dom";
import alugarHtml from "./conteudo/alugar.html?raw";
import comprarHtml from "./conteudo/comprar.html?raw";
import permutaHtml from "./conteudo/permuta.html?raw";
import politicaHtml from "./conteudo/politica-de-privacidade.html?raw";
import sobreHtml from "./conteudo/sobre.html?raw";
import contatoHtml from "./conteudo/contato.html?raw";
import comunicadoHtml from "./conteudo/comunicado.html?raw";
import { PaginaAnunciar } from "./paginas/PaginaAnunciar";
import { PaginaEstatica } from "./paginas/PaginaEstatica";
import { PaginaImovel } from "./paginas/PaginaImovel";
import { PaginaInicial } from "./paginas/PaginaInicial";

function Comprar() {
  return (
    <PaginaEstatica
      html={comprarHtml}
      classeCorpo="pagina-lista"
      zap="Olá, vim do site. Quero saber sobre imóveis à venda em Conchas."
      titulo="Comprar imóvel · José Amim Alexandre"
      descricao="Imóveis à venda em Conchas com José Amim Alexandre, corretor de imóveis. CRECI 31.552-F."
    />
  );
}

function Alugar() {
  return (
    <PaginaEstatica
      html={alugarHtml}
      classeCorpo="pagina-lista"
      zap="Olá, vim do site. Quero saber sobre imóveis para alugar em Conchas."
      titulo="Alugar imóvel · José Amim Alexandre"
      descricao="Imóveis para alugar em Conchas com José Amim Alexandre, corretor de imóveis. CRECI 31.552-F."
    />
  );
}

function Permuta() {
  return (
    <PaginaEstatica
      html={permutaHtml}
      classeCorpo="pagina-lista"
      zap="Olá, vim do site. Quero falar sobre permuta de um imóvel em Conchas."
      titulo="Permuta de imóvel · José Amim Alexandre"
      descricao="Permuta de imóveis em Conchas com José Amim Alexandre, corretor de imóveis. CRECI 31.552-F."
    />
  );
}

function Politica() {
  return (
    <PaginaEstatica
      html={politicaHtml}
      classeCorpo="pagina-imovel"
      zap="Olá, vim do site. Quero falar com o corretor."
      titulo="Política de privacidade · José Amim Alexandre"
      descricao="Como o escritório de José Amim Alexandre, em Conchas, trata os dados de quem visita o site ou chama no WhatsApp e no telefone."
    />
  );
}

function Sobre() {
  return (
    <PaginaEstatica
      html={sobreHtml}
      classeCorpo="pagina-imovel"
      zap="Olá, vim do site. Quero falar com o corretor."
      titulo="Sobre o escritório · José Amim Alexandre"
      descricao="Sobre o escritório de José Amim Alexandre, corretor de imóveis em Conchas, SP. CRECI 31.552-F. Mais de 40 anos no mercado."
    />
  );
}

function Contato() {
  return (
    <PaginaEstatica
      html={contatoHtml}
      classeCorpo="pagina-imovel"
      zap="Olá, vim do site. Quero falar com o corretor."
      titulo="Contato · José Amim Alexandre"
      descricao="Telefone, WhatsApp e endereço do escritório José Amim Alexandre, corretor de imóveis em Conchas, SP."
    />
  );
}

function Comunicado() {
  return (
    <PaginaEstatica
      html={comunicadoHtml}
      classeCorpo="pagina-imovel"
      zap="Olá, vim do site. Assunto administrativo: contrato, documentação, vistoria ou repasse."
      titulo="Comunicado aos clientes · José Amim Alexandre"
      descricao="Canal oficial de WhatsApp para contratos, documentação, vistorias, repasses e suporte administrativo. José Amim Alexandre, CRECI 31.552-F."
    />
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/index.html" element={<PaginaInicial />} />
        <Route path="/comprar" element={<Comprar />} />
        <Route path="/comprar.html" element={<Comprar />} />
        <Route path="/alugar" element={<Alugar />} />
        <Route path="/alugar.html" element={<Alugar />} />
        <Route path="/anunciar" element={<PaginaAnunciar />} />
        <Route path="/anunciar.html" element={<PaginaAnunciar />} />
        <Route path="/permuta" element={<Permuta />} />
        <Route path="/permuta.html" element={<Permuta />} />
        <Route path="/imovel" element={<PaginaImovel />} />
        <Route path="/imovel.html" element={<PaginaImovel />} />
        <Route path="/politica-de-privacidade" element={<Politica />} />
        <Route path="/politica-de-privacidade.html" element={<Politica />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/sobre/" element={<Sobre />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/contato/" element={<Contato />} />
        <Route path="/comunicado" element={<Comunicado />} />
        <Route path="/comunicado.html" element={<Comunicado />} />
      </Routes>
    </BrowserRouter>
  );
}
