// Bancada de manutenção (seção 9): testes, diagnóstico, família e reparo.
// Toda a regra fica em src/logica/atendimento.js; aqui só desenhamos.

import { h } from '../ui/h.js';
import { botao, iconePeca, seloCategoria, falaDoBit, caixaFeedback, avatarCliente, titulo } from '../ui/componentes.js';
import { COMPONENTES, buscarComponente } from '../dados/componentes.js';
import { LISTA_CATEGORIAS } from '../dados/categorias.js';
import { buscarChamado, ORIGENS } from '../dados/chamados.js';
import { nivelAtual } from '../logica/progressao.js';
import { perspectivaTecnico } from '../ui/perspectiva.js';
import {
  fazerTeste,
  testeFoiFeito,
  escolherDiagnostico,
  escolherCategoria,
  opcoesDeSolucao,
  escolherSolucao,
  finalizarAtendimento,
  cancelarAtendimento,
  pistasSuficientes,
} from '../logica/atendimento.js';

const PASSOS = [
  { etapa: 'testes', nome: '1. Testar e descobrir a peça' },
  { etapa: 'categoria', nome: '2. Família da peça' },
  { etapa: 'solucao', nome: '3. Fazer o reparo' },
];

function indicadorDePassos(etapaAtual) {
  const indice = PASSOS.findIndex((p) => p.etapa === etapaAtual);
  return h(
    'ol',
    { class: 'etapas' },
    PASSOS.map((p, i) => h('li', { class: i === indice ? 'atual' : i < indice || etapaAtual === 'concluido' ? 'feita' : '' }, p.nome)),
  );
}

// Executa uma ação da lógica, guarda o feedback e redesenha.
function responder(app, resultado) {
  app.ui.feedback = { correto: resultado.correto, texto: resultado.mensagem };
  if (resultado.xp) app.avisar(`+${resultado.xp} XP`);
  app.atualizar();
}

function etapaTestes(app, chamado) {
  const { estado } = app;
  const testes = h(
    'div',
    { class: 'lista-testes' },
    chamado.testes.map((t) => {
      const feito = testeFoiFeito(estado, t.id);
      return h(
        'div',
        { class: `teste${feito ? ' feito' : ''}` },
        botao(`🔎 ${t.nome}`, () => {
          fazerTeste(estado, t.id);
          app.ui.feedback = null;
          app.atualizar();
        }, { tipo: feito ? 'secundario' : 'primario' }),
        feito && h('p', { class: 'resultado-teste' }, h('strong', {}, 'Resultado: '), t.resultado),
      );
    }),
  );

  const pecas = h(
    'div',
    { class: 'grade-pecas pequena' },
    COMPONENTES.map((c) =>
      h(
        'button',
        { type: 'button', class: 'cartao-peca', onClick: () => responder(app, escolherDiagnostico(estado, c.id)) },
        iconePeca(c.id, 44),
        h('span', {}, c.nome),
      ),
    ),
  );

  return [
    h('h2', {}, 'Testes da bancada'),
    h('p', { class: 'apagado' }, 'Clique nos testes e leia os resultados. Eles são as pistas!'),
    testes,
    h('h2', {}, 'Qual peça está envolvida no problema?'),
    pecas,
  ];
}

function etapaCategoria(app, chamado) {
  const componente = buscarComponente(chamado.componente);
  return [
    h('h2', {}, 'De qual família é esta peça?'),
    h('div', { class: 'peca-grande' }, iconePeca(componente.id, 96), h('strong', {}, componente.nome)),
    h(
      'div',
      { class: 'linha-botoes' },
      LISTA_CATEGORIAS.map((cat) =>
        h(
          'button',
          { type: 'button', class: 'btn familia-btn', style: { background: cat.cor }, onClick: () => responder(app, escolherCategoria(app.estado, cat.id)) },
          cat.nome,
        ),
      ),
    ),
  ];
}

function etapaSolucao(app) {
  const { estado } = app;
  const opcoes = opcoesDeSolucao(estado);
  return [
    h('h2', {}, 'O que fazer para consertar?'),
    h('p', { class: 'apagado' }, 'Escolha uma peça do estoque para trocar/instalar, ou ajuste sem gastar peça.'),
    h(
      'div',
      { class: 'grade-pecas' },
      opcoes.map((op) =>
        op.tipo === 'ajustar'
          ? h(
              'button',
              { type: 'button', class: 'cartao-peca', onClick: () => responder(app, escolherSolucao(estado, op)) },
              h('span', { class: 'icone-texto', 'aria-hidden': 'true' }, '🔌'),
              h('span', {}, 'Ajustar / reconectar'),
              h('small', {}, 'sem trocar peça'),
            )
          : h(
              'button',
              { type: 'button', class: 'cartao-peca', onClick: () => responder(app, escolherSolucao(estado, op)) },
              iconePeca(op.componente, 48),
              h('span', {}, buscarComponente(op.componente).nome),
              h('small', {}, op.treinamento ? 'peça de treinamento' : `${op.quantidade} no estoque`),
            ),
      ),
    ),
  ];
}

function etapaConcluido(app, chamado) {
  const { estado } = app;
  const r = estado.atendimento.recompensa;
  const componente = buscarComponente(chamado.componente);
  const voltar = () => {
    finalizarAtendimento(estado);
    app.ir('oficina');
    app.atualizar();
  };

  return h(
    'div',
    { class: 'cartao resultado' },
    h('h2', {}, chamado.tutorial ? '🎓 Treinamento concluído!' : '✅ Reparo concluído!'),
    h('div', { class: 'peca-grande' }, iconePeca(componente.id, 80), h('div', {}, h('strong', {}, componente.nome), ' ', seloCategoria(componente.categoria))),
    h('p', {}, chamado.explicacao),
    !chamado.tutorial &&
      h(
        'ul',
        { class: 'recompensas' },
        h('li', {}, `🪙 +${r.moedas} TechCoins`),
        h('li', {}, `⭐ +${r.xp} XP`),
        r.reputacao > 0 && h('li', {}, `👍 +${r.reputacao} de reputação — ${chamado.cliente} vai indicar a oficina para os amigos!`),
      ),
    r.subiuDeNivel && h('p', { class: 'cartao destaque sucesso' }, `🎉 Você subiu para o nível ${nivelAtual(estado.xp).nivel}: ${nivelAtual(estado.xp).titulo}! Novos clientes e peças foram liberados.`),
    r.conquistas.length > 0 && h('p', { class: 'cartao destaque' }, `🏅 Conquista nova: ${r.conquistas.map((c) => c.nome).join(', ')}`),
    chamado.tutorial && falaDoBit('Muito bem! Agora a oficina está aberta. Os clientes vão mandar pedidos no celular. Boa sorte!'),
    botao(chamado.tutorial ? 'Abrir minha oficina ▶' : 'Voltar para a oficina ▶', voltar, { tipo: 'sucesso' }),
  );
}

export function telaBancada(app) {
  const { estado } = app;
  if (!estado.atendimento) {
    return h(
      'section',
      { class: 'tela-bancada' },
      titulo('🛠️ Minha bancada'),
      perspectivaTecnico('A bancada está livre', 'Ainda não comecei um reparo. Vou ao celular escolher um pedido antes de usar as ferramentas.', 'perspectiva-bancada'),
      h('div', { class: 'cartao' }, h('p', {}, 'A bancada está vazia. Aceite um pedido no celular para começar um conserto.'), botao('📱 Abrir o celular', () => app.ir('celular'))),
    );
  }

  const chamado = buscarChamado(estado.atendimento.chamadoId);
  const etapa = estado.atendimento.etapa;
  const narrativaPorEtapa = {
    testes: 'Estou examinando o equipamento. Cada teste acrescenta uma pista; só escolho a peça depois de confirmar o problema.',
    categoria: 'Já identifiquei a peça envolvida. Agora relaciono o que ela faz à família correta.',
    solucao: 'Com o diagnóstico feito, escolho se preciso trocar, instalar ou apenas ajustar uma peça.',
    concluido: 'Terminei o atendimento. Releio a explicação para lembrar a função da peça que investiguei.',
  };
  const contexto = perspectivaTecnico('Estou na bancada de reparo', narrativaPorEtapa[etapa], 'perspectiva-bancada');

  if (etapa === 'concluido') {
    return h('section', { class: 'tela-bancada' }, titulo('🛠️ Minha bancada'), contexto, indicadorDePassos(etapa), etapaConcluido(app, chamado));
  }

  const conteudo = { testes: etapaTestes, categoria: etapaCategoria, solucao: etapaSolucao }[etapa](app, chamado);
  // Depois dos testes decisivos, a dica do guia passa a falar do diagnóstico.
  const chaveDica = etapa === 'testes' && pistasSuficientes(estado) ? 'diagnostico' : etapa;
  const dica = chamado.dicas?.[chaveDica];

  return h(
    'section',
    { class: 'tela-bancada' },
    titulo('🛠️ Minha bancada'),
    contexto,
    h(
      'div',
      { class: 'cartao pedido' },
      h('div', { class: 'chamado-cliente' }, avatarCliente(chamado.cliente), h('div', {}, h('strong', {}, chamado.cliente), h('small', {}, ORIGENS[chamado.origem]))),
      h('p', { class: 'balao' }, chamado.mensagem),
      h(
        'div',
        { class: 'linha-botoes' },
        botao('📖 Consultar manual', () => app.abrirManual(), { tipo: 'secundario' }),
        !chamado.tutorial &&
          botao('✖ Cancelar atendimento', () => {
            if (!confirm('Cancelar este atendimento? Nenhuma peça será gasta e o pedido volta para o celular.')) return;
            cancelarAtendimento(estado);
            app.ir('celular');
            app.atualizar();
          }, { tipo: 'link' }),
      ),
    ),
    indicadorDePassos(etapa),
    dica && falaDoBit(dica),
    caixaFeedback(app.ui.feedback),
    h('div', { class: 'area-reparo' },
      h('span', { class: 'area-reparo-legenda', 'aria-hidden': 'true' }, 'ÁREA DE DIAGNÓSTICO'),
      h('div', { class: 'cartao painel-reparo' }, conteudo),
    ),
  );
}
