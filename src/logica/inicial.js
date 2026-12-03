import { PERGUNTAS_INICIAIS } from '../dados/inicial.js';
import { perguntaAtual, perguntasLiberadas } from './perguntas.js';

export function inicialPendente(estado) {
  return !estado.inicial.feito && !estado.tutorial.concluido && estado.tutorial.vistos.length === 0;
}

export function proximaInicial(estado, momento) {
  return PERGUNTAS_INICIAIS.find((p) => !(p.id in estado.inicial[momento])) ?? null;
}

export function inicialCompleta(estado, momento) {
  return proximaInicial(estado, momento) === null;
}

export function responderInicial(estado, momento, perguntaId, opcao) {
  const pergunta = PERGUNTAS_INICIAIS.find((p) => p.id === perguntaId);
  if (!pergunta || ![...pergunta.opcoes, 'nao_sei'].includes(opcao)) throw new Error('Resposta desconhecida.');
  estado.inicial[momento][perguntaId] = opcao;
  if (inicialCompleta(estado, 'antes')) estado.inicial.feito = true;
}

export function pularInicial(estado) {
  estado.inicial.feito = true;
}

export function acertosIniciais(estado, momento) {
  return PERGUNTAS_INICIAIS.filter((p) => estado.inicial[momento][p.id] === p.correta).length;
}

export function podeCompararInicial(estado) {
  return inicialCompleta(estado, 'antes') && perguntasLiberadas(estado) && perguntaAtual(estado) === null;
}
