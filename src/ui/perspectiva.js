// Contexto narrativo reutilizado nas telas vistas pelo técnico.

import { h } from './h.js';

export function perspectivaTecnico(local, narrativa, classe = '') {
  return h(
    'div',
    { class: `perspectiva-tecnico ${classe}`.trim() },
    h('span', { class: 'perspectiva-etiqueta' }, 'VISÃO DO TÉCNICO'),
    h('strong', { class: 'perspectiva-local' }, local),
    h('p', { class: 'perspectiva-narrativa' }, narrativa),
  );
}
