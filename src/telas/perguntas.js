import { h } from '../ui/h.js';
import { botao, caixaFeedback } from '../ui/componentes.js';
import { PERGUNTAS } from '../dados/perguntas.js';
import { buscarComponente } from '../dados/componentes.js';
import { PERGUNTAS_INICIAIS } from '../dados/inicial.js';
import { podeCompararInicial, acertosIniciais, inicialCompleta } from '../logica/inicial.js';
import { perguntasLiberadas, perguntaAtual, responderPergunta, resumoDasPerguntas, recomecarPerguntas } from '../logica/perguntas.js';

function painel(...conteudo) {
  return h('section', { class: 'tela-perguntas cena-interna' }, h('div', { class: 'montagem-painel perguntas-painel' }, conteudo));
}

function comparacao(app) {
  const { estado } = app;
  if (!podeCompararInicial(estado)) return null;
  const total = PERGUNTAS_INICIAIS.length;
  return h('div', { class: 'perguntas-comparacao' },
    inicialCompleta(estado, 'depois')
      ? h('p', {}, `🌱 Nas três perguntas do começo: antes, ${acertosIniciais(estado, 'antes')} de ${total}. Agora, ${acertosIniciais(estado, 'depois')} de ${total}.`)
      : [
        h('p', {}, '🌱 Responda de novo às três perguntas do começo e veja o que mudou.'),
        botao('Comparar com o começo', () => app.ir('inicial'), { tipo: 'secundario' }),
      ],
  );
}

function resumo(app) {
  const { temas, revisar } = resumoDasPerguntas(app.estado);
  return painel(
    h('span', { class: 'quadro-etiqueta' }, 'PERGUNTAS FINAIS'),
    h('h1', {}, '🎓 Você respondeu a todas!'),
    h('p', {}, 'Isto não é uma nota. É um retrato do que você já sabe.'),
    h('ul', { class: 'perguntas-resumo' }, temas.map((t) => h('li', {},
      h('strong', {}, t.tema),
      h('span', {}, t.deCara === t.total
        ? '✔ Acertou tudo na primeira tentativa.'
        : `💡 ${t.deCara} de ${t.total} na primeira tentativa. O resto você acertou com a pista.`),
    ))),
    comparacao(app),
    revisar.length > 0 && h('div', {},
      h('p', {}, 'Vale a pena rever no manual:'),
      h('div', { class: 'linha-botoes' }, revisar.map((id) => botao(`📖 ${buscarComponente(id).nome}`, () => app.abrirManual(id), { tipo: 'secundario' }))),
    ),
    h('div', { class: 'linha-botoes' },
      botao('Voltar à bancada', () => app.ir('oficina'), { tipo: 'sucesso' }),
      botao('Responder de novo', () => {
        recomecarPerguntas(app.estado);
        app.ir('perguntas');
        app.atualizar();
      }, { tipo: 'secundario' }),
    ),
  );
}

export function telaPerguntas(app) {
  const { estado } = app;
  if (!perguntasLiberadas(estado)) {
    return painel(h('h1', {}, 'Perguntas finais'), h('p', {}, 'Conclua a missão de montagem ou chegue ao nível 5 para liberar.'));
  }
  const pergunta = app.ui.respondida ?? perguntaAtual(estado);
  if (!pergunta) return resumo(app);
  const acertou = Boolean(app.ui.respondida);

  return painel(
    h('span', { class: 'quadro-etiqueta' }, `PERGUNTA ${PERGUNTAS.indexOf(pergunta) + 1} DE ${PERGUNTAS.length} · ${pergunta.tema.toUpperCase()}`),
    h('h1', { class: 'pergunta-texto' }, pergunta.texto),
    pergunta.imagem && h('img', { class: 'pergunta-imagem', src: pergunta.imagem, alt: pergunta.descricaoImagem }),
    h('div', { class: 'pergunta-opcoes' }, pergunta.opcoes.map((id) => h('button', {
      type: 'button',
      class: `pergunta-opcao${acertou && id === pergunta.correta ? ' certa' : ''}`,
      'data-foco': `resposta-${id}`,
      disabled: acertou,
      onClick: () => {
        const r = responderPergunta(estado, pergunta.id, id);
        app.som(r.correto ? 'acerto' : 'erro');
        app.ui.feedback = { correto: r.correto, texto: r.mensagem };
        if (r.correto) app.ui.respondida = pergunta;
        app.atualizar();
      },
    }, acertou && id === pergunta.correta ? `✔ ${buscarComponente(id).nome}` : buscarComponente(id).nome))),
    caixaFeedback(app.ui.feedback),
    acertou && botao(perguntaAtual(estado) ? 'Próxima pergunta ▶' : 'Ver resumo ▶', () => app.ir('perguntas'), { tipo: 'sucesso' }),
  );
}
