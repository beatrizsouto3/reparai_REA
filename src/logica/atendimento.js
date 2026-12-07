// Bancada de manutenção: o coração pedagógico do jogo (seção 9).
//
// Etapas de um atendimento:
//   'testes'     -> o aluno faz testes e escolhe qual peça está envolvida
//   'categoria'  -> diz de qual família é a peça (entrada, saída...)
//   'solucao'    -> escolhe no estoque o que fazer (trocar, instalar, ajustar)
//   'concluido'  -> recebe pagamento, XP e reputação
//
// Os erros contam no atendimento inteiro: aviso, desconto e encerramento.

import { CONFIG } from '../dados/config.js';
import { buscarChamado } from '../dados/chamados.js';
import { buscarComponente } from '../dados/componentes.js';
import { CATEGORIAS } from '../dados/categorias.js';
import { consumirPeca, pecasEmEstoque, temPeca } from './estoque.js';
import { concederXp, concederReputacao, nivelAtual } from './progressao.js';
import { verificarConquistas } from './conquistas.js';
import { descobrirPecas } from './descobertas.js';

export function novoAtendimento(chamadoId, guardado = null) {
  return {
    chamadoId,
    etapa: 'testes',
    testesFeitos: [],
    teclasTestadas: [],
    erros: { diagnostico: 0, categoria: 0, solucao: 0, ...guardado?.erros },
    objetivos: [],
    moedasPerdidas: guardado?.moedasPerdidas ?? 0,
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
  const totalErros = Object.values(estado.atendimento.erros).reduce((total, erros) => total + erros, 0);
  const recusado = totalErros >= 3;
  const valor = totalErros >= 2 ? CONFIG.penalidadePorErro : 0;
  const desconto = Math.min(estado.saldo, valor);
  estado.saldo -= desconto;
  estado.atendimento.moedasPerdidas += desconto;
  if (recusado) {
    const chamadoId = estado.atendimento.chamadoId;
    estado.atendimento.etapa = 'recusado';
    estado.recusados.push(chamadoId);
    estado.estatisticas.recusas += 1;
  }
  return { recusado, desconto, totalErros };
}

function falha(estado, etapa, pista) {
  const { recusado, desconto, totalErros } = registrarErro(estado, etapa);
  const custo = desconto ? ` Perdeu ${desconto} TechCoins.` : ' Seu saldo já está em zero, então nenhuma moeda foi descontada.';
  return {
    correto: false,
    recusado,
    desconto,
    avisoBit: totalErros === 1 ? `Observe a pista com calma. Se errar mais uma vez neste conserto, perderá até ${CONFIG.penalidadePorErro} TechCoins. Você pode consultar o manual ou me pedir uma dica.` : null,
    mensagem: recusado
      ? `O cliente encerrou este atendimento após três respostas incorretas neste conserto.${custo} Um novo pedido vai aparecer.`
      : totalErros === 1
        ? `${pista} Este foi seu primeiro erro neste conserto; nenhuma TechCoin foi descontada.`
        : `${pista}${custo} Se errar mais uma vez neste conserto, o cliente encerrará o atendimento.`,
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

// No teste do teclado, o aluno pressiona teclas antes de registrar a pista.
export function testarTecla(estado, tecla) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  if (atendimento.etapa !== 'testes' || chamado.componente !== 'teclado' || !chamado.testes.some((t) => t.id === 'teste_teclas')) {
    return { ok: false, mensagem: 'Este teste não está disponível agora.' };
  }
  const validas = ['Q', 'W', 'E', 'A', 'S', 'D', 'Z', 'X', 'C'];
  if (!validas.includes(tecla)) return { ok: false, mensagem: 'Tecla desconhecida.' };
  atendimento.teclasTestadas ??= [];
  if (!atendimento.teclasTestadas.includes(tecla)) atendimento.teclasTestadas.push(tecla);
  const falhou = ['A', 'S', 'D'].includes(tecla);
  if (falhou && !testeFoiFeito(estado, 'teste_teclas')) fazerTeste(estado, 'teste_teclas');
  return { ok: true, falhou, concluido: testeFoiFeito(estado, 'teste_teclas'), mensagem: falhou ? `Tecla ${tecla}: não respondeu.` : `Tecla ${tecla}: funcionou.` };
}

export function pistasSuficientes(estado) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  return chamado.testes.filter((t) => t.decisivo).every((t) => atendimento.testesFeitos.includes(t.id));
}

export function clienteCitouEquipamento(chamado) {
  const { nome, sinonimos } = buscarComponente(chamado.componente);
  const mensagem = chamado.mensagem.toLowerCase();
  return [nome, ...sinonimos].some((termo) => mensagem.includes(termo.toLowerCase()));
}

export function tituloDaBancada(estado) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  if (atendimento.etapa === 'testes') return `Computador de ${chamado.cliente}`;
  if (['concluido', 'recusado'].includes(atendimento.etapa)) return `Serviço de ${chamado.cliente}`;
  return `Na mesa: ${buscarComponente(chamado.componente).nome}`;
}

export function fotoMostraEquipamento(estado) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  return atendimento.etapa !== 'testes' || clienteCitouEquipamento(chamado);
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
  const pecaNecessaria = chamado.pecaSolucao ?? chamado.componente;
  const opcoes = pecasEmEstoque(estado).map((p) => ({ tipo: 'peca', componente: p.id, quantidade: p.quantidade }));
  // No tutorial a peça é de treinamento: aparece mesmo sem estoque.
  if (chamado.tutorial && !opcoes.some((o) => o.componente === pecaNecessaria)) {
    opcoes.unshift({ tipo: 'peca', componente: pecaNecessaria, quantidade: 1, treinamento: true });
  }
  opcoes.push({ tipo: 'ajustar' });
  return opcoes;
}

// Etapa 3: escolher a solução. Se estiver certa, conclui o atendimento.
export function escolherSolucao(estado, opcao) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  if (atendimento.etapa !== 'solucao') return { correto: false, mensagem: 'Esta etapa já terminou.' };
  if (!opcao || !['ajustar', 'peca'].includes(opcao.tipo)) return { correto: false, mensagem: 'Escolha uma solução disponível na bancada.' };
  const precisaPeca = chamado.acao !== 'ajustar';
  const pecaNecessaria = chamado.pecaSolucao ?? chamado.componente;

  if (opcao.tipo === 'ajustar' && precisaPeca) {
    return falha(estado, 'solucao', 'Ajustar ou reconectar não corrige uma peça danificada. Revise os testes e escolha o item que precisa ser trocado.');
  }
  if (opcao.tipo === 'peca' && !precisaPeca) {
    return falha(estado, 'solucao', 'Não precisa gastar peça! Veja os testes: a peça não tem defeito.');
  }
  if (opcao.tipo === 'peca' && opcao.componente !== pecaNecessaria) {
    const escolhida = buscarComponente(opcao.componente);
    return falha(estado, 'solucao', `${escolhida.nome} não resolve este caso. Revise qual peça os testes indicaram para troca.`);
  }
  // A peça só sai do estoque quando o reparo dá certo (seção 10.2).
  if (precisaPeca && !chamado.tutorial) {
    if (!temPeca(estado, pecaNecessaria)) {
      return { correto: false, mensagem: 'Esta peça acabou no estoque. Compre uma na loja.' };
    }
    consumirPeca(estado, pecaNecessaria);
  }
  return { correto: true, recompensa: concluirAtendimento(estado) };
}

// Paga o serviço. Moedas, XP e reputação só vêm uma vez por chamado.
function concluirAtendimento(estado) {
  const { atendimento, chamado } = atendimentoAtual(estado);
  const descobertas = descobrirPecas(estado, [chamado.componente, chamado.pecaSolucao ?? chamado.componente]);
  const recompensa = { moedas: 0, xp: 0, reputacao: 0, subiuDeNivel: false, conquistas: [], descobertas };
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
    delete estado.tentativasGuardadas[id];
  }
  estado.atendimento = null;
}

export function encerrarServicoTerminado(estado) {
  if (!['concluido', 'recusado'].includes(estado.atendimento?.etapa)) return false;
  finalizarAtendimento(estado);
  return true;
}

// Desiste do chamado: nenhuma peça é gasta e o pedido volta ao celular.
export function cancelarAtendimento(estado) {
  const { atendimento } = estado;
  if (!atendimento || atendimento.etapa === 'concluido') return;
  if (atendimento.etapa === 'recusado') {
    finalizarAtendimento(estado);
    return;
  }
  estado.tentativasGuardadas[atendimento.chamadoId] = {
    erros: { ...atendimento.erros },
    moedasPerdidas: atendimento.moedasPerdidas,
  };
  estado.atendimento = null;
}
