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
        ? h('span', { class: 'status-chip' }, 'Primeiro conserto')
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
      h('div', { class: 'menu-jogo' },
        h('button', {
          type: 'button', class: 'menu-jogo-botao', 'aria-label': 'Abrir menu do jogo',
          'aria-expanded': String(Boolean(app.menuAberto)), 'aria-controls': 'menu-jogo-opcoes',
          onClick: () => { app.menuAberto = !app.menuAberto; app.desenhar(); },
        }, h('span', { 'aria-hidden': 'true' }, '☰')),
        app.menuAberto && h('nav', { id: 'menu-jogo-opcoes', class: 'menu-jogo-opcoes', 'aria-label': 'Menu do jogo' },
          h('button', { type: 'button', onClick: () => { app.menuAberto = false; app.ir('inicio'); } }, '⌂ Tela inicial'),
          h('button', { type: 'button', onClick: () => app.confirmar({
            titulo: 'Reiniciar o jogo?',
            mensagem: 'Todo o progresso salvo será apagado e você voltará à primeira missão.',
            confirmarTexto: 'Reiniciar jogo', cancelarTexto: 'Continuar jogando', tipo: 'perigo',
            aoConfirmar: () => { app.menuAberto = false; app.reiniciar(); },
          }) }, '↺ Reiniciar jogo'),
          h('button', { type: 'button', onClick: () => { app.menuAberto = false; app.ir('creditos'); } }, '📜 Créditos'),
        ),
      ),
    ),
    !naBancada && h('nav', { class: 'cabecalho-acoes', 'aria-label': 'Ações do jogo' },
      !tutorial && h('button', { class: 'nav-btn', type: 'button', onClick: () => app.ir('oficina') }, '↩ Bancada'),
      app.tela !== 'bancada' && h('button', { class: 'nav-btn nav-manual', type: 'button', onClick: () => app.abrirManual(), 'aria-label': 'Abrir manual do técnico' },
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
