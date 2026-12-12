// Loja em cena: os produtos da fotografia são áreas clicáveis, como no estoque.

import { h } from '../ui/h.js';
import { botao, caixaFeedback, iconePeca, seloCategoria } from '../ui/componentes.js';
import { itensDaLoja, verificarCompra, comprar } from '../logica/loja.js';
import { quantidade } from '../logica/estoque.js';

function detalheProduto(app, item) {
  const verificacao = verificarCompra(app.estado, item.id);
  const confirmando = app.ui.confirmando === item.id;
  const fechar = () => {
    app.ui.produtoLoja = null;
    app.ui.confirmando = null;
    app.desenhar();
  };

  let acao;
  if (!item.liberado) {
    acao = h('p', { class: 'estoque-ficha-aviso' }, `Esta peça é liberada no nível ${item.nivelLoja}.`);
  } else if (confirmando) {
    acao = h('div', { class: 'linha-botoes loja-confirmacao' },
      botao('Confirmar compra', () => {
        const resultado = comprar(app.estado, item.id);
        app.som(resultado.ok ? 'compra' : 'erro');
        app.ui.confirmando = null;
        app.ui.feedback = { correto: resultado.ok, texto: resultado.mensagem };
        app.atualizar();
      }, { tipo: 'sucesso' }),
      botao('Cancelar', () => {
        app.ui.confirmando = null;
        app.desenhar();
      }, { tipo: 'secundario' }),
    );
  } else {
    acao = [
      botao(`Comprar por ${item.preco} TechCoins`, () => {
        app.ui.confirmando = item.id;
        app.ui.feedback = null;
        app.desenhar();
      }, { desativado: !verificacao.ok }),
      !verificacao.ok && h('p', { class: 'estoque-ficha-aviso' }, verificacao.motivo),
    ];
  }

  return [
    h('div', { class: 'estoque-ficha-topo' },
      h('span', { class: 'estoque-ficha-selo' }, 'LOJA DE PEÇAS'),
      h('button', { class: 'estoque-fechar', type: 'button', onClick: fechar, 'aria-label': 'Fechar detalhes do produto' }, '×'),
    ),
    h('h2', {}, item.nome),
    item.categoria === 'conexao' && h('img', { class: 'cabo-ficha-imagem', src: `assets/componentes/${item.id}.webp`, alt: `Foto de ${item.nome}` }),
    seloCategoria(item.categoria),
    h('p', { class: 'estoque-ficha-funcao' }, item.funcao),
    h('p', { class: 'loja-ficha-preco' },
      h('span', {}, 'PREÇO'),
      h('strong', {}, `🪙 ${item.preco} TechCoins`),
    ),
    h('p', { class: 'loja-ficha-estoque' }, `Você já tem ${quantidade(app.estado, item.id)} ${quantidade(app.estado, item.id) === 1 ? 'unidade' : 'unidades'} no estoque.`),
    confirmando && h('p', { class: 'estoque-ficha-aviso' }, `Confirmar a compra de ${item.nome} por ${item.preco} TechCoins?`),
    acao,
    botao('Ver no manual', () => app.abrirManual(item.id), { tipo: 'secundario' }),
  ].filter(Boolean);
}

export function telaLoja(app) {
  const itens = itensDaLoja(app.estado);
  const selecionado = itens.find((item) => item.id === app.ui.produtoLoja);
  const viewport = h('div', { class: 'loja-viewport' },
    h('div', { class: 'loja-cena' },
      h('div', { class: 'loja-produtos', 'aria-label': 'Produtos na loja de TI' },
        itens.map((item) => h('button', {
          class: `estoque-objeto loja-produto loja-${item.id}${selecionado?.id === item.id ? ' selecionado' : ''}`,
          type: 'button',
          'aria-label': `Ver ${item.nome} na loja, ${item.preco} TechCoins${item.liberado ? '' : `, liberada no nível ${item.nivelLoja}`}`,
          'aria-pressed': String(selecionado?.id === item.id),
          onClick: () => {
            app.ui.produtoLoja = item.id;
            app.ui.confirmando = null;
            app.ui.feedback = null;
            app.ui.lojaScroll = viewport.scrollLeft;
            app.desenhar();
          },
        },
        h('span', { class: 'objeto-icone-mobile', 'aria-hidden': 'true' }, iconePeca(item.id, 64)),
        h('span', { class: 'estoque-objeto-etiqueta', 'aria-hidden': 'true' }, item.nome),
        h('span', { class: 'loja-produto-preco', 'aria-hidden': 'true' }, item.liberado ? `🪙 ${item.preco}` : `🔒 Nível ${item.nivelLoja}`),
        )),
      ),
    ),
  );

  window.requestAnimationFrame(() => {
    if (viewport.isConnected) viewport.scrollLeft = app.ui.lojaScroll ?? (window.matchMedia?.('(max-width: 740px)').matches ? viewport.scrollWidth * 0.13 : 0);
  });

  return h('section', { class: 'tela-loja cena-interna' },
    viewport,
    h('header', { class: 'estoque-cabecalho loja-cabecalho' },
      h('span', { class: 'estoque-etiqueta' }, 'PEÇAS PARA SUA OFICINA'),
      h('h1', {}, 'Loja de TI'),
      h('p', {}, 'Selecione um produto para ver detalhes e comprar.'),
    ),
    h('div', { class: 'loja-saldo' }, h('small', {}, 'SEU SALDO'), h('strong', {}, `🪙 ${app.estado.saldo} TechCoins`)),
    h('p', { class: 'estoque-dica-mobile loja-dica-mobile' }, '← Deslize para olhar os lados →'),
    h('p', { class: 'loja-aviso' }, 'As moedas e os preços fazem parte do jogo.'),
    app.ui.feedback && h('div', { class: 'loja-feedback' }, caixaFeedback(app.ui.feedback)),
    h('aside', { class: 'estoque-ficha loja-ficha', 'aria-live': 'polite', 'aria-label': 'Detalhes do produto selecionado', hidden: !selecionado },
      selecionado && detalheProduto(app, selecionado),
    ),
  );
}
