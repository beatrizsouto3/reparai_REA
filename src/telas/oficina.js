// Tela principal (hub) da oficina.

import { h } from '../ui/h.js';
import { titulo, falaDoBit } from '../ui/componentes.js';
import { COMPONENTES } from '../dados/componentes.js';
import { CATEGORIAS } from '../dados/categorias.js';
import { chamadosNoCelular, todosConcluidos } from '../logica/chamados.js';
import { progressoNivel, nivelAtual, faixaReputacao, limiteChamados } from '../logica/progressao.js';
import { buscarChamado } from '../dados/chamados.js';

function dicaDoDia() {
  // Muda a cada dia, passando por todas as peças.
  const dia = Math.floor(Date.now() / 86_400_000);
  const c = COMPONENTES[dia % COMPONENTES.length];
  return `${c.nome} é de ${CATEGORIAS[c.categoria].nome}: ${c.funcao}`;
}

function ponto(nome, detalhe, aoClicar, objeto) {
  return h(
    'button',
    { type: 'button', class: `ponto-oficina ponto-${objeto}`, onClick: aoClicar },
    h('strong', {}, nome),
    h('small', {}, detalhe),
  );
}

export function telaOficina(app) {
  const { estado } = app;
  const chamados = chamadosNoCelular(estado);
  const nivel = progressoNivel(estado.xp);
  const atendimento = estado.atendimento ? buscarChamado(estado.atendimento.chamadoId) : null;
  const pecasNoEstoque = Object.values(estado.estoque).reduce((total, quantidade) => total + quantidade, 0);

  return h(
    'section',
    { class: 'tela-oficina' },
    titulo('Minha oficina', 'Escolha um lugar para continuar o atendimento.'),
    todosConcluidos(estado) &&
      h('div', { class: 'cartao destaque sucesso' }, '🎉 Você atendeu todos os clientes desta versão do jogo! Veja seu progresso em 🏅 Progresso.'),
    h(
      'div',
      { class: 'vista-oficina' },
      h('span', { class: 'cena-instrucao' }, 'Toque nos objetos para explorar'),
      ponto('Estoque', `${pecasNoEstoque} peças`, () => app.ir('estoque'), 'estoque'),
      ponto('Progresso', `${estado.concluidos.length} atendidos`, () => app.ir('conquistas'), 'progresso'),
      ponto('Loja', 'Comprar peças', () => app.ir('loja'), 'loja'),
      ponto('Celular', `${chamados.length} pedidos`, () => app.ir('celular'), 'celular'),
      ponto('Bancada', atendimento ? `Atendendo ${atendimento.cliente}` : 'Iniciar reparo', () => app.ir('bancada'), 'bancada'),
      ponto('Manual', 'Consultar peças', () => app.abrirManual(), 'manual'),
    ),
    h(
      'div',
      { class: 'resumo-oficina', 'aria-label': 'Resumo da oficina' },
      h('div', { class: 'resumo-oficina-item' }, h('strong', {}, String(chamados.length)), h('span', {}, 'pedidos na fila')),
      h('div', { class: 'resumo-oficina-item' }, h('strong', {}, String(estado.concluidos.length)), h('span', {}, 'clientes atendidos')),
      h('div', { class: 'resumo-oficina-item' }, h('strong', {}, String(pecasNoEstoque)), h('span', {}, 'peças disponíveis')),
    ),
    h('details', { class: 'informacoes-oficina' },
      h('summary', {}, 'Dica e evolução da oficina'),
      h('div', { class: 'informacoes-conteudo' },
        h('h2', {}, 'Como minha oficina cresce'),
        h('ul', {},
          h('li', {}, nivel.proximo ? `Faltam ${nivel.faltam} XP para o nível ${nivel.proximo.nivel} (${nivel.proximo.titulo}).` : 'Você chegou ao nível máximo!'),
          h('li', {}, `Pedidos ao mesmo tempo no celular: ${limiteChamados(estado)} (seu nível permite ${nivelAtual(estado.xp).chamados} e sua reputação permite ${faixaReputacao(estado.reputacao).chamados}).`),
          h('li', {}, 'Cada conserto novo dá +5 de reputação: mais gente conhece a oficina!'),
        ),
        falaDoBit('Dica do dia: ', dicaDoDia()),
      ),
    ),
  );
}
