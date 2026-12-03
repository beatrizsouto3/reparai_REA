// Estado do jogo: tudo o que muda enquanto se joga fica neste objeto.
// Ele é salvo no navegador (sem nenhum dado pessoal do aluno).

import { CONFIG } from '../dados/config.js';

export function criarEstadoInicial() {
  return {
    versao: 1,
    tutorial: {
      concluido: false,
      etapa: 'A', // A = conhecer peças, B = classificar, C = atendimento guiado
      vistos: [], // peças que o aluno já clicou no módulo A
      classificados: [], // peças classificadas certo no módulo B
      errosClassificacao: {},
      revisaoPendente: null,
    },
    saldo: CONFIG.saldoInicial,
    xp: 0,
    reputacao: 0,
    estoque: { ...CONFIG.estoqueInicial },
    concluidos: [], // ids dos chamados já concluídos (não repetem)
    recusados: [],
    chamadosDisponiveis: [],
    chamadoTutorial: null,
    proximoChamado: 1,
    modelosUsados: [],
    nomesUsados: [],
    ultimoModelo: null,
    adiados: [], // ids adiados, na ordem em que foram adiados
    tentativasGuardadas: {},
    atendimento: null, // chamado aberto na bancada (ver logica/atendimento.js)
    melhorias: [],
    montagem: { aceita: false, colocadas: [], concluida: false },
    perguntas: { respondidas: [], comPista: [] },
    inicial: { feito: false, antes: {}, depois: {} },
    recompensas: [], // chaves de XP/reputação já concedidas (antiexploração)
    conquistas: [],
    estatisticas: {
      consultasManual: 0,
      dicas: 0,
      diagnosticos: 0,
      tentativasErradas: 0,
      atendimentos: 0,
      recusas: 0,
    },
  };
}

// Junta um estado salvo com o estado inicial, para que saves antigos
// continuem funcionando quando novos campos forem criados.
export function mesclarComInicial(salvo) {
  const base = criarEstadoInicial();
  if (!salvo || typeof salvo !== 'object') return base;
  return {
    ...base,
    ...salvo,
    tutorial: { ...base.tutorial, ...salvo.tutorial },
    estoque: { ...salvo.estoque },
    estatisticas: { ...base.estatisticas, ...salvo.estatisticas },
    montagem: { ...base.montagem, ...salvo.montagem },
    perguntas: { ...base.perguntas, ...salvo.perguntas },
    inicial: { ...base.inicial, ...salvo.inicial },
    atendimento: salvo.atendimento ? {
      objetivos: salvo.atendimento.objetivos ?? [
        ...(['categoria', 'solucao', 'concluido'].includes(salvo.atendimento.etapa) ? ['interpretarTeste'] : []),
        ...(['solucao', 'concluido'].includes(salvo.atendimento.etapa) ? ['identificar'] : []),
      ],
      moedasPerdidas: 0,
      teclasTestadas: [],
      ...salvo.atendimento,
    } : null,
  };
}
