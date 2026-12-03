import { MONTAGEM } from '../dados/montagem.js';
import { buscarComponente } from '../dados/componentes.js';
import { CATEGORIAS } from '../dados/categorias.js';
import { concederXp, concederReputacao, nivelAtual } from './progressao.js';
import { verificarConquistas } from './conquistas.js';

export function montagemDisponivel(estado) {
  return estado.tutorial.concluido && !estado.montagem.concluida && nivelAtual(estado.xp).nivel >= MONTAGEM.nivelMinimo;
}

export function aceitarMontagem(estado) {
  if (!montagemDisponivel(estado)) return { ok: false, mensagem: 'Esta missão não está disponível agora.' };
  estado.montagem.aceita = true;
  return { ok: true, mensagem: 'Você aceitou a missão da comunidade.' };
}

export function colocarPeca(estado, vagaId, componenteId) {
  const vaga = MONTAGEM.vagas.find((v) => v.id === vagaId);
  if (!vaga) throw new Error(`Vaga desconhecida: ${vagaId}`);
  if (!estado.montagem.aceita || estado.montagem.concluida) return { correto: false, mensagem: 'Esta montagem não está em andamento.' };
  if (estado.montagem.colocadas.includes(vagaId)) return { correto: true, mensagem: 'Esta parte já está completa.' };
  const peca = buscarComponente(componenteId);
  if (vaga.componente !== componenteId) {
    estado.estatisticas.tentativasErradas += 1;
    return {
      correto: false,
      mensagem: `${peca.nome}: ${peca.funcao} Aqui a biblioteca precisa de: ${vaga.pedido.toLowerCase()}. Tente outra peça.`,
    };
  }
  estado.montagem.colocadas.push(vagaId);
  return { correto: true, mensagem: `${peca.nome} é de ${CATEGORIAS[peca.categoria].nome}. ${peca.funcao}` };
}

export function montagemCompleta(estado) {
  return MONTAGEM.vagas.every((v) => estado.montagem.colocadas.includes(v.id));
}

export function concluirMontagem(estado) {
  if (!estado.montagem.aceita || estado.montagem.concluida || !montagemCompleta(estado)) return null;
  const nivelAntes = nivelAtual(estado.xp).nivel;
  estado.montagem.concluida = true;
  estado.saldo += MONTAGEM.pagamento;
  const { xp } = concederXp(estado, `${MONTAGEM.id}:concluir`, MONTAGEM.xp);
  const reputacao = concederReputacao(estado, `${MONTAGEM.id}:reputacao`, MONTAGEM.reputacao)
    + concederReputacao(estado, `${MONTAGEM.id}:missao`, MONTAGEM.reputacaoMissao);
  estado.concluidos.push(MONTAGEM.id);
  estado.estatisticas.atendimentos += 1;
  return {
    moedas: MONTAGEM.pagamento,
    xp,
    reputacao,
    subiuDeNivel: nivelAtual(estado.xp).nivel > nivelAntes,
    conquistas: verificarConquistas(estado),
  };
}
