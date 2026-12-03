import { h } from './h.js';
import { iconePeca, seloCategoria } from './componentes.js';
import { abrirModal } from './modal.js';
import { LISTA_CATEGORIAS } from '../dados/categorias.js';
import { COMPONENTES, buscarComponente } from '../dados/componentes.js';
import { MELHORIAS } from '../dados/melhorias.js';
import { temMelhoria } from '../logica/melhorias.js';

function abrirCartaz() {
  abrirModal('Famílias de peças', h('ul', { class: 'cartaz-lista' }, LISTA_CATEGORIAS.map((c) => h('li', {},
    seloCategoria(c.id),
    h('p', {}, c.resumo),
    h('small', {}, COMPONENTES.filter((p) => p.categoria === c.id).map((p) => p.nome).join(', ')),
  ))));
}

const DESENHOS = {
  placa: () => h('div', { class: 'decoracao decoracao-placa', role: 'img', 'aria-label': 'Placa da oficina Reparaí' }, 'Reparaí'),
  cartaz: () => h('button', { type: 'button', class: 'decoracao decoracao-cartaz', 'aria-label': 'Cartaz: rever as famílias de peças', onClick: abrirCartaz },
    h('strong', {}, 'Famílias'),
    LISTA_CATEGORIAS.map((c) => h('span', { style: { background: c.cor } }, c.nome)),
  ),
  prateleira: (app) => h('div', { class: 'decoracao decoracao-prateleira' }, MELHORIAS.find((m) => m.id === 'prateleira').pecas.map((id) => h('button', {
    type: 'button',
    'aria-label': `Prateleira: abrir ${buscarComponente(id).nome} no manual`,
    onClick: () => app.abrirManual(id),
  }, iconePeca(id, 40)))),
  luzes: () => h('div', { class: 'decoracao decoracao-luzes', 'aria-hidden': 'true' }, Array.from({ length: 14 }, () => h('span', {}))),
};

export function decoracoesDaOficina(app) {
  return MELHORIAS.filter((m) => temMelhoria(app.estado, m.id)).map((m) => DESENHOS[m.id](app));
}
