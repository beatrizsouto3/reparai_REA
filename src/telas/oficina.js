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

function bloco(icone, nome, detalhe, aoClicar) {
  return h(
    'button',
    { type: 'button', class: 'bloco-oficina', onClick: aoClicar },
    h('span', { class: 'bloco-icone', 'aria-hidden': 'true' }, icone),
    h('strong', {}, nome),
    h('small', {}, detalhe),
  );
}

export function telaOficina(app) {
  const { estado } = app;
  const chamados = chamadosNoCelular(estado);
  const nivel = progressoNivel(estado.xp);
  const atendimento = estado.atendimento ? buscarChamado(estado.atendimento.chamadoId) : null;

  return h(
    'section',
    {},
    titulo('Sua oficina', 'Escolha para onde ir.'),
    todosConcluidos(estado) &&
      h('div', { class: 'cartao destaque sucesso' }, '🎉 Você atendeu todos os clientes desta versão do jogo! Veja seu progresso em 🏅 Progresso.'),
    h(
      'div',
      { class: 'grade-oficina' },
      bloco('📱', 'Celular', `${chamados.length} pedido(s) esperando`, () => app.ir('celular')),
      bloco('🛠️', 'Bancada', atendimento ? `Atendendo: ${atendimento.cliente}` : 'Nenhum conserto agora', () => app.ir('bancada')),
      bloco('📦', 'Estoque', 'Ver as peças do armário', () => app.ir('estoque')),
      bloco('🛒', 'Loja', 'Comprar peças novas', () => app.ir('loja')),
      bloco('📖', 'Manual', 'Consultar as peças', () => app.abrirManual()),
      bloco('🏅', 'Progresso', 'Conquistas e resumo', () => app.ir('conquistas')),
    ),
    h(
      'div',
      { class: 'cartao' },
      h('h2', {}, 'Como a oficina cresce'),
      h(
        'ul',
        {},
        h('li', {}, nivel.proximo ? `Faltam ${nivel.faltam} XP para o nível ${nivel.proximo.nivel} (${nivel.proximo.titulo}).` : 'Você chegou ao nível máximo!'),
        h(
          'li',
          {},
          `Pedidos ao mesmo tempo no celular: ${limiteChamados(estado)} `,
          `(seu nível permite ${nivelAtual(estado.xp).chamados} e sua reputação permite ${faixaReputacao(estado.reputacao).chamados}).`,
        ),
        h('li', {}, 'Cada conserto novo dá +5 de reputação: mais gente conhece a oficina!'),
      ),
    ),
    falaDoBit('Dica do dia: ', dicaDoDia()),
  );
}
