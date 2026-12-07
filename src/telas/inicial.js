import { h } from '../ui/h.js';
import { botao, iconePeca } from '../ui/componentes.js';
import { PERGUNTAS_INICIAIS } from '../dados/inicial.js';
import { buscarComponente } from '../dados/componentes.js';
import { proximaInicial, responderInicial, pularInicial, podeCompararInicial } from '../logica/inicial.js';

export function telaInicial(app) {
  const { estado } = app;
  const momento = podeCompararInicial(estado) ? 'depois' : 'antes';
  const destino = momento === 'depois' ? 'perguntas' : estado.tutorial.concluido ? 'oficina' : 'tutorial';
  const pergunta = proximaInicial(estado, momento);

  const responder = (opcao) => {
    responderInicial(estado, momento, pergunta.id, opcao);
    app.ir(proximaInicial(estado, momento) ? 'inicial' : destino);
    app.atualizar();
  };

  if (!pergunta) {
    return h('section', { class: 'tela-inicial cena-interna' }, h('div', { class: 'montagem-painel perguntas-painel' },
      h('h1', {}, 'Perguntas respondidas!'),
      botao('Continuar ▶', () => app.ir(destino), { tipo: 'sucesso' }),
    ));
  }

  return h('section', { class: 'tela-inicial cena-interna' },
    h('div', { class: 'montagem-painel perguntas-painel' },
      h('span', { class: 'quadro-etiqueta' }, `${momento === 'antes' ? 'ANTES DE COMEÇAR' : 'COMPARE COM O COMEÇO'} · ${PERGUNTAS_INICIAIS.indexOf(pergunta) + 1} DE ${PERGUNTAS_INICIAIS.length}`),
      h('h1', { class: 'pergunta-texto' }, pergunta.texto),
      h('p', {}, momento === 'antes' ? 'Não vale nota. Se não souber, tudo bem: você vai descobrir jogando.' : 'Responda com o que você sabe agora.'),
      h('div', { class: 'inicial-opcoes' },
        pergunta.opcoes.map((id) => h('button', { type: 'button', class: 'pergunta-opcao', onClick: () => responder(id) }, iconePeca(id, 52), h('span', {}, buscarComponente(id).nome))),
        h('button', { type: 'button', class: 'pergunta-opcao', onClick: () => responder('nao_sei') }, h('span', { class: 'melhoria-icone', 'aria-hidden': 'true' }, '🤔'), h('span', {}, 'Ainda não sei')),
      ),
      momento === 'antes' && botao('Pular e ir para o primeiro cliente', () => {
        pularInicial(estado);
        app.ir('tutorial');
        app.atualizar();
      }, { tipo: 'link' }),
    ),
  );
}
