import { MELHORIAS } from '../dados/melhorias.js';
import { nivelAtual } from './progressao.js';

export function temMelhoria(estado, id) {
  return estado.melhorias.includes(id);
}

export function verificarMelhoria(estado, id) {
  const melhoria = MELHORIAS.find((m) => m.id === id);
  if (!melhoria) throw new Error(`Melhoria desconhecida: ${id}`);
  if (temMelhoria(estado, id)) return { ok: false, motivo: 'Você já tem esta melhoria.' };
  if (nivelAtual(estado.xp).nivel < melhoria.nivel) return { ok: false, motivo: `Liberada no nível ${melhoria.nivel}.` };
  if (estado.saldo < melhoria.preco) return { ok: false, motivo: `Faltam ${melhoria.preco - estado.saldo} TechCoins.` };
  return { ok: true };
}

export function comprarMelhoria(estado, id) {
  const verificacao = verificarMelhoria(estado, id);
  if (!verificacao.ok) return { ok: false, mensagem: verificacao.motivo };
  const melhoria = MELHORIAS.find((m) => m.id === id);
  estado.saldo -= melhoria.preco;
  estado.melhorias.push(id);
  return { ok: true, mensagem: `${melhoria.nome} agora faz parte da sua oficina.` };
}
