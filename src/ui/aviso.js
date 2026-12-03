// Mensagem breve da oficina, exibida dentro da interface do jogo.

import { h } from './h.js';

let temporizador = null;

export function mostrarAviso(entrada) {
  const dados = typeof entrada === 'string' ? { mensagem: entrada } : entrada;
  const tipo = dados.ok === false ? 'erro' : dados.ok === true ? 'sucesso' : 'info';
  const titulo = dados.titulo ?? (tipo === 'erro' ? 'Atenção' : tipo === 'sucesso' ? 'Pronto!' : 'Aviso da oficina');
  const caixa = document.getElementById('aviso');
  const fechar = () => {
    caixa.classList.remove('visivel');
    clearTimeout(temporizador);
  };

  caixa.className = `aviso aviso-${tipo}`;
  caixa.replaceChildren(
    h('span', { class: 'aviso-icone', 'aria-hidden': 'true' }, tipo === 'erro' ? '!' : tipo === 'sucesso' ? '✓' : 'i'),
    h('span', { class: 'aviso-conteudo' }, h('strong', {}, titulo), h('span', {}, dados.mensagem)),
    h('button', { class: 'aviso-fechar', type: 'button', onClick: fechar, 'aria-label': 'Fechar aviso' }, '×'),
  );
  window.requestAnimationFrame(() => caixa.classList.add('visivel'));
  clearTimeout(temporizador);
  temporizador = window.setTimeout(fechar, 5000);
}
