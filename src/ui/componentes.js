// Pedaços de interface reutilizados em várias telas.

import { h } from './h.js';
import { CATEGORIAS } from '../dados/categorias.js';
import { buscarComponente } from '../dados/componentes.js';

const mensagensExibidas = new Set();

export function iconePeca(componenteId, tamanho = 56) {
  const componente = buscarComponente(componenteId);
  return h('img', {
    class: 'icone-peca',
    src: `assets/componentes/${componenteId}.svg`,
    alt: componente.nome,
    width: tamanho,
    height: tamanho,
  });
}

export function seloCategoria(categoriaId) {
  const categoria = CATEGORIAS[categoriaId];
  return h('span', { class: 'selo', style: { background: categoria.cor } }, categoria.nome);
}

export function botao(texto, aoClicar, { tipo = 'primario', desativado = false, titulo } = {}) {
  return h(
    'button',
    { class: `btn btn-${tipo}`, type: 'button', disabled: desativado, title: titulo, onClick: aoClicar },
    texto,
  );
}

// Balão do Bit, o ajudante da oficina.
export function falaDoBit(...texto) {
  const mensagem = texto.join('');
  const tela = window.reparai ? window.reparai.tela : '';
  const chaveMensagem = `${tela}\0${mensagem}`;
  const textoAnimado = h('span', { 'aria-hidden': 'true' });
  const balao = h(
    'div',
    { class: 'bit-balao' },
    h('strong', {}, 'Bit: '),
    textoAnimado,
    h('span', { class: 'texto-acessivel' }, mensagem),
  );

  if (
    mensagensExibidas.has(chaveMensagem) ||
    (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    textoAnimado.textContent = mensagem;
  } else {
    mensagensExibidas.add(chaveMensagem);
    const letras = Array.from(mensagem);
    let indice = 0;
    const digitar = () => {
      if (!textoAnimado.isConnected || indice >= letras.length) return;
      textoAnimado.textContent += letras[indice++];
      if (indice < letras.length) window.setTimeout(digitar, 15);
    };
    window.setTimeout(digitar, 15);
  }

  return h(
    'div',
    { class: 'fala-bit' },
    h('div', { class: 'bit-avatar', 'aria-hidden': 'true' }, '🤖'),
    balao,
  );
}

// Mensagem de acerto/erro. Usa ícone + texto, não só cor (acessibilidade).
export function caixaFeedback(feedback) {
  if (!feedback) return null;
  return h(
    'div',
    { class: `feedback ${feedback.correto ? 'feedback-ok' : 'feedback-erro'}`, role: 'status' },
    h('span', { class: 'feedback-icone', 'aria-hidden': 'true' }, feedback.correto ? '✔' : '💡'),
    h('span', {}, feedback.texto),
  );
}

export function avatarCliente(nome) {
  const inicial = nome.replace(/^(Seu|Dona)\s+/, '').charAt(0);
  // Cor estável a partir do nome, só para diferenciar os clientes.
  const soma = [...nome].reduce((total, letra) => total + letra.charCodeAt(0), 0);
  const cores = ['#0e7490', '#7c3aed', '#be185d', '#15803d', '#b45309', '#1d4ed8'];
  return h('div', { class: 'avatar', style: { background: cores[soma % cores.length] }, 'aria-hidden': 'true' }, inicial);
}

export function titulo(texto, subtitulo) {
  return h('div', { class: 'titulo-tela' }, h('h1', {}, texto), subtitulo && h('p', {}, subtitulo));
}
