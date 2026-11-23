// Estoque / inventário (seção 10).

import { h } from '../ui/h.js';
import { botao, iconePeca, seloCategoria, titulo } from '../ui/componentes.js';
import { COMPONENTES } from '../dados/componentes.js';
import { quantidade } from '../logica/estoque.js';

export function telaEstoque(app) {
  return h(
    'section',
    {},
    titulo('📦 Estoque da oficina', 'As peças que você tem no armário. Uma peça só sai daqui quando o conserto dá certo.'),
    h(
      'div',
      { class: 'grade-cartoes' },
      COMPONENTES.map((c) => {
        const qtd = quantidade(app.estado, c.id);
        return h(
          'div',
          { class: `cartao item${qtd === 0 ? ' vazio' : ''}` },
          iconePeca(c.id, 64),
          h('strong', {}, c.nome),
          seloCategoria(c.categoria),
          h('p', { class: 'quantidade' }, qtd === 0 ? 'Sem estoque' : `${qtd} no armário`),
          botao('📖 Ver no manual', () => app.abrirManual(c.id), { tipo: 'link' }),
        );
      }),
    ),
    h('div', { class: 'rodape-acoes' }, botao('🛒 Ir para a loja', () => app.ir('loja'))),
  );
}
