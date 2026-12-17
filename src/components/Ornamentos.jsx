// src/components/Ornamentos.jsx
// Ornamentos botânicos desenhados em SVG (ramos e folhas).
import React from 'react';

export function Ramo({ className = '' }) {
  const folhas = [18, 34, 50, 66, 82, 98];
  return (
    <svg viewBox="0 0 120 24" fill="none" stroke="currentColor" strokeWidth="1" className={className} aria-hidden="true">
      <path d="M4 12 C40 11 80 13 116 12" strokeLinecap="round" />
      {folhas.map((x, i) => (
        <path
          key={x}
          d={i % 2 === 0
            ? `M${x} 12 q5 -9 14 -9 q-3 9 -14 9z`
            : `M${x} 12 q5 9 14 9 q-3 -9 -14 -9z`}
          fill="currentColor"
          fillOpacity="0.18"
          strokeLinejoin="round"
        />
      ))}
      <circle cx="116" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Folha({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden="true">
      <path d="M4 20 C4 10 10 4 20 4 C20 14 14 20 4 20z" fill="currentColor" fillOpacity="0.15" strokeLinejoin="round" />
      <path d="M4 20 L15 9" strokeLinecap="round" />
    </svg>
  );
}

export function Divisor({ titulo, subtitulo, claro = false }) {
  const cor = claro ? 'text-ouro' : 'text-salvia';
  return (
    <div className="text-center mb-10">
      {subtitulo && (
        <p className={`text-[11px] uppercase tracking-[0.32em] mb-3 ${claro ? 'text-ouro' : 'text-musgo'}`}>{subtitulo}</p>
      )}
      <h2 className={`font-display text-4xl sm:text-5xl font-medium ${claro ? 'text-papel' : 'text-mata'}`}>{titulo}</h2>
      <div className={`flex items-center justify-center gap-3 mt-4 ${cor}`}>
        <span className="h-px w-12 bg-current opacity-50" />
        <Ramo className="w-24 h-5" />
        <span className="h-px w-12 bg-current opacity-50" />
      </div>
    </div>
  );
}
