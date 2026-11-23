// Créditos, autoria, licenças e referência à BNCC (seção 21 e critério 11).

import { h } from '../ui/h.js';
import { botao, titulo } from '../ui/componentes.js';

export function telaCreditos(app) {
  return h(
    'section',
    {},
    titulo('📜 Créditos e licença'),
    h(
      'div',
      { class: 'cartao' },
      h('h2', {}, 'Sobre o Reparaí'),
      h('p', {}, 'Reparaí é um Recurso Educacional Aberto (REA): um jogo em que você cuida de uma assistência técnica de computadores e aprende para que serve cada peça.'),
      h('p', {}, h('strong', {}, 'BNCC Computação — EF05CO05 (5º ano, eixo Mundo Digital): '), 'identificar os componentes principais de um computador (dispositivos de entrada/saída, processadores e armazenamento).'),
      h('p', { class: 'pequeno apagado' }, 'Referência: MEC. BNCC Computação — Complemento à Base Nacional Comum Curricular.'),
    ),
    h(
      'div',
      { class: 'cartao' },
      h('h2', {}, 'Equipe'),
      h('p', {}, 'Equipe pedagógica, de design e técnica da disciplina. (Nomes a preencher pelo grupo.)'),
    ),
    h(
      'div',
      { class: 'cartao' },
      h('h2', {}, 'Licenças'),
      h('p', {}, 'Código-fonte: licença de software livre a definir pelo grupo (sugestão: MIT).'),
      h('p', {}, 'Conteúdo educacional (textos, manual, ilustrações): Creative Commons a definir pelo grupo (sugestão: CC BY 4.0).'),
      h('p', {}, 'Ícones das peças: desenhos próprios do projeto, em SVG. Recursos de terceiros ficam listados no arquivo CREDITS.md.'),
    ),
    h(
      'div',
      { class: 'cartao' },
      h('h2', {}, 'Privacidade'),
      h('p', {}, 'O jogo não pede cadastro e não coleta dados pessoais. O progresso fica salvo só neste navegador.'),
      botao('↺ Apagar meu progresso', () => {
        if (confirm('Apagar todo o progresso salvo neste navegador?')) app.reiniciar();
      }, { tipo: 'link' }),
    ),
    botao('◀ Voltar', () => app.ir(app.estado.tutorial.concluido ? 'oficina' : 'inicio'), { tipo: 'secundario' }),
  );
}
