import { PERGUNTAS } from '../dados/perguntas.js';
import { todosConcluidos } from './chamados.js';

export function perguntasLiberadas(estado) {
  return estado.montagem.concluida || todosConcluidos(estado);
}

export function perguntaAtual(estado) {
  return PERGUNTAS.find((p) => !estado.perguntas.respondidas.includes(p.id)) ?? null;
}

export function responderPergunta(estado, perguntaId, opcao) {
  const pergunta = PERGUNTAS.find((p) => p.id === perguntaId);
  if (!pergunta || !pergunta.opcoes.includes(opcao)) throw new Error('Resposta desconhecida.');
  const { respondidas, comPista } = estado.perguntas;
  if (respondidas.includes(perguntaId)) return { correto: true, mensagem: pergunta.explicacao };
  if (opcao !== pergunta.correta) {
    if (!comPista.includes(perguntaId)) comPista.push(perguntaId);
    return { correto: false, mensagem: pergunta.pista };
  }
  respondidas.push(perguntaId);
  return { correto: true, mensagem: pergunta.explicacao };
}

export function resumoDasPerguntas(estado) {
  const { respondidas, comPista } = estado.perguntas;
  const temas = [...new Set(PERGUNTAS.map((p) => p.tema))].map((tema) => {
    const doTema = PERGUNTAS.filter((p) => p.tema === tema && respondidas.includes(p.id));
    return { tema, total: doTema.length, deCara: doTema.filter((p) => !comPista.includes(p.id)).length };
  });
  const revisar = [...new Set(PERGUNTAS.filter((p) => comPista.includes(p.id)).map((p) => p.correta))];
  return { temas, revisar };
}

export function recomecarPerguntas(estado) {
  estado.perguntas = { respondidas: [], comPista: [] };
}
