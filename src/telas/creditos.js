// Créditos, autoria, licenças e referência à BNCC (seção 21 e critério 11).

import { h } from '../ui/h.js';
import { botao, titulo } from '../ui/componentes.js';

export function telaCreditos(app) {
  return h(
    'section',
    { class: 'tela-creditos' },
    titulo('📜 Créditos e licença'),
    h(
      'div',
      { class: 'cartao' },
      h('h2', {}, 'Sobre o Reparaí'),
      h('p', {}, 'Reparaí é um Recurso Educacional Aberto (REA): um jogo em que você cuida de uma assistência técnica de computadores e aprende para que serve cada peça.'),
      h('p', {}, 'O código-fonte e a documentação estão no ',
        h('a', { href: 'https://github.com/beatrizsouto3/reparai_REA', target: '_blank', rel: 'noopener noreferrer' }, 'repositório do Reparaí no GitHub'),
        '.'),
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
      h('p', {}, 'Três imagens de cenas em uso vêm do Wikimedia Commons: duas CC BY 2.0 e uma CC BY-SA 4.0. Elas não foram recriadas por IA. A bancada principal, o estoque interativo, a loja interativa, as fotos dos reparos, as fotos dos cabos, as imagens das mãos com o celular e o manual e o mural de progresso foram gerados para o projeto. A origem de cada imagem está no arquivo ',
        h('a', { href: 'https://github.com/beatrizsouto3/reparai_REA/blob/main/CREDITS.md', target: '_blank', rel: 'noopener noreferrer' }, 'CREDITS.md'),
        ', disponível no repositório do jogo. Você pode abrir o arquivo para consultar as fontes e os detalhes das licenças. Cada fotografia conserva a licença de sua fonte.'),
      h('ul', {},
        h('li', {}, 'Tela inicial: ', h('a', { href: 'https://commons.wikimedia.org/wiki/File:Home_Electronics_Lab.jpg', target: '_blank', rel: 'noopener noreferrer' }, 'foto de Jason Stephens'), ' — ', h('a', { href: 'https://creativecommons.org/licenses/by/2.0/', target: '_blank', rel: 'noopener noreferrer' }, 'CC BY 2.0'), '.'),
        h('li', {}, 'Oficina: ', h('a', { href: 'https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg', target: '_blank', rel: 'noopener noreferrer' }, 'foto de Windell Oskay'), ' — ', h('a', { href: 'https://creativecommons.org/licenses/by/2.0/', target: '_blank', rel: 'noopener noreferrer' }, 'CC BY 2.0'), '.'),
        h('li', {}, 'Bancada: ', h('a', { href: 'https://commons.wikimedia.org/wiki/File:Computer_repair_in_progress.jpg', target: '_blank', rel: 'noopener noreferrer' }, 'foto de Vintechcomputerservices'), ' — ', h('a', { href: 'https://creativecommons.org/licenses/by-sa/4.0/', target: '_blank', rel: 'noopener noreferrer' }, 'CC BY-SA 4.0'), '.'),
        h('li', {}, 'Estoque interativo: imagem gerada para o projeto; a foto anterior de PattayaPatrol permanece documentada em CREDITS.md.'),
        h('li', {}, 'Loja interativa: imagem gerada para o projeto como uma loja comercial de TI; a versão anterior permanece documentada em CREDITS.md.'),
        h('li', {}, 'Inspeção dos reparos: fotografias geradas para os oito equipamentos e os cabos USB e HDMI; os cliques, resultados e textos são HTML.'),
        h('li', {}, 'Cabos na loja e no estoque: fotografias transparentes geradas para o projeto; preços, quantidades e áreas clicáveis são HTML.'),
      ),
    ),
    h(
      'div',
      { class: 'cartao' },
      h('h2', {}, 'Privacidade'),
      h('p', {}, 'O jogo não pede cadastro e não coleta dados pessoais. O progresso fica salvo só neste navegador.'),
      botao('↺ Apagar seu progresso', () => {
        app.confirmar({
          titulo: 'Apagar seu progresso?',
          mensagem: 'Todos os atendimentos, peças e conquistas salvos neste navegador serão apagados.',
          confirmarTexto: 'Apagar progresso',
          cancelarTexto: 'Manter progresso',
          tipo: 'perigo',
          aoConfirmar: () => app.reiniciar(),
        });
      }, { tipo: 'link' }),
    ),
    botao('◀ Voltar', () => app.ir('inicio'), { tipo: 'secundario' }),
  );
}
