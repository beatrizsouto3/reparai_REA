// Tutorial obrigatório (seção 6).
//   Módulo A: clicar nas peças para conhecer (marcarVisto)
//   Módulo B: classificar cada peça na família certa (classificar)
//   Módulo C: primeiro atendimento guiado (cliente gerado)

import { COMPONENTES, buscarComponente } from '../dados/componentes.js';
import { CATEGORIAS } from '../dados/categorias.js';
import { verificarConquistas } from './conquistas.js';
import { CONFIG } from '../dados/config.js';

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
  if (estado.tutorial.revisaoPendente === componenteId) {
    return { correto: false, mensagem: 'Leia a função da peça antes de tentar outra família.' };
  }
  if (componente.categoria === categoriaId) {
    if (!estado.tutorial.classificados.includes(componenteId)) estado.tutorial.classificados.push(componenteId);
    estado.tutorial.revisaoPendente = null;
    return { correto: true, mensagem: `Isso! ${componente.nome} é de ${CATEGORIAS[categoriaId].nome}.` };
  }
  const erros = (estado.tutorial.errosClassificacao[componenteId] ?? 0) + 1;
  estado.tutorial.errosClassificacao[componenteId] = erros;
  estado.estatisticas.tentativasErradas += 1;
  const valor = erros === 1 ? CONFIG.penalidadePrimeiroErro : erros === 2 ? CONFIG.penalidadeRecusa : 0;
  const desconto = Math.min(estado.saldo, valor);
  estado.saldo -= desconto;
  if (erros >= 2) estado.tutorial.revisaoPendente = componenteId;
  return {
    correto: false,
    mensagem: erros >= 2
      ? `Revise a função: ${componente.nome} ${componente.funcao} ${desconto ? `Perdeu ${desconto} TechCoins. ` : ''}Leia a função antes de tentar outra família.`
      : `Ainda não. ${componente.nome}: ${componente.funcao} ${desconto ? `Perdeu ${desconto} TechCoins. ` : ''}Tente outra família.`,
  };
}

export function revisarClassificacao(estado, componenteId) {
  if (estado.tutorial.revisaoPendente !== componenteId) return false;
  estado.tutorial.revisaoPendente = null;
  return true;
}

export function moduloBConcluido(estado) {
  return COMPONENTES.every((c) => estado.tutorial.classificados.includes(c.id));
}
