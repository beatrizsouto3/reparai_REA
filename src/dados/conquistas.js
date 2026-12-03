// Conquistas (seção 12.7). São só visuais: não dão moedas nem XP.
// `condicao` recebe o estado do jogo e devolve true quando a conquista foi ganha.

import { COMPONENTES } from './componentes.js';
import { NIVEIS } from './niveis.js';

function nivelDoXp(xp) {
  return NIVEIS.filter((n) => xp >= n.xp).at(-1).nivel;
}

export const CONQUISTAS = [
  {
    id: 'olho_de_tecnico',
    nome: 'Olho de Técnico',
    icone: '👀',
    descricao: 'Conheceu todas as peças no tutorial.',
    condicao: (e) => e.tutorial.vistos.length >= COMPONENTES.length,
  },
  {
    id: 'primeiro_conserto',
    nome: 'Primeiro Conserto',
    icone: '🔧',
    descricao: 'Concluiu o primeiro atendimento de um cliente.',
    condicao: (e) => e.concluidos.length >= 1,
  },
  {
    id: 'investigador',
    nome: 'Investigador',
    icone: '🔍',
    descricao: 'Confirmou 3 diagnósticos usando testes.',
    condicao: (e) => e.estatisticas.diagnosticos >= 3,
  },
  {
    id: 'oficina_recomendada',
    nome: 'Oficina Recomendada',
    icone: '⭐',
    descricao: 'Chegou a 35 pontos de reputação.',
    condicao: (e) => e.reputacao >= 35,
  },
  {
    id: 'tecnico_experiente',
    nome: 'Técnico Experiente',
    icone: '🏅',
    descricao: 'Chegou ao nível 3.',
    condicao: (e) => nivelDoXp(e.xp) >= 3,
  },
  {
    id: 'computador_completo',
    nome: 'Computador Completo',
    icone: '🖥️',
    descricao: 'Concluiu a missão de montagem da comunidade.',
    condicao: (e) => e.montagem.concluida,
  },
];
