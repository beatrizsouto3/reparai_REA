import { h } from './h.js';
import { abrirModal } from './modal.js';

const CHAVE = 'reparai-acessibilidade';
const PADRAO = { texto: 'normal', contraste: false, movimento: false };

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    return {
      texto: ['normal', 'grande', 'maior'].includes(salvo?.texto) ? salvo.texto : PADRAO.texto,
      contraste: salvo?.contraste === true,
      movimento: salvo?.movimento === true,
    };
  } catch {
    return { ...PADRAO };
  }
}

const preferencias = carregar();

function aplicar() {
  const raiz = document.documentElement;
  raiz.dataset.tamanhoTexto = preferencias.texto;
  raiz.classList.toggle('alto-contraste', preferencias.contraste);
  raiz.classList.toggle('sem-animacoes', preferencias.movimento);
  try {
    localStorage.setItem(CHAVE, JSON.stringify(preferencias));
  } catch {
    // As opções funcionam nesta sessão mesmo sem armazenamento local.
  }
}

function abrirOpcoes() {
  const tamanhos = [
    ['normal', 'Padrão'],
    ['grande', 'Grande'],
    ['maior', 'Muito grande'],
  ];
  const conteudo = h('div', { class: 'opcoes-acessibilidade' },
    h('p', {}, 'Ajuste a leitura do jogo. As escolhas ficam salvas neste navegador.'),
    h('fieldset', {},
      h('legend', {}, 'Tamanho do texto'),
      tamanhos.map(([valor, rotulo]) => h('label', { class: 'opcao-acessibilidade' },
        h('input', {
          type: 'radio', name: 'tamanho-texto', value: valor,
          checked: preferencias.texto === valor,
          onChange: () => { preferencias.texto = valor; aplicar(); },
        }), rotulo,
      )),
    ),
    h('label', { class: 'opcao-acessibilidade' },
      h('input', { type: 'checkbox', checked: preferencias.contraste,
        onChange: (ev) => { preferencias.contraste = ev.target.checked; aplicar(); } }),
      'Alto contraste',
    ),
    h('label', { class: 'opcao-acessibilidade' },
      h('input', { type: 'checkbox', checked: preferencias.movimento,
        onChange: (ev) => { preferencias.movimento = ev.target.checked; aplicar(); } }),
      'Reduzir animações',
    ),
  );
  abrirModal('Acessibilidade', conteudo, { classe: 'modal-acessibilidade' });
}

export function iniciarAcessibilidade() {
  aplicar();
  document.body.append(h('button', {
    class: 'abrir-acessibilidade', type: 'button',
    'aria-label': 'Abrir opções de acessibilidade', onClick: abrirOpcoes,
  }, h('span', { 'aria-hidden': 'true' }, 'Aa'), h('span', { class: 'abrir-acessibilidade-texto' }, ' Acessibilidade')));
}
