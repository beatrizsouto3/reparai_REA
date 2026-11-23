// Janela por cima da tela atual (usada pelo manual e pelo "Como jogar").
// Fechar a janela não muda nada no jogo: o aluno volta exatamente
// para onde estava (seção 7.3: a consulta preserva o atendimento).

import { h } from './h.js';

let aberto = null;

export function abrirModal(tituloTexto, conteudo) {
  fecharModal();
  const fechar = h('button', { class: 'btn btn-secundario', type: 'button', onClick: fecharModal }, 'Voltar ao que eu estava fazendo');
  const janela = h(
    'div',
    { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': tituloTexto },
    h('div', { class: 'modal-topo' }, h('h2', {}, tituloTexto), fechar),
    h('div', { class: 'modal-corpo' }, conteudo),
  );
  const fundo = h('div', { class: 'modal-fundo', onClick: (ev) => ev.target === fundo && fecharModal() }, janela);
  document.body.append(fundo);
  document.addEventListener('keydown', fecharComEsc);
  aberto = fundo;
  fechar.focus();
}

export function fecharModal() {
  if (!aberto) return;
  aberto.remove();
  aberto = null;
  document.removeEventListener('keydown', fecharComEsc);
}

function fecharComEsc(ev) {
  if (ev.key === 'Escape') fecharModal();
}
