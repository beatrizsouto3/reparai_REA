// Loja de componentes (seção 11): escolher, ver a função, confirmar e comprar.

import { h } from '../ui/h.js';
import { botao, iconePeca, seloCategoria, titulo, caixaFeedback } from '../ui/componentes.js';
import { itensDaLoja, verificarCompra, comprar } from '../logica/loja.js';
import { quantidade } from '../logica/estoque.js';

function cartaoItem(app, item) {
  const { estado } = app;
  const confirmando = app.ui.confirmando === item.id;
  const verificacao = verificarCompra(estado, item.id);

  let acoes;
  if (!item.liberado) {
    acoes = h('p', { class: 'apagado pequeno' }, `🔒 Liberada no nível ${item.nivelLoja}`);
  } else if (confirmando) {
    acoes = h(
      'div',
      { class: 'linha-botoes' },
      botao('✔ Confirmar', () => {
        const r = comprar(estado, item.id);
        app.ui.confirmando = null;
        app.ui.feedback = { correto: r.ok, texto: r.mensagem };
        app.atualizar();
      }, { tipo: 'sucesso' }),
      botao('Não', () => {
        app.ui.confirmando = null;
        app.desenhar();
      }, { tipo: 'secundario' }),
    );
  } else {
    acoes = [
      botao('Comprar', () => {
        app.ui.confirmando = item.id;
        app.ui.feedback = null;
        app.desenhar();
      }, { desativado: !verificacao.ok }),
      !verificacao.ok && h('p', { class: 'apagado pequeno' }, verificacao.motivo),
    ];
  }

  return h(
    'div',
    { class: `cartao item item-loja${item.liberado ? '' : ' vazio'}` },
    iconePeca(item.id, 64),
    h('strong', {}, item.nome),
    seloCategoria(item.categoria),
    h('p', { class: 'pequeno' }, item.funcao),
    h('p', { class: 'preco' }, `🪙 ${item.preco} TechCoins`),
    h('p', { class: 'apagado pequeno' }, `Você tem: ${quantidade(estado, item.id)}`),
    acoes,
    botao('📖 Manual', () => app.abrirManual(item.id), { tipo: 'link' }),
  );
}

export function telaLoja(app) {
  return h(
    'section',
    { class: 'tela-loja cena-interna' },
    h('div', { class: 'loja-app' },
      h('div', { class: 'loja-cabecalho' },
        titulo('Loja de peças', 'Escolha a peça de que sua oficina precisa.'),
        h('div', { class: 'loja-saldo' }, h('small', {}, 'SEU SALDO'), h('strong', {}, `🪙 ${app.estado.saldo} TechCoins`)),
      ),
      caixaFeedback(app.ui.feedback),
      h('div', { class: 'grade-cartoes vitrine-loja' }, itensDaLoja(app.estado).map((item) => cartaoItem(app, item))),
      h('p', { class: 'loja-aviso' }, 'As moedas e os preços fazem parte do jogo.'),
    ),
  );
}
