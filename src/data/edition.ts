/** Conteúdo da edição do dia — atualizado em 26/11/2026 com fontes públicas. */

export const editionMeta = {
  date: "2026-11-26",
  label: "Quinta, 26 nov",
  number: "029",
  /** Âncora do rodízio: 0 = Programação nesta data */
  rotationAnchor: "2026-11-26",
};

export const hero = {
  category: "TECNOLOGIA",
  title: "A OpenAI lança o GPT-6.2 Astra e o Sol — e a corrida de modelos acelera.",
  context:
    "Na terça (17/11), a OpenAI apresentou o Astra (fronteira para projetos complexos) e o Sol (mais eficiente para o dia a dia). Os dois chegam ao ChatGPT Work, ao Codex e à API, com foco em respostas melhores usando menos tokens.",
  whyItMatters:
    "Empresas passam a escolher modelo por tarefa — e o custo por token vira decisão de produto, não só de laboratório.",
  sourceLabel: "Contexto: Transforme Tech (resumo da semana)",
  sourceUrl: "https://www.transformetech.com/blog/noticias-de-ia-da-semana-16-a-22-novembro-2026",
  readTime: "2 min de contexto",
  image:
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
  imageAlt: "Visual abstrato associado a inteligência artificial e redes neurais",
  imageCaption: "Modelos novos, mesmas perguntas: custo, segurança e utilidade.",
  photoCredit: "Imagem ilustrativa · Unsplash",
};

export const techBullets = [
  {
    title: "IA na educação, com regra humana.",
    text: "O MEC homologou diretrizes do CNE: decisões relevantes de avaliação e certificação continuam com pessoas; há níveis de risco e práticas vedadas.",
  },
  {
    title: "Governança de IA no Executivo.",
    text: "A CGU recomenda norma vinculante, mais transparência e avaliação de riscos obrigatória para o uso de IA no Governo Federal.",
  },
  {
    title: "Chips avançados sob licença.",
    text: "Os EUA passaram a exigir licença caso a caso para exportar chips avançados de IA ao Brasil e a outros países, segundo cobertura de imprensa.",
  },
];

export const techSource = {
  label: "Fontes oficiais e cobertura",
  links: [
    {
      name: "MEC",
      url: "https://www.gov.br/mec/pt-br/assuntos/noticias/2026/novembro/mec-estabelece-diretrizes-para-uso-responsavel-da-ia-na-educacao",
    },
    {
      name: "CGU",
      url: "https://www.gov.br/cgu/pt-br/assuntos/noticias/2026/11/cgu-recomenda-medidas-para-ampliar-a-seguranca-e-a-transparencia-no-uso-de-inteligencia-artificial-no-governo-federal",
    },
  ],
};

export const politicsBullets = [
  {
    region: "BR",
    title: "Ajuste fiscal sancionado.",
    text: "O presidente sancionou o pacote aprovado no Congresso. A equipe econômica fala em novas medidas de equilíbrio sem abandonar programas sociais.",
  },
  {
    region: "BR",
    title: "Jornada 5×2 regulamentada.",
    text: "Decreto define a transição da escala 6×1 para 5×2, com duas folgas semanais e jornada máxima de 40h semanais a partir de dezembro de 2027.",
  },
  {
    region: "MUNDO",
    title: "Tarifas e tensão comercial.",
    text: "Os EUA ameaçaram novas tarifas sobre produtos brasileiros (incluindo açúcar e aviões). O governo brasileiro manifestou indignação; China, Japão e UE também estão no radar.",
  },
];

export const politicsSource = {
  label: "Contexto, sem torcida",
  name: "G1 / Planalto",
  url: "https://g1.globo.com/jornal-nacional/noticia/2026/11/25/resumao-diario-do-jn-trump-faz-ameaca-sobre-novo-tarifaco-e-brasil-manifesta-indignacao-relatorio-da-pf-sobre-dias-toffoli-nao-menciona-venda-de-resort-a-fundo-ligado-a-vorcaro.ghtml",
};

export const football = {
  tag: "BRASILEIRÃO · SÉRIE A",
  noticeTitle: "DADOS REAIS · ATUALIZADOS EM 26/11/2026",
  noticeText: "Classificação conforme CBF / cobertura esportiva. Fonte linkada abaixo.",
  table: [
    { pos: 1, team: "Flamengo", pts: 80 },
    { pos: 2, team: "Palmeiras", pts: 74 },
    { pos: 3, team: "Cruzeiro", pts: 66 },
  ],
  highlight:
    "O Flamengo empatou com o Palmeiras (1 a 1) na 36ª rodada e conquistou o Brasileirão 2026.",
  nextMatch: {
    label: "PRÓXIMO GRANDE JOGO",
    fixture: "Palmeiras × Estudiantes",
    detail: "Final da Libertadores · sáb 28/11 · 17h · Centenário (Montevidéu)",
  },
  sourceName: "CBF / ge",
  sourceUrl: "https://www.cbf.com.br/futebol-brasileiro/tabelas/campeonato-brasileiro/serie-a/2026",
};

export const curiosity = {
  title: "Aquele cheiro de chuva tem nome — e ciência por trás.",
  body: "Chama-se petricor. Em 1964, Isabel Joy Bear e Richard G. Thomas descreveram o aroma liberado quando a chuva molha solo seco. Grande parte vem da geosmina, produzida por microrganismos do solo (como Streptomyces). Gotas formam bolhas que estouram e espalham o cheiro no ar — às vezes antes de você ver a chuva.",
  note: "O nariz humano detecta geosmina em concentrações minúsculas — da ordem de partes por trilhão.",
  sourceName: "BBC / literatura científica",
  sourceUrl: "https://www.bbc.com/portuguese/curiosidades-40728185",
};

export const zapSummaryLines = {
  tech: "OpenAI lança GPT-6.2 Astra e Sol; MEC e CGU avançam regras de IA no Brasil.",
  politics: "Ajuste fiscal sancionado; jornada 5×2 regulamentada; tensão tarifária com os EUA.",
  football: "Flamengo campeão do Brasileirão 2026; Palmeiras na final da Libertadores no sábado.",
  curiosity: "Petricor: o cheiro da chuva explicado pela geosmina.",
};
