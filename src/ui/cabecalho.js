// Identidade e informações do jogo em um cabeçalho compacto compartilhado.

import { h } from './h.js';
import { somLigado, alternarSom } from './som.js';
import { nivelAtual } from '../logica/progressao.js';

export function desenharCabecalho(app) {
  const { estado } = app;
  const tutorial = !estado.tutorial.concluido;
  const naBancada = app.tela === 'oficina';

  return h(
    'div',
    { class: 'cabecalho cabecalho-jogo' },
    h('div', { class: 'linha-status', 'aria-label': 'Estado do jogo' },
      h('span', { class: 'marca' }, 'Reparaí'),
      tutorial
        ? h('span', { class: 'status-chip' }, 'Tutorial')
        : h('span', { class: 'status-chip', title: 'TechCoins: dinheiro do jogo para comprar peças' }, '🪙 ', h('strong', {}, estado.saldo)),
      !tutorial && h('span', { class: 'status-chip' }, `Nível ${nivelAtual(estado.xp).nivel}`),
      !tutorial && h('span', { class: 'status-chip', title: 'Reputação da oficina' }, `👍 ${estado.reputacao}`),
      h('button', {
        type: 'button',
        class: 'som-btn',
        'data-foco': 'som',
        'aria-pressed': String(somLigado()),
        onClick: () => {
          if (alternarSom()) app.som('acerto');
          app.desenhar();
        },
      }, somLigado() ? '🔊 Som ligado' : '🔇 Som desligado'),
    ),
    !naBancada && h('nav', { class: 'cabecalho-acoes', 'aria-label': 'Ações do jogo' },
      !tutorial && h('button', { class: 'nav-btn', type: 'button', onClick: () => app.ir('oficina') }, '↩ Bancada'),
      h('button', { class: 'nav-btn nav-manual', type: 'button', onClick: () => app.abrirManual(), 'aria-label': 'Abrir manual do técnico' },
        h('span', { class: 'livro-manual', 'aria-hidden': 'true' },
          h('span', { class: 'livro-capa' }),
          h('span', { class: 'livro-pagina livro-pagina-esquerda' }),
          h('span', { class: 'livro-pagina livro-pagina-direita' }),
        ),
        h('span', { class: 'nav-manual-texto' }, 'Manual'),
      ),
    ),
  );
}
