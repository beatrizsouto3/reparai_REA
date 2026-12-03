// Tutorial obrigatório (seção 6), em três módulos:
//   A — Conhecer as peças (clicar em cada uma)
//   B — Quem faz o quê? (classificar cada peça na família)
//   C — Primeiro atendimento guiado (abre a bancada com um cliente gerado)

import { h } from '../ui/h.js';
import { botao, iconePeca, seloCategoria, falaDoBit, caixaFeedback, avatarCliente, titulo } from '../ui/componentes.js';
import { COMPONENTES, buscarComponente } from '../dados/componentes.js';
import { LISTA_CATEGORIAS } from '../dados/categorias.js';
import { ORIGENS } from '../dados/chamados.js';
import { marcarVisto, moduloAConcluido, classificar, revisarClassificacao, moduloBConcluido } from '../logica/tutorial.js';
import { aceitarChamado, garantirChamadoTutorial } from '../logica/chamados.js';

const NA_MESA = ['monitor', 'teclado', 'mouse', 'caixas_som', 'microfone'];
const NO_GABINETE = ['cpu', 'ram', 'ssd'];
const CABOS = ['cabo_usb', 'cabo_hdmi'];

function irParaEtapa(app, etapa) {
  app.estado.tutorial.etapa = etapa;
  app.ir('tutorial');
  app.atualizar();
}

function etapas(atual) {
  const nomes = { A: '1. Conhecer as peças', B: '2. Quem faz o quê?', C: '3. Primeiro cliente' };
  return h(
    'ol',
    { class: 'etapas' },
    Object.entries(nomes).map(([id, nome]) => h('li', { class: id === atual ? 'atual' : id < atual ? 'feita' : '' }, nome)),
  );
}

// ---------- Módulo A ----------
function moduloA(app) {
  const { estado } = app;
  const selecionada = app.ui.pecaSelecionada;

  const cartao = (id) => {
    const visto = estado.tutorial.vistos.includes(id);
    return h(
      'button',
      {
        type: 'button',
        class: `cartao-peca${selecionada === id ? ' selecionado' : ''}`,
        'data-foco': `peca-${id}`,
        onClick: () => {
          marcarVisto(estado, id);
          app.ui.pecaSelecionada = id;
          app.atualizar();
        },
      },
      iconePeca(id),
      h('span', {}, visto ? buscarComponente(id).nome : '???'),
      visto && h('span', { class: 'visto', 'aria-label': 'já vista' }, '✔'),
    );
  };

  const info = selecionada
    ? (() => {
        const c = buscarComponente(selecionada);
        return h('div', { class: 'cartao destaque tutorial-explicacao', role: 'status' }, h('h3', {}, c.nome, ' ', seloCategoria(c.categoria)), h('p', {}, c.funcao));
      })()
    : h('div', { class: 'cartao destaque apagado' }, 'Clique em uma peça para ver o que ela faz.');

  const total = COMPONENTES.length;
  const vistos = estado.tutorial.vistos.length;

  return [
    falaDoBit('Oi! Sou o Bit, seu parceiro de oficina. Toque nas peças para descobrir o que cada uma faz. Vamos nessa?'),
    h('div', { class: 'tutorial-progresso', 'aria-label': `Peças descobertas: ${vistos} de ${total}` },
      h('strong', {}, `🔍 Peças descobertas: ${vistos}/${total}`),
      h('progress', { max: total, value: vistos }, `${vistos} de ${total}`),
    ),
    h('h2', {}, '🖥️ Em cima da mesa'),
    h('div', { class: 'grade-pecas' }, NA_MESA.map(cartao)),
    h('h2', {}, '📦 Dentro do gabinete (a caixa do computador)'),
    h('div', { class: 'grade-pecas' }, NO_GABINETE.map(cartao)),
    h('h2', {}, '🔌 Cabos para conectar os equipamentos'),
    h('div', { class: 'grade-pecas' }, CABOS.map(cartao)),
    info,
    h(
      'div',
      { class: 'rodape-acoes' },
      h('span', {}, `Peças conhecidas: ${vistos} de ${total}`),
      botao('Continuar ▶', () => irParaEtapa(app, 'B'), { desativado: !moduloAConcluido(estado), titulo: 'Conheça todas as peças para continuar' }),
    ),
  ];
}

// ---------- Módulo B ----------
function moduloB(app) {
  const { estado } = app;
  const pendente = estado.tutorial.revisaoPendente;
  const selecionada = pendente ?? app.ui.pecaSelecionada;
  const faltam = COMPONENTES.filter((c) => !estado.tutorial.classificados.includes(c.id));

  const pecas = h(
    'div',
    { class: 'grade-pecas' },
    faltam.map((c) =>
      h(
        'button',
        {
          type: 'button',
          class: `cartao-peca${selecionada === c.id ? ' selecionado' : ''}`,
          'aria-pressed': selecionada === c.id ? 'true' : 'false',
          disabled: Boolean(pendente),
          onClick: () => {
            app.ui.pecaSelecionada = c.id;
            app.ui.feedback = null;
            app.desenhar();
          },
        },
        iconePeca(c.id),
        h('span', {}, c.nome),
      ),
    ),
  );

  const familias = h(
    'div',
    { class: 'familias' },
    LISTA_CATEGORIAS.map((cat) =>
      h(
        'div',
        { class: 'familia', style: { borderColor: cat.cor } },
        h(
          'button',
          {
            type: 'button',
            class: 'btn familia-btn',
            style: { background: cat.cor },
            disabled: !selecionada || Boolean(pendente),
            onClick: () => {
              const r = classificar(estado, selecionada, cat.id);
              app.som(r.correto ? 'acerto' : 'erro');
              app.ui.feedback = { correto: r.correto, texto: r.mensagem };
              if (r.correto) app.ui.pecaSelecionada = null;
              app.atualizar();
            },
          },
          cat.nome,
        ),
        h('small', {}, cat.resumo),
        h(
          'div',
          { class: 'familia-pecas' },
          estado.tutorial.classificados.filter((id) => buscarComponente(id).categoria === cat.id).map((id) => iconePeca(id, 36)),
        ),
      ),
    ),
  );

  return [
    falaDoBit('Desafio novo! Escolha uma peça e descubra a qual grupo ela pertence. Leia a função com atenção: respostas incorretas custam TechCoins.'),
    h('div', { class: 'tutorial-progresso', 'aria-label': `Peças classificadas: ${COMPONENTES.length - faltam.length} de ${COMPONENTES.length}` },
      h('strong', {}, `🧩 Peças classificadas: ${COMPONENTES.length - faltam.length}/${COMPONENTES.length}`),
      h('progress', { max: COMPONENTES.length, value: COMPONENTES.length - faltam.length }, `${COMPONENTES.length - faltam.length} de ${COMPONENTES.length}`),
    ),
    faltam.length > 0 ? pecas : h('p', { class: 'cartao destaque' }, '🎉 Você classificou todas as peças!'),
    caixaFeedback(app.ui.feedback),
    pendente && h('div', { class: 'cartao destaque', role: 'status' },
      h('h3', {}, '💡 Revise a função desta peça'),
      h('p', {}, `${buscarComponente(pendente).nome}: ${buscarComponente(pendente).funcao}`),
      botao('Li a pista, tentar de novo', () => {
        revisarClassificacao(estado, pendente);
        app.ui.pecaSelecionada = pendente;
        app.ui.feedback = null;
        app.atualizar();
      }, { tipo: 'secundario' }),
    ),
    familias,
    h(
      'div',
      { class: 'rodape-acoes' },
      botao('◀ Voltar', () => irParaEtapa(app, 'A'), { tipo: 'secundario' }),
      botao('Continuar ▶', () => irParaEtapa(app, 'C'), { desativado: !moduloBConcluido(estado) }),
    ),
  ];
}

// ---------- Módulo C ----------
function moduloC(app) {
  const chamado = garantirChamadoTutorial(app.estado);
  return [
    falaDoBit('Chegou sua primeira mensagem! Vou te guiar neste primeiro atendimento. Leia o pedido e clique em "Aceitar".'),
    h(
      'div',
      { class: 'celular' },
      h('div', { class: 'celular-topo' }, '📱 Mensagens da oficina'),
      h(
        'div',
        { class: 'chamado' },
        h('div', { class: 'chamado-cliente' }, avatarCliente(chamado.cliente), h('div', {}, h('strong', {}, chamado.cliente), h('small', {}, ORIGENS[chamado.origem]))),
        h('p', { class: 'balao' }, chamado.mensagem),
        h(
          'div',
          { class: 'chamado-acoes' },
          botao('✔ Aceitar', () => {
            // Se o atendimento guiado já estava aberto (ex.: recarregou a página), só volta para ele.
            if (!app.estado.atendimento) {
              const resultado = aceitarChamado(app.estado, chamado.id);
              if (!resultado.ok) {
                app.avisar({ ...resultado, titulo: 'Atenção' });
                return;
              }
            }
            app.ir('bancada');
            app.atualizar();
          }, { tipo: 'sucesso' }),
        ),
      ),
    ),
    h('div', { class: 'rodape-acoes' }, botao('◀ Voltar', () => irParaEtapa(app, 'B'), { tipo: 'secundario' })),
  ];
}

export function telaTutorial(app) {
  const etapa = app.estado.tutorial.etapa;
  const conteudo = { A: moduloA, B: moduloB, C: moduloC }[etapa](app);
  return h('section', { class: 'tela-tutorial' }, titulo('⭐ Primeira missão: conhecer a oficina'), etapas(etapa), conteudo);
}
