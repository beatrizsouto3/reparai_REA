// Progresso: conquistas e resumo de aprendizagem (seções 12.7 e 20).

import { h } from '../ui/h.js';
import { titulo } from '../ui/componentes.js';
import { CONQUISTAS } from '../dados/conquistas.js';
import { CHAMADOS } from '../dados/chamados.js';
import { todosConcluidos } from '../logica/chamados.js';
import { nivelAtual } from '../logica/progressao.js';

export function telaConquistas(app) {
  const { estado } = app;
  const totalChamados = CHAMADOS.filter((c) => !c.tutorial && !c.repetivel).length;
  const s = estado.estatisticas;

  return h(
    'section',
    {},
    titulo('🏅 Seu progresso'),
    todosConcluidos(estado) && h('div', { class: 'cartao destaque sucesso' }, '🎉 Parabéns! Você concluiu todos os chamados desta versão do Reparaí.'),
    h(
      'div',
      { class: 'cartao' },
      h('h2', {}, 'Resumo de aprendizagem'),
      h(
        'ul',
        {},
        h('li', {}, `Nível ${nivelAtual(estado.xp).nivel} — ${nivelAtual(estado.xp).titulo} (${estado.xp} XP)`),
        h('li', {}, `Clientes atendidos: ${estado.concluidos.length} de ${totalChamados}`),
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
