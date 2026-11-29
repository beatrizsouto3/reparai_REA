// Progresso: conquistas e resumo de aprendizagem (seções 12.7 e 20).

import { h } from '../ui/h.js';
import { titulo } from '../ui/componentes.js';
import { CONQUISTAS } from '../dados/conquistas.js';
import { todosConcluidos } from '../logica/chamados.js';
import { nivelAtual } from '../logica/progressao.js';
import { NIVEIS } from '../dados/niveis.js';

export function telaConquistas(app) {
  const { estado } = app;
  const metaXp = NIVEIS.at(-1).xp;
  const s = estado.estatisticas;

  return h(
    'section',
    {},
    titulo('🏅 Seu progresso'),
    todosConcluidos(estado) && h('div', { class: 'cartao destaque sucesso' }, '🎉 Parabéns! Você alcançou o nível máximo desta versão do Reparaí.'),
    h(
      'div',
      { class: 'cartao' },
      h('h2', {}, 'Resumo de aprendizagem'),
      h(
        'ul',
        {},
        h('li', {}, `Nível ${nivelAtual(estado.xp).nivel} — ${nivelAtual(estado.xp).titulo} (${estado.xp} XP)`),
        h('li', {}, `XP para o nível máximo: ${Math.min(estado.xp, metaXp)} de ${metaXp}`),
        h('li', {}, `Clientes atendidos: ${estado.concluidos.length}`),
        h('li', {}, `Atendimentos encerrados por clientes: ${s.recusas}`),
        h('li', {}, `Diagnósticos confirmados com testes: ${s.diagnosticos}`),
        h('li', {}, `Consultas ao manual: ${s.consultasManual} (consultar é coisa de bom técnico!)`),
        h('li', {}, `Tentativas que viraram aprendizado: ${s.tentativasErradas}`),
      ),
    ),
    h('h2', {}, 'Conquistas'),
    h(
      'div',
      { class: 'grade-cartoes' },
      CONQUISTAS.map((c) => {
        const ganhou = estado.conquistas.includes(c.id);
        return h(
          'div',
          { class: `cartao item${ganhou ? '' : ' vazio'}` },
          h('span', { class: 'icone-texto', 'aria-hidden': 'true' }, ganhou ? c.icone : '🔒'),
          h('strong', {}, c.nome),
          h('p', { class: 'pequeno' }, c.descricao),
          h('p', { class: 'pequeno' }, ganhou ? '✔ Conquistada' : 'Ainda não'),
        );
      }),
    ),
  );
}
