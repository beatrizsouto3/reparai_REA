// Tela principal (hub) da oficina.

import { h } from '../ui/h.js';
import { botao, falaDoBit } from '../ui/componentes.js';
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

function ponto(icone, nome, detalhe, aoClicar, objeto, destaque = false) {
  return h(
    'button',
    { type: 'button', class: `destino-oficina destino-${objeto}${destaque ? ' destino-destaque' : ''}`, onClick: aoClicar },
    h('span', { class: 'destino-icone', 'aria-hidden': 'true' }, icone),
    h('span', { class: 'destino-texto' }, h('strong', {}, nome), h('small', {}, detalhe)),
    h('span', { class: 'destino-seta', 'aria-hidden': 'true' }, '→'),
  );
}

export function telaOficina(app) {
  const { estado } = app;
  const chamados = chamadosNoCelular(estado);
  const nivel = progressoNivel(estado.xp);
  const atendimento = estado.atendimento ? buscarChamado(estado.atendimento.chamadoId, estado) : null;
  const pecasNoEstoque = Object.values(estado.estoque).reduce((total, quantidade) => total + quantidade, 0);
  const proximaTela = atendimento ? 'bancada' : chamados.length ? 'celular' : 'loja';
  const proximaAcao = atendimento ? `Continuar o conserto de ${atendimento.cliente}` : chamados.length ? 'Escolher um pedido no celular' : 'Visitar a loja de peças';
  const chamada = atendimento
    ? `O computador de ${atendimento.cliente} está esperando na bancada. Vamos terminar a missão?`
    : chamados.length
      ? `Há ${chamados.length} ${chamados.length === 1 ? 'pedido novo' : 'pedidos novos'} no celular. Escolha um para investigar!`
      : 'Sua oficina está em dia! Explore a loja e prepare as peças para o próximo cliente.';

  return h(
    'section',
    { class: 'tela-oficina' },
    h('header', { class: 'oficina-cabecalho' },
      h('span', { class: 'oficina-selo' }, '🏠 SEU QUARTEL GENERAL'),
      h('h1', {}, 'Minha oficina'),
      h('p', {}, 'Cada cliente traz um novo mistério para resolver.'),
    ),
    todosConcluidos(estado) &&
      h('div', { class: 'cartao destaque sucesso' }, '🎉 Você alcançou o nível máximo desta versão do jogo! Veja seu progresso em 🏅 Progresso.'),
    h('div', { class: 'oficina-hero' },
      h('div', { class: 'oficina-missao' },
        h('span', { class: 'missao-etiqueta' }, '⭐ PRÓXIMA MISSÃO'),
        h('h2', {}, atendimento ? 'Hora do conserto!' : chamados.length ? 'O celular tocou!' : 'Prepare sua oficina!'),
        h('p', {}, chamada),
        botao(`${proximaAcao} →`, () => app.ir(proximaTela), { tipo: 'sucesso' }),
      ),
    ),
    h('div', { class: 'oficina-numeros', 'aria-label': 'Resumo da oficina' },
      h('div', {}, h('span', { 'aria-hidden': 'true' }, '📱'), h('strong', {}, String(chamados.length)), h('small', {}, 'pedidos')), 
      h('div', {}, h('span', { 'aria-hidden': 'true' }, '🏅'), h('strong', {}, String(estado.concluidos.length)), h('small', {}, 'consertos')),
      h('div', {}, h('span', { 'aria-hidden': 'true' }, '📦'), h('strong', {}, String(pecasNoEstoque)), h('small', {}, 'peças')),
    ),
    h('h2', { class: 'oficina-secao-titulo' }, 'Explore a oficina'),
    h('div', { class: 'oficina-destinos' },
      ponto('📱', 'Celular', `${chamados.length} ${chamados.length === 1 ? 'pedido' : 'pedidos'} para ver`, () => app.ir('celular'), 'celular', !atendimento),
      ponto('🛠️', 'Bancada', atendimento ? `Conserto de ${atendimento.cliente}` : 'Investigar e consertar', () => app.ir('bancada'), 'bancada', !!atendimento),
      ponto('📦', 'Estoque', `${pecasNoEstoque} peças disponíveis`, () => app.ir('estoque'), 'estoque'),
      ponto('🛒', 'Loja', 'Comprar peças novas', () => app.ir('loja'), 'loja'),
      ponto('📖', 'Manual', 'Aprender sobre as peças', () => app.abrirManual(), 'manual'),
      ponto('🏅', 'Conquistas', `${estado.concluidos.length} clientes ajudados`, () => app.ir('conquistas'), 'progresso'),
    ),
    h('details', { class: 'oficina-ajuda' },
      h('summary', {}, '💡 Dica do Bit e evolução da oficina'),
      h('div', { class: 'informacoes-conteudo' },
        h('h2', {}, 'Como minha oficina cresce?'),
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
