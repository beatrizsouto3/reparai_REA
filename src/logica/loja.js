// Loja de componentes (seção 11).
// Comprar = debitar o saldo e acrescentar a peça no estoque.

import { COMPONENTES, buscarComponente } from '../dados/componentes.js';
import { CATEGORIAS } from '../dados/categorias.js';
import { adicionarPeca } from './estoque.js';
import { nivelAtual } from './progressao.js';

// Todas as peças, com a informação de estarem liberadas ou não no nível atual.
export function itensDaLoja(estado) {
  const nivel = nivelAtual(estado.xp).nivel;
  return COMPONENTES.map((c) => ({ ...c, liberado: c.nivelLoja <= nivel }));
}

export function verificarCompra(estado, componenteId) {
  const componente = buscarComponente(componenteId);
  if (componente.nivelLoja > nivelAtual(estado.xp).nivel) {
    return { ok: false, motivo: `Esta peça é liberada no nível ${componente.nivelLoja}.` };
  }
  if (estado.saldo < componente.preco) {
    const falta = componente.preco - estado.saldo;
    return { ok: false, motivo: `Faltam ${falta} TechCoins. Atenda mais clientes para juntar.` };
  }
  return { ok: true };
}

export function comprar(estado, componenteId) {
  const verificacao = verificarCompra(estado, componenteId);
  if (!verificacao.ok) return { ok: false, mensagem: verificacao.motivo };

  const componente = buscarComponente(componenteId);
  estado.saldo -= componente.preco;
  adicionarPeca(estado, componenteId);

  const categoria = CATEGORIAS[componente.categoria].nome.toLowerCase();
  return {
    ok: true,
    mensagem: `Você comprou: ${componente.nome}. É uma peça de ${categoria}.`,
  };
}
