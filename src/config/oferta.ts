/**
 * ============================================================
 *  CONFIGURAÇÃO DA OFERTA — edite tudo aqui, sem mexer no layout
 * ============================================================
 *  Copy montada a partir do funil "RECEITAS PÃO ITALIANO 1" (Leona)
 *  e dos ângulos marcados como "Testar agora" na planilha de ângulos.
 */

export const oferta = {
  nomeProduto: "A Bíblia dos Pães Italianos",

  // Preço do funil que converteu (R$ 12). Para testar a versão de R$ 10,
  // troque preco para "10" e precoDe para "37", como no fluxo de R$ 10.
  preco: "12",
  precoCentavos: "00",
  precoDe: "47",

  // Para onde TODOS os botões levam: o checkout (Kiwify, Hotmart, Cakto...)
  // ou o WhatsApp do funil Leona, por ex.: "https://wa.me/55DDDNUMERO?text=Quero%20os%20p%C3%A3es%20italianos"
  linkCheckout: "#COLOQUE-O-LINK-DO-CHECKOUT-AQUI",

  // Order bump do funil (Macarrão no Pote por +R$ 2). Deixe false se não usar no checkout.
  mostrarOrderBump: true,
  orderBump: {
    titulo: "Macarrão no Pote Italiano",
    preco: "2",
    descricao: "No checkout, marque a caixinha e leve também 30 receitas de macarrão no pote.",
  },

  // Garantia: só deixe true se você realmente devolve o dinheiro em 7 dias
  // (a plataforma de checkout normalmente já faz isso).
  mostrarGarantia: true,
  diasGarantia: 7,

  contatoSuporte: "suporte@seudominio.com.br",
};

/** Hero */
export const hero = {
  selo: "+100 receitas · PDF no celular",
  titulo: "Pão italiano de verdade, saindo do",
  tituloDestaque: "seu forno",
  subtitulo:
    "Focaccias, pães recheados, regionais, doces e festivos: mais de 100 receitas passo a passo, direto no seu WhatsApp.",
  bullets: [
    { emoji: "🥖", texto: "100 receitas em 5 categorias + os sanduíches mais vendidos" },
    { emoji: "📏", texto: "Ingredientes, medidas, preparo e tempo de forno em cada receita" },
    { emoji: "🎁", texto: "5 bônus de massas, pizzas e doces liberados junto" },
    { emoji: "♾️", texto: "Acesso vitalício: é seu pra sempre, sem mensalidade" },
  ],
  cta: "QUERO MINHAS RECEITAS",
};

/** Dores — ângulos 1, 5/9, 14 e 12 da planilha */
export const dores = {
  titulo: "Já aconteceu com você?",
  itens: [
    { emoji: "😩", texto: "Forno ligado, expectativa na mesa… e o pão sai duro de novo." },
    { emoji: "🤲", texto: "A massa gruda na mão, você joga mais farinha… e o pão fica pesado." },
    { emoji: "📱", texto: "Seguiu a receita do vídeo e o pão não cresceu como o da tela." },
    { emoji: "🗑️", texto: "Jogou fora farinha e fermento num pão que não deu certo." },
  ],
  // Ângulo 20 (injustiça) + 9 (paradoxo) + 22 (mecanismo)
  virada: "Você não é ruim na cozinha.",
  viradaDestaque: "Só não te contaram o ponto da massa.",
  explicacao: [
    "Quanto mais farinha você joga pra massa parar de grudar, mais pesado o pão fica. É o erro que quase todo mundo comete.",
    "Nos pães italianos, boa parte do trabalho quem faz é o tempo de descanso, e não a força do seu braço. Quando você entende isso, o miolo macio e cheio de furinhos aparece.",
  ],
};

/** O produto — ângulo 46 (nova categoria) */
export const produto = {
  apresento: "Apresento",
  descricao:
    "Não é uma receita solta da internet: é uma coleção inteira de pães italianos organizada no seu celular, pra você abrir na cozinha e seguir o passo a passo.",
  categorias: [
    { emoji: "🥖", quantidade: "20 receitas", titulo: "Pães clássicos italianos", cor: "bg-[#E9D3B4]" },
    { emoji: "🫒", quantidade: "20 receitas", titulo: "Focaccias e pães com azeite e ervas", cor: "bg-[#D9E5C9]" },
    { emoji: "🧀", quantidade: "20 receitas", titulo: "Pães recheados e salgados", cor: "bg-[#F3D9A4]" },
    { emoji: "🌾", quantidade: "20 receitas", titulo: "Pães especiais, regionais e com grãos", cor: "bg-[#E6D7C3]" },
    { emoji: "🍞", quantidade: "20 receitas", titulo: "Pães doces e festivos italianos", cor: "bg-[#F2CFC4]" },
    { emoji: "🥪", quantidade: "Extra", titulo: "Os sanduíches mais vendidos", cor: "bg-[#EADFCB]" },
  ],
};

/** Para quem é — ângulos 49, 51 e 50 (anti-venda) */
export const paraQuem = {
  ideal: [
    "Quem nunca acertou fazer pão e quer começar por massas que perdoam erro",
    "Quem gosta de receber visita com algo feito em casa",
    "Quem quer variar o café da manhã e o lanche da família",
    "Quem quer parar de depender sempre do mesmo pão de padaria",
  ],
  naoE: [
    "Quem não tem paciência de esperar a massa crescer",
    "Quem procura um curso em vídeo de várias horas (aqui é PDF direto ao ponto)",
  ],
};

/** Como funciona — entrega igual ao funil: PDFs no WhatsApp */
export const passos = [
  { numero: "1", titulo: "Garanta o seu acesso", texto: "Clique no botão verde e finalize o pagamento único." },
  { numero: "2", titulo: "Receba no WhatsApp", texto: "Os PDFs chegam no seu celular, um de cada categoria." },
  { numero: "3", titulo: "Vá pra cozinha", texto: "Escolha a receita, deixe o celular do lado e siga o passo a passo." },
];

/** Bônus — os 5 do fluxo de R$ 12 */
export const bonus = [
  { titulo: "30 Receitas de Doces da Roça", texto: "Doces caseiros de fazenda pra acompanhar o café.", emoji: "🍯", cor: "from-[#C98B3B] to-[#8A5320]" },
  { titulo: "Guia Completo de Massas Caseiras Italianas", texto: "Massa fresca feita em casa, do jeito italiano.", emoji: "🍝", cor: "from-[#D9A441] to-[#9C6A1A]" },
  { titulo: "50 Receitas de Lasanhas e Massas Italianas", texto: "Lasanhas e travessas pra almoço de domingo.", emoji: "🧆", cor: "from-[#C8362B] to-[#7E1E17]" },
  { titulo: "Pizzas Italianas", texto: "Massa, molho e montagem de pizzas clássicas.", emoji: "🍕", cor: "from-[#2E8A47] to-[#16602C]" },
  { titulo: "Guia dos Erros de Molhos Italianos", texto: "O que faz o molho azedar, talhar ou ficar ralo.", emoji: "🍅", cor: "from-[#B23A2E] to-[#5E1A14]" },
];

/**
 * Depoimentos — a seção só aparece quando esta lista tiver itens.
 * Coloque aqui SÓ depoimentos reais e autorizados (prints do WhatsApp
 * de clientes). Salve as imagens em /public/imagens/ e use o caminho.
 * Exemplo:
 *   { nome: "Nome da cliente", texto: "O que ela escreveu", imagem: "/imagens/depoimento-1.jpg" },
 */
export const depoimentos: { nome: string; texto: string; imagem?: string }[] = [];

/** FAQ — objeções do funil (pagamento, entrega, acesso) */
export const faq = [
  {
    pergunta: "Nunca fiz pão na vida. Vou conseguir?",
    resposta:
      "Sim. Cada receita traz ingredientes, medidas, modo de preparo e tempo de forno. Uma boa dica é começar pelas focaccias, que são massas mais fáceis e que perdoam erro.",
  },
  {
    pergunta: "Como eu recebo o material?",
    resposta:
      "Logo depois da confirmação do pagamento, você recebe os PDFs direto no seu WhatsApp. Se algum arquivo não abrir, mandamos também um link de backup no Google Drive.",
  },
  {
    pergunta: "É mensalidade?",
    resposta: "Não. É um pagamento único e o material é seu pra sempre, com acesso vitalício.",
  },
  {
    pergunta: "Consigo abrir no celular?",
    resposta: "Sim. São arquivos em PDF, que abrem no celular, no tablet ou no computador. Você pode até imprimir.",
  },
  {
    pergunta: "Quando eu recebo os 5 bônus?",
    resposta: "Os bônus são liberados junto com o material principal, logo após o pagamento.",
  },
  {
    pergunta: "E se eu não gostar?",
    resposta:
      "Você tem 7 dias de garantia. Se não gostar por qualquer motivo, é só pedir e devolvemos 100% do valor.",
  },
];
