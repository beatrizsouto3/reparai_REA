// Celular: quais chamados aparecem, aceitar e adiar (seções 8 e 12.5).
//
// Clientes e casos são gerados até o nível máximo, com limite por nível/reputação.
// Pedidos encerrados não reaparecem; há casos de ajuste sem custo de peça.

import { buscarChamado } from '../dados/chamados.js';
import { temPeca } from './estoque.js';
import { nivelAtual, limiteChamados } from './progressao.js';
import { novoAtendimento } from './atendimento.js';
import { gerarNovoChamado, ehCasoDificil } from './geracao.js';

export function ehViavel(estado, chamado) {
  if (chamado.acao === 'ajustar') return true;
  return temPeca(estado, chamado.pecaSolucao ?? chamado.componente);
}

export function garantirChamadoTutorial(estado) {
  if (!estado.chamadoTutorial) estado.chamadoTutorial = gerarNovoChamado(estado, { tutorial: true });
  return estado.chamadoTutorial;
}

export function chamadosNoCelular(estado) {
  if (!estado.tutorial.concluido || todosConcluidos(estado)) return [];
  const emAtendimento = estado.atendimento?.chamadoId;
  while (estado.chamadosDisponiveis.length < limiteChamados(estado)) {
    const novo = gerarNovoChamado(estado);
    if (ehCasoDificil(novo)) estado.chamadosDisponiveis.unshift(novo);
    else estado.chamadosDisponiveis.push(novo);
  }
  const lista = estado.chamadosDisponiveis.filter((c) => c.id !== emAtendimento);
  // Sempre há um pedido que pode ser resolvido sem comprar peça.
  if (lista.length && !lista.some((c) => ehViavel(estado, c)) && !estado.atendimento) {
    const modelosAjuste = ['A001', 'A002', 'A003', 'A004'].filter((id) =>
      nivelAtual(estado.xp).nivel >= (id === 'A001' ? 1 : 2));
    const novo = gerarNovoChamado(estado, { modeloId: modelosAjuste[Math.floor(Math.random() * modelosAjuste.length)] });
    estado.chamadosDisponiveis.push(novo);
    lista.push(novo);
  }
  return lista;
}

export function aceitarChamado(estado, chamadoId) {
  if (estado.atendimento) {
    return { ok: false, mensagem: 'Termine (ou cancele) o atendimento que está na bancada primeiro.' };
  }
  const chamado = buscarChamado(chamadoId, estado);
  const visivel = chamado.tutorial
    ? estado.chamadoTutorial?.id === chamadoId
    : chamadosNoCelular(estado).some((c) => c.id === chamadoId);
  if (!visivel) return { ok: false, mensagem: 'Este chamado não está disponível agora.' };
  if (!chamado.tutorial && !ehViavel(estado, chamado)) {
    return {
      ok: false,
      mensagem: 'Falta peça no estoque para este pedido. Adie e passe na loja, ou escolha outro chamado.',
    };
  }
  estado.atendimento = novoAtendimento(chamadoId, estado.tentativasGuardadas[chamadoId]);
  return { ok: true, mensagem: `Você aceitou o pedido de ${chamado.cliente}. Siga para a bancada!` };
}

export function adiarChamado(estado, chamadoId) {
  const indice = estado.chamadosDisponiveis.findIndex((c) => c.id === chamadoId);
  if (indice < 0) return { ok: false, mensagem: 'Este pedido não está disponível.' };
  const [chamado] = estado.chamadosDisponiveis.splice(indice, 1);
  estado.chamadosDisponiveis.push(chamado);
  return { ok: true, mensagem: 'Pedido adiado. Ele volta para o fim da lista, sem punição.' };
}

// A versão demonstrativa termina quando o jogador chega ao nível máximo.
export function todosConcluidos(estado) {
  return nivelAtual(estado.xp).nivel === 5;
}
