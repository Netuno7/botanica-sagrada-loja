// src/utils/formatar.js
export const formatarPreco = (valor) =>
  Number(valor || 0).toFixed(2).replace('.', ',');
