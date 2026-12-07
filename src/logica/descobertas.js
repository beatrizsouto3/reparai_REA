import { buscarComponente } from '../dados/componentes.js';

export function pecaDescoberta(estado, componenteId) {
  return estado.descobertas.includes(componenteId);
}

export function descobrirPecas(estado, ids) {
  const novas = [];
  for (const id of new Set(ids)) {
    buscarComponente(id);
    if (pecaDescoberta(estado, id)) continue;
    estado.descobertas.push(id);
    novas.push(id);
  }
  return novas;
}
