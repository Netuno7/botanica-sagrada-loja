// src/data/biblioteca.js
// ==========================================
// --- BIBLIOTECA BOTÂNICA (E-BOOKS / PDFs) ---
// ==========================================
//
// Como cadastrar um e-book:
//  - id:        código único (ex.: 'eb-06')
//  - titulo / subtitulo / descricao: textos do card
//  - destaques: até 4 frases curtas com o que tem dentro do livro
//  - paginas, formato: aparecem como informação no card
//  - capa:      caminho de uma imagem em /public (ex.: '/biblioteca/capa.jpg')
//  - status:    'disponivel' (à venda) ou 'em-breve'
//  - preco:     valor em reais
//
// Entrega: os e-books são enviados em PDF pelo WhatsApp depois do pedido.

// --- PREÇOS E PROMOÇÃO DOS E-BOOKS ---
export const PRECO_EBOOK = 19.90;
// Preço fechado por quantidade de e-books diferentes no carrinho
export const PROMO_EBOOKS = {
  2: 34.90, // leve 2
  3: 49.90  // leve 3
};

// Calcula o valor final de N e-books aplicando os pacotes da promoção
export const precoPacoteEbooks = (n) => {
  let total = 0, resto = n;
  while (resto >= 3) { total += PROMO_EBOOKS[3]; resto -= 3; }
  if (resto === 2) total += PROMO_EBOOKS[2];
  if (resto === 1) total += PRECO_EBOOK;
  return Math.round(total * 100) / 100;
};

export const EBOOKS = [
  {
    id: 'eb-ervas-1',
    titulo: 'O Livro das Ervas Sagradas',
    subtitulo: 'Volume I',
    descricao: 'O primeiro volume do nosso herbário: 20 ervas ilustradas, cada uma com seu uso na medicina popular, na espiritualidade e no cultivo em casa.',
    destaques: ['20 ervas com ilustração própria', 'Usos medicinais, espirituais e de cultivo', 'Cuidados e contraindicações de cada erva'],
    paginas: null,
    formato: 'PDF',
    capa: '/biblioteca/capa-ervas-sagradas-vol1.jpg',
    status: 'disponivel',
    preco: PRECO_EBOOK
  },
  {
    id: 'eb-ervas-2',
    titulo: 'O Livro das Ervas Sagradas',
    subtitulo: 'Volume II',
    descricao: 'Mais 20 ervas, das resinas sagradas mirra e olíbano às guardiãs brasileiras espinheira-santa, barbatimão e espada-de-São-Jorge.',
    destaques: ['Ervas 21 a 40, ilustradas', 'Tabela rápida: erva × intenção × uso × cuidado', 'Calendário de cultivo'],
    paginas: null,
    formato: 'PDF',
    capa: '/biblioteca/capa-ervas-sagradas-vol2.jpg',
    status: 'disponivel',
    preco: PRECO_EBOOK
  },
  {
    id: 'eb-lua',
    titulo: 'Fases da Lua e Rituais',
    subtitulo: 'Com calendário lunar 2027',
    descricao: 'O que fazer em cada fase lunar: energia, cores, cristais, ervas e um ritual passo a passo para a Lua Nova, Crescente, Cheia e Minguante.',
    destaques: ['As 8 fases ilustradas', 'A Lua nos 12 signos, eclipses e superlua', 'Calendário lunar 2027 no horário de Brasília'],
    paginas: null,
    formato: 'PDF',
    capa: '/biblioteca/capa-fases-da-lua.jpg',
    status: 'disponivel',
    preco: PRECO_EBOOK
  },
  {
    id: 'eb-banhos',
    titulo: 'Banhos de Ervas',
    subtitulo: 'Rituais de autocuidado',
    descricao: 'Como preparar banhos botânicos de amor, prosperidade e limpeza, com orientações de preparo, combinações e o momento certo para cada intenção.',
    destaques: [],
    paginas: null,
    formato: 'PDF',
    capa: '/biblioteca/capa-banhos-ervas.jpg',
    status: 'em-breve',
    preco: PRECO_EBOOK
  },
  {
    id: 'eb-chas',
    titulo: 'Chás & Infusões',
    subtitulo: 'Pausas que acolhem',
    descricao: 'Blends para cada momento do dia, com o modo de preparo de cada infusão e dicas para transformar o chá em um pequeno ritual de presença.',
    destaques: [],
    paginas: null,
    formato: 'PDF',
    capa: '/biblioteca/capa-chas-infusoes.jpg',
    status: 'em-breve',
    preco: PRECO_EBOOK
  }
];
