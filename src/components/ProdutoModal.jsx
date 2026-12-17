// src/components/ProdutoModal.jsx
// Janela de detalhes do produto (abre pelo botão "Detalhes" ou clicando na foto).
import React, { useEffect } from 'react';
import { Folha, Ramo } from './Ornamentos';
import { formatarPreco } from '../utils/formatar';

export default function ProdutoModal({ produto, categoriaNome, moeda, imagemPadrao, onFechar, onAdicionar, onComprar }) {
  useEffect(() => {
    const aoTeclar = (e) => { if (e.key === 'Escape') onFechar(); };
    document.addEventListener('keydown', aoTeclar);
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', aoTeclar);
      document.body.style.overflow = overflowAnterior;
    };
  }, [onFechar]);

  if (!produto) return null;
  const esgotado = !!produto.esgotado;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-mata/60 backdrop-blur-sm"
      onClick={onFechar}
      role="dialog"
      aria-modal="true"
      aria-label={produto.nome}
    >
      <div
        className="relative w-full sm:max-w-4xl max-h-[92vh] overflow-y-auto bg-papel rounded-t-3xl sm:rounded-3xl shadow-2xl border border-linho grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onFechar}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-papel/90 border border-linho text-mata text-lg leading-none hover:bg-white transition"
          aria-label="Fechar"
        >
          ×
        </button>

        <div className="relative bg-pergaminho md:min-h-[480px]">
          <img
            src={produto.imagem}
            alt={produto.nome}
            className={`w-full h-full aspect-square md:aspect-auto object-cover ${esgotado ? 'grayscale-[55%] opacity-80' : ''}`}
            onError={(e) => { e.target.onerror = null; e.target.src = imagemPadrao; }}
          />
          {esgotado && (
            <span className="absolute top-4 left-4 bg-mata/90 text-papel text-[10px] tracking-[0.28em] uppercase font-medium px-3.5 py-1.5 rounded-full">
              Esgotado
            </span>
          )}
        </div>

        <div className="p-7 sm:p-10 flex flex-col gap-5">
          <div>
            {categoriaNome && <p className="text-[10px] uppercase tracking-[0.3em] text-musgo mb-2">{categoriaNome}</p>}
            <h3 className="font-display text-3xl sm:text-4xl text-mata font-medium leading-tight pr-8">{produto.nome}</h3>
            <Ramo className="w-24 h-5 text-salvia mt-3" />
          </div>

          <p className="text-tinta text-sm leading-relaxed">{produto.descricao}</p>

          {produto.detalhes?.length > 0 && (
            <ul className="flex flex-col gap-2.5 bg-[#FBF8F1] border border-linho rounded-2xl p-5">
              {produto.detalhes.map((d, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[13px] text-mata">
                  <Folha className="w-4 h-4 mt-0.5 shrink-0 text-musgo" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-5 border-t border-linho flex flex-wrap items-center gap-4 justify-between">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.25em] text-salvia">Valor</span>
              <span className={`font-display text-3xl font-semibold ${esgotado ? 'text-salvia line-through decoration-1' : 'text-musgo'}`}>
                {moeda} {formatarPreco(produto.preco)}
              </span>
            </div>
            {esgotado ? (
              <button type="button" disabled className="flex-1 min-w-[200px] py-4 px-6 rounded-full bg-pergaminho text-salvia cursor-not-allowed text-[11px] uppercase tracking-[0.22em] font-medium">
                Produto esgotado
              </button>
            ) : (
              <div className="flex-1 min-w-[240px] grid grid-cols-2 gap-2 text-[10px] uppercase tracking-[0.18em] font-medium">
                <button type="button" onClick={() => { onAdicionar(produto); onFechar(); }} className="py-4 px-3 rounded-full border border-musgo text-musgo hover:bg-salvia-claro/50 transition leading-tight">
                  Adicionar ao carrinho
                </button>
                <button type="button" onClick={() => onComprar(produto)} className="py-4 px-3 rounded-full bg-musgo text-papel hover:bg-mata shadow-md transition leading-tight">
                  Comprar agora
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
