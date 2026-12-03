import { h } from '../ui/h.js';
import { botao } from '../ui/componentes.js';
import { MELHORIAS } from '../dados/melhorias.js';
import { temMelhoria, verificarMelhoria, comprarMelhoria } from '../logica/melhorias.js';

function cartao(app, melhoria) {
  const { estado } = app;
  const tem = temMelhoria(estado, melhoria.id);
  const verificacao = verificarMelhoria(estado, melhoria.id);
  return h('article', { class: `melhoria${tem ? ' comprada' : ''}` },
    h('span', { class: 'melhoria-icone', 'aria-hidden': 'true' }, melhoria.icone),
    h('div', {},
      h('h2', {}, melhoria.nome),
      h('p', {}, melhoria.descricao),
      tem
        ? h('strong', {}, '✔ Já está na sua oficina')
        : [
          botao(`Comprar ${melhoria.nome.toLowerCase()} por ${melhoria.preco}`, () => {
            app.confirmar({
              titulo: `Comprar ${melhoria.nome.toLowerCase()}?`,
              mensagem: `Custa ${melhoria.preco} TechCoins. Você fica com ${estado.saldo - melhoria.preco} para comprar peças.`,
              confirmarTexto: 'Comprar',
              cancelarTexto: 'Agora não',
              aoConfirmar: () => {
                const r = comprarMelhoria(estado, melhoria.id);
                app.som(r.ok ? 'compra' : 'erro');
                app.avisar({ ...r, titulo: r.ok ? 'Oficina melhorada!' : 'Atenção' });
                app.atualizar();
              },
            });
          }, { desativado: !verificacao.ok }),
          !verificacao.ok && h('small', {}, verificacao.motivo),
        ],
    ),
  );
}

export function telaMelhorias(app) {
  return h('section', { class: 'tela-melhorias cena-interna' },
    h('div', { class: 'montagem-painel' },
      h('header', { class: 'montagem-topo' },
        h('span', { class: 'quadro-etiqueta' }, 'MELHORAR A OFICINA'),
        h('h1', {}, 'Deixe a oficina com a sua cara'),
        h('p', {}, `Você tem 🪙 ${app.estado.saldo} TechCoins. As melhorias ficam na bancada e não mudam os consertos.`),
      ),
      h('div', { class: 'melhorias-lista' }, MELHORIAS.map((m) => cartao(app, m))),
    ),
  );
}
