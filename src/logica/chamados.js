// Celular: quais chamados aparecem, aceitar e adiar (seções 8 e 12.5).
//
// Regras:
//   - Só aparecem chamados do nível do jogador que ainda não foram concluídos.
//   - A quantidade respeita o limite (menor valor entre nível e reputação).
//   - Chamados adiados vão para o fim da fila.
//   - No MVP só dá para aceitar se a peça necessária estiver no estoque.
//   - Se nenhum chamado for possível, aparece um chamado de recuperação,
//     para o aluno nunca ficar travado sem dinheiro ou sem peça.

import { CHAMADOS, buscarChamado } from '../dados/chamados.js';
import { temPeca } from './estoque.js';
import { nivelAtual, limiteChamados } from './progressao.js';
import { novoAtendimento } from './atendimento.js';

export function ehViavel(estado, chamado) {
  if (chamado.acao === 'ajustar') return true;
  return temPeca(estado, chamado.componente);
}

function posicaoNaFila(estado, chamado) {
  const indiceAdiado = estado.adiados.indexOf(chamado.id);
  // Não adiados mantêm a ordem do catálogo; adiados vão para o final.
  return indiceAdiado === -1 ? CHAMADOS.indexOf(chamado) : CHAMADOS.length + indiceAdiado;
}

export function chamadosNoCelular(estado) {
  const nivel = nivelAtual(estado.xp).nivel;
  const emAtendimento = estado.atendimento?.chamadoId;

  const candidatos = CHAMADOS.filter(
    (c) =>
      !c.tutorial &&
      !c.repetivel &&
      c.nivelMinimo <= nivel &&
      c.id !== emAtendimento &&
      !estado.concluidos.includes(c.id),
  ).sort((a, b) => posicaoNaFila(estado, a) - posicaoNaFila(estado, b));

  const lista = candidatos.slice(0, limiteChamados(estado));

  // Salvaguarda contra travamento (seção 11.3 e 12.8).
  if (!lista.some((c) => ehViavel(estado, c))) {
    const recuperacao = CHAMADOS.filter((c) => c.repetivel && c.id !== emAtendimento && c.nivelMinimo <= nivel);
    lista.push(...recuperacao);
  }
  return lista;
}

export function aceitarChamado(estado, chamadoId) {
  if (estado.atendimento) {
    return { ok: false, mensagem: 'Termine (ou cancele) o atendimento que está na bancada primeiro.' };
  }
  const chamado = buscarChamado(chamadoId);
  const visivel = chamado.tutorial || chamadosNoCelular(estado).some((c) => c.id === chamadoId);
  if (!visivel) return { ok: false, mensagem: 'Este chamado não está disponível agora.' };
  if (!chamado.tutorial && !ehViavel(estado, chamado)) {
    return {
      ok: false,
      mensagem: 'Falta peça no estoque para este pedido. Adie e passe na loja, ou escolha outro chamado.',
    };
  }
  estado.adiados = estado.adiados.filter((id) => id !== chamadoId);
  estado.atendimento = novoAtendimento(chamadoId);
  return { ok: true, mensagem: `Você aceitou o pedido de ${chamado.cliente}. Vamos para a bancada!` };
}

export function adiarChamado(estado, chamadoId) {
  estado.adiados = estado.adiados.filter((id) => id !== chamadoId);
  estado.adiados.push(chamadoId);
  return { ok: true, mensagem: 'Pedido adiado. Ele volta para o fim da lista, sem punição.' };
}

// True quando todos os chamados "de verdade" desta versão foram feitos.
export function todosConcluidos(estado) {
  return CHAMADOS.filter((c) => !c.tutorial && !c.repetivel).every((c) => estado.concluidos.includes(c.id));
}
