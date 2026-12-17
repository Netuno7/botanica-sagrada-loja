// src/components/Biblioteca.jsx
// Aba "Biblioteca": e-books em PDF. Os itens e preços vêm de src/data/biblioteca.js
import React from 'react';
import { EBOOKS, PRECO_EBOOK, PROMO_EBOOKS } from '../data/biblioteca';
import { Divisor, Ramo, Folha } from './Ornamentos';
import { formatarPreco } from '../utils/formatar';

const nomeCompleto = (eb) => `E-book: ${eb.titulo}${eb.subtitulo && eb.subtitulo.startsWith('Volume') ? ` – ${eb.subtitulo.split('·')[0].trim()}` : ''}`;

export default function Biblioteca({ moeda, imagemPadrao, onAdicionar, onAdicionarVarios, onComprar, idsNaSacola = [], onIrSacola }) {
  const paraCarrinho = (eb) => ({
    id: eb.id,
    nome: nomeCompleto(eb),
    preco: Number(eb.preco),
    imagem: eb.capa || imagemPadrao,
    categoria: 'ebooks',
    descricao: eb.descricao
  });

  const disponiveis = EBOOKS.filter(eb => eb.status === 'disponivel');
  const emBreve = EBOOKS.filter(eb => eb.status !== 'disponivel');
  const faltando = disponiveis.filter(eb => !idsNaSacola.includes(eb.id));
  const qtdPacote = Math.min(3, disponiveis.length);
  const levarPacote = () => {
    const jaTem = disponiveis.length - faltando.length;
    const precisa = Math.max(0, qtdPacote - jaTem);
    onAdicionarVarios(faltando.slice(0, precisa).map(paraCarrinho));
  };

  const ofertas = [
    { qtd: '1 e-book', valor: PRECO_EBOOK, nota: 'Escolha o seu' },
    { qtd: 'Leve 2', valor: PROMO_EBOOKS[2], nota: `Economize ${moeda} ${formatarPreco(PRECO_EBOOK * 2 - PROMO_EBOOKS[2])}` },
    { qtd: 'Leve 3', valor: PROMO_EBOOKS[3], nota: `Economize ${moeda} ${formatarPreco(PRECO_EBOOK * 3 - PROMO_EBOOKS[3])}`, destaque: true }
  ];

  return (
    <section className="max-w-6xl mx-auto">
      <Divisor titulo="Biblioteca Botânica" subtitulo="E-books & materiais de estudo" />
      <p className="text-center text-tinta text-sm sm:text-base max-w-2xl mx-auto -mt-4 mb-12 leading-relaxed">
        Conhecimento de ervanaria e espiritualidade para levar o autocuidado além do produto.
        Livros ilustrados, em PDF, enviados pelo WhatsApp logo após a confirmação do pedido.
      </p>

      {disponiveis.length > 0 && (
        <div className="relative mb-14 rounded-3xl overflow-hidden bg-gradient-to-br from-musgo via-mata to-[#141C14] text-papel p-6 sm:p-10">
          <Ramo className="absolute -top-2 -right-10 w-72 h-14 text-ouro/20 rotate-12 pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row gap-8 lg:items-center justify-between">
            <div className="max-w-sm">
              <p className="text-[11px] uppercase tracking-[0.32em] text-ouro mb-3">Promoção da Biblioteca</p>
              <h3 className="font-display text-3xl sm:text-4xl leading-tight">Quanto mais você lê, menos você paga</h3>
              <p className="text-[13px] text-papel/70 mt-3">Escolha quaisquer livros: o desconto entra sozinho no carrinho.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1 lg:max-w-2xl">
              {ofertas.map(o => (
                <div key={o.qtd} className={`rounded-2xl p-5 text-center border ${o.destaque ? 'bg-ouro text-mata border-ouro' : 'bg-white/5 border-papel/15'}`}>
                  <p className={`text-[10px] uppercase tracking-[0.25em] ${o.destaque ? 'text-mata/80' : 'text-ouro'}`}>{o.qtd}</p>
                  <p className="font-display text-3xl font-semibold mt-1">{moeda} {formatarPreco(o.valor)}</p>
                  <p className={`text-[11px] mt-1 ${o.destaque ? 'text-mata/75' : 'text-papel/60'}`}>{o.nota}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative mt-7 flex flex-wrap gap-3">
            {faltando.length > 0 && (disponiveis.length - faltando.length) < qtdPacote ? (
              <button type="button" onClick={levarPacote} className="px-7 py-3.5 rounded-full bg-papel text-mata hover:bg-white text-[11px] uppercase tracking-[0.22em] font-medium transition">
                {qtdPacote === 3 ? `Levar os 3 livros por ${moeda} ${formatarPreco(PROMO_EBOOKS[3])}` : 'Levar a coleção'}
              </button>
            ) : (
              <button type="button" onClick={onIrSacola} className="px-7 py-3.5 rounded-full bg-papel text-mata hover:bg-white text-[11px] uppercase tracking-[0.22em] font-medium transition">
                Ir para o carrinho e finalizar
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {disponiveis.map((eb) => {
          const noCarrinho = idsNaSacola.includes(eb.id);
          return (
            <article key={eb.id} className="group flex flex-col">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-pergaminho shadow-[0_25px_45px_-25px_rgba(31,42,30,0.7)] transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_35px_55px_-25px_rgba(31,42,30,0.75)]">
                <div className="absolute left-0 inset-y-0 w-2.5 bg-black/20 z-10" />
                <img src={eb.capa || imagemPadrao} alt={`Capa do e-book ${eb.titulo} ${eb.subtitulo || ''}`} className="w-full h-full object-cover" loading="lazy" />
              </div>

              <div className="pt-6 flex flex-col flex-1 gap-3">
                <p className="text-[10px] uppercase tracking-[0.28em] text-salvia">
                  {[eb.subtitulo, eb.formato].filter(Boolean).join(' · ')}
                </p>
                <h3 className="font-display text-2xl text-mata font-medium leading-snug">{eb.titulo}</h3>
                <p className="text-tinta text-[13px] leading-relaxed">{eb.descricao}</p>
                {eb.destaques?.length > 0 && (
                  <ul className="flex flex-col gap-1.5">
                    {eb.destaques.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-[12.5px] text-mata">
                        <Folha className="w-3.5 h-3.5 mt-0.5 shrink-0 text-musgo" /> {d}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-4 border-t border-linho flex flex-col gap-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-salvia">E-book em PDF</span>
                    <span className="font-display text-2xl font-semibold text-musgo">{moeda} {formatarPreco(eb.preco)}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] uppercase font-medium tracking-[0.16em]">
                    {noCarrinho ? (
                      <button type="button" onClick={onIrSacola} className="py-3 rounded-full border border-musgo text-musgo hover:bg-salvia-claro/50 transition">
                        ✓ No carrinho
                      </button>
                    ) : (
                      <button type="button" onClick={() => onAdicionar(paraCarrinho(eb))} className="py-3 rounded-full border border-linho text-mata hover:border-musgo hover:bg-papel transition">
                        Adicionar ao carrinho
                      </button>
                    )}
                    <button type="button" onClick={() => onComprar(paraCarrinho(eb))} className="py-3 rounded-full bg-musgo text-papel hover:bg-mata shadow-sm transition">
                      Comprar agora
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {emBreve.length > 0 && (
        <div className="mt-20">
          <h3 className="font-display text-3xl text-mata text-center mb-2">Em breve na Biblioteca</h3>
          <p className="text-center text-tinta text-sm mb-10">Novos títulos em preparação.</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {emBreve.map(eb => (
              <div key={eb.id} className="flex flex-col gap-3">
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-md opacity-80">
                  <img src={eb.capa || imagemPadrao} alt={`Capa do e-book ${eb.titulo}`} className="w-full h-full object-cover" loading="lazy" />
                  <span className="absolute top-3 right-3 bg-papel text-mata text-[9px] uppercase tracking-[0.22em] px-2.5 py-1 rounded-full">Em breve</span>
                </div>
                <p className="font-display text-lg text-mata leading-tight text-center">{eb.titulo}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
