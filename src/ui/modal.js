// Janela por cima da tela atual (usada pelo manual e pelo "Como jogar").
// Fechar a janela não muda nada no jogo: o aluno volta exatamente
// para onde estava (seção 7.3: a consulta preserva o atendimento).

import { h } from './h.js';

let aberto = null;
let aoFechar = null;
let focoAnterior = null;

export function abrirModal(tituloTexto, conteudo, { classe = '', aoFechar: callback = null, textoFechar = 'Fechar e voltar', focoInicial = null } = {}) {
  fecharModal();
  focoAnterior = document.activeElement;
  const fechar = h('button', { class: 'btn btn-secundario', type: 'button', onClick: fecharModal, 'aria-label': textoFechar === '×' ? 'Fechar janela' : textoFechar }, textoFechar);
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
  (focoInicial ? janela.querySelector(focoInicial) ?? fechar : fechar).focus();
}

export function fecharModal() {
  if (!aberto) return;
  aberto.remove();
  aberto = null;
  document.removeEventListener('keydown', fecharComEsc);
  const callback = aoFechar;
  aoFechar = null;
  callback?.();
  if (focoAnterior?.isConnected) focoAnterior.focus();
  focoAnterior = null;
}

export function abrirConfirmacao({ titulo, mensagem, confirmarTexto = 'Confirmar', cancelarTexto = 'Voltar ao jogo', tipo = 'atencao', aoConfirmar }) {
  const confirmar = () => {
    fecharModal();
    aoConfirmar();
  };
  const conteudo = h('div', { class: 'confirmacao-conteudo' },
    h('span', { class: 'confirmacao-icone', 'aria-hidden': 'true' }, tipo === 'perigo' ? '🗑️' : '↩'),
    h('p', { class: 'confirmacao-mensagem' }, mensagem),
    h('div', { class: 'confirmacao-acoes' },
      h('button', { class: 'btn btn-secundario', type: 'button', onClick: fecharModal }, cancelarTexto),
      h('button', { class: `btn ${tipo === 'perigo' ? 'btn-perigo' : 'btn-primario'}`, type: 'button', onClick: confirmar }, confirmarTexto),
    ),
  );
  abrirModal(titulo, conteudo, { classe: `modal-confirmacao modal-confirmacao-${tipo}`, textoFechar: '×', focoInicial: '.confirmacao-acoes .btn-secundario' });
}

function fecharComEsc(ev) {
  if (ev.key === 'Escape') fecharModal();
  if (ev.key !== 'Tab' || !aberto) return;
  const focaveis = [...aberto.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
  if (!focaveis.length) return;
  const primeiro = focaveis[0];
  const ultimo = focaveis.at(-1);
  if (ev.shiftKey && document.activeElement === primeiro) {
    ev.preventDefault();
    ultimo.focus();
  } else if (!ev.shiftKey && document.activeElement === ultimo) {
    ev.preventDefault();
    primeiro.focus();
  }
}
