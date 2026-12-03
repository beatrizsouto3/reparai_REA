import { h } from '../ui/h.js';
import { botao, iconePeca, seloCategoria, caixaFeedback } from '../ui/componentes.js';
import { MONTAGEM } from '../dados/montagem.js';
import { COMPONENTES, buscarComponente } from '../dados/componentes.js';
import { colocarPeca, montagemCompleta, concluirMontagem } from '../logica/montagem.js';

function vaga(app, dados, selecionada) {
  const colocada = app.estado.montagem.colocadas.includes(dados.id);
  const peca = buscarComponente(dados.componente);
  return h('button', {
    type: 'button',
    class: `montagem-vaga${colocada ? ' completa' : ''}${selecionada ? ' selecionada' : ''}`,
    'data-foco': `vaga-${dados.id}`,
    'aria-pressed': String(selecionada),
    disabled: colocada,
    onClick: () => {
      app.ui.vaga = dados.id;
      app.ui.feedback = null;
      app.desenhar();
    },
  },
  h('span', { class: 'montagem-vaga-imagem', 'aria-hidden': 'true' }, colocada ? iconePeca(peca.id, 44) : '?'),
  h('span', { class: 'montagem-vaga-texto' },
    h('strong', {}, colocada ? `✔ ${peca.nome}` : dados.pedido),
    colocada ? h('small', {}, dados.pedido) : seloCategoria(peca.categoria),
  ));
}

function resultado(app, recompensa) {
  const partes = [`🪙 +${recompensa.moedas} TechCoins`, `⭐ +${recompensa.xp} XP`, `👍 +${recompensa.reputacao} de reputação`];
  return h('section', { class: 'tela-montagem cena-interna' },
    h('div', { class: 'montagem-painel montagem-resultado' },
      h('span', { class: 'quadro-etiqueta' }, 'MISSÃO CONCLUÍDA'),
      h('h1', {}, '🖥️ O computador ligou!'),
      h('p', {}, 'Cada peça faz uma parte do trabalho. Veja o que você escolheu:'),
      h('ul', { class: 'montagem-resumo' }, MONTAGEM.vagas.map((v) => {
        const peca = buscarComponente(v.componente);
        return h('li', {}, iconePeca(peca.id, 40), h('div', {}, h('strong', {}, peca.nome), ' ', seloCategoria(peca.categoria), h('p', {}, peca.funcao)));
      })),
      h('p', { class: 'montagem-lembrete' }, `Um computador de verdade precisa de mais partes. Nesta missão, a base já tinha: ${MONTAGEM.base.join(', ').toLowerCase()}.`),
      h('p', { class: 'montagem-recompensa' }, partes.join(' · ')),
      recompensa.subiuDeNivel && h('p', { class: 'montagem-recompensa' }, '🎉 Você subiu de nível!'),
      recompensa.conquistas.map((c) => h('p', { class: 'montagem-recompensa' }, `${c.icone} Nova conquista: ${c.nome}`)),
      h('div', { class: 'linha-botoes' },
        botao('Responder às perguntas finais', () => app.ir('perguntas'), { tipo: 'sucesso' }),
        botao('Voltar à bancada', () => app.ir('oficina'), { tipo: 'secundario' }),
      ),
    ),
  );
}

export function telaMontagem(app) {
  const { estado } = app;
  if (app.ui.recompensa) return resultado(app, app.ui.recompensa);

  const faltam = MONTAGEM.vagas.filter((v) => !estado.montagem.colocadas.includes(v.id));
  const atual = faltam.find((v) => v.id === app.ui.vaga) ?? faltam[0];
  const completa = montagemCompleta(estado);
  const usadas = MONTAGEM.vagas.filter((v) => estado.montagem.colocadas.includes(v.id)).map((v) => v.componente);

  return h('section', { class: 'tela-montagem cena-interna' },
    h('div', { class: 'montagem-painel' },
      h('header', { class: 'montagem-topo' },
        h('span', { class: 'quadro-etiqueta' }, MONTAGEM.origem.toUpperCase()),
        h('h1', {}, 'Monte o computador da biblioteca'),
        h('p', {}, `A base já está pronta: ${MONTAGEM.base.join(', ').toLowerCase()}. Complete o que falta.`),
      ),
      h('div', { class: 'montagem-colunas' },
        h('div', {},
          h('h2', {}, `1. Escolha uma necessidade (${usadas.length}/${MONTAGEM.vagas.length})`),
          h('div', { class: 'montagem-vagas' }, MONTAGEM.vagas.map((v) => vaga(app, v, v.id === atual?.id))),
        ),
        h('div', {},
          h('h2', {}, completa ? 'Tudo pronto!' : `2. Que peça serve para: ${atual.pedido.toLowerCase()}?`),
          h('div', { class: 'montagem-pecas' }, COMPONENTES.map((c) => h('button', {
            type: 'button',
            class: 'montagem-peca',
            'data-foco': `opcao-${c.id}`,
            disabled: completa || usadas.includes(c.id),
            onClick: () => {
              const r = colocarPeca(estado, atual.id, c.id);
              app.som(r.correto ? 'acerto' : 'erro');
              app.ui.feedback = { correto: r.correto, texto: r.mensagem };
              if (r.correto) app.ui.vaga = null;
              app.atualizar();
            },
          }, iconePeca(c.id, 48), h('span', {}, c.nome)))),
          caixaFeedback(app.ui.feedback),
          completa && botao('⚡ Ligar o computador', () => {
            app.ui.recompensa = concluirMontagem(estado);
            app.som('conclusao');
            app.atualizar();
            window.scrollTo(0, 0);
          }, { tipo: 'sucesso' }),
          !completa && h('p', { class: 'montagem-nota' }, 'Errar aqui não custa TechCoins. As peças são da biblioteca e não saem do seu estoque.'),
        ),
      ),
    ),
  );
}
