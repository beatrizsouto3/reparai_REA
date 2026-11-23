// XP, níveis e reputação (seção 12).
// Regras principais:
//   - XP é acumulado e nunca diminui; o nível é calculado a partir dele.
//   - Cada recompensa tem uma "chave" e só é concedida uma vez.
//   - O número de chamados no celular é o MENOR entre nível e reputação.

import { CONFIG } from '../dados/config.js';
import { NIVEIS, FAIXAS_REPUTACAO } from '../dados/niveis.js';

export function nivelAtual(xp) {
  return NIVEIS.filter((n) => xp >= n.xp).at(-1);
}

export function proximoNivel(xp) {
  return NIVEIS.find((n) => n.xp > xp) ?? null;
}

// Dados para a barra de progresso: quanto falta para o próximo nível.
export function progressoNivel(xp) {
  const atual = nivelAtual(xp);
  const proximo = proximoNivel(xp);
  if (!proximo) return { atual, proximo: null, porcentagem: 100, faltam: 0 };
  const porcentagem = Math.round(((xp - atual.xp) / (proximo.xp - atual.xp)) * 100);
  return { atual, proximo, porcentagem, faltam: proximo.xp - xp };
}

export function faixaReputacao(reputacao) {
  return FAIXAS_REPUTACAO.filter((f) => reputacao >= f.minimo).at(-1);
}

export function limiteChamados(estado) {
  return Math.min(nivelAtual(estado.xp).chamados, faixaReputacao(estado.reputacao).chamados);
}

export function jaRecebeu(estado, chave) {
  return estado.recompensas.includes(chave);
}

// Dá XP uma única vez por chave. Retorna quanto foi ganho e se subiu de nível.
export function concederXp(estado, chave, quantidade) {
  if (quantidade <= 0 || jaRecebeu(estado, chave)) {
    return { xp: 0, subiuDeNivel: false };
  }
  const nivelAntes = nivelAtual(estado.xp).nivel;
  estado.recompensas.push(chave);
  estado.xp += quantidade;
  const nivelDepois = nivelAtual(estado.xp).nivel;
  return { xp: quantidade, subiuDeNivel: nivelDepois > nivelAntes, nivel: nivelDepois };
}

// Dá reputação uma única vez por chave, sem passar do máximo.
export function concederReputacao(estado, chave, quantidade) {
  if (quantidade <= 0 || jaRecebeu(estado, chave)) return 0;
  estado.recompensas.push(chave);
  const antes = estado.reputacao;
  estado.reputacao = Math.min(CONFIG.reputacaoMaxima, estado.reputacao + quantidade);
  return estado.reputacao - antes;
}
