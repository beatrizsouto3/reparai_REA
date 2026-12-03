// Livro técnico consultável sem sair da tela atual do jogo.

import { h } from '../ui/h.js';
import { abrirModal } from '../ui/modal.js';
import { iconePeca, seloCategoria } from '../ui/componentes.js';
import { COMPONENTES, buscarComponente } from '../dados/componentes.js';
import { LISTA_CATEGORIAS, CATEGORIAS } from '../dados/categorias.js';
import { CONFIG } from '../dados/config.js';

const DETALHES = {
  teclado: { onde: 'Sobre a mesa, ligado ao computador.', observar: 'Se as teclas não respondem, confira a conexão e teste antes de pensar em trocar.' },
  mouse: { onde: 'Ao lado do teclado, ligado ao computador.', observar: 'Se o ponteiro não se move, verifique a conexão e faça um teste.' },
  monitor: { onde: 'À frente de quem usa o computador.', observar: 'Uma tela apagada pede uma checagem de energia, cabos e sinal de vídeo.' },
  caixas_som: { onde: 'Perto do monitor ou da bancada.', observar: 'Sem som? Confira volume, conexão e saída de áudio antes da troca.' },
  microfone: { onde: 'Na mesa, no headset ou no próprio aparelho.', observar: 'Se a voz não chega à chamada, confira a entrada de áudio e a conexão.' },
  ssd: { onde: 'Dentro do computador ou em uma unidade externa.', observar: 'Quando arquivos ou programas não abrem, investigue o armazenamento com testes.' },
  ram: { onde: 'Encaixada na placa principal do computador.', observar: 'Travamentos e lentidão podem ter várias causas; use testes para investigar a memória.' },
  cpu: { onde: 'Encaixado na placa principal, sob o sistema de resfriamento.', observar: 'Se o computador não processa tarefas como esperado, investigue antes de mexer nessa peça.' },
};

const PAGINAS = [
  { tipo: 'capa', nome: 'Capa' },
  { tipo: 'inicio', nome: 'Comece por aqui' },
  { tipo: 'familias', nome: 'Famílias de peças' },
  ...COMPONENTES.map((componente) => ({ tipo: 'peca', nome: componente.nome, componente })),
  { tipo: 'diagnostico', nome: 'Antes de consertar' },
];

function folha(lado, numero, secao, ...conteudo) {
  return h('article', { class: `manual-folha manual-folha-${lado}` },
    h('span', { class: 'manual-folha-secao' }, secao),
    h('div', { class: 'manual-folha-conteudo' }, ...conteudo),
    h('span', { class: 'manual-folha-numero', 'aria-label': `Página ${numero}` }, numero),
  );
}

function linhaFamilia(categoria) {
  return h('li', { class: 'manual-familia' },
    seloCategoria(categoria.id),
    h('p', {}, categoria.resumo),
    h('small', {}, COMPONENTES.filter((componente) => componente.categoria === categoria.id).map((componente) => componente.nome).join(' · ')),
  );
}

function folhasDaPagina(pagina, indice, irPara) {
  if (pagina.tipo === 'capa') {
    return h('div', { class: 'manual-capa' },
      h('span', { class: 'manual-capa-selo' }, 'REPARAÍ · CADERNO DE OFICINA'),
      h('span', { class: 'manual-capa-ornamento', 'aria-hidden': 'true' }, '✦'),
      h('h2', {}, 'Manual do Técnico'),
      h('p', {}, 'Peças, pistas e consertos para cuidar dos computadores do bairro.'),
      h('button', { type: 'button', class: 'manual-abrir', onClick: () => irPara(1) }, 'Abrir o livro →'),
    );
  }

  const esquerda = indice * 2 - 1;
  const direita = indice * 2;

  if (pagina.tipo === 'inicio') {
    return [
      folha('esquerda', esquerda, '01 · PRIMEIROS PASSOS',
        h('h2', {}, 'Bem-vindo à oficina'),
        h('p', { class: 'manual-lead' }, 'Este livro acompanha você durante os chamados. Pode abrir a qualquer momento, sem gastar TechCoins nem perder o atendimento.'),
        h('ol', { class: 'manual-passos' },
          h('li', {}, h('strong', {}, 'Leia o pedido'), ' que chegou ao celular.'),
          h('li', {}, h('strong', {}, 'Teste o computador'), ' e observe as pistas.'),
          h('li', {}, h('strong', {}, 'Identifique a peça'), ' e a família a que ela pertence.'),
          h('li', {}, h('strong', {}, 'Escolha o reparo'), ' e confira o resultado.'),
        ),
        h('p', { class: 'manual-nota' }, 'O manual ajuda a estudar. O diagnóstico vem dos testes que você faz na bancada.'),
      ),
      folha('direita', direita, '02 · SUMÁRIO',
        h('h2', {}, 'Encontre uma peça'),
        h('p', {}, 'Toque em um nome para abrir o verbete. Depois, use as setas para continuar folheando.'),
        h('nav', { class: 'manual-sumario', 'aria-label': 'Sumário do manual' },
          h('button', { type: 'button', onClick: () => irPara(2) }, h('span', { class: 'manual-sumario-titulo' }, 'As famílias de peças'), h('span', { class: 'manual-sumario-linha', 'aria-hidden': 'true' }), h('span', { class: 'manual-sumario-pagina' }, '3')),
          COMPONENTES.map((componente, posicao) => h('button', { type: 'button', onClick: () => irPara(posicao + 3) }, h('span', { class: 'manual-sumario-titulo' }, componente.nome), h('span', { class: 'manual-sumario-linha', 'aria-hidden': 'true' }), h('span', { class: 'manual-sumario-pagina' }, String((posicao + 3) * 2 - 1)))),
          h('button', { type: 'button', onClick: () => irPara(PAGINAS.length - 1) }, h('span', { class: 'manual-sumario-titulo' }, 'Antes de consertar'), h('span', { class: 'manual-sumario-linha', 'aria-hidden': 'true' }), h('span', { class: 'manual-sumario-pagina' }, String((PAGINAS.length - 1) * 2 - 1))),
        ),
      ),
    ];
  }

  if (pagina.tipo === 'familias') {
    return [
      folha('esquerda', esquerda, '03 · COMO CLASSIFICAR',
        h('h2', {}, 'As famílias de peças'),
        h('p', { class: 'manual-lead' }, 'Cada componente tem uma função. Descobrir a família ajuda você a entender o caminho da informação no computador.'),
        h('ul', { class: 'manual-familias' }, LISTA_CATEGORIAS.slice(0, 3).map(linhaFamilia)),
      ),
      folha('direita', direita, '04 · COMO CLASSIFICAR',
        h('h2', {}, 'Onde a informação fica?'),
        h('ul', { class: 'manual-familias' }, LISTA_CATEGORIAS.slice(3).map(linhaFamilia)),
        h('div', { class: 'manual-comparacao' },
          h('strong', {}, 'Memória RAM ≠ SSD'),
          h('p', {}, 'A RAM guarda temporariamente o que está em uso. O SSD conserva arquivos e programas mesmo depois de desligar.'),
        ),
        h('p', { class: 'manual-nota' }, 'Atenção: uma peça pode estar perto de outra no computador e ainda ter uma função bem diferente.'),
      ),
    ];
  }

  if (pagina.tipo === 'peca') {
    const c = pagina.componente;
    const detalhes = DETALHES[c.id];
    return [
      folha('esquerda', esquerda, 'PEÇAS · IDENTIFICAÇÃO',
        h('figure', { class: 'manual-peca-ilustracao' }, iconePeca(c.id, 130), h('figcaption', {}, `FIGURA · ${c.nome}`)),
        h('h2', {}, c.nome),
        seloCategoria(c.categoria),
        c.sinonimos.length > 0 && h('p', { class: 'manual-sinonimos' }, h('strong', {}, 'Outros nomes: '), c.sinonimos.join(', ')),
        h('dl', { class: 'manual-ficha' },
          h('dt', {}, 'Onde você encontra'),
          h('dd', {}, detalhes.onde),
          h('dt', {}, 'Na loja do jogo'),
          h('dd', {}, `${c.preco} TechCoins · disponível a partir do nível ${c.nivelLoja}`),
        ),
      ),
      folha('direita', direita, 'PEÇAS · COMO FUNCIONA',
        h('h2', {}, 'Na prática'),
        h('section', { class: 'manual-bloco' }, h('h3', {}, 'Para que serve'), h('p', {}, c.funcao)),
        h('section', { class: 'manual-bloco' }, h('h3', {}, 'No dia a dia'), h('p', {}, c.exemplo)),
        h('section', { class: 'manual-bloco' }, h('h3', {}, 'O que observar'), h('p', {}, detalhes.observar)),
        c.atencao && h('aside', { class: 'manual-alerta' }, h('strong', {}, 'Atenção'), h('p', {}, c.atencao)),
        h('p', { class: 'manual-familia-rodape' }, `Família ${CATEGORIAS[c.categoria].nome}: ${CATEGORIAS[c.categoria].resumo}`),
      ),
    ];
  }

  return [
    folha('esquerda', esquerda, 'GUIA DE OFICINA',
      h('h2', {}, 'Antes de trocar uma peça'),
      h('ol', { class: 'manual-passos' },
        h('li', {}, 'Leia o pedido com atenção. Qual problema a pessoa percebeu?'),
        h('li', {}, 'Faça os testes da bancada e compare os resultados.'),
        h('li', {}, 'Use a função de cada peça para interpretar as pistas.'),
        h('li', {}, 'Só então escolha o reparo indicado pelo diagnóstico.'),
      ),
      h('p', { class: 'manual-nota' }, 'Um sintoma sozinho não prova que uma peça está quebrada.'),
    ),
    folha('direita', direita, 'GUIA DE OFICINA',
      h('h2', {}, 'Cuide do seu trabalho'),
      h('p', {}, 'Consultar este livro é gratuito. Você pode voltar a ele sempre que precisar comparar peças e famílias.'),
      h('p', {}, 'Na bancada, uma primeira resposta incorreta pode custar até ', h('strong', {}, `${CONFIG.penalidadePrimeiroErro} TechCoins`), '. Uma segunda na mesma etapa pode custar mais ', h('strong', {}, `${CONFIG.penalidadeRecusa} TechCoins`), ' e encerrar o atendimento.'),
      h('div', { class: 'manual-comparacao' },
        h('strong', {}, 'Seu próximo passo'),
        h('p', {}, 'Volte ao chamado, observe os testes e explique por que aquela peça combina com as pistas.'),
      ),
      h('p', { class: 'manual-despedida' }, 'Boa investigação! ✦'),
    ),
  ];
}

export function abrirManual(componenteId) {
  const componente = componenteId ? buscarComponente(componenteId) : null;
  let atual = componente ? PAGINAS.findIndex((pagina) => pagina.componente?.id === componente.id) : 0;
  const mobile = window.matchMedia('(max-width: 720px)').matches;
  let lado = 0;
  const folhas = h('div', { class: 'manual-folhas', 'aria-live': 'polite', 'aria-label': 'Páginas do manual' });
  const anterior = h('button', { type: 'button', class: 'manual-passar', onClick: voltar }, '← Página anterior');
  const proximo = h('button', { type: 'button', class: 'manual-passar', onClick: avancar }, 'Próxima página →');
  const indicador = h('span', { class: 'manual-indicador' });

  function mostrar(indice, paginaLado = 0) {
    atual = Math.max(0, Math.min(PAGINAS.length - 1, indice));
    lado = mobile && atual > 0 ? paginaLado : 0;
    const pagina = PAGINAS[atual];
    folhas.classList.toggle('na-capa', pagina.tipo === 'capa');
    const conteudo = folhasDaPagina(pagina, atual, mostrar);
    folhas.replaceChildren(...(Array.isArray(conteudo) ? mobile ? [conteudo[lado]] : conteudo : [conteudo]));
    folhas.scrollTop = 0;
    folhas.classList.remove('manual-virando');
    void folhas.offsetWidth;
    folhas.classList.add('manual-virando');
    anterior.disabled = atual === 0;
    proximo.disabled = atual === PAGINAS.length - 1 && (!mobile || lado === 1);
    indicador.textContent = pagina.tipo === 'capa' ? 'Capa' : mobile
      ? `Página ${atual * 2 - 1 + lado} · ${pagina.nome}`
      : `Páginas ${atual * 2 - 1}–${atual * 2} · ${pagina.nome}`;
  }

  function voltar() {
    if (mobile && atual > 0 && lado === 1) mostrar(atual, 0);
    else mostrar(atual - 1, mobile && atual > 1 ? 1 : 0);
  }

  function avancar() {
    if (mobile && atual > 0 && lado === 0) mostrar(atual, 1);
    else mostrar(atual + 1);
  }

  const aoTeclado = (evento) => {
    if (evento.altKey || evento.ctrlKey || evento.metaKey) return;
    if (evento.key === 'ArrowRight' && !proximo.disabled) {
      evento.preventDefault();
      avancar();
    } else if (evento.key === 'ArrowLeft' && !anterior.disabled) {
      evento.preventDefault();
      voltar();
    }
  };

  const livro = h('div', { class: 'manual-livro' },
    folhas,
    h('nav', { class: 'manual-navegacao', 'aria-label': 'Navegação entre páginas do manual' },
      anterior,
      h('button', { type: 'button', class: 'manual-ir-sumario', onClick: () => mostrar(1, mobile ? 1 : 0) }, 'Sumário'),
      indicador,
      proximo,
    ),
  );

  mostrar(atual);
  document.addEventListener('keydown', aoTeclado);
  abrirModal('Manual do Técnico', livro, { classe: 'modal-livro', aoFechar: () => document.removeEventListener('keydown', aoTeclado) });
}
