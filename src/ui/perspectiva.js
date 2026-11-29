// Contexto narrativo dirigido ao jogador em segunda pessoa.

import { h } from './h.js';

export function perspectivaTecnico(local, narrativa, classe = '') {
  return h(
    'div',
    { class: `perspectiva-tecnico ${classe}`.trim() },
    h('span', { class: 'perspectiva-etiqueta' }, 'SUA PERSPECTIVA'),
    h('strong', { class: 'perspectiva-local' }, local),
    h('p', { class: 'perspectiva-narrativa' }, narrativa),
  );
}
