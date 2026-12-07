// Quadro de progresso da oficina: nível, prática e conquistas.

import { h } from '../ui/h.js';
import { CONQUISTAS } from '../dados/conquistas.js';
import { botao, iconePeca } from '../ui/componentes.js';
import { COMPONENTES } from '../dados/componentes.js';
import { pecaDescoberta } from '../logica/descobertas.js';
import { perguntasLiberadas, perguntaAtual } from '../logica/perguntas.js';
import { todosConcluidos } from '../logica/chamados.js';
import { nivelAtual } from '../logica/progressao.js';
import { NIVEIS } from '../dados/niveis.js';

function dado(rotulo, valor) {
  return h('div', { class: 'progresso-dado' },
    h('dt', {}, rotulo),
    h('dd', {}, String(valor)),
  );
}

export function telaConquistas(app) {
  const { estado } = app;
  const nivel = nivelAtual(estado.xp);
  const proximo = NIVEIS.find((n) => n.xp > estado.xp);
  const metaXp = NIVEIS.at(-1).xp;
  const s = estado.estatisticas;

  return h(
    'section',
    { class: 'tela-progresso cena-interna' },
    h('div', { class: 'quadro-progresso' },
      h('header', { class: 'quadro-progresso-topo' },
        h('span', { class: 'quadro-etiqueta' }, 'MURAL DA OFICINA'),
        h('h1', {}, 'Seu progresso'),
        h('p', {}, 'Cada conserto conta uma parte da sua história como técnico.'),
      ),
      todosConcluidos(estado) && h('p', { class: 'quadro-conclusao' }, '🎉 Você alcançou o nível máximo desta versão do Reparaí!'),
      perguntasLiberadas(estado) && h('div', { class: 'quadro-conclusao quadro-perguntas' },
        h('span', {}, '🎓 Perguntas finais: veja o que você aprendeu. Não valem nota.'),
        botao(perguntaAtual(estado) ? 'Responder' : 'Ver resumo', () => app.ir('perguntas')),
      ),
      h('div', { class: 'progresso-paineis' },
        h('article', { class: 'papel-progresso papel-nivel' },
          h('h2', {}, 'Nível técnico'),
          h('div', { class: 'nivel-em-destaque' },
            h('strong', {}, String(nivel.nivel)),
            h('span', {}, nivel.titulo),
          ),
          h('progress', { value: Math.min(estado.xp, proximo?.xp ?? metaXp), max: proximo?.xp ?? metaXp, 'aria-label': 'Experiência para o próximo nível' }),
          h('p', { class: 'progresso-meta' }, proximo
            ? `${estado.xp} de ${proximo.xp} XP para o nível ${proximo.nivel}`
            : `${estado.xp} XP · nível máximo alcançado`),
          h('small', {}, `Meta final: ${Math.min(estado.xp, metaXp)} de ${metaXp} XP`),
        ),
        h('article', { class: 'papel-progresso papel-atendimentos' },
          h('h2', {}, 'Na bancada'),
          h('dl', {},
            dado('Clientes atendidos', estado.concluidos.length),
            dado('Diagnósticos com testes', s.diagnosticos),
            dado('Encerrados pelos clientes', s.recusas),
          ),
        ),
        h('article', { class: 'papel-progresso papel-aprendizado' },
          h('h2', {}, 'Aprendizado'),
          h('dl', {},
            dado('Consultas ao manual', s.consultasManual),
            dado('Dicas do Bit', s.dicas),
            dado('Tentativas que ensinaram', s.tentativasErradas),
          ),
          h('p', {}, 'Consultar e tentar de novo também faz parte de aprender.'),
        ),
        h('section', { class: 'papel-progresso papel-descobertas' },
          h('h2', {}, `Peças descobertas · ${estado.descobertas.length}/${COMPONENTES.length}`),
          h('p', {}, 'Cada conserto revela uma peça. Toque em uma peça descoberta para ler sobre ela no manual.'),
          h('div', { class: 'descobertas-mural' },
            COMPONENTES.map((c) => pecaDescoberta(estado, c.id)
              ? h('button', { type: 'button', class: 'descoberta descoberta-feita', onClick: () => app.abrirManual(c.id), 'aria-label': `${c.nome}: abrir no manual` }, iconePeca(c.id, 40), h('span', {}, c.nome))
              : h('div', { class: 'descoberta', 'aria-label': 'Peça ainda não descoberta' }, h('span', { class: 'descoberta-oculta', 'aria-hidden': 'true' }, '?'), h('span', { 'aria-hidden': 'true' }, '???'))),
          ),
        ),
        h('section', { class: 'papel-progresso papel-conquistas' },
          h('h2', {}, `Conquistas · ${estado.conquistas.length}/${CONQUISTAS.length}`),
          h('div', { class: 'conquistas-mural' },
            CONQUISTAS.map((c) => {
              const ganhou = estado.conquistas.includes(c.id);
              return h('div', { class: `conquista-mural${ganhou ? ' conquistada' : ''}` },
                h('span', { class: 'conquista-mural-icone', 'aria-hidden': 'true' }, ganhou ? c.icone : '🔒'),
                h('div', {},
                  h('strong', {}, c.nome),
                  h('p', {}, c.descricao),
                  h('small', {}, ganhou ? '✔ Conquistada' : 'Ainda não conquistada'),
                ),
              );
            }),
          ),
        ),
      ),
    ),
  );
}
