// src/components/ProdutoCard.jsx
import React from 'react';
import { formatarPreco } from '../utils/formatar';

export default function ProdutoCard({ produto, categoriaNome, moeda, imagemPadrao, onAdicionar, onComprar, onVisualizar }) {
  const esgotado = !!produto.esgotado;

  return (
    <article className="group flex flex-col h-full bg-[#FBF8F1] border border-linho rounded-2xl overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-24px_rgba(31,42,30,0.55)]">
      <button
        type="button"
        onClick={() => onVisualizar(produto.id)}
        className="relative aspect-square overflow-hidden bg-pergaminho"
        aria-label={`Ver detalhes de ${produto.nome}`}
      >
        <img
          src={produto.imagem}
          alt={produto.nome}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${esgotado ? 'grayscale-[55%] opacity-75' : ''}`}
          onError={(e) => { e.target.onerror = null; e.target.src = imagemPadrao; }}
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none" />
        {esgotado && (
          <span className="absolute top-3 left-3 bg-mata/90 text-papel text-[10px] tracking-[0.28em] uppercase font-medium px-3.5 py-1.5 rounded-full backdrop-blur-sm">
            Esgotado
          </span>
        )}
      </button>

      <div className="p-5 flex flex-col flex-1 gap-4">
        <div>
          {categoriaNome && (
            <p className="text-[10px] uppercase tracking-[0.28em] text-salvia mb-1.5">{categoriaNome}</p>
          )}
          <h4 className="font-display text-[1.35rem] leading-snug text-mata font-medium">{produto.nome}</h4>
          <p className="text-tinta text-[13px] mt-2 line-clamp-3 leading-relaxed">{produto.descricao}</p>
        </div>

        <div className="mt-auto pt-4 border-t border-linho flex items-baseline justify-between">
          <span className="text-[10px] uppercase tracking-[0.25em] text-salvia">Valor</span>
          <span className={`font-display text-2xl font-semibold ${esgotado ? 'text-salvia line-through decoration-1' : 'text-musgo'}`}>
            {moeda} {formatarPreco(produto.preco)}
          </span>
        </div>

        {esgotado ? (
          <div className="flex flex-col gap-2 text-[10px] uppercase font-medium tracking-[0.16em]">
            <button type="button" disabled className="py-3 rounded-full bg-pergaminho text-salvia cursor-not-allowed">Esgotado</button>
            <button type="button" onClick={() => onVisualizar(produto.id)} className="py-2 text-tinta hover:text-musgo transition">Ver detalhes</button>
          </div>
        ) : (
          <div className="flex flex-col gap-2 text-[10px] uppercase font-medium tracking-[0.16em]">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onAdicionar(produto)}
                className="py-3 px-2 rounded-full border border-linho text-mata hover:border-musgo hover:bg-papel transition leading-tight"
              >
                Adicionar ao carrinho
              </button>
              <button
                type="button"
                onClick={() => onComprar(produto)}
                className="py-3 px-2 rounded-full bg-musgo text-papel hover:bg-mata shadow-sm transition leading-tight"
              >
                Comprar agora
              </button>
            </div>
            <button type="button" onClick={() => onVisualizar(produto.id)} className="py-1.5 text-tinta hover:text-musgo transition">Ver detalhes</button>
          </div>
        )}
      </div>
    </article>
  );
}
