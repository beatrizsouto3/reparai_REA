// Tutorial obrigatório (seção 6).
//   Módulo A: clicar nas peças para conhecer (marcarVisto)
//   Módulo B: classificar cada peça na família certa (classificar)
//   Módulo C: primeiro atendimento guiado (usa a bancada com o chamado T001)

import { COMPONENTES, buscarComponente } from '../dados/componentes.js';
import { CATEGORIAS } from '../dados/categorias.js';
import { verificarConquistas } from './conquistas.js';

export function marcarVisto(estado, componenteId) {
  buscarComponente(componenteId); // valida o id
  if (!estado.tutorial.vistos.includes(componenteId)) estado.tutorial.vistos.push(componenteId);
  verificarConquistas(estado);
}

export function moduloAConcluido(estado) {
  return COMPONENTES.every((c) => estado.tutorial.vistos.includes(c.id));
}

export function classificar(estado, componenteId, categoriaId) {
  const componente = buscarComponente(componenteId);
  if (componente.categoria === categoriaId) {
    if (!estado.tutorial.classificados.includes(componenteId)) estado.tutorial.classificados.push(componenteId);
    return { correto: true, mensagem: `Isso! ${componente.nome} é de ${CATEGORIAS[categoriaId].nome}.` };
  }
  return {
    correto: false,
    mensagem: `Ainda não. ${componente.nome}: ${componente.funcao} Tente outra família.`,
  };
}

export function moduloBConcluido(estado) {
  return COMPONENTES.every((c) => estado.tutorial.classificados.includes(c.id));
}
