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
      h('h2', {}, 'Equipe de desenvolvimento'),
      h('p', {}, 'Planejamento, conteúdo, design e desenvolvimento do jogo:'),
      h('ul', {},
        h('li', {}, 'Ana Beatriz Souto Silva'),
        h('li', {}, 'Davi Otaviano Bezerra Pontes'),
        h('li', {}, 'Italo Bruno Brand Nardy'),
        h('li', {}, 'Judson Vital da Silva'),
        h('li', {}, 'Kauê Rebouças de Araujo'),
        h('li', {}, 'Maurício Costa Pires'),
        h('li', {}, 'Sarah Cristina Andrade Pontes'),
      ),
    ),
    h(
      'div',
      { class: 'cartao' },
      h('h2', {}, 'Licenças'),
      h('p', {}, 'O Reparaí foi criado para ampliar o acesso ao aprendizado sobre computadores. Todo o seu código-fonte está disponível para estudo, modificação e (re)distribuição sob a ',
        h('a', { href: 'https://opensource.org/license/mit', target: '_blank', rel: 'noopener noreferrer' }, 'licença MIT'),
        ', mantendo o aviso de autoria e licença.'),
      h('p', {}, 'Os conteúdos educacionais autorais do jogo, incluindo textos, manual e ilustrações, são disponibilizados sob a licença ',
        h('a', { href: 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br', target: '_blank', rel: 'noopener noreferrer' }, 'Creative Commons Atribuição-NãoComercial-CompartilhaIgual 4.0 Internacional (CC BY-NC-SA 4.0)'),
        '. É permitido compartilhar e adaptar esses conteúdos para fins não comerciais, com crédito à equipe e distribuição das adaptações sob a mesma licença.'),
      h('p', {}, 'Recursos de terceiros conservam suas licenças próprias. A origem dos recursos visuais usados pelo projeto está registrada em CREDITS.md.'),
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
