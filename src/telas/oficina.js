// Bancada principal: os objetos da cena levam às áreas do jogo.

import { h } from '../ui/h.js';
import { chamadosNoCelular, todosConcluidos } from '../logica/chamados.js';
import { buscarChamado } from '../dados/chamados.js';

function objeto(nome, detalhe, destino, aoClicar, destaque = false) {
  return h(
    'button',
    {
      type: 'button',
      class: `objeto-bancada objeto-${destino}${destaque ? ' objeto-destaque' : ''}`,
      onClick: aoClicar,
      'aria-label': `${nome}: ${detalhe}`,
    },
    h('span', { class: 'objeto-legenda' }, h('strong', {}, nome), h('small', {}, detalhe)),
  );
}

export function telaOficina(app) {
  const { estado } = app;
  const chamados = chamadosNoCelular(estado);
  const atendimento = estado.atendimento ? buscarChamado(estado.atendimento.chamadoId, estado) : null;
  const pecasNoEstoque = Object.values(estado.estoque).reduce((total, quantidade) => total + quantidade, 0);
  const orientacao = atendimento
    ? `O computador de ${atendimento.cliente} espera pelo conserto. Clique no computador da bancada.`
    : chamados.length
      ? `${chamados.length} ${chamados.length === 1 ? 'pedido espera' : 'pedidos esperam'} no celular. Clique nele para começar.`
      : 'Sua oficina está em dia. Explore os objetos da bancada para se preparar.';

  return h(
    'section',
    { class: 'tela-oficina bancada-principal' },
    h('div', { class: 'bancada-cena' },
      h('header', { class: 'bancada-boas-vindas' },
        h('span', { class: 'bancada-selo' }, 'SUA OFICINA'),
        h('h1', {}, 'Bancada de trabalho'),
        h('p', {}, orientacao),
      ),
      todosConcluidos(estado) && h('p', { class: 'bancada-conquista' }, '🎉 Você alcançou o nível máximo desta versão! Abra o quadro de progresso para ver suas conquistas.'),
      h('nav', { class: 'bancada-objetos', 'aria-label': 'Objetos da bancada de trabalho' },
        objeto('Progresso', `${estado.concluidos.length} consertos`, 'progresso', () => app.ir('conquistas')),
        objeto('Estoque', `${pecasNoEstoque} peças`, 'estoque', () => app.ir('estoque')),
        objeto('Loja', 'Comprar peças', 'loja', () => app.ir('loja')),
        objeto('Celular', `${chamados.length} ${chamados.length === 1 ? 'pedido' : 'pedidos'}`, 'celular', () => app.ir('celular'), !atendimento && chamados.length > 0),
        objeto('Computador', atendimento ? `Conserto de ${atendimento.cliente}` : 'Área de consertos', 'computador', () => app.ir('bancada'), !!atendimento),
        objeto('Manual', 'Consultar as peças', 'manual', () => app.abrirManual()),
      ),
      h('p', { class: 'bancada-dica' }, 'Toque em um objeto para explorar a oficina.'),
    ),
  );
}
