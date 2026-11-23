// Bancada de manutenção: o coração pedagógico do jogo (seção 9).
//
// Etapas de um atendimento:
//   'testes'     -> o aluno faz testes e escolhe qual peça está envolvida
//   'categoria'  -> diz de qual família é a peça (entrada, saída...)
//   'solucao'    -> escolhe no estoque o que fazer (trocar, instalar, ajustar)
//   'concluido'  -> recebe pagamento, XP e reputação
//
// Erros NUNCA tiram moedas, XP ou reputação: só mostram uma dica.

import { CONFIG } from '../dados/config.js';
import { buscarChamado } from '../dados/chamados.js';
import { buscarComponente } from '../dados/componentes.js';
import { CATEGORIAS } from '../dados/categorias.js';
import { consumirPeca, pecasEmEstoque, temPeca } from './estoque.js';
import { concederXp, concederReputacao, nivelAtual } from './progressao.js';
import { verificarConquistas } from './conquistas.js';

export function novoAtendimento(chamadoId) {
  return {
    chamadoId,
    etapa: 'testes',
    testesFeitos: [],
    erros: { diagnostico: 0, categoria: 0, solucao: 0 },
    xpGanho: 0,
    recompensa: null,
  };
}

function atendimentoAtual(estado) {
  if (!estado.atendimento) throw new Error('Nenhum atendimento na bancada.');
  return { atendimento: estado.atendimento, chamado: buscarChamado(estado.atendimento.chamadoId) };
}

// Tutorial e chamados de recuperação não dão XP (evita "farmar" XP).
function darXp(estado, chamado, objetivo) {
  if (chamado.tutorial || chamado.repetivel) return { xp: 0, subiuDeNivel: false };
  const ganho = concederXp(estado, `${chamado.id}:${objetivo}`, CONFIG.xpPorObjetivo[objetivo]);
  estado.atendimento.xpGanho += ganho.xp;
  return ganho;
}

function registrarErro(estado, etapa) {
  estado.atendimento.erros[etapa] += 1;
  estado.estatisticas.tentativasErradas += 1;
  return estado.atendimento.erros[etapa];
}

export function testeFoiFeito(estado, testeId) {
  return estado.atendimento?.testesFeitos.includes(testeId) ?? false;
}

export function fazerTeste(estado, testeId) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  const teste = chamado.testes.find((t) => t.id === testeId);
  if (!teste) throw new Error(`Teste ${testeId} não existe no chamado ${chamado.id}`);
  if (!atendimento.testesFeitos.includes(testeId)) atendimento.testesFeitos.push(testeId);
  return { resultado: teste.resultado };
}

export function pistasSuficientes(estado) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  return chamado.testes.filter((t) => t.decisivo).every((t) => atendimento.testesFeitos.includes(t.id));
}

// Etapa 1: qual peça está envolvida no problema?
export function escolherDiagnostico(estado, componenteId) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  if (!pistasSuficientes(estado)) {
    return { correto: false, mensagem: 'Ainda faltam pistas! Faça mais testes antes de decidir.' };
  }
  if (componenteId === chamado.componente) {
    atendimento.etapa = 'categoria';
    estado.estatisticas.diagnosticos += 1;
    const ganho = darXp(estado, chamado, 'interpretarTeste');
    return {
      correto: true,
      xp: ganho.xp,
      mensagem: `Isso! Os testes mostram que o problema envolve: ${buscarComponente(componenteId).nome}.`,
    };
  }
  const erros = registrarErro(estado, 'diagnostico');
  const escolhido = buscarComponente(componenteId);
  let mensagem = `Boa tentativa! ${escolhido.nome}: ${escolhido.funcao} Confira o resultado dos testes e tente de novo.`;
  if (erros >= 2) mensagem += ' Dica: leia o pedido do cliente de novo e abra o manual.';
  return { correto: false, mensagem };
}

// Etapa 2: de qual família é essa peça?
export function escolherCategoria(estado, categoriaId) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  const componente = buscarComponente(chamado.componente);
  if (categoriaId === componente.categoria) {
    atendimento.etapa = 'solucao';
    const ganho = darXp(estado, chamado, 'identificar');
    return {
      correto: true,
      xp: ganho.xp,
      mensagem: `Certo! ${componente.nome} é de ${CATEGORIAS[categoriaId].nome}: ${componente.funcao}`,
    };
  }
  const erros = registrarErro(estado, 'categoria');
  let mensagem = `Quase! Pense na função: ${componente.funcao} Qual família faz isso?`;
  if (erros >= 2) mensagem += ` Dica: ${CATEGORIAS[componente.categoria].resumo}`;
  return { correto: false, mensagem };
}

// Opções que aparecem na etapa 3: cada peça do estoque + "ajustar sem peça".
export function opcoesDeSolucao(estado) {
  const { chamado } = atendimentoAtual(estado);
  const opcoes = pecasEmEstoque(estado).map((p) => ({ tipo: 'peca', componente: p.id, quantidade: p.quantidade }));
  // No tutorial a peça é de treinamento: aparece mesmo sem estoque.
  if (chamado.tutorial && !opcoes.some((o) => o.componente === chamado.componente)) {
    opcoes.unshift({ tipo: 'peca', componente: chamado.componente, quantidade: 1, treinamento: true });
  }
  opcoes.push({ tipo: 'ajustar' });
  return opcoes;
}

// Etapa 3: escolher a solução. Se estiver certa, conclui o atendimento.
export function escolherSolucao(estado, opcao) {
  const { chamado } = atendimentoAtual(estado);
  const precisaPeca = chamado.acao !== 'ajustar';

  if (opcao.tipo === 'ajustar' && precisaPeca) {
    registrarErro(estado, 'solucao');
    return { correto: false, mensagem: 'Só ajustar não resolve: os testes mostraram que é preciso uma peça. Escolha no estoque.' };
  }
  if (opcao.tipo === 'peca' && !precisaPeca) {
    registrarErro(estado, 'solucao');
    return { correto: false, mensagem: 'Não precisa gastar peça! Veja os testes: a peça não tem defeito.' };
  }
  if (opcao.tipo === 'peca' && opcao.componente !== chamado.componente) {
    registrarErro(estado, 'solucao');
    const escolhida = buscarComponente(opcao.componente);
    return {
      correto: false,
      mensagem: `${escolhida.nome} não resolve este caso. Lembre do diagnóstico: o problema está em ${buscarComponente(chamado.componente).nome}.`,
    };
  }
  // A peça só sai do estoque quando o reparo dá certo (seção 10.2).
  if (precisaPeca && !chamado.tutorial) {
    if (!temPeca(estado, chamado.componente)) {
      return { correto: false, mensagem: 'Esta peça acabou no estoque. Compre uma na loja.' };
    }
    consumirPeca(estado, chamado.componente);
  }
  return { correto: true, recompensa: concluirAtendimento(estado) };
}

// Paga o serviço. Moedas, XP e reputação só vêm uma vez por chamado.
function concluirAtendimento(estado) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  const recompensa = { moedas: 0, xp: 0, reputacao: 0, subiuDeNivel: false, conquistas: [] };
  const primeiraVez = !estado.concluidos.includes(chamado.id);

  if (chamado.tutorial) {
    estado.tutorial.concluido = true;
  } else if (chamado.repetivel || primeiraVez) {
    recompensa.moedas = chamado.pagamento;
    estado.saldo += chamado.pagamento;
  }

  if (!chamado.tutorial && !chamado.repetivel && primeiraVez) {
    estado.concluidos.push(chamado.id);
    darXp(estado, chamado, 'concluir');
    recompensa.reputacao = concederReputacao(estado, `${chamado.id}:reputacao`, CONFIG.reputacaoPrimeiraConclusao);
  }

  recompensa.xp = atendimento.xpGanho;
  // Compara o nível de agora com o de antes deste atendimento.
  recompensa.subiuDeNivel = nivelAtual(estado.xp).nivel > nivelAtual(estado.xp - atendimento.xpGanho).nivel;
  estado.estatisticas.atendimentos += 1;
  recompensa.conquistas = verificarConquistas(estado);
  atendimento.etapa = 'concluido';
  atendimento.recompensa = recompensa;
  return recompensa;
}

// Fecha a bancada depois de ver o resultado.
export function finalizarAtendimento(estado) {
  estado.atendimento = null;
}

// Desiste do chamado: nenhuma peça é gasta e o pedido volta ao celular.
export function cancelarAtendimento(estado) {
  if (estado.atendimento?.etapa === 'concluido') return;
  estado.atendimento = null;
}
