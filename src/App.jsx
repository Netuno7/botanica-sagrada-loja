// src/App.jsx
import React, { useState, useMemo, useEffect } from 'react';
import { CONFIG, CATEGORIAS, PRODUTOS_MASTER } from './data/produtos';
import ProdutoCard from './components/ProdutoCard';
import ProdutoModal from './components/ProdutoModal';
import Biblioteca from './components/Biblioteca';
import { PROMO_EBOOKS, precoPacoteEbooks } from './data/biblioteca';
import { Divisor, Ramo, Folha } from './components/Ornamentos';
import { formatarPreco } from './utils/formatar';

const CUPONS_VALIDOS = {
  'VENUS': 0.15,
  'NETUNO': 0.15,
  'BELAYMA': 0.15,
  'BOTANICA10': 0.10, 
  'SAGRADO15': 0.15 
};

const VALOR_MINIMO_BRINDE = 200.00;
const IMAGEM_PADRAO_KIT = "/produtos/kit-amor.jpeg";

// Emojis para representar cada categoria nos botões
const EMOJIS_CATEGORIAS = {
  'todos': '✨',
  'velas': '🕯️',
  'kits': '🎁',
  'banhos': '🌿',
  'oleos': '🧪',
  'chas': '🫖',
  'sais': '🧂',
  'amuletos': '🧿',
  'acessorios': '📿'
};

const ITENS_DESTAQUE = [
  {
    nome: "Kit Completo de Autocuidado",
    foto: "/produtos/kit-amor.jpeg",
    fallback: IMAGEM_PADRAO_KIT
  },
  {
    nome: "Banho Botânico: Amor e Magnetismo",
    foto: "/produtos/banho-amor.jpeg",
    fallback: IMAGEM_PADRAO_KIT
  },
  {
    nome: "Óleo Botânico: Amor e Atração",
    foto: "/produtos/oleo-amor.jpg",
    fallback: IMAGEM_PADRAO_KIT
  },
  {
    nome: "Blend Natural: Chá de Amor e Autoestima",
    foto: "/produtos/cha-amor.jpeg",
    fallback: IMAGEM_PADRAO_KIT
  },
  {
    nome: "Sal Aromático: Amor e Sedução",
    foto: "/produtos/sal-amor.jpeg",
    fallback: IMAGEM_PADRAO_KIT
  },
  {
    nome: "Amuleto Botânico: Magnetismo e Intenção",
    foto: "/produtos/patua-amor.jpeg",
    fallback: IMAGEM_PADRAO_KIT
  }
];

// Depoimentos em Fotos (Prints de Avaliações)
const DEPOIMENTOS_FOTOS = [
  {
    id: 1,
    foto: "/assets/bsdp/bsdp1.png",
    alt: "Depoimento de Cliente 1"
  },
  {
    id: 2,
    foto: "/assets/bsdp/bsdp2.png",
    alt: "Depoimento de Cliente 2"
  },
  {
    id: 3,
    foto: "/assets/bsdp/bsdp3.png",
    alt: "Depoimento de Cliente 3"
  }
];

export default function App() {
  const [abaAtiva, setAbaAtiva] = useState('loja'); 
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('todos');
  const [buscaTermo, setBuscaTermo] = useState('');
  const [ordenacao, setOrdenacao] = useState('default'); 
  
  const [carrinho, setCarrinho] = useState([]);
  const [etapaCheckout, setEtapaCheckout] = useState('carrinho'); 
  const [idProdutoVisualizar, setIdProdutoVisualizar] = useState(null);

  const [codigoCupom, setCodigoCupom] = useState('');
  const [cupomAplicado, setCupomAplicado] = useState(null); 
  const [erroCupom, setErroCupom] = useState('');

  const [cep, setCep] = useState('');
  const [carregandoCep, setCarregandoCep] = useState(false);
  const [erroCep, setErroCep] = useState('');
  const [endereco, setEndereco] = useState({ 
    rua: '', 
    numero: '', 
    complemento: '', 
    bairro: '', 
    cidade: '', 
    estado: '' 
  });
  const [dadosCliente, setDadosCliente] = useState({ 
    nome: '', 
    sobrenome: '', 
    telefone: '', 
    cpf: '', 
    observacoes: '' 
  });
  const [frete, setFrete] = useState(0);
  const [freteCalculado, setFreteCalculado] = useState(false);

  const [notificacaoAtiva, setNotificacaoAtiva] = useState(null);
  const [fotoAtivaIndex, setFotoAtivaIndex] = useState(0);

  const kitDestaqueAmor = useMemo(() => {
    return {
      id: 701,
      nome: "Kit de Autocuidado: Amor & Atração",
      descricao: "Sinergia botânica artesanal criada para cultivar o amor-próprio, elevar sua vibração magnética e trazer harmonia para a sua rotina.",
      preco: 60.00,
      imagem: "/produtos/kit-amor.jpeg",
      categoria: "kits",
      detalhes: [
        "Blend Natural: Chá de Amor e Autoestima",
        "Óleo Botânico: Amor e Atração",
        "Banho Botânico: Amor e Magnetismo",
        "Sal Aromático: Amor e Sedução",
        "Amuleto Botânico: Magnetismo e Intenção"
      ]
    };
  }, []);

  useEffect(() => {
    const carrinhoSalvo = localStorage.getItem('botanica_cart');
    if (carrinhoSalvo) {
      try { setCarrinho(JSON.parse(carrinhoSalvo)); } catch(e) { localStorage.removeItem('botanica_cart'); }
    }
  }, []);

  const dispararNotificacao = (mensagem) => {
    setNotificacaoAtiva(mensagem);
    setTimeout(() => { setNotificacaoAtiva(null); }, 3500);
  };

  const produtosFiltrados = useMemo(() => {
    let base = [...PRODUTOS_MASTER];
    if (categoriaSelecionada !== 'todos') {
      base = base.filter(p => p.categoria === categoriaSelecionada);
    }
    if (buscaTermo.trim() !== '') {
      const termo = buscaTermo.toLowerCase();
      base = base.filter(p => p.nome.toLowerCase().includes(termo) || p.descricao.toLowerCase().includes(termo));
    }
    if (ordenacao === 'menor-preco') base.sort((a, b) => a.preco - b.preco);
    else if (ordenacao === 'maior-preco') base.sort((a, b) => b.preco - a.preco);
    else if (ordenacao === 'alfabetica') base.sort((a, b) => a.nome.localeCompare(b.nome));
    // Produtos esgotados vão para o final da vitrine
    base.sort((a, b) => Number(!!a.esgotado) - Number(!!b.esgotado));
    return base;
  }, [categoriaSelecionada, buscaTermo, ordenacao]);

  const totalGeralProdutos = useMemo(() => carrinho.reduce((sum, item) => sum + (item.preco * item.qtd), 0), [carrinho]);
  const itensEbook = useMemo(() => carrinho.filter(i => i.categoria === 'ebooks'), [carrinho]);
  const qtdEbooks = itensEbook.length;
  const descontoEbooks = useMemo(() => {
    const cheio = itensEbook.reduce((s, i) => s + i.preco, 0);
    return Math.max(0, Math.round((cheio - precoPacoteEbooks(qtdEbooks)) * 100) / 100);
  }, [itensEbook, qtdEbooks]);
  const somenteDigital = carrinho.length > 0 && qtdEbooks === carrinho.length;
  const valorDescontoCupom = useMemo(() => cupomAplicado ? (totalGeralProdutos - descontoEbooks) * cupomAplicado.valor : 0, [cupomAplicado, totalGeralProdutos, descontoEbooks]);
  const ganhaBrindeExtra = useMemo(() => totalGeralProdutos >= VALOR_MINIMO_BRINDE, [totalGeralProdutos]);
  const totalFinalComDescontosEFrete = useMemo(() => Math.max(0, totalGeralProdutos - descontoEbooks - valorDescontoCupom + (somenteDigital ? 0 : frete)), [totalGeralProdutos, descontoEbooks, valorDescontoCupom, frete, somenteDigital]);
  const totalItensNoCarrinho = useMemo(() => carrinho.reduce((sum, item) => sum + item.qtd, 0), [carrinho]);
  const produtoEmDetalhe = useMemo(
    () => (idProdutoVisualizar === null ? null : (PRODUTOS_MASTER.find(p => p.id === idProdutoVisualizar) || (idProdutoVisualizar === kitDestaqueAmor.id ? kitDestaqueAmor : null))),
    [idProdutoVisualizar, kitDestaqueAmor]
  );
  const nomeCategoria = (id) => (CATEGORIAS.find(c => c.id === id) || {}).nome;
  const metaCategoriaAtiva = useMemo(() => CATEGORIAS.find(c => c.id === categoriaSelecionada) || CATEGORIAS[0], [categoriaSelecionada]);

  const atualizarEPersistirCarrinho = (novoCarrinho) => {
    setCarrinho(novoCarrinho);
    localStorage.setItem('botanica_cart', JSON.stringify(novoCarrinho));
  };

  const adicionarAoCarrinho = (produto) => {
    if (produto.esgotado) {
      dispararNotificacao(`"${produto.nome}" está esgotado no momento.`);
      return;
    }
    const copia = [...carrinho];
    const existente = copia.find(item => item.id === produto.id);
    if (existente && produto.categoria === 'ebooks') {
      dispararNotificacao(`"${produto.nome}" já está no seu carrinho.`);
      return;
    }
    if (existente) { existente.qtd += 1; } else { copia.push({ ...produto, qtd: 1 }); }
    atualizarEPersistirCarrinho(copia);
    dispararNotificacao(`"${produto.nome}" foi adicionado ao seu carrinho.`);
  };

  const comprarAgora = (produto) => {
    if (produto.esgotado) {
      dispararNotificacao(`"${produto.nome}" está esgotado no momento.`);
      return;
    }
    const copia = [...carrinho];
    if (!copia.find(item => item.id === produto.id)) copia.push({ ...produto, qtd: 1 });
    atualizarEPersistirCarrinho(copia);
    setIdProdutoVisualizar(null);
    setAbaAtiva('carrinho');
    setEtapaCheckout('dados');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const adicionarVariosAoCarrinho = (produtos) => {
    const copia = [...carrinho];
    produtos.forEach(p => { if (!copia.find(i => i.id === p.id)) copia.push({ ...p, qtd: 1 }); });
    atualizarEPersistirCarrinho(copia);
    dispararNotificacao('Livros adicionados ao seu carrinho.');
  };

  const alterarQuantidadeItem = (id, modificador) => {
    const atualizado = carrinho.map(item => {
      if (item.id === id) {
        if (item.categoria === 'ebooks' && modificador > 0) return item;
        const novaQtd = item.qtd + modificador;
        return novaQtd > 0 ? { ...item, qtd: novaQtd } : item;
      }
      return item;
    }).filter(item => item.qtd > 0);
    atualizarEPersistirCarrinho(atualizado);
  };

  const removerDoCarrinhoDefinitivo = (id, nome) => {
    const filtrado = carrinho.filter(item => item.id !== id);
    atualizarEPersistirCarrinho(filtrado);
    dispararNotificacao(`"${nome}" foi removido do carrinho.`);
  };

  const aplicarCupomDesconto = (e) => {
    e.preventDefault();
    setErroCupom('');
    const cupomTratado = codigoCupom.trim().toUpperCase();
    if (CUPONS_VALIDOS.hasOwnProperty(cupomTratado)) {
      setCupomAplicado({ nome: cupomTratado, valor: CUPONS_VALIDOS[cupomTratado] });
      dispararNotificacao(`✨ Cupom "${cupomTratado}" ativado (${CUPONS_VALIDOS[cupomTratado] * 100}% OFF).`);
    } else {
      setErroCupom('Código promocional inválido.');
    }
  };

  const processarLidagemCep = async (e) => {
    const valorCru = e.target.value.replace(/\D/g, '');
    setCep(valorCru);
    setErroCep('');

    if (valorCru.length === 8) {
      setCarregandoCep(true);
      try {
        const resposta = await fetch(`https://viacep.com.br/ws/${valorCru}/json/`);
        const dados = await resposta.json();
        if (!dados.erro) {
          setEndereco(p => ({ 
            ...p, 
            rua: dados.logradouro || '', 
            bairro: dados.bairro || '', 
            cidade: dados.localidade || '', 
            estado: dados.uf || '' 
          }));
          setFrete(dados.uf === 'SP' || dados.uf === 'SC' ? 15.00 : 25.00);
          setFreteCalculado(true);
        } else { 
          setErroCep('CEP não encontrado. Preencha os campos manualmente.'); 
          setFreteCalculado(true); 
        }
      } catch (err) { 
        setErroCep('Erro ao buscar o CEP. Digite o endereço manualmente.'); 
        setFreteCalculado(true); 
      } finally { 
        setCarregandoCep(false); 
      }
    }
  };

  const dispararPedidoParaWhatsapp = (e) => {
    e.preventDefault();
    let m = `🌿 *PEDIDO DE AUTOCUIDADO - ${CONFIG.NOME_LOJA}* 🌿\n\n_${CONFIG.SLOGAN}_\n\n`;
    m += `👤 *DESTINATÁRIO*\n`;
    m += `• *Nome:* ${dadosCliente.nome.toUpperCase()} ${dadosCliente.sobrenome.toUpperCase()}\n`;
    m += `• *CPF:* ${dadosCliente.cpf}\n`;
    m += `• *Contato:* ${dadosCliente.telefone}\n\n`;
    
    m += `📦 *ITENS SELECIONADOS*\n`;
    carrinho.forEach(item => m += `▪️ ${item.qtd}x _${item.nome}_ (${CONFIG.MOEDA} ${item.preco.toFixed(2)}/un)\n`);
    if (ganhaBrindeExtra) m += `🎁 *CORTESIA:* 1x _Amostra Especial de Mimo Botânico_\n`;
    
    if (somenteDigital) {
      m += `\n📚 *ENTREGA DIGITAL*\n• E-books em PDF enviados por aqui, pelo WhatsApp.\n\n`;
    } else {
      m += `\n🚚 *ENDEREÇO DE ENTREGA*\n`;
      m += `• CEP: ${cep}\n`;
      m += `• Rua: ${endereco.rua}, Nº ${endereco.numero} ${endereco.complemento ? `(${endereco.complemento})` : ''}\n`;
      m += `• Bairro: ${endereco.bairro}\n`;
      m += `• Cidade/UF: ${endereco.cidade}/${endereco.estado.toUpperCase()}\n`;
      if (qtdEbooks > 0) m += `• E-books em PDF enviados pelo WhatsApp.\n`;
      m += `\n`;
    }
    
    m += `💰 *RESUMO DO PEDIDO*\n`;
    m += `• Produtos: ${CONFIG.MOEDA} ${totalGeralProdutos.toFixed(2)}\n`;
    if (descontoEbooks > 0) m += `• Promoção e-books (${qtdEbooks} e-books): -${CONFIG.MOEDA} ${descontoEbooks.toFixed(2)}\n`;
    m += `• Frete: ${CONFIG.MOEDA} ${(somenteDigital ? 0 : frete).toFixed(2)}\n`;
    if (cupomAplicado) m += `• Desconto (${cupomAplicado.nome}): -${CONFIG.MOEDA} ${valorDescontoCupom.toFixed(2)}\n`;
    m += `• *TOTAL FINAL:* ${CONFIG.MOEDA} ${totalFinalComDescontosEFrete.toFixed(2)}\n`;
    
    window.open(`https://api.whatsapp.com/send?phone=${CONFIG.TELEFONE_WHATSAPP}&text=${encodeURIComponent(m)}`, '_blank');
    atualizarEPersistirCarrinho([]);
    setEtapaCheckout('carrinho');
    setAbaAtiva('loja');
  };

  const irPara = (aba) => {
    setAbaAtiva(aba);
    if (aba === 'loja' || aba === 'carrinho') setEtapaCheckout('carrinho');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ABAS_MENU = [
    { id: 'loja', nome: 'Experiências' },
    { id: 'biblioteca', nome: 'Biblioteca' },
    { id: 'depoimentos', nome: 'Depoimentos' },
    { id: 'sobre', nome: 'Nossa Filosofia' }
  ];

  const campo = "w-full bg-[#FBF8F1] border border-linho rounded-xl px-4 py-3 text-sm text-mata placeholder:text-salvia focus:outline-none focus:border-musgo focus:ring-2 focus:ring-musgo/15 transition";

  return (
    <div className="min-h-screen text-mata font-sans antialiased flex flex-col">
      {notificacaoAtiva && (
        <div className="fixed bottom-6 right-6 left-6 sm:left-auto z-[60] bg-mata text-papel border border-ouro/30 px-5 py-4 rounded-2xl shadow-2xl text-[13px] flex items-center gap-3 max-w-sm">
          <Folha className="w-5 h-5 shrink-0 text-ouro" />
          <span>{notificacaoAtiva}</span>
        </div>
      )}

      {produtoEmDetalhe && (
        <ProdutoModal
          produto={produtoEmDetalhe}
          categoriaNome={nomeCategoria(produtoEmDetalhe.categoria)}
          moeda={CONFIG.MOEDA}
          imagemPadrao={IMAGEM_PADRAO_KIT}
          onFechar={() => setIdProdutoVisualizar(null)}
          onAdicionar={adicionarAoCarrinho}
          onComprar={comprarAgora}
        />
      )}

      {/* FAIXA SUPERIOR */}
      <div className="bg-mata text-papel/85 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-center py-2.5 px-4">
        Brinde em compras acima de {CONFIG.MOEDA} {formatarPreco(VALOR_MINIMO_BRINDE)}
      </div>

      {/* HEADER */}
      <header className="lg:sticky top-0 z-40 bg-papel/90 backdrop-blur-md border-b border-linho">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-col lg:flex-row justify-between items-center gap-4">
          <button type="button" className="text-center lg:text-left group" onClick={() => irPara('loja')}>
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <Folha className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 text-musgo transition-transform duration-500 group-hover:rotate-12" />
              <h1 className="font-display text-[1.35rem] sm:text-[1.9rem] tracking-[0.14em] sm:tracking-[0.22em] whitespace-nowrap font-semibold text-mata leading-none">{CONFIG.NOME_LOJA}</h1>
            </div>
            <p className="text-[9px] tracking-[0.3em] text-musgo uppercase mt-1.5">{CONFIG.SLOGAN}</p>
          </button>

          <nav className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 sm:gap-x-9">
            {ABAS_MENU.map(aba => (
              <button
                key={aba.id}
                type="button"
                onClick={() => irPara(aba.id)}
                className={`relative text-[11px] uppercase tracking-[0.24em] py-1.5 transition ${abaAtiva === aba.id ? 'text-musgo font-medium' : 'text-tinta hover:text-mata'}`}
              >
                {aba.nome}
                <span className={`absolute left-0 right-0 -bottom-0.5 h-px bg-musgo transition-transform duration-300 origin-left ${abaAtiva === aba.id ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>
            ))}
            <button
              type="button"
              onClick={() => irPara('carrinho')}
              className={`flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full text-[11px] tracking-[0.2em] uppercase transition ${abaAtiva === 'carrinho' ? 'bg-mata text-papel' : 'bg-musgo text-papel hover:bg-mata'}`}
            >
              <span>Carrinho</span>
              <span className="min-w-[24px] h-6 px-1.5 rounded-full bg-papel text-mata text-[11px] font-medium flex items-center justify-center tracking-normal">{totalItensNoCarrinho}</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {abaAtiva === 'loja' && (
          <div>
            {/* HERO DE DESTAQUE */}
            <section className="mb-10 relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#6E1420] via-[#3E0910] to-[#1F0408] text-papel shadow-[0_40px_80px_-40px_rgba(90,10,20,0.85)] ring-1 ring-[#B3263A]/40">
              <Ramo className="absolute -top-2 -right-10 w-80 h-16 text-[#E8A0A8]/20 rotate-12 pointer-events-none" />
              <Ramo className="absolute -bottom-3 -left-12 w-80 h-16 text-[#E8A0A8]/15 -rotate-6 pointer-events-none" />

              <div className="relative grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="p-7 sm:p-12 md:col-span-7 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.35em] text-[#F0B3B8] mb-5 flex items-center gap-3">
                      <span className="h-px w-8 bg-[#F0B3B8]/70" /> Experiência em destaque
                    </p>
                    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05] mb-5">
                      {kitDestaqueAmor.nome}
                    </h2>
                    <p className="text-sm sm:text-base text-papel/75 leading-relaxed max-w-xl mb-7">
                      {kitDestaqueAmor.descricao}
                    </p>

                    <div className="border-t border-papel/15 pt-5">
                      <span className="text-[10px] uppercase tracking-[0.3em] text-[#F0B3B8] block mb-3">Acompanha a experiência</span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[13px] text-papel/85">
                        {kitDestaqueAmor.detalhes.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <Folha className="w-4 h-4 mt-0.5 shrink-0 text-[#FF8A95]" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-end gap-5 pt-2">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.25em] text-papel/55">Experiência completa</span>
                      <span className="font-display text-4xl font-semibold text-papel">
                        {CONFIG.MOEDA} {formatarPreco(kitDestaqueAmor.preco)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-[260px] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => adicionarAoCarrinho(kitDestaqueAmor)}
                        className="py-4 px-5 rounded-full border border-[#FF8A95]/50 text-papel hover:bg-white/10 text-[11px] uppercase tracking-[0.2em] font-medium transition"
                      >
                        Adicionar ao carrinho
                      </button>
                      <button
                        type="button"
                        onClick={() => comprarAgora(kitDestaqueAmor)}
                        className="py-4 px-5 rounded-full bg-gradient-to-r from-[#B3192B] to-[#8B0000] hover:from-[#C8233A] hover:to-[#A00010] text-white border border-[#FF8A95]/40 text-[11px] uppercase tracking-[0.2em] font-medium transition shadow-lg"
                      >
                        Comprar agora
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-8 md:col-span-5 flex flex-col gap-4 bg-black/25 md:border-l border-[#B3263A]/30">
                  <div className="w-full aspect-square rounded-2xl overflow-hidden relative ring-1 ring-[#B3263A]/50 shadow-2xl group">
                    <img
                      src={ITENS_DESTAQUE[fotoAtivaIndex].foto}
                      alt={ITENS_DESTAQUE[fotoAtivaIndex].nome}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => { e.target.onerror = null; e.target.src = IMAGEM_PADRAO_KIT; }}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F0408] via-[#1F0408]/70 to-transparent p-5 text-center">
                      <span className="font-display italic text-lg text-papel">{ITENS_DESTAQUE[fotoAtivaIndex].nome}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-6 gap-2 w-full">
                    {ITENS_DESTAQUE.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setFotoAtivaIndex(idx)}
                        title={item.nome}
                        className={`aspect-square rounded-lg overflow-hidden transition ${fotoAtivaIndex === idx ? 'ring-2 ring-[#FF8A95] opacity-100' : 'ring-1 ring-papel/15 opacity-55 hover:opacity-100'}`}
                      >
                        <img
                          src={item.foto}
                          alt={item.nome}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.onerror = null; e.target.src = IMAGEM_PADRAO_KIT; }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* SELOS */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-16">
              {[
                ['100% artesanal', 'Feito à mão, em pequenos lotes'],
                ['Ervas naturais', 'Botânicos selecionados com intenção'],
                ['Brinde especial', `Em compras acima de ${CONFIG.MOEDA} ${formatarPreco(VALOR_MINIMO_BRINDE)}`],
                ['Atendimento próximo', 'Pedido finalizado pelo WhatsApp']
              ].map(([titulo, texto]) => (
                <div key={titulo} className="flex items-start gap-3 bg-[#FBF8F1] border border-linho rounded-2xl p-4 sm:p-5">
                  <Folha className="w-5 h-5 shrink-0 text-musgo mt-0.5" />
                  <div>
                    <p className="font-display text-lg leading-tight text-mata font-medium">{titulo}</p>
                    <p className="text-[12px] text-tinta mt-1 leading-snug">{texto}</p>
                  </div>
                </div>
              ))}
            </section>

            <Divisor titulo="Nossa Ervanaria" subtitulo="Escolha sua intenção" />

            {/* CATEGORIAS */}
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {CATEGORIAS.map(cat => {
                const estaAtivo = categoriaSelecionada === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoriaSelecionada(cat.id)}
                    className={`px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.18em] transition-all duration-300 border ${estaAtivo
                      ? 'bg-musgo text-papel border-musgo shadow-md'
                      : 'bg-[#FBF8F1] text-tinta border-linho hover:border-musgo hover:text-musgo'}`}
                  >
                    {cat.nome}
                  </button>
                );
              })}
            </div>

            {/* BUSCA E ORDENAÇÃO */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center max-w-2xl mx-auto mb-6">
              <input
                type="search"
                placeholder="Buscar por erva, intenção ou produto…"
                value={buscaTermo}
                onChange={e => setBuscaTermo(e.target.value)}
                className={campo + ' flex-1'}
              />
              <select
                value={ordenacao}
                onChange={e => setOrdenacao(e.target.value)}
                className={campo + ' sm:w-52'}
              >
                <option value="default">Ordem da casa</option>
                <option value="menor-preco">Menor preço</option>
                <option value="maior-preco">Maior preço</option>
                <option value="alfabetica">De A a Z</option>
              </select>
            </div>

            <p className="font-display italic text-lg text-tinta text-center max-w-2xl mx-auto mb-12">“{metaCategoriaAtiva.slogan}”</p>

            {/* GRADE DE PRODUTOS */}
            {produtosFiltrados.length === 0 ? (
              <p className="text-center text-salvia font-display italic text-xl py-16">Nenhum produto encontrado.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                {produtosFiltrados.map(prod => (
                  <ProdutoCard
                    key={prod.id}
                    produto={prod}
                    categoriaNome={nomeCategoria(prod.categoria)}
                    moeda={CONFIG.MOEDA}
                    imagemPadrao={IMAGEM_PADRAO_KIT}
                    onAdicionar={adicionarAoCarrinho}
                    onComprar={comprarAgora}
                    onVisualizar={setIdProdutoVisualizar}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* BIBLIOTECA */}
        {abaAtiva === 'biblioteca' && (
          <Biblioteca moeda={CONFIG.MOEDA} imagemPadrao={IMAGEM_PADRAO_KIT} onAdicionar={adicionarAoCarrinho} onAdicionarVarios={adicionarVariosAoCarrinho} onComprar={comprarAgora} idsNaSacola={carrinho.map(i => i.id)} onIrSacola={() => irPara('carrinho')} />
        )}

        {/* DEPOIMENTOS */}
        {abaAtiva === 'depoimentos' && (
          <div className="max-w-5xl mx-auto">
            <Divisor titulo="Relatos & Depoimentos" subtitulo="O carinho de quem viveu a experiência" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {DEPOIMENTOS_FOTOS.map(dep => (
                <div key={dep.id} className="bg-[#FBF8F1] border border-linho rounded-2xl p-3 shadow-sm overflow-hidden group">
                  <div className="w-full aspect-[4/5] rounded-xl overflow-hidden bg-pergaminho">
                    <img
                      src={dep.foto}
                      alt={dep.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => { e.target.onerror = null; e.target.src = IMAGEM_PADRAO_KIT; }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FILOSOFIA */}
        {abaAtiva === 'sobre' && (
          <div className="max-w-3xl mx-auto">
            <Divisor titulo="Nossa Filosofia" subtitulo={CONFIG.NOME_LOJA} />
            <div className="relative bg-[#FBF8F1] border border-linho rounded-3xl p-8 sm:p-14 shadow-sm overflow-hidden">
              <Ramo className="absolute -top-1 -right-8 w-64 h-14 text-salvia/30 rotate-6 pointer-events-none" />
              <p className="font-display text-2xl sm:text-[1.7rem] leading-snug text-mata mb-6">
                Nascemos da paixão pelas plantas, pela botânica e pelo bem-estar integrado.
              </p>
              <p className="text-sm sm:text-base text-tinta leading-relaxed">
                Acreditamos que momentos de cuidado pessoal — um chá calmo, um banho de ervas cheiroso, uma massagem com óleos naturais — têm o poder de renovar as nossas energias e trazer leveza à rotina agitada do dia a dia. Nossos produtos são 100% artesanais, feitos com ingredientes naturais selecionados e preparados com o carinho e a intenção de elevar a sua vibração.
              </p>
            </div>
          </div>
        )}

        {/* CARRINHO & CHECKOUT */}
        {abaAtiva === 'carrinho' && (
          <div className="max-w-2xl mx-auto">
            <Divisor
              titulo={etapaCheckout === 'carrinho' ? 'Seu Carrinho' : (somenteDigital ? 'Identificação' : 'Entrega & Identificação')}
              subtitulo={etapaCheckout === 'carrinho' ? 'Seus cuidados escolhidos' : 'Último passo'}
            />
            <div className="bg-[#FBF8F1] border border-linho rounded-3xl p-5 sm:p-8 shadow-sm">
              {etapaCheckout === 'carrinho' && (
                <div className="flex flex-col gap-3">
                  {carrinho.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="font-display italic text-xl text-salvia mb-6">Seu carrinho está vazio.</p>
                      <button type="button" onClick={() => irPara('loja')} className="px-7 py-3 rounded-full bg-musgo text-papel text-[11px] uppercase tracking-[0.22em] hover:bg-mata transition">
                        Conhecer a ervanaria
                      </button>
                    </div>
                  ) : (
                    carrinho.map(item => (
                      <div key={item.id} className="flex flex-wrap sm:flex-nowrap gap-4 justify-between items-center bg-papel p-3 sm:p-4 rounded-2xl border border-linho">
                        <div className="flex items-center gap-4 min-w-0">
                          <img
                            src={item.imagem}
                            alt={item.nome}
                            className="w-16 h-16 rounded-xl object-cover bg-pergaminho shrink-0"
                            onError={(e) => { e.target.onerror = null; e.target.src = IMAGEM_PADRAO_KIT; }}
                          />
                          <div className="min-w-0">
                            <h4 className="font-display text-lg leading-tight text-mata">{item.nome}</h4>
                            <p className="text-[12px] text-musgo mt-0.5">{item.qtd}x · {CONFIG.MOEDA} {formatarPreco(item.preco)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 ml-auto">
                          {item.categoria !== 'ebooks' && <div className="flex items-center border border-linho rounded-full bg-[#FBF8F1] text-sm">
                            <button type="button" onClick={() => alterarQuantidadeItem(item.id, -1)} className="w-8 h-8 text-mata hover:text-musgo" aria-label="Diminuir">−</button>
                            <span className="w-6 text-center">{item.qtd}</span>
                            <button type="button" onClick={() => alterarQuantidadeItem(item.id, 1)} className="w-8 h-8 text-mata hover:text-musgo" aria-label="Aumentar">+</button>
                          </div>}
                          <button type="button" onClick={() => removerDoCarrinhoDefinitivo(item.id, item.nome)} className="text-[10px] uppercase tracking-[0.18em] text-salvia hover:text-argila transition">Remover</button>
                        </div>
                      </div>
                    ))
                  )}

                  {carrinho.length > 0 && (
                    <div className="border-t border-linho mt-3 pt-5 flex flex-col gap-3 text-sm">
                      <form onSubmit={aplicarCupomDesconto} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Cupom de desconto"
                          value={codigoCupom}
                          onChange={e => setCodigoCupom(e.target.value)}
                          className={campo + ' uppercase flex-1'}
                        />
                        <button type="submit" className="px-6 rounded-xl border border-musgo text-musgo text-[11px] uppercase tracking-[0.2em] hover:bg-musgo hover:text-papel transition">Aplicar</button>
                      </form>
                      {erroCupom && <p className="text-[12px] text-argila">{erroCupom}</p>}
                      {cupomAplicado && <p className="text-[12px] text-musgo">Cupom {cupomAplicado.nome} ativado ({Math.round(cupomAplicado.valor * 100)}% de desconto)</p>}

                      {ganhaBrindeExtra ? (
                        <p className="text-[12px] text-musgo bg-salvia-claro/60 rounded-xl px-4 py-2.5 flex items-center gap-2"><Folha className="w-4 h-4" /> Seu pedido ganhou uma amostra especial de mimo botânico.</p>
                      ) : (
                        <p className="text-[12px] text-tinta">Faltam {CONFIG.MOEDA} {formatarPreco(VALOR_MINIMO_BRINDE - totalGeralProdutos)} para ganhar um brinde especial.</p>
                      )}

                      <div className="flex justify-between text-mata pt-2"><span>Subtotal</span><span>{CONFIG.MOEDA} {formatarPreco(totalGeralProdutos)}</span></div>
                      {descontoEbooks > 0 && (
                        <div className="flex justify-between text-musgo"><span>Promoção e-books ({qtdEbooks} e-books)</span><span>− {CONFIG.MOEDA} {formatarPreco(descontoEbooks)}</span></div>
                      )}
                      {qtdEbooks > 0 && qtdEbooks < 3 && (
                        <button type="button" onClick={() => irPara('biblioteca')} className="text-left text-[12px] text-argila bg-[#F6E6E1] rounded-xl px-4 py-2.5 hover:bg-[#F1DAD3] transition">
                          {qtdEbooks === 1
                            ? `Leve mais 1 e-book e pague ${CONFIG.MOEDA} ${formatarPreco(PROMO_EBOOKS[2])} nos dois →`
                            : `Leve mais 1 e os 3 e-books saem por ${CONFIG.MOEDA} ${formatarPreco(PROMO_EBOOKS[3])} →`}
                        </button>
                      )}
                      {cupomAplicado && (
                        <div className="flex justify-between text-musgo"><span>Desconto</span><span>− {CONFIG.MOEDA} {formatarPreco(valorDescontoCupom)}</span></div>
                      )}
                      <button type="button" onClick={() => setEtapaCheckout('dados')} className="mt-2 w-full py-4 rounded-full bg-musgo text-papel text-[11px] uppercase tracking-[0.24em] hover:bg-mata transition shadow-md">{somenteDigital ? 'Avançar' : 'Avançar para envio'}</button>
                    </div>
                  )}
                </div>
              )}

              {/* DADOS PARA ENVIO */}
              {etapaCheckout === 'dados' && (
                <div className="flex flex-col gap-3 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input type="text" placeholder="Nome" value={dadosCliente.nome} onChange={e => setDadosCliente({ ...dadosCliente, nome: e.target.value })} className={campo} />
                    <input type="text" placeholder="Sobrenome" value={dadosCliente.sobrenome} onChange={e => setDadosCliente({ ...dadosCliente, sobrenome: e.target.value })} className={campo} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input type="text" placeholder="WhatsApp / Contato" value={dadosCliente.telefone} onChange={e => setDadosCliente({ ...dadosCliente, telefone: e.target.value })} className={campo} />
                    <input type="text" placeholder="CPF (apenas números)" value={dadosCliente.cpf} onChange={e => setDadosCliente({ ...dadosCliente, cpf: e.target.value })} className={campo} />
                  </div>

                  {somenteDigital ? (
                    <p className="text-[13px] text-musgo bg-salvia-claro/60 rounded-xl px-4 py-3 flex items-center gap-2 mt-1"><Folha className="w-4 h-4 shrink-0" /> Entrega digital: seus e-books em PDF chegam pelo WhatsApp. Sem frete.</p>
                  ) : (<>
                  <div className="border-t border-linho mt-2 pt-4">
                    <label className="block text-[10px] uppercase tracking-[0.25em] text-musgo mb-2">Endereço de entrega</label>
                    <input type="text" placeholder="CEP (apenas 8 números)" maxLength="8" value={cep} onChange={processarLidagemCep} className={campo + ' font-medium'} />
                    {carregandoCep && <p className="text-[12px] text-ouro animate-pulse mt-1.5">Buscando endereço…</p>}
                    {erroCep && <p className="text-[12px] text-argila mt-1.5">{erroCep}</p>}
                  </div>

                  <input type="text" placeholder="Rua / Logradouro" value={endereco.rua} onChange={e => setEndereco({ ...endereco, rua: e.target.value })} className={campo} />

                  <div className="grid grid-cols-3 gap-3">
                    <input type="text" placeholder="Número" value={endereco.numero} onChange={e => setEndereco({ ...endereco, numero: e.target.value })} className={campo + ' col-span-1'} />
                    <input type="text" placeholder="Complemento (Apto, Bloco)" value={endereco.complemento} onChange={e => setEndereco({ ...endereco, complemento: e.target.value })} className={campo + ' col-span-2'} />
                  </div>

                  <input type="text" placeholder="Bairro" value={endereco.bairro} onChange={e => setEndereco({ ...endereco, bairro: e.target.value })} className={campo} />

                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="Cidade" value={endereco.cidade} onChange={e => setEndereco({ ...endereco, cidade: e.target.value })} className={campo} />
                    <input type="text" placeholder="Estado (UF)" maxLength="2" value={endereco.estado} onChange={e => setEndereco({ ...endereco, estado: e.target.value })} className={campo + ' uppercase'} />
                  </div>

                  {freteCalculado && (
                    <div className="bg-papel p-4 rounded-xl border border-linho mt-1 flex justify-between items-center">
                      <span className="text-tinta">Frete</span>
                      <span className="font-display text-xl font-semibold text-musgo">{CONFIG.MOEDA} {formatarPreco(frete)}</span>
                    </div>
                  )}
                  </>)}
                  <div className="flex justify-between items-center px-1">
                    <span className="text-tinta">Total</span>
                    <span className="font-display text-2xl font-semibold text-mata">{CONFIG.MOEDA} {formatarPreco(totalFinalComDescontosEFrete)}</span>
                  </div>

                  <div className="flex gap-3 mt-3">
                    <button type="button" onClick={() => setEtapaCheckout('carrinho')} className="px-6 py-3.5 rounded-full border border-linho text-tinta text-[11px] uppercase tracking-[0.2em] hover:border-musgo transition">Voltar</button>
                    <button type="button" onClick={dispararPedidoParaWhatsapp} className="flex-1 py-3.5 rounded-full bg-musgo hover:bg-mata text-papel text-[11px] uppercase tracking-[0.22em] transition shadow-md">Enviar pedido pelo WhatsApp</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* RODAPÉ */}
      <footer className="mt-16 bg-mata text-papel/80">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-8 justify-between items-center text-center md:text-left">
          <div>
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <Folha className="w-6 h-6 text-ouro" />
              <span className="font-display text-2xl tracking-[0.2em] text-papel">{CONFIG.NOME_LOJA}</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-ouro mt-2">{CONFIG.SLOGAN}</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.2em]">
            {ABAS_MENU.map(aba => (
              <button key={aba.id} type="button" onClick={() => irPara(aba.id)} className="hover:text-ouro transition">{aba.nome}</button>
            ))}
          </nav>
          <a
            href={`https://api.whatsapp.com/send?phone=${CONFIG.TELEFONE_WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full border border-ouro/60 text-ouro text-[11px] uppercase tracking-[0.22em] hover:bg-ouro hover:text-mata transition"
          >
            Fale conosco no WhatsApp
          </a>
        </div>
        <div className="border-t border-papel/10 text-center text-[11px] text-papel/45 py-4 px-4">
          Produtos artesanais de autocuidado e bem-estar.
        </div>
      </footer>
    </div>
  );
}
