// Bancada de manutenção: o coração pedagógico do jogo (seção 9).
//
// Etapas de um atendimento:
//   'testes'     -> o aluno faz testes e escolhe qual peça está envolvida
//   'categoria'  -> diz de qual família é a peça (entrada, saída...)
//   'solucao'    -> escolhe no estoque o que fazer (trocar, instalar, ajustar)
//   'concluido'  -> recebe pagamento, XP e reputação
//
// O primeiro erro da etapa desconta moedas; o segundo encerra o atendimento.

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
    objetivos: [],
    moedasPerdidas: 0,
    xpGanho: 0,
    recompensa: null,
  };
}

function atendimentoAtual(estado) {
  if (!estado.atendimento) throw new Error('Nenhum atendimento na bancada.');
  return { atendimento: estado.atendimento, chamado: buscarChamado(estado.atendimento.chamadoId, estado) };
}

// XP é entregue apenas ao concluir o atendimento.
function darXp(estado, chamado, objetivo) {
  if (chamado.tutorial) return { xp: 0, subiuDeNivel: false };
  const ganho = concederXp(estado, `${chamado.id}:${objetivo}`, CONFIG.xpPorObjetivo[objetivo]);
  estado.atendimento.xpGanho += ganho.xp;
  return ganho;
}

function registrarErro(estado, etapa) {
  estado.atendimento.erros[etapa] += 1;
  estado.estatisticas.tentativasErradas += 1;
  const recusado = estado.atendimento.erros[etapa] >= 2;
  const valor = recusado ? CONFIG.penalidadeRecusa : CONFIG.penalidadePrimeiroErro;
  const desconto = Math.min(estado.saldo, valor);
  estado.saldo -= desconto;
  estado.atendimento.moedasPerdidas += desconto;
  if (recusado) {
    const chamadoId = estado.atendimento.chamadoId;
    estado.atendimento.etapa = 'recusado';
    estado.recusados.push(chamadoId);
    estado.estatisticas.recusas += 1;
  }
  return { recusado, desconto };
}

function falha(estado, etapa, pista) {
  const { recusado, desconto } = registrarErro(estado, etapa);
  const custo = desconto ? ` Perdeu ${desconto} TechCoins.` : ' Seu saldo já está em zero.';
  return {
    correto: false,
    recusado,
    desconto,
    mensagem: recusado
      ? `O cliente encerrou este atendimento após duas respostas incorretas nesta etapa.${custo} Um novo pedido vai aparecer.`
      : `${pista}${custo} Você tem mais uma tentativa nesta etapa.`,
  };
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
  if (atendimento.etapa !== 'testes') return { correto: false, mensagem: 'Esta etapa já terminou.' };
  if (!pistasSuficientes(estado)) {
    return { correto: false, mensagem: 'Ainda faltam pistas! Faça mais testes antes de decidir.' };
  }
  if (componenteId === chamado.componente) {
    atendimento.etapa = 'categoria';
    estado.estatisticas.diagnosticos += 1;
    atendimento.objetivos.push('interpretarTeste');
    return {
      correto: true,
      mensagem: `Isso! Os testes mostram que o problema envolve: ${buscarComponente(componenteId).nome}.`,
    };
  }
  const escolhido = buscarComponente(componenteId);
  return falha(estado, 'diagnostico', `Confira os testes. ${escolhido.nome}: ${escolhido.funcao}`);
}

// Etapa 2: de qual família é essa peça?
export function escolherCategoria(estado, categoriaId) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  if (atendimento.etapa !== 'categoria') return { correto: false, mensagem: 'Esta etapa já terminou.' };
  const componente = buscarComponente(chamado.componente);
  if (categoriaId === componente.categoria) {
    atendimento.etapa = 'solucao';
    atendimento.objetivos.push('identificar');
    return {
      correto: true,
      mensagem: `Certo! ${componente.nome} é de ${CATEGORIAS[categoriaId].nome}: ${componente.funcao}`,
    };
  }
  return falha(estado, 'categoria', `Pense na função: ${componente.funcao} Qual família faz isso?`);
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
  const { atendimento, chamado } = atendimentoAtual(estado);
  if (atendimento.etapa !== 'solucao') return { correto: false, mensagem: 'Esta etapa já terminou.' };
  const precisaPeca = chamado.acao !== 'ajustar';

  if (opcao.tipo === 'ajustar' && precisaPeca) {
    return falha(estado, 'solucao', 'Só ajustar não resolve: os testes mostraram que é preciso uma peça.');
  }
  if (opcao.tipo === 'peca' && !precisaPeca) {
    return falha(estado, 'solucao', 'Não precisa gastar peça! Veja os testes: a peça não tem defeito.');
  }
  if (opcao.tipo === 'peca' && opcao.componente !== chamado.componente) {
    const escolhida = buscarComponente(opcao.componente);
    return falha(estado, 'solucao', `${escolhida.nome} não resolve este caso. Lembre do diagnóstico: ${buscarComponente(chamado.componente).nome}.`);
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
    for (const objetivo of atendimento.objetivos ?? []) darXp(estado, chamado, objetivo);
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
  const id = estado.atendimento?.chamadoId;
  if (id && ['concluido', 'recusado'].includes(estado.atendimento.etapa)) {
    estado.chamadosDisponiveis = estado.chamadosDisponiveis.filter((c) => c.id !== id);
    if (estado.chamadoTutorial?.id === id) estado.chamadoTutorial = null;
  }
  estado.atendimento = null;
}

// Desiste do chamado: nenhuma peça é gasta e o pedido volta ao celular.
export function cancelarAtendimento(estado) {
  if (estado.atendimento?.etapa === 'concluido') return;
  estado.atendimento = null;
}
