import { inicialPendente } from './inicial.js';

// Ao reabrir o jogo, prioriza uma atividade já aceita antes de escolher a
// próxima etapa pela conclusão do tutorial.
export function destinoAoContinuar(estado) {
  if (estado.atendimento) return 'bancada';
  if (estado.montagem.aceita && !estado.montagem.concluida) return 'montagem';
  if (estado.tutorial.concluido) return 'oficina';
  return inicialPendente(estado) ? 'inicial' : 'tutorial';
}
