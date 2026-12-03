// Celular: lista de chamados para aceitar ou adiar (seção 8).

import { h } from '../ui/h.js';
import { botao, avatarCliente } from '../ui/componentes.js';
import { ORIGENS, buscarChamado } from '../dados/chamados.js';
import { MONTAGEM } from '../dados/montagem.js';
import { montagemDisponivel, aceitarMontagem } from '../logica/montagem.js';
import { ehCasoDificil } from '../logica/geracao.js';
import { chamadosNoCelular, aceitarChamado, adiarChamado, ehViavel } from '../logica/chamados.js';

function cartaoChamado(app, chamado) {
  const { estado } = app;
  const viavel = ehViavel(estado, chamado);

  return h(
    'article',
    { class: 'chamado' },
    h(
      'div',
      { class: 'chamado-cliente' },
      avatarCliente(chamado.cliente),
      h('div', {}, h('strong', {}, chamado.cliente), h('small', {}, ORIGENS[chamado.origem]), ehCasoDificil(chamado) && h('small', { class: 'chamado-dificil' }, '🔎 Caso difícil')),
      h('span', { class: 'chamado-pagamento' }, `🪙 ${chamado.pagamento}`),
    ),
    h('p', { class: 'balao' }, chamado.mensagem),
    chamado.repetivel && h('p', { class: 'apagado pequeno' }, 'Pedido rápido: pode aparecer de novo e não dá XP.'),
    h(
      'p',
      { class: viavel ? 'ok pequeno' : 'alerta pequeno' },
      viavel
        ? '✔ A oficina tem o que precisa para este pedido.'
        : '⚠ Falta a peça no estoque. Veja o manual e passe na loja.',
    ),
    h(
      'div',
      { class: 'chamado-acoes' },
      botao('✔ Aceitar', () => {
        const r = aceitarChamado(estado, chamado.id);
        if (!r.ok) {
          app.avisar({ ...r, titulo: 'Atenção' });
          return;
        }
        app.ir('bancada');
        app.atualizar();
      }, { tipo: 'sucesso', desativado: !viavel || Boolean(estado.atendimento) }),
      !chamado.repetivel &&
        botao('⏸ Adiar', () => {
          app.avisar({ ...adiarChamado(estado, chamado.id), titulo: 'Pedido adiado' });
          app.atualizar();
        }, { tipo: 'secundario' }),
    ),
  );
}

function cartaoMontagem(app) {
  const { estado } = app;
  return h('article', { class: 'chamado' },
    h('div', { class: 'chamado-cliente' },
      h('div', { class: 'avatar avatar-simbolo', 'aria-hidden': 'true' }, '📚'),
      h('div', {}, h('strong', {}, MONTAGEM.cliente), h('small', {}, MONTAGEM.origem)),
      h('span', { class: 'chamado-pagamento' }, `🪙 ${MONTAGEM.pagamento}`),
    ),
    h('p', { class: 'balao' }, MONTAGEM.mensagem),
    h('p', { class: 'ok pequeno' }, '⭐ A biblioteca já tem as peças.'),
    h('div', { class: 'chamado-acoes' },
      botao(estado.montagem.aceita ? '▶ Continuar montagem' : '✔ Aceitar missão', () => {
        const r = aceitarMontagem(estado);
        if (!r.ok) {
          app.avisar({ ...r, titulo: 'Atenção' });
          return;
        }
        app.ir('montagem');
        app.atualizar();
      }, { tipo: 'sucesso' }),
    ),
  );
}

export function telaCelular(app) {
  const { estado } = app;
  const chamados = chamadosNoCelular(estado);
  const emAtendimento = estado.atendimento ? buscarChamado(estado.atendimento.chamadoId, estado) : null;
  const missao = montagemDisponivel(estado) ? { id: MONTAGEM.id, cliente: `⭐ ${MONTAGEM.cliente}` } : null;
  const conversas = [missao, ...chamados].filter(Boolean);
  const selecionado = conversas.find((c) => c.id === app.ui.chamadoSelecionado) ?? conversas[0];

  return h(
    'section',
    { class: 'tela-celular cena-interna' },
    h('div', { class: 'celular-maos' },
      h('div', { class: 'celular' },
      h('div', { class: 'celular-status', 'aria-hidden': 'true' }, new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(new Date()), h('span', {}, '●●●  ▰')),
      h('div', { class: 'celular-topo' },
        h('strong', {}, 'Pedidos da oficina'),
        h('small', {}, `${conversas.length} ${conversas.length === 1 ? 'conversa' : 'conversas'}`),
      ),
      conversas.length > 1 && h('div', { class: 'conversas-abas', 'aria-label': 'Escolher conversa' },
        conversas.map((c) => h('button', {
          type: 'button',
          class: `conversa-aba${c.id === selecionado.id ? ' ativa' : ''}`,
          'aria-pressed': c.id === selecionado.id,
          onClick: () => { app.ui.chamadoSelecionado = c.id; app.desenhar(); },
        }, c.cliente)),
      ),
      emAtendimento &&
        h(
          'div',
          { class: 'cartao destaque celular-atendimento' },
          `🛠️ Você está atendendo ${emAtendimento.cliente}. `,
          botao('Ir para a bancada', () => app.ir('bancada')),
        ),
      h('div', { class: 'celular-conversa' },
        selecionado
          ? selecionado === missao ? cartaoMontagem(app) : cartaoChamado(app, selecionado)
          : h('p', { class: 'apagado' }, 'Nenhum pedido novo agora. Veja seu progresso ou volte à oficina.'),
      ),
      h('div', { class: 'celular-rodape' }, selecionado ? 'Leia o pedido e escolha o que fazer.' : 'Nenhum pedido esperando.'),
      ),
    ),
  );
}
