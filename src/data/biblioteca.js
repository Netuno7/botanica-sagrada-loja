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
    id: 'eb-taro-1',
    titulo: 'Tarô do Zero',
    subtitulo: 'Volume I · Os 22 Arcanos Maiores',
    descricao: 'Do primeiro contato à leitura segura: a história real do Tarô, o método das cinco camadas e os 22 Arcanos Maiores explicados em detalhe.',
    destaques: ['Os 22 Arcanos em profundidade', 'Tiragens com leituras comentadas e 70 combinações', 'Marselha, Rider-Waite e Thoth comparados'],
    paginas: 60,
    formato: 'PDF',
    capa: '/biblioteca/capa-taro-do-zero.jpg',
    status: 'disponivel',
    preco: PRECO_EBOOK
  },
  {
    id: 'eb-taro-2',
    titulo: 'Os 56 Arcanos Menores',
    subtitulo: 'Volume II · Naipes, números e cartas da corte',
    descricao: 'Os quatro naipes, o significado de cada número e as 16 cartas da corte, para ler o Tarô completo com segurança.',
    destaques: ['Os 56 Arcanos Menores, carta a carta', 'Naipes, números e elementos', 'As cartas da corte como pessoas e atitudes'],
    paginas: 60,
    formato: 'PDF',
    capa: '/biblioteca/capa-arcanos-menores.jpg',
    status: 'disponivel',
    preco: PRECO_EBOOK
  },
  {
    id: 'eb-taro-3',
    titulo: 'Tiragens de Tarô',
    subtitulo: 'Volume III · 20 métodos e combinações',
    descricao: 'De uma carta à Mandala Astrológica de 12 casas: 20 tiragens com diagrama, quando usar, como ler e um exemplo de cada uma.',
    destaques: ['20 métodos, incluindo a Cruz Celta completa', '4 leituras comentadas do começo ao fim', 'Programa de prática de 30 dias'],
    paginas: 60,
    formato: 'PDF',
    capa: '/biblioteca/capa-tiragens-de-taro.jpg',
    status: 'disponivel',
    preco: PRECO_EBOOK
  },
  {
    id: 'eb-cigano-1',
    titulo: 'Baralho Cigano',
    subtitulo: 'Volume IV · As 36 cartas em profundidade',
    descricao: 'A história real do baralho e as 36 cartas em fichas completas: simbolismo, amor, trabalho, pessoa, ritmo, conselho e combinações.',
    destaques: ['As 36 cartas com ficha completa', 'Correspondência com o baralho comum', 'Tiragens em linha e leituras comentadas'],
    paginas: 60,
    formato: 'PDF',
    capa: '/biblioteca/capa-baralho-cigano.jpg',
    status: 'disponivel',
    preco: PRECO_EBOOK
  },
  {
    id: 'eb-cigano-2',
    titulo: 'Mesa Real',
    subtitulo: 'Volume V · Passo a passo',
    descricao: 'O Grand Tableau sem mistério: montagem, as 36 casas, um método de leitura em dez passos e dez técnicas de interpretação.',
    destaques: ['Formatos 9 × 4 e 8 × 4 + 4', '4 Mesas Reais comentadas, com as 36 cartas', 'Mesa Real de Ano Novo para o Hemisfério Sul'],
    paginas: 60,
    formato: 'PDF',
    capa: '/biblioteca/capa-mesa-real.jpg',
    status: 'disponivel',
    preco: PRECO_EBOOK
  },
  {
    id: 'eb-cristais-1',
    titulo: 'Guia Completo dos Cristais',
    subtitulo: 'Volume VI · 60 pedras, identificação e falsificações',
    descricao: 'Como reconhecer, cuidar e usar 60 pedras, com testes caseiros de identificação e as imitações mais comuns do mercado.',
    destaques: ['60 pedras em fichas completas', '10 testes caseiros e 14 falsificações comuns', 'Cuidados: água, sol e pedras tóxicas'],
    paginas: 60,
    formato: 'PDF',
    capa: '/biblioteca/capa-guia-dos-cristais.jpg',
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
  }
];
