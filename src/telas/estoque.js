// Objetos da fotografia levam às quantidades reais do inventário.

import { h } from '../ui/h.js';
import { botao, iconePeca, seloCategoria } from '../ui/componentes.js';
import { COMPONENTES } from '../dados/componentes.js';
import { quantidade } from '../logica/estoque.js';

const OBJETOS_NA_CENA = new Set(['monitor', 'caixas_som', 'microfone', 'teclado', 'mouse', 'ssd', 'ram', 'cpu', 'cabo_usb', 'cabo_hdmi']);

function detalhePeca(app, componente, fechar) {
  const qtd = quantidade(app.estado, componente.id);
  return [
    h('div', { class: 'estoque-ficha-topo' },
      h('span', { class: 'estoque-ficha-selo' }, 'ESTOQUE DA OFICINA'),
      h('button', { class: 'estoque-fechar', type: 'button', onClick: fechar, 'aria-label': 'Fechar detalhes da peça' }, '×'),
    ),
    h('h2', {}, componente.nome),
    componente.categoria === 'conexao' && h('img', { class: 'cabo-ficha-imagem', src: `assets/componentes/${componente.id}.webp`, alt: `Foto de ${componente.nome}` }),
    seloCategoria(componente.categoria),
    h('p', { class: `estoque-ficha-quantidade${qtd === 0 ? ' esgotado' : ''}` },
      h('strong', {}, qtd),
      h('span', {}, qtd === 1 ? 'unidade guardada' : 'unidades guardadas'),
    ),
    h('p', { class: 'estoque-ficha-funcao' }, componente.funcao),
    qtd === 0 && h('p', { class: 'estoque-ficha-aviso' }, 'Esta peça acabou. Você pode encontrá-la na loja.'),
    botao('Ver no manual', () => app.abrirManual(componente.id), { tipo: 'secundario' }),
  ].filter(Boolean);
}

export function telaEstoque(app) {
  const total = COMPONENTES.reduce((soma, componente) => soma + quantidade(app.estado, componente.id), 0);
  const ficha = h('aside', { class: 'estoque-ficha', 'aria-live': 'polite', 'aria-label': 'Detalhes da peça selecionada', hidden: true });
  const fechar = () => {
    ficha.hidden = true;
    objetos.forEach((objeto) => {
      objeto.classList.remove('selecionado');
      objeto.setAttribute('aria-pressed', 'false');
    });
  };

  const selecionar = (componente) => {
    objetos.forEach((objeto) => {
      const ativo = objeto.dataset.id === componente.id;
      objeto.classList.toggle('selecionado', ativo);
      objeto.setAttribute('aria-pressed', String(ativo));
    });
    ficha.replaceChildren(...detalhePeca(app, componente, fechar));
    ficha.hidden = false;
  };

  const objetos = COMPONENTES.filter((componente) => OBJETOS_NA_CENA.has(componente.id)).map((componente) => {
    const qtd = quantidade(app.estado, componente.id);
    const contagem = qtd === 0 ? 'Esgotado' : `${qtd} ${qtd === 1 ? 'unidade' : 'unidades'}`;
    return h('button', {
      class: `estoque-objeto estoque-${componente.id}${qtd === 0 ? ' esgotado' : ''}`,
      type: 'button',
      'data-id': componente.id,
      'aria-label': `Conferir ${componente.nome} no estoque: ${contagem.toLowerCase()}`,
      'aria-pressed': 'false',
      onClick: () => selecionar(componente),
    },
    h('span', { class: 'objeto-icone-mobile', 'aria-hidden': 'true' }, iconePeca(componente.id, 64)),
    h('span', { class: 'estoque-objeto-etiqueta', 'aria-hidden': 'true' }, componente.nome),
    h('span', { class: 'estoque-objeto-contagem', 'aria-hidden': 'true' }, contagem),
    );
  });

  const extras = COMPONENTES.filter((componente) => !OBJETOS_NA_CENA.has(componente.id));
  const viewport = h('div', { class: 'estoque-viewport' },
    h('div', { class: 'estoque-cena' },
      h('div', { class: 'estoque-objetos', 'aria-label': 'Objetos do estoque doméstico de TI' }, objetos),
    ),
  );

  if (window.matchMedia?.('(max-width: 740px)').matches) {
    window.requestAnimationFrame(() => {
      if (viewport.isConnected) viewport.scrollLeft = viewport.scrollWidth * 0.13;
    });
  }

  return h('section', { class: 'tela-estoque cena-interna' },
    viewport,
    h('header', { class: 'estoque-cabecalho' },
      h('span', { class: 'estoque-etiqueta' }, 'CANTINHO DE TRABALHO'),
      h('h1', {}, 'Estoque da oficina'),
      h('p', {}, 'Selecione uma peça para conferir o que está guardado.'),
    ),
    h('p', { class: 'estoque-dica-mobile' }, '← Deslize para olhar os lados →'),
    h('p', { class: 'estoque-total' }, `${total} ${total === 1 ? 'peça guardada' : 'peças guardadas'} no total`),
    extras.length > 0 && h('div', { class: 'estoque-extras' },
      h('strong', {}, 'Outras peças'),
      extras.map((componente) => botao(componente.nome, () => selecionar(componente), { tipo: 'secundario' })),
    ),
    h('div', { class: 'rodape-acoes estoque-acoes' }, botao('Ir para a loja', () => app.ir('loja'))),
    ficha,
  );
}
