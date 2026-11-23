// Manual técnico (seção 7). Abre por cima de qualquer tela, sem perder nada.

import { h } from '../ui/h.js';
import { abrirModal } from '../ui/modal.js';
import { iconePeca, seloCategoria } from '../ui/componentes.js';
import { COMPONENTES, buscarComponente } from '../dados/componentes.js';
import { LISTA_CATEGORIAS, CATEGORIAS } from '../dados/categorias.js';

function verbete(componenteId) {
  const c = buscarComponente(componenteId);
  return h(
    'article',
    { class: 'verbete' },
    h('div', { class: 'verbete-topo' }, iconePeca(c.id, 80), h('div', {}, h('h3', {}, c.nome), seloCategoria(c.categoria))),
    c.sinonimos.length > 0 && h('p', { class: 'apagado' }, `Também chamado de: ${c.sinonimos.join(', ')}`),
    h('p', {}, h('strong', {}, 'Para que serve: '), c.funcao),
    h('p', {}, h('strong', {}, 'Exemplo: '), c.exemplo),
    c.atencao && h('p', { class: 'atencao' }, h('strong', {}, '⚠ Atenção: '), c.atencao),
    h('p', { class: 'apagado' }, `Família ${CATEGORIAS[c.categoria].nome}: ${CATEGORIAS[c.categoria].resumo}`),
  );
}

function familias() {
  return h(
    'div',
    {},
    h('h3', {}, 'As famílias de peças'),
    h('p', {}, 'Todo computador junta peças com funções diferentes. Escolha uma peça ao lado para saber mais.'),
    h(
      'ul',
      { class: 'lista-familias' },
      LISTA_CATEGORIAS.map((cat) => h('li', {}, seloCategoria(cat.id), ' ', cat.resumo)),
    ),
  );
}

export function abrirManual(componenteId) {
  const detalhe = h('div', { class: 'manual-detalhe' }, componenteId ? verbete(componenteId) : familias());

  const mostrar = (id) => {
    detalhe.replaceChildren(id ? verbete(id) : familias());
    indice.querySelectorAll('button').forEach((b) => b.classList.toggle('ativo', b.dataset.id === (id ?? '')));
  };

  const indice = h(
    'nav',
    { class: 'manual-indice', 'aria-label': 'Peças do manual' },
    h('button', { type: 'button', 'data-id': '', class: componenteId ? '' : 'ativo', onClick: () => mostrar(null) }, '🧭 Famílias de peças'),
    COMPONENTES.map((c) =>
      h(
        'button',
        { type: 'button', 'data-id': c.id, class: c.id === componenteId ? 'ativo' : '', onClick: () => mostrar(c.id) },
        iconePeca(c.id, 28),
        ' ',
        c.nome,
      ),
    ),
  );

  abrirModal('📖 Manual do Técnico', h('div', { class: 'manual' }, indice, detalhe));
}
