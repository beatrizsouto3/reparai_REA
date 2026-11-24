// Estoque / inventário (seção 10).

import { h } from '../ui/h.js';
import { botao, iconePeca, seloCategoria, titulo } from '../ui/componentes.js';
import { COMPONENTES } from '../dados/componentes.js';
import { quantidade } from '../logica/estoque.js';

export function telaEstoque(app) {
  return h(
    'section',
    { class: 'tela-estoque cena-interna' },
    titulo('Estoque da oficina', 'Veja as peças guardadas para os próximos consertos.'),
    h(
      'div',
      { class: 'grade-cartoes lista-estoque' },
      COMPONENTES.map((c) => {
        const qtd = quantidade(app.estado, c.id);
        return h(
          'div',
          { class: `cartao item item-estoque${qtd === 0 ? ' vazio' : ''}` },
          iconePeca(c.id, 54),
          h('div', { class: 'item-estoque-dados' },
            h('strong', {}, c.nome),
            seloCategoria(c.categoria),
            h('p', { class: 'quantidade' }, qtd === 0 ? 'Sem estoque' : `${qtd} no armário`),
          ),
          botao('Ver no manual', () => app.abrirManual(c.id), { tipo: 'link' }),
        );
      }),
    ),
    h('div', { class: 'rodape-acoes estoque-acoes' }, botao('Ir para a loja', () => app.ir('loja'))),
  );
}
