/**
 * ============================================================
 *  CONFIGURAÇÃO DA OFERTA — edite tudo aqui, sem mexer no layout
 * ============================================================
 *  Estrutura: igual à página de referência (escolapequenogenio.com.br/robotica).
 *  Copy: funil Leona "RECEITAS PÃO ITALIANO 1" + planilha de ângulos.
 *
 *  IMAGENS: coloque os arquivos em /public/imagens/ com os nomes abaixo.
 *  Enquanto uma imagem não existir (campo vazio ""), a página mostra um
 *  desenho provisório no lugar, então nada quebra.
 */

export const oferta = {
  nomeProduto: "A Bíblia dos Pães Italianos",
  preco: "12",
  precoCentavos: "00",
  precoDe: "47",

  // Para onde TODOS os botões levam (checkout ou WhatsApp do funil Leona).
  linkCheckout: "#COLOQUE-O-LINK-DO-CHECKOUT-AQUI",

  // Texto da barra do topo. Use só o que for verdade (ex.: não diga
  // "somente hoje" se o preço continua igual amanhã).
  barraTopo: "OFERTA ESPECIAL · R$ 12 COM 5 BÔNUS DE PRESENTE",

  mostrarGarantia: true,
  diasGarantia: 7,

  suporte: {
    email: "suporte@seudominio.com.br",
    horario: "Atendimento de segunda a sexta-feira das 9h às 18h",
    prazo: "Mensagens respondidas em até 1 dia útil. Conte com a gente!",
  },
};

/* ---------------- HERO ---------------- */
export const hero = {
  acima: "+100 Receitas de Pães Italianos",
  titulo: "Pão italiano de verdade, saindo do seu forno!",
  subtitulo:
    "Receitas passo a passo em PDF, direto no seu WhatsApp, para você fazer em casa com ingredientes fáceis de encontrar.",
  // 4 cards coloridos (cinza, rosa, laranja, verde — igual à referência)
  beneficios: [
    { emoji: "🥖", texto: "+100 receitas passo a passo em PDF", cor: "cinza" },
    { emoji: "👩‍🍳", texto: "Sem experiência: explicado do zero", cor: "rosa" },
    { emoji: "🏠", texto: "Sem batedeira cara: tigela, forno e mão na massa", cor: "laranja" },
    { emoji: "🎁", texto: "+5 bônus de presente: massas, pizzas e doces", cor: "verde" },
  ],
  entrega: ["Acesso imediato", "Conteúdo vitalício", "Entrega no WhatsApp"],
  ctaLinha1: "QUERO ACESSAR AGORA",
  descricaoCard:
    "👉 Acesso imediato a +100 receitas de pães italianos em PDF, com passo a passo simples, para você acertar o ponto da massa e encher a casa de cheiro de pão.",
  // Mockup/vídeo do hero. Ex.: "/imagens/capa.png"
  imagemCapa: "",
};

/* ---------------- PARA QUEM É ---------------- */
export const paraQuem = {
  ideal: [
    "Quem nunca acertou fazer pão e quer começar do jeito certo",
    "Quem gosta de receber visita com algo feito em casa",
    "Quem quer variar o café da manhã e o lanche da família",
    "Quem quer parar de depender sempre do pão de padaria",
  ],
  naoE: ["Quem não tem paciência de esperar a massa crescer", "Quem não quer colocar a mão na massa"],
};

/**
 * Faixa de depoimentos que corre na tela (★★★★★ texto - nome).
 * Só aparece com itens. Use SÓ frases reais de clientes, com autorização.
 * Ex.: { texto: "Meu primeiro pão saiu lindo!", nome: "Nome da cliente" },
 */
export const faixaDepoimentos: { texto: string; nome: string }[] = [];

/* ---------------- CARROSSEL DE EXEMPLOS ---------------- */
// Confira se cada um destes pães está mesmo no seu PDF e troque se precisar.
export const exemplos = {
  titulo: "Veja alguns exemplos de pães que você vai aprender",
  itens: [
    { nome: "FOCACCIA", emoji: "🫒", imagem: "" },
    { nome: "CIABATTA", emoji: "🥖", imagem: "" },
    { nome: "PÃO RECHEADO", emoji: "🧀", imagem: "" },
    { nome: "GRISSINI", emoji: "🥢", imagem: "" },
    { nome: "PANETTONE", emoji: "🍞", imagem: "" },
    { nome: "PÃO COM GRÃOS", emoji: "🌾", imagem: "" },
  ],
};

/* ---------------- O QUE VOCÊ VAI CONSEGUIR FAZER ---------------- */
export const conseguirFazer = {
  titulo: "O QUE VOCÊ VAI CONSEGUIR FAZER?",
  subtitulo: "Pães de padaria italiana, feitos na sua cozinha, como:",
  // Confira se estão no PDF. Os 5 primeiros são as categorias do material.
  itens: [
    "Pães Clássicos Italianos",
    "Focaccias com Azeite e Ervas",
    "Pães Recheados e Salgados",
    "Pães Regionais e com Grãos",
    "Pães Doces e Festivos",
    "Sanduíches Mais Vendidos",
    "Focaccia de Alecrim",
    "Ciabatta Caseira",
    "Pão Italiano de Casca Crocante",
    "Grissini Crocante",
    "Pão Recheado de Queijo",
    "Panettone Caseiro",
    "Pão de Azeitona",
    "Pão Integral com Grãos",
    "Rosca Doce Italiana",
  ],
  destaque: "+100 Receitas",
  cta: "QUERO COMEÇAR AGORA POR APENAS R$ 12",
};

/* ---------------- FAQ (numerado, como na referência) ---------------- */
export const faq = [
  {
    pergunta: "Nunca fiz pão. Vou conseguir?",
    resposta:
      "Sim. Cada receita traz ingredientes, medidas, modo de preparo e tempo de forno, explicados de um jeito simples. Comece pelas focaccias, que são massas que perdoam erro.",
  },
  {
    pergunta: "Preciso de batedeira ou equipamento caro?",
    resposta: "Não. Uma tigela, uma assadeira e o forno da sua casa já resolvem.",
  },
  {
    pergunta: "Como recebo o material após o pagamento?",
    resposta:
      "Você recebe os PDFs direto no seu WhatsApp. Se algum arquivo não abrir, mandamos também um link de backup no Google Drive.",
  },
  { pergunta: "O acesso é imediato?", resposta: "Sim. Assim que o pagamento é confirmado, o material é enviado." },
  {
    pergunta: "Preciso fazer todas as receitas em ordem?",
    resposta: "Não. Escolha a receita que der vontade e faça no seu tempo.",
  },
  {
    pergunta: "Posso abrir no celular ou no computador?",
    resposta: "Sim. São arquivos em PDF: abrem no celular, no tablet e no computador, e dá pra imprimir.",
  },
  { pergunta: "É mensalidade?", resposta: "Não. É pagamento único e o acesso é vitalício." },
  {
    pergunta: "Existe risco?",
    resposta: "Nenhum. Você tem 7 dias de garantia: se não gostar, é só pedir o reembolso.",
  },
];
export const ctaDepoisFaq = "QUERO A BÍBLIA DOS PÃES ITALIANOS";

/**
 * Carrossel de prints do WhatsApp de clientes. Só aparece com itens.
 * Use SÓ prints reais e autorizados. Ex.: { imagem: "/imagens/print-1.jpg", nome: "Cliente" }
 */
export const printsClientes: { imagem: string; nome: string }[] = [];

/* ---------------- GARANTIA ---------------- */
export const garantia = {
  texto: "Se por qualquer motivo você achar que as receitas não valeram a pena, é só pedir o reembolso.",
  fechamento: "Simples assim.",
  imagemSelo: "", // ex.: "/imagens/selo-garantia.png"
};

/* ---------------- BÔNUS ---------------- */
export const bonusIntro = {
  faixa: "GARANTINDO HOJE, VOCÊ LEVA 5 BÔNUS DE PRESENTE:",
  subtitulo: "O QUE COMPLETA SUA BÍBLIA DOS PÃES",
};

// Cores iguais às da referência: verde, azul, roxo, azul-petróleo, laranja.
export const bonus = [
  {
    titulo: "30 Receitas de Doces da Roça",
    texto: "Doces caseiros de fazenda, pra servir junto com o pão quentinho no café.",
    emoji: "🍯",
    fundo: "#3A7D3F",
    imagem: "",
  },
  {
    titulo: "Guia Completo de Massas Caseiras Italianas",
    texto: "Massa fresca feita em casa, do jeito italiano, com farinha, ovos e as mãos.",
    emoji: "🍝",
    fundo: "#2563EB",
    imagem: "",
  },
  {
    titulo: "50 Receitas de Lasanhas e Massas Italianas",
    texto: "Lasanhas e travessas pra almoço de domingo e pra reunir a família.",
    emoji: "🧆",
    fundo: "#9333EA",
    imagem: "",
  },
  {
    titulo: "Pizzas Italianas",
    texto: "Massa, molho e montagem de pizzas clássicas, assadas no forno de casa.",
    emoji: "🍕",
    fundo: "#0077A8",
    imagem: "",
  },
  {
    titulo: "Guia dos Erros de Molhos Italianos",
    texto: "O que faz o molho azedar, talhar ou ficar ralo, e como acertar.",
    emoji: "🍅",
    fundo: "#FDBA74",
    textoEscuro: true,
    imagem: "",
  },
];

// "E AINDA LEVA JUNTO" (cards brancos menores)
export const levaJunto = [
  { rotulo: "Extra 1", titulo: "Receitas dos Sanduíches Mais Vendidos", emoji: "🥪", imagem: "" },
  { rotulo: "Extra 2", titulo: "Acesso Vitalício pelo WhatsApp", emoji: "📲", imagem: "" },
];

/* ---------------- BLOCO DE PREÇO ---------------- */
export const blocoPreco = {
  titulo: "OFERTA ESPECIAL:",
  cta: "QUERO ACESSAR A BÍBLIA DOS PÃES ITALIANOS POR APENAS R$ 12",
};
