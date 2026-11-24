// Barra do topo: saldo, nível, XP, reputação e navegação.

import { h } from './h.js';
import { progressoNivel, faixaReputacao } from '../logica/progressao.js';
import { chamadosNoCelular } from '../logica/chamados.js';

function botaoNav(app, tela, icone, texto, extra) {
  const ativo = app.tela === tela;
  return h(
    'button',
    { class: `nav-btn${ativo ? ' ativo' : ''}`, type: 'button', 'aria-current': ativo ? 'page' : null, onClick: () => app.ir(tela) },
    h('span', { 'aria-hidden': 'true' }, icone),
    ` ${texto}`,
    extra,
  );
}

export function desenharCabecalho(app) {
  const { estado } = app;
  const manual = h('button', { class: 'nav-btn', type: 'button', onClick: () => app.abrirManual() }, '📖 Manual');

  // Durante o tutorial a barra fica mais simples.
  if (!estado.tutorial.concluido) {
    return h(
      'div',
      { class: 'cabecalho' },
      h('div', { class: 'marca' }, 'Reparaí', h('small', {}, ' · Tutorial')),
      h('nav', { class: 'nav', 'aria-label': 'Navegação do jogo' }, manual),
    );
  }

  const nivel = progressoNivel(estado.xp);
  const faixa = faixaReputacao(estado.reputacao);
  const qtdChamados = chamadosNoCelular(estado).length;
  const textoXp = nivel.proximo ? `${estado.xp} / ${nivel.proximo.xp} XP` : `${estado.xp} XP (nível máximo)`;

  return h(
    'div',
    { class: 'cabecalho' },
    h(
      'div',
      { class: 'linha-status' },
      h('div', { class: 'marca' }, 'Reparaí'),
      h('div', { class: 'status', title: 'TechCoins: dinheiro do jogo para comprar peças' }, '🪙 ', h('strong', {}, estado.saldo), ' TechCoins'),
      h(
        'div',
        { class: 'status status-xp', title: 'XP Técnico: mostra o quanto você aprendeu' },
        h('span', {}, '⭐ ', h('strong', {}, `Nível ${nivel.atual.nivel}`), ` · ${nivel.atual.titulo}`),
        h(
          'div',
          { class: 'barra', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': nivel.porcentagem, 'aria-label': 'Progresso para o próximo nível' },
          h('div', { class: 'barra-preenchida', style: { width: `${nivel.porcentagem}%` } }),
        ),
        h('small', {}, textoXp),
      ),
      h('div', { class: 'status', title: 'Reputação: quantas pessoas conhecem a oficina' }, '👍 ', h('strong', {}, estado.reputacao), ` · ${faixa.nome}`),
    ),
    h(
      'nav',
      { class: 'nav', 'aria-label': 'Navegação do jogo' },
      botaoNav(app, 'oficina', '🏠', 'Oficina'),
      botaoNav(app, 'celular', '📱', 'Celular', qtdChamados ? h('span', { class: 'contador' }, qtdChamados) : null),
      botaoNav(app, 'bancada', '🛠️', 'Bancada', estado.atendimento ? h('span', { class: 'contador' }, '1') : null),
      botaoNav(app, 'estoque', '📦', 'Estoque'),
      botaoNav(app, 'loja', '🛒', 'Loja'),
      botaoNav(app, 'conquistas', '🏅', 'Progresso'),
      manual,
    ),
  );
}
