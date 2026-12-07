// Orientações para usar o Reparaí em sala, adaptadas de GUIA_DOCENTE.md.

import { h } from '../ui/h.js';
import { botao, titulo } from '../ui/componentes.js';

const URL_GUIA = 'https://github.com/beatrizsouto3/reparai_REA/blob/main/GUIA_DOCENTE.md';

function cartao(tituloCartao, ...conteudo) {
  return h('div', { class: 'cartao' }, h('h2', {}, tituloCartao), ...conteudo);
}

export function telaGuiaDocente(app) {
  return h('section', { class: 'tela-creditos tela-guia-docente' },
    titulo('👩‍🏫 Guia para professores', 'Como usar o Reparaí como recurso educacional aberto em sala de aula.'),
    cartao('O que os estudantes aprendem',
      h('p', {}, 'O Reparaí foi pensado para o 5º ano e trabalha a habilidade EF05CO05 da BNCC Computação: identificar componentes de um computador, como dispositivos de entrada e saída, processadores e armazenamento.'),
      h('p', {}, 'Ao investigar chamados, a turma reconhece peças, explica suas funções, relaciona pistas a problemas e escolhe reparos simulados. Nenhum equipamento real é aberto.'),
      h('p', {}, 'Você pode adaptar as perguntas e a conversa após o jogo ao conteúdo que está ensinando.'),
    ),
    cartao('Antes da aula',
      h('ol', {},
        h('li', {}, 'Jogue antes de aplicar com a turma e escolha quais etapas cabem no tempo disponível.'),
        h('li', {}, 'Abra o jogo em um computador com navegador atualizado, mouse e teclado. As instruções para iniciar o servidor estão no ', h('a', { href: 'https://github.com/beatrizsouto3/reparai_REA#como-rodar', target: '_blank', rel: 'noopener noreferrer' }, 'README do projeto'), '.'),
        h('li', {}, 'O progresso fica salvo apenas neste navegador. Se várias turmas usam o mesmo computador, use “Começar do zero” na tela inicial antes de outra turma jogar.'),
      ),
      h('p', {}, 'O jogo não pede cadastro nem coleta dados pessoais. O som pode ser desligado sem prejudicar as atividades.'),
    ),
    cartao('Uma sequência possível',
      h('h3', {}, '1. Antes de jogar'),
      h('p', {}, 'Pergunte o que faz um computador ligar, mostrar imagens e guardar um trabalho. Anote as hipóteses para retomá-las depois. As três perguntas iniciais do jogo não valem nota e podem ser puladas.'),
      h('h3', {}, '2. Durante o jogo'),
      h('p', {}, 'Comece pelo primeiro conserto. Em duplas, um estudante usa o mouse e o outro explica a escolha; depois, troquem os papéis. Peça que indiquem qual teste sustenta cada resposta. Se errarem, pergunte o que a pista mostrou e incentive o uso do manual ou das dicas do Bit.'),
      h('h3', {}, '3. Depois de jogar'),
      h('p', {}, 'Peça que cada dupla conte um conserto: qual era o problema, qual teste ajudou e o que a peça faz. Compare as respostas com as hipóteses do início da aula.'),
    ),
    cartao('Como acompanhar a aprendizagem',
      h('p', {}, 'Observe as explicações dos estudantes, não a quantidade de TechCoins. Procure evidências de que conseguem identificar peças, separá-las por família, explicar suas funções e usar os testes para justificar um reparo.'),
      h('p', {}, 'O quadro Progresso mostra peças descobertas, diagnósticos, consultas ao manual, dicas e tentativas. As perguntas finais permitem retomar as respostas iniciais sem atribuir nota.'),
      h('p', {}, 'Na bancada, o primeiro erro de cada conserto recebe ajuda do Bit sem desconto. O segundo desconta até 5 TechCoins; o terceiro desconta até mais 5 e encerra o atendimento. Na missão de montagem e nas perguntas finais, errar não custa moedas.'),
    ),
    cartao('Para ampliar a atividade',
      h('ul', {},
        h('li', {}, 'Use cartões com nomes de peças e funções para a turma formar pares.'),
        h('li', {}, 'Peça que uma dupla invente um problema e três testes; outra dupla investiga e propõe a solução.'),
        h('li', {}, 'Discuta dúvidas comuns, como a diferença entre RAM e SSD ou por que uma tela preta também pode indicar problema no cabo.'),
      ),
      h('p', {}, h('strong', {}, 'Segurança: '), 'ninguém deve abrir aparelhos ligados na tomada nem mexer em equipamentos sem um adulto responsável.'),
    ),
    cartao('Guia completo e licença',
      h('p', {}, 'O ', h('a', { href: URL_GUIA, target: '_blank', rel: 'noopener noreferrer' }, 'GUIA_DOCENTE.md no repositório'), ' traz objetivos detalhados, respostas das perguntas, dúvidas comuns e sugestões de avaliação.'),
      h('p', {}, 'Este conteúdo segue a licença Creative Commons CC BY-NC-SA 4.0 dos materiais educacionais do projeto.'),
    ),
    botao('◀ Voltar à tela inicial', () => app.ir('inicio'), { tipo: 'secundario' }),
  );
}
