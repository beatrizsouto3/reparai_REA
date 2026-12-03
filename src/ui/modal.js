// Janela por cima da tela atual (usada pelo manual e pelo "Como jogar").
// Fechar a janela não muda nada no jogo: o aluno volta exatamente
// para onde estava (seção 7.3: a consulta preserva o atendimento).

import { h } from './h.js';

let aberto = null;
let aoFechar = null;

export function abrirModal(tituloTexto, conteudo, { classe = '', aoFechar: callback = null } = {}) {
  fecharModal();
  const fechar = h('button', { class: 'btn btn-secundario', type: 'button', onClick: fecharModal }, 'Fechar e voltar');
  const janela = h(
    'div',
    { class: `modal${classe ? ` ${classe}` : ''}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': tituloTexto },
    h('div', { class: 'modal-topo' }, h('h2', {}, tituloTexto), fechar),
    h('div', { class: 'modal-corpo' }, conteudo),
  );
  const fundo = h('div', { class: 'modal-fundo', onClick: (ev) => ev.target === fundo && fecharModal() }, janela);
  document.body.append(fundo);
  document.addEventListener('keydown', fecharComEsc);
  aberto = fundo;
  aoFechar = callback;
  fechar.focus();
}

export function fecharModal() {
  if (!aberto) return;
  aberto.remove();
  aberto = null;
  document.removeEventListener('keydown', fecharComEsc);
  const callback = aoFechar;
  aoFechar = null;
  callback?.();
}

function fecharComEsc(ev) {
  if (ev.key === 'Escape') fecharModal();
}
