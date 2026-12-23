/** Na vitrine do site só entram imóveis com `disponivel !== false`. Fotos e dados ficam aqui para arquivo / TV / realuguel. */
export function imovelNaVitrine(registro) {
  return Boolean(registro && registro.disponivel !== false);
}

export const imoveis = {
  turmalina: {
    titulo: "Casa no Joanin Parise",
    operacao: "Comprar",
    tipo: "Casa",
    cidade: "Conchas",
    preco: "R$ 650.000",
    codigo: "01",
    endereco: "Rua Turmalina, 116 - Joanin Parise, Conchas - SP",
    caracteristicas: ["2 quartos", "1 suíte", "1 banheiro", "Sala", "Cozinha", "1 vaga", "Edícula nos fundos"],
    imagens: [
      {
        src: "assets/venda/01-turmalina/capa-v2.jpg",
        alt: "Fachada da casa à venda na Rua Turmalina, 116, Joanin Parise, Conchas"
      },
      {
        src: "assets/venda/01-turmalina/01.jpg",
        alt: "Frente da casa à venda na Rua Turmalina, 116, Conchas"
      },
      {
        src: "assets/venda/01-turmalina/02.jpg",
        alt: "Área externa da casa à venda na Rua Turmalina, 116, Conchas"
      },
      {
        src: "assets/venda/01-turmalina/03.jpg",
        alt: "Garagem da casa à venda na Rua Turmalina, 116, Conchas"
      },
      {
        src: "assets/venda/01-turmalina/04.jpg",
        alt: "Corredor lateral da casa à venda na Rua Turmalina, 116, Conchas"
      },
      {
        src: "assets/venda/01-turmalina/05.jpg",
        alt: "Lateral e fundos da casa à venda na Rua Turmalina, 116, Conchas"
      },
      {
        src: "assets/venda/01-turmalina/06.jpg",
        alt: "Muro dos fundos da casa à venda na Rua Turmalina, 116, Conchas"
      },
      {
        src: "assets/venda/01-turmalina/07.jpg",
        alt: "Corredor interno da casa à venda na Rua Turmalina, 116, Conchas"
      },
      {
        src: "assets/venda/01-turmalina/08.jpg",
        alt: "Área de serviço da casa à venda na Rua Turmalina, 116, Conchas"
      },
      {
        src: "assets/venda/01-turmalina/09.jpg",
        alt: "Edícula nos fundos da casa à venda na Rua Turmalina, 116, Conchas"
      },
      {
        src: "assets/venda/01-turmalina/10.jpg",
        alt: "Banheiro da casa à venda na Rua Turmalina, 116, Conchas"
      }
    ],
    descricao: "Casa à venda na Rua Turmalina, 116, no Joanin Parise, em Conchas. Tem 2 quartos, sendo um suíte, sala, cozinha, banheiro e 1 vaga de garagem. Edícula nos fundos. Valor: R$ 650.000."
  },
  "minas-750": {
    titulo: "Casa na Rua Minas Gerais",
    operacao: "Comprar",
    tipo: "Casa",
    cidade: "Conchas",
    preco: "R$ 700.000",
    codigo: "02",
    endereco: "Rua Minas Gerais, 750 - Conchas - SP",
    caracteristicas: ["2 quartos", "2 banheiros", "Sala", "Cozinha", "Lavanderia", "1 vaga"],
    imagens: [
      {
        src: "assets/venda/02-minas-750/capa.jpg",
        alt: "Fachada da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/01.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/02.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/03.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/04.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/05.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/06.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/07.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/08.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/09.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/10.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/11.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/12.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/13.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/14.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/15.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/16.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/17.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/18.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      },
      {
        src: "assets/venda/02-minas-750/19.jpg",
        alt: "Foto da casa à venda na Rua Minas Gerais, 750, Conchas"
      }
    ],
    descricao: "Casa à venda na Rua Minas Gerais, 750, em Conchas. Tem sala, 2 quartos, 2 banheiros, cozinha, lavanderia e 1 vaga de garagem. Valor: R$ 700.000."
  },
  "cinema-minas": {
    titulo: "Prédio",
    operacao: "Comprar",
    tipo: "Comercial",
    cidade: "Conchas",
    preco: "R$ 750.000",
    codigo: "03",
    endereco: "Rua Minas Gerais, 708 - Conchas - SP",
    caracteristicas: ["Prédio", "Terreno de 554 m²", "Área construída de 407 m²"],
    imagens: [
      {
        src: "assets/venda/03-cinema-minas/capa.jpg",
        alt: "Fachada do prédio à venda na Rua Minas Gerais, 708, Conchas"
      }
    ],
    descricao: "Prédio à venda na Rua Minas Gerais, 708, em Conchas. O terreno tem cerca de 554 m² e a área construída cerca de 407 m², sendo aproximadamente 98 m² de mezaninos e 294 m² no térreo. Valor: R$ 750.000."
  },
  yamine: {
    titulo: "Casa na Rua Yamine",
    operacao: "Comprar",
    tipo: "Casa",
    cidade: "Conchas",
    preco: "R$ 350.000",
    codigo: "04",
    endereco: "Rua Yamine - Conchas - SP",
    caracteristicas: ["3 quartos", "1 suíte", "Sala", "Cozinha", "Lavanderia", "Escritório", "Churrasqueira", "Piscina"],
    imagens: [
      {
        src: "assets/venda/04-yamine/capa.jpg",
        alt: "Fachada da casa à venda na Rua Yamine, Conchas"
      },
      {
        src: "assets/venda/04-yamine/01.jpg",
        alt: "Foto da casa à venda na Rua Yamine, Conchas"
      },
      {
        src: "assets/venda/04-yamine/02.jpg",
        alt: "Foto da casa à venda na Rua Yamine, Conchas"
      },
      {
        src: "assets/venda/04-yamine/03.jpg",
        alt: "Foto da casa à venda na Rua Yamine, Conchas"
      },
      {
        src: "assets/venda/04-yamine/04.jpg",
        alt: "Foto da casa à venda na Rua Yamine, Conchas"
      }
    ],
    descricao: "Casa à venda na Rua Yamine, em Conchas, próximo à YD. Tem sala, cozinha, 3 quartos sendo 1 suíte, lavanderia, escritório, churrasqueira e piscina. Valor: R$ 350.000."
  },
  pernambuco: {
    titulo: "Casa no Centro",
    operacao: "Comprar",
    tipo: "Casa",
    cidade: "Conchas",
    preco: "R$ 540.000",
    codigo: "05",
    endereco: "Rua Pernambuco, 389 - Centro, Conchas - SP",
    caracteristicas: ["3 quartos", "1 suíte", "1 banheiro", "Sala", "Cozinha", "Lavanderia", "Quintal"],
    imagens: [
      {
        src: "assets/venda/05-pernambuco/capa.jpg",
        alt: "Fachada da casa à venda na Rua Pernambuco, 389, Centro, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/01.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/02.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/03.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/04.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/05.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/06.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/07.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/08.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/09.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/10.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/11.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/12.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/13.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/14.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/15.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/16.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/17.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/18.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/19.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/20.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/21.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/22.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/23.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/24.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/25.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/26.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      },
      {
        src: "assets/venda/05-pernambuco/27.jpg",
        alt: "Foto da casa à venda na Rua Pernambuco, 389, Conchas"
      }
    ],
    descricao: "Casa à venda na Rua Pernambuco, 389, no Centro de Conchas. Tem 3 quartos, sendo 1 suíte, banheiro, sala, cozinha, lavanderia e quintal grande. Valor: R$ 540.000."
  },
  ferrucio: {
    titulo: "Casa na Rua Ferrúcio Tonolli",
    operacao: "Comprar",
    tipo: "Casa",
    cidade: "Conchas",
    preco: "R$ 500.000",
    codigo: "06",
    endereco: "Rua Ferrúcio Tonolli, 61 - Conchas - SP",
    caracteristicas: ["3 quartos", "2 banheiros", "Sala", "Cozinha", "Lavanderia", "Quintal", "1 vaga"],
    imagens: [
      {
        src: "assets/venda/06-ferrucio/capa.jpg",
        alt: "Fachada da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/01.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/02.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/03.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/04.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/05.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/06.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/07.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/08.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/09.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/10.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/11.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/12.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/13.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/14.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/15.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/16.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      },
      {
        src: "assets/venda/06-ferrucio/17.jpg",
        alt: "Foto da casa à venda na Rua Ferrúcio Tonolli, 61, Conchas"
      }
    ],
    descricao: "Casa à venda na Rua Ferrúcio Tonolli, 61, em Conchas. Tem 3 quartos, sala, cozinha, 2 banheiros, lavanderia, quintal e 1 vaga de garagem. Valor: R$ 500.000."
  },
  "luiz-del-bem": {
    titulo: "Lote na Av. Vereador Luiz Del Bem",
    operacao: "Comprar",
    tipo: "Terreno",
    cidade: "Conchas",
    preco: "R$ 260.000",
    codigo: "07",
    endereco: "Av. Vereador Luiz Del Bem - Conchas - SP",
    caracteristicas: ["12 x 30", "360 m²", "Construção no fundo"],
    imagens: [
      {
        src: "assets/venda/07-luiz-del-bem/capa.jpg",
        alt: "Foto do lote à venda na Av. Vereador Luiz Del Bem, Conchas"
      }
    ],
    descricao: "Lote à venda na Av. Vereador Luiz Del Bem, em Conchas. Mede 12 x 30, com 360 m². Construção no fundo. Valor: R$ 260.000."
  },
  topazio: {
    titulo: "Lote na Rua Topázio",
    operacao: "Comprar",
    tipo: "Terreno",
    cidade: "Conchas",
    preco: "R$ 130.000",
    codigo: "08",
    endereco: "Rua Topázio, 18 - Joanin Parise, Conchas - SP",
    caracteristicas: ["10 x 26,50", "265 m²"],
    imagens: [
      {
        src: "assets/venda/08-topazio/capa.jpg",
        alt: "Entrada do lote à venda na Rua Topázio, 18, Joanin Parise, Conchas"
      },
      {
        src: "assets/venda/08-topazio/01.jpg",
        alt: "Foto do lote à venda na Rua Topázio, 18, Conchas"
      }
    ],
    descricao: "Lote à venda na Rua Topázio, 18, no Joanin Parise, em Conchas. Mede 10,00 x 26,50, com área de 265 m². Aceita proposta. Valor: R$ 130.000."
  },
  igualdade: {
    titulo: "Lote na Rua da Igualdade",
    operacao: "Comprar",
    tipo: "Terreno",
    cidade: "Conchas",
    preco: "R$ 130.000",
    codigo: "10",
    endereco: "Rua da Igualdade - Villa Mococa, Conchas - SP",
    caracteristicas: ["152,60 m²"],
    imagens: [
      {
        src: "assets/venda/10-igualdade/capa.png",
        alt: "Foto do lote à venda na Rua da Igualdade, Villa Mococa, Conchas"
      }
    ],
    descricao: "Lote à venda na Rua da Igualdade, bairro Villa Mococa, em Conchas. Área de 152,60 m². Aceita proposta. Valor: R$ 130.000."
  },
  "santa-rita": {
    titulo: "Barracão no Santa Rita",
    operacao: "Comprar",
    tipo: "Comercial",
    cidade: "Conchas",
    preco: "",
    codigo: "11",
    endereco: "Rua Letícia Pastina Pinfilidi, 41 - Santa Rita, Conchas - SP",
    caracteristicas: ["Lote 10 x 30", "Terreno 248,38 m²", "Área construída 223,88 m²"],
    imagens: [
      {
        src: "assets/venda/11-santa-rita/capa.jpg",
        alt: "Fachada do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/01.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/02.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/03.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/04.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/05.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/06.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/07.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/08.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/09.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/10.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/11.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/12.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/13.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/14.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/15.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/16.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/17.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      },
      {
        src: "assets/venda/11-santa-rita/18.jpg",
        alt: "Foto do barracão à venda no Santa Rita, Conchas"
      }
    ],
    descricao: "Barracão à venda no bairro Santa Rita, em Conchas, na Rua Letícia Pastina Pinfilidi, 41. Terreno de 248,38 m², área construída de 223,88 m², lote 10 x 30. Mais informações no escritório. Valor sob consulta."
  },
  "manoel-fescina": {
    titulo: "Casa na Rua Vereador Manoel Fescina",
    disponivel: false,
    status: "alugado",
    operacao: "Alugar",
    tipo: "Casa",
    cidade: "Conchas",
    preco: "R$ 2.700",
    codigo: "09",
    endereco: "Rua Vereador Manoel Fescina, 115 - Conchas - SP",
    caracteristicas: [
      "4 quartos",
      "2 suítes com closet",
      "Banheiro social",
      "Sala",
      "Corredor central",
      "Cozinha 100 m²",
      "Lavanderia",
      "Despensa",
      "Churrasqueira",
      "Canil",
      "Garagem coberta 4 vagas",
      "Garagem descoberta ~20 vagas",
      "Galpão 120 m² nos fundos",
      "Portão automático"
    ],
    imagens: [
      { src: "assets/aluguel/09-manoel-fescina/capa.png", alt: "Fachada da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/01.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/02.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/03.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/04.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/05.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/06.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/07.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/08.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/09.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/10.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/11.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/12.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/13.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/14.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/15.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/16.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/17.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/18.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/19.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/20.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/21.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/22.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/23.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/24.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/25.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/26.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/27.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/28.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/29.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/30.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/31.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/32.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/33.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/34.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/35.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/36.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/37.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/38.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/39.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/40.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/41.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/42.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/43.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" },
      { src: "assets/aluguel/09-manoel-fescina/44.jpg", alt: "Foto da casa para alugar na Rua Vereador Manoel Fescina, 115, Conchas" }
    ],
    descricao: "Casa para alugar na Rua Vereador Manoel Fescina, 115, em Conchas. Tem 4 quartos sendo 2 suítes com closet, sala, corredor central, banheiro social, cozinha de cerca de 100 m², lavanderia, despensa com armários em tijolos, área externa com churrasqueira e canil, garagem coberta para 4 carros e descoberta para cerca de 20 carros, galpão de 120 m² nos fundos e portão automático. Valor: R$ 2.700, já incluso o IPTU."
  },
  "minas-1434": {
    titulo: "Casa na Rua Minas Gerais",
    operacao: "Alugar",
    tipo: "Casa",
    cidade: "Conchas",
    preco: "R$ 800",
    codigo: "12",
    endereco: "Rua Minas Gerais, 1434 - Conchas - SP",
    caracteristicas: [
      "1 quarto",
      "Sala e cozinha conjugadas",
      "1 banheiro",
      "Lavanderia",
      "Sem garagem"
    ],
    imagens: [
      { src: "assets/aluguel/12-minas-1434/capa.jpg", alt: "Fachada da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/01.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/02.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/03.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/04.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/05.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/06.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/07.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/08.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/09.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/10.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/11.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/12.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/13.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/14.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/15.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/16.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/17.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/18.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/19.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/20.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/21.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/22.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/23.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/24.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/25.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/26.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/27.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/28.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" },
      { src: "assets/aluguel/12-minas-1434/29.jpg", alt: "Foto da casa para alugar na Rua Minas Gerais, 1434, Conchas" }
    ],
    descricao: "Casa para alugar na Rua Minas Gerais, 1434, em Conchas. Tem 1 quarto, sala e cozinha conjugadas, 1 banheiro e lavanderia. Não tem garagem. Valor: R$ 800, mais IPTU."
  },
  "afonso-athanazio": {
    titulo: "Casa na Rua Afonso Athanazio",
    operacao: "Comprar e alugar",
    tipo: "Casa",
    cidade: "Conchas",
    preco: "Aluguel R$ 1.700 · Venda sob consulta",
    codigo: "13",
    endereco: "Rua Afonso Athanazio, 262 - Conchas - SP",
    caracteristicas: [
      "3 quartos (1 suíte)",
      "Sala",
      "Cozinha",
      "2 banheiros",
      "Lavanderia",
      "Piscina",
      "Quintal",
      "Garagem"
    ],
    imagens: [
      { src: "assets/venda/13-afonso-athanazio/capa.jpg", alt: "Fachada da casa na Rua Afonso Athanazio, 262, Conchas" },
      { src: "assets/venda/13-afonso-athanazio/01.jpg", alt: "Foto da casa na Rua Afonso Athanazio, 262, Conchas" },
      { src: "assets/venda/13-afonso-athanazio/02.jpg", alt: "Foto da casa na Rua Afonso Athanazio, 262, Conchas" },
      { src: "assets/venda/13-afonso-athanazio/03.jpg", alt: "Foto da casa na Rua Afonso Athanazio, 262, Conchas" },
      { src: "assets/venda/13-afonso-athanazio/04.jpg", alt: "Foto da casa na Rua Afonso Athanazio, 262, Conchas" },
      { src: "assets/venda/13-afonso-athanazio/05.jpg", alt: "Foto da casa na Rua Afonso Athanazio, 262, Conchas" },
      { src: "assets/venda/13-afonso-athanazio/06.jpg", alt: "Foto da casa na Rua Afonso Athanazio, 262, Conchas" },
      { src: "assets/venda/13-afonso-athanazio/07.jpg", alt: "Foto da casa na Rua Afonso Athanazio, 262, Conchas" },
      { src: "assets/venda/13-afonso-athanazio/08.jpg", alt: "Foto da casa na Rua Afonso Athanazio, 262, Conchas" }
    ],
    descricao:
      "Casa para venda e para alugar na Rua Afonso Athanazio, 262, em Conchas. São 3 quartos sendo 1 suíte, sala, cozinha, 2 banheiros, lavanderia, piscina, quintal e garagem. Aluguel: R$ 1.700. Sobre a venda, converse diretamente com a imobiliária. Valor sob consulta."
  }
};
