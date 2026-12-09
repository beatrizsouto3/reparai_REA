// Bancada fotográfica: o equipamento ocupa a cena e as pistas vêm da inspeção.
// As regras de pontuação, diagnóstico e reparo continuam em logica/atendimento.js.

import { h } from '../ui/h.js';
import { botao, iconePeca, seloCategoria, avatarCliente, falaDoBit } from '../ui/componentes.js';
import { COMPONENTES, buscarComponente } from '../dados/componentes.js';
import { LISTA_CATEGORIAS } from '../dados/categorias.js';
import { buscarChamado } from '../dados/chamados.js';
import { dicasDaEtapa, pedirDica } from '../logica/dicas.js';
import { falaFinalDoCliente } from '../logica/clientes.js';
import { nivelAtual } from '../logica/progressao.js';
import {
  fazerTeste, testarTecla, testeFoiFeito, pistasSuficientes,
  escolherDiagnostico, escolherCategoria, opcoesDeSolucao, escolherSolucao,
  finalizarAtendimento, cancelarAtendimento, tituloDaBancada, fotoMostraEquipamento,
} from '../logica/atendimento.js';

const TECLAS = [
  ['Q', 31, 14], ['W', 54, 14], ['E', 76, 14],
  ['A', 32, 49], ['S', 54, 49], ['D', 76, 49],
  ['Z', 32, 84], ['X', 54, 84], ['C', 76, 84],
];

const FOTO_COMPUTADOR = 'assets/cenarios/bancada.jpg';

const PASSOS = { testes: '1 · Investigar', categoria: '2 · Classificar', solucao: '3 · Consertar' };

function imagemDoCaso(chamado, teste, mostraEquipamento) {
  if (teste?.foto) return `assets/reparos/${teste.foto}.jpg`;
  if (!mostraEquipamento) return FOTO_COMPUTADOR;
  if (chamado.pecaSolucao === 'cabo_usb') return teste?.id === 'cabo_usb' ? 'assets/reparos/cabo-usb-danificado.jpg' : 'assets/reparos/teclado-cabo-solto-mesa.jpg';
  if (chamado.pecaSolucao === 'cabo_hdmi') return teste?.id === 'cabo_hdmi' ? 'assets/reparos/cabo-hdmi-danificado.jpg' : 'assets/reparos/monitor.jpg';
  if (chamado.componente === 'teclado') {
    if (teste?.id === 'teste_teclas') return 'assets/reparos/teclado-teclas.jpg';
    if (teste?.id?.includes('cabo')) return `assets/reparos/teclado-cabo-${chamado.acao === 'ajustar' ? 'solto' : 'ok'}.jpg`;
    return chamado.acao === 'ajustar' ? 'assets/reparos/teclado-cabo-solto-mesa.jpg' : 'assets/reparos/teclado.jpg';
  }
  if (chamado.componente === 'monitor' && /rach|quebr/i.test(chamado.mensagem)) return 'assets/reparos/monitor-rachado.jpg';
  if (chamado.componente === 'monitor' && teste?.id === 'cabo_video' && chamado.acao === 'ajustar') return 'assets/reparos/monitor-cabo-solto.jpg';
  if (chamado.componente === 'mouse') return chamado.acao === 'ajustar' ? 'assets/reparos/mouse.jpg' : 'assets/reparos/mouse-conectado.jpg';
  return `assets/reparos/${chamado.componente}.jpg`;
}

function pontoDeInspecao(chamado, teste) {
  if (teste.id === 'cabo_usb') return { x: 65, y: 78 };
  if (teste.id === 'cabo_hdmi') return { x: 67, y: 78 };
  if (chamado.componente === 'teclado' && teste.id.includes('cabo')) return { x: chamado.acao === 'ajustar' ? 60 : 68, y: 47 };
  if (chamado.componente === 'monitor' && teste.id === 'cabo_video') return { x: chamado.acao === 'ajustar' ? 60 : 82, y: 52 };
  if (chamado.componente === 'mouse' && (teste.id === 'porta_usb' || teste.id === 'cabo_mouse')) return { x: chamado.acao === 'ajustar' ? 71 : 88, y: 48 };
  if (chamado.componente === 'ssd' && teste.id === 'reconhece') return { x: 65, y: 70 };
  if (chamado.componente === 'caixas_som' && teste.id === 'saida_audio') return { x: 75, y: 75 };
  return { x: 50, y: 50 };
}

function dicaDaEtapa(app, chamado, teste) {
  const { etapa } = app.estado.atendimento;
  if (etapa === 'testes') {
    if (!teste) return chamado.dicas?.[pistasSuficientes(app.estado) ? 'diagnostico' : 'testes'] ?? 'Escolha uma investigação na faixa inferior para examinar o equipamento.';
    if (teste.id === 'teste_teclas' && chamado.componente === 'teclado') return 'Toque nas teclas da foto. Cada uma mostra se respondeu; você pode continuar testando.';
    return testeFoiFeito(app.estado, teste.id)
      ? chamado.dicas?.diagnostico ?? 'Compare esta observação com as outras pistas antes de responder.'
      : 'Toque no ponto de inspeção da foto para observar o resultado.';
  }
  if (etapa === 'categoria') return chamado.dicas?.categoria ?? 'Pense na função da peça: ela recebe, mostra, processa ou guarda informações?';
  return chamado.dicas?.solucao ?? 'Use as observações dos testes para decidir entre ajustar e usar uma peça do estoque.';
}

function etapaDaDica(estado) {
  const { etapa, testesFeitos } = estado.atendimento;
  return `${etapa}:${testesFeitos.length}`;
}

function dicaVisivel(app) {
  return app.ui.dica?.etapa === etapaDaDica(app.estado) ? app.ui.dica : null;
}

function mostrarDica(app) {
  const grau = (dicaVisivel(app)?.grau ?? -1) + 1;
  app.ui.dica = { etapa: etapaDaDica(app.estado), grau, texto: pedirDica(app.estado, grau) };
  app.atualizar();
}

function responder(app, resultado) {
  app.som(resultado.recompensa ? 'conclusao' : resultado.correto ? 'acerto' : 'erro');
  app.ui.feedback = { correto: resultado.correto, texto: resultado.mensagem };
  app.ui.focoTeste = null;
  app.ui.ultimaTecla = null;
  app.ui.escolhendoDiagnostico = false;
  const [primeiraDica] = resultado.correto || resultado.recusado ? [] : dicasDaEtapa(app.estado);
  const textoDaDica = [primeiraDica, resultado.avisoBit].filter(Boolean).join(' ');
  app.ui.dica = textoDaDica ? { etapa: etapaDaDica(app.estado), grau: 0, texto: textoDaDica } : null;
  app.atualizar();
}

const LEITURAS = {
  teste_teclado: ['Resposta do teclado', 'SEM RESPOSTA'],
  volume: ['Áudio', 'NÍVEL ATIVO'],
  saida_audio: ['Saída de som', 'CORRETA'],
  som_teste: ['Sinal de áudio', 'SEM RESPOSTA'],
  mudo: ['Configuração', 'TUDO ATIVO'],
  gravar: ['Gravação', 'SILÊNCIO'],
  espaco: ['Espaço para arquivos', 'QUASE CHEIO'],
  uso_memoria: ['Programas abertos', 'NO LIMITE'],
  reconhece: ['Arquivos', 'NÃO ENCONTRADOS'],
  teste_cpu: ['Processador', 'TESTE APROVADO'],
  fone: ['Som no fone', 'SOM PRESENTE'],
  programas: ['Programas abertos', 'FUNCIONANDO'],
  contas_ok: ['Teste de contas', 'CONCLUÍDO'],
  contas_falha: ['Teste de contas', 'FALHA NO MEIO'],
  salvar: ['Arquivo salvo', 'NÃO ENCONTRADO'],
  fotos: ['Programas abertos', 'SEM ESPAÇO'],
  arquivos_ok: ['Arquivos', 'ABREM NORMAL'],
  lugar_ok: ['Programas abertos', 'ESPAÇO LIVRE'],
  voz_ok: ['Gravação', 'VOZ GRAVADA'],
  volume_ok: ['Volume', 'NÍVEL ALTO'],
  saida_errada: ['Saída de som', 'OUTRO APARELHO'],
  pelo_teclado: ['Programas', 'ABREM NORMAL'],
  respostas: ['Computador', 'RESPONDE RÁPIDO'],
  outro_clique: ['Cliques', 'SEM RESPOSTA'],
  outro_video: ['Outro vídeo', 'SEM SOM'],
  memoria: ['Memória RAM', 'TESTE APROVADO'],
  armazenamento: ['SSD', 'RESPOSTA NORMAL'],
  liga: ['Inicialização', 'COMPUTADOR LIGADO'],
  teste_mouse: ['Movimento', 'SEM RESPOSTA'],
  outro_pc: ['Vídeo', 'SEM IMAGEM'],
};

function leituraDoTeste(chamado, teste, feito) {
  if (!teste || !LEITURAS[teste.id]) return null;
  let [nome, resultado] = LEITURAS[teste.id];
  if (teste.id === 'volume' && chamado.acao === 'ajustar') resultado = 'MUDO ATIVADO';
  if (teste.id === 'mudo' && chamado.acao === 'ajustar') resultado = 'MUDO ATIVADO';
  if (teste.id === 'espaco' && chamado.componente === 'ram') resultado = 'ESPAÇO LIVRE';
  if (teste.id === 'teste_mouse' && chamado.acao === 'ajustar') resultado = 'MOVIMENTO NORMAL';
  const falha = /SEM |MUDO|FALHA|LIMITE|CHEIO|NÃO /.test(resultado);
  return h('div', { class: `bancada-leitura${feito ? (falha ? ' falha' : ' normal') : ' pendente'}`, 'aria-live': 'polite' },
    h('span', { class: 'bancada-leitura-cabecalho' }, 'PAINEL DE DIAGNÓSTICO'),
    h('strong', {}, nome),
    h('div', { class: 'bancada-leitura-onda', 'aria-hidden': 'true' },
      [3, 7, 5, 10, 4, 8, 6, 9, 4, 7, 3, 6].map((altura) => h('i', { style: { height: `${feito ? altura * (falha ? .45 : 1) : 1.5}px` } }))),
    h('span', { class: 'bancada-leitura-resultado' }, feito ? resultado : 'AGUARDANDO INSPEÇÃO'),
  );
}

function fotoDaBancada(app, chamado, teste) {
  const mostraEquipamento = fotoMostraEquipamento(app.estado);
  const caminho = imagemDoCaso(chamado, teste, mostraEquipamento);
  const computador = caminho === FOTO_COMPUTADOR;
  const teclasAtivas = app.estado.atendimento.etapa === 'testes' && teste?.id === 'teste_teclas' && chamado.componente === 'teclado';
  const testadas = app.estado.atendimento.teclasTestadas ?? [];
  const feito = teste && testeFoiFeito(app.estado, teste.id);
  const ponto = teste && !computador ? pontoDeInspecao(chamado, teste) : { x: 50, y: 50 };

  const lona = h('div', { class: `bancada-foto-lona${teste && !teclasAtivas ? ' zoom' : ''}`, style: { '--origem-zoom': `${ponto.x}% ${ponto.y}%` } },
    h('img', {
      src: caminho,
      class: computador && 'foto-computador',
      alt: mostraEquipamento ? `Fotografia de ${buscarComponente(chamado.componente).nome} na mesa de trabalho` : 'Fotografia da inspeção do computador do cliente',
      draggable: 'false',
    }),
    teclasAtivas && TECLAS.map(([tecla, x, y]) => {
      const falha = ['A', 'S', 'D'].includes(tecla);
      const testada = testadas.includes(tecla);
      return h('button', {
        'data-foco': `tecla-${tecla}`,
        class: `bancada-tecla-real${testada ? ` testada ${falha ? 'falhou' : 'funcionou'}` : ''}`,
        type: 'button',
        style: { left: `${x}%`, top: `${y}%` },
        'aria-label': `Testar tecla ${tecla}${testada ? (falha ? ': não respondeu' : ': funcionou') : ''}`,
        onClick: () => {
          app.ui.fotoScroll = viewport.scrollLeft;
          const resultado = testarTecla(app.estado, tecla);
          app.ui.ultimaTecla = resultado.mensagem;
          app.ui.feedback = null;
          app.atualizar();
        },
      }, h('span', { class: 'texto-acessivel' }, `Tecla ${tecla}`));
    }),
    app.estado.atendimento.etapa === 'testes' && teste && !teclasAtivas && !feito && h('button', {
      class: 'bancada-ponto-investigar', type: 'button',
      'data-foco': `teste-${teste.id}`,
      style: { left: `${ponto.x}%`, top: `${ponto.y}%` },
      'aria-label': `Examinar: ${teste.nome}`,
      onClick: () => {
        app.ui.fotoScroll = viewport.scrollLeft;
        fazerTeste(app.estado, teste.id);
        app.ui.feedback = null;
        app.atualizar();
      },
    }, '⌕', h('span', {}, 'Examinar aqui')),
  );
  const viewport = h('div', { class: 'bancada-foto-viewport', 'aria-label': 'Equipamento na mesa de trabalho' }, lona,
    leituraDoTeste(chamado, teste, feito),
    teclasAtivas && h('span', { class: 'bancada-deslize', 'aria-hidden': 'true' }, '← Deslize para testar outras teclas →'),
  );
  window.requestAnimationFrame(() => {
    if (!viewport.isConnected) return;
    const disponivel = viewport.scrollWidth - viewport.clientWidth;
    const centroDoPonto = (viewport.scrollWidth * ponto.x) / 100 - viewport.clientWidth / 2;
    viewport.scrollLeft = app.ui.fotoScroll ?? (teclasAtivas ? Math.min(disponivel, viewport.scrollWidth * .16) : centroDoPonto);
  });
  return viewport;
}

function controlesTestes(app, chamado) {
  const { estado } = app;
  const testes = chamado.testes.map((teste) => {
    const feito = testeFoiFeito(estado, teste.id);
    return h('button', {
      class: `bancada-acao-teste${app.ui.focoTeste === teste.id ? ' ativo' : ''}${feito ? ' feito' : ''}`,
      type: 'button',
      'aria-pressed': String(app.ui.focoTeste === teste.id),
      'data-foco': `teste-${teste.id}`,
      onClick: () => {
        app.ui.focoTeste = teste.id;
        app.ui.ultimaTecla = null;
        app.ui.escolhendoDiagnostico = false;
        app.ui.fotoScroll = null;
        app.desenhar();
      },
    }, h('span', { 'aria-hidden': 'true' }, feito ? '✓' : '⌕'), teste.nome);
  });
  const podeResponder = pistasSuficientes(estado);
  return [
    h('div', { class: 'bancada-faixa-titulo' }, h('strong', {}, app.ui.escolhendoDiagnostico ? 'Qual equipamento apresentou o problema?' : 'Escolha o que investigar'), h('span', {}, `${estado.atendimento.testesFeitos.length}/${chamado.testes.length} testes observados`)),
    app.ui.escolhendoDiagnostico
      ? h('div', { class: 'bancada-opcoes-rolagem', 'data-rolagem': 'diagnostico' }, COMPONENTES.filter((c) => c.categoria !== 'conexao').map((c) => h('button', { class: 'bancada-opcao', type: 'button', onClick: () => responder(app, escolherDiagnostico(estado, c.id)) }, iconePeca(c.id, 42), h('span', {}, c.nome))))
      : h('div', { class: 'bancada-opcoes-rolagem', 'data-rolagem': 'testes' }, testes),
    h('div', { class: 'bancada-faixa-rodape' },
      app.ui.escolhendoDiagnostico
        ? botao('← Voltar aos testes', () => { app.ui.escolhendoDiagnostico = false; app.desenhar(); }, { tipo: 'secundario' })
        : botao('Responder qual peça é', () => { app.ui.escolhendoDiagnostico = true; app.ui.focoTeste = null; app.ui.fotoScroll = null; app.desenhar(); }, { desativado: !podeResponder }),
      h('small', {}, podeResponder ? 'Você já pode dar seu diagnóstico.' : 'Encontre a pista decisiva antes de responder.'),
    ),
  ];
}

function controlesCategoria(app, chamado) {
  return [
    h('div', { class: 'bancada-faixa-titulo' }, h('strong', {}, `A qual grupo pertence ${buscarComponente(chamado.componente).nome}?`)),
    h('div', { class: 'bancada-opcoes-rolagem', 'data-rolagem': 'categoria' }, LISTA_CATEGORIAS.map((categoria) => h('button', {
      class: 'bancada-opcao bancada-opcao-grupo', type: 'button',
      onClick: () => responder(app, escolherCategoria(app.estado, categoria.id)),
    }, h('span', { class: 'grupo-cor', style: { background: categoria.cor }, 'aria-hidden': 'true' }), h('span', { class: 'grupo-texto' }, h('strong', {}, categoria.nome), h('small', {}, categoria.resumo))))),
  ];
}

function controlesSolucao(app) {
  const opcoes = opcoesDeSolucao(app.estado);
  return [
    h('div', { class: 'bancada-faixa-titulo' }, h('strong', {}, 'Escolha como consertar'), h('span', {}, 'Peças disponíveis no seu estoque')),
    h('div', { class: 'bancada-opcoes-rolagem', 'data-rolagem': 'solucao' }, opcoes.map((opcao) => opcao.tipo === 'ajustar'
      ? h('button', { class: 'bancada-opcao bancada-opcao-ajustar', type: 'button', onClick: () => responder(app, escolherSolucao(app.estado, opcao)) }, h('span', { class: 'bancada-opcao-emoji', 'aria-hidden': 'true' }, '🔧'), h('span', {}, 'Ajustar sem troca'), h('small', {}, 'cabo solto ou configuração'))
      : h('button', { class: 'bancada-opcao', type: 'button', onClick: () => responder(app, escolherSolucao(app.estado, opcao)) }, iconePeca(opcao.componente, 42), h('span', {}, buscarComponente(opcao.componente).nome), h('small', {}, opcao.treinamento ? 'treinamento' : `${opcao.quantidade} no estoque`)))),
  ];
}

function resultadoFinal(app, chamado) {
  const { estado } = app;
  const recusado = estado.atendimento.etapa === 'recusado';
  const recompensa = estado.atendimento.recompensa;
  return h('div', { class: 'bancada-resultado-final', role: 'status' },
    h('h1', {}, recusado ? 'O cliente encerrou o atendimento' : chamado.tutorial ? 'Treinamento concluído!' : 'Reparo concluído!'),
    h('p', {}, recusado
      ? `Depois de três respostas incorretas neste conserto, ${chamado.cliente} encerrou o pedido. Você pode usar as pistas no próximo serviço.`
      : chamado.explicacao),
    h('div', { class: 'cliente-final' }, avatarCliente(chamado.cliente, recusado ? 'triste' : 'feliz'), h('p', {}, `${chamado.cliente}: “${falaFinalDoCliente(chamado, recusado)}”`)),
    recusado && falaDoBit('Errar faz parte de aprender. No próximo pedido, compare as pistas e me peça uma dica!'),
    !recusado && !chamado.tutorial && h('p', { class: 'bancada-recompensa' }, `🪙 +${recompensa.moedas} TechCoins   ⭐ +${recompensa.xp} XP${recompensa.reputacao ? `   👍 +${recompensa.reputacao} reputação` : ''}`),
    !recusado && recompensa.subiuDeNivel && h('p', {}, `Novo nível: ${nivelAtual(estado.xp).titulo}!`),
    !recusado && recompensa.descobertas?.length > 0 && h('p', { class: 'bancada-descoberta' }, `🔍 Peça descoberta: ${recompensa.descobertas.map((id) => buscarComponente(id).nome).join(' e ')}. Veja no quadro de progresso.`),
    !recusado && recompensa.conquistas.length > 0 && h('p', {}, `Conquista: ${recompensa.conquistas.map((c) => c.nome).join(', ')}`),
    recusado && h('p', {}, `TechCoins perdidas neste atendimento: ${estado.atendimento.moedasPerdidas ?? 0}.`),
    botao(recusado ? 'Ver novos pedidos' : chamado.tutorial ? 'Abrir sua oficina' : 'Voltar à oficina', () => {
      finalizarAtendimento(estado);
      app.ir(recusado ? (chamado.tutorial ? 'tutorial' : 'celular') : 'oficina');
      app.atualizar();
    }, { tipo: recusado ? 'secundario' : 'sucesso' }),
  );
}

export function telaBancada(app) {
  const { estado } = app;
  if (!estado.atendimento) return h('section', { class: 'tela-bancada-vazia cena-interna' }, h('h1', {}, 'Mesa de trabalho livre'), h('p', {}, 'Aceite uma conversa no celular para começar.'), botao('Abrir o celular', () => app.ir('celular')));

  const chamado = buscarChamado(estado.atendimento.chamadoId, estado);
  const etapa = estado.atendimento.etapa;
  const teste = etapa === 'testes' ? chamado.testes.find((t) => t.id === app.ui.focoTeste) : null;
  const finalizado = etapa === 'concluido' || etapa === 'recusado';
  const observacao = teste && testeFoiFeito(estado, teste.id) ? teste.resultado : null;
  const controles = etapa === 'testes' ? controlesTestes(app, chamado) : etapa === 'categoria' ? controlesCategoria(app, chamado) : etapa === 'solucao' ? controlesSolucao(app) : null;

  return h('section', { class: 'tela-bancada-imersiva cena-interna' },
    h('div', { class: 'bancada-enunciado' },
      h('div', { class: 'bancada-enunciado-principal' },
        h('span', { class: 'bancada-etapa' }, PASSOS[etapa] ?? 'Serviço finalizado'),
        h('h1', {}, tituloDaBancada(estado)),
        h('div', { class: 'bancada-cliente' }, avatarCliente(chamado.cliente), h('p', { class: 'bancada-pedido' }, `${chamado.cliente}: “${chamado.mensagem}”`)),
        !finalizado && h('p', { class: 'bancada-instrucao' }, dicaDaEtapa(app, chamado, teste)),
        app.ui.ultimaTecla && h('p', { class: 'bancada-observacao-tecla', role: 'status' }, app.ui.ultimaTecla),
        observacao && h('p', { class: 'bancada-observacao', role: 'status' }, `Observação: ${observacao}`),
        app.ui.feedback?.texto && h('p', { class: `bancada-feedback ${app.ui.feedback.correto ? 'correto' : 'erro'}`, role: 'status' }, app.ui.feedback.texto),
        !finalizado && dicaVisivel(app) && h('div', { role: 'status' }, falaDoBit(dicaVisivel(app).texto)),
      ),
      !finalizado && h('div', { class: 'bancada-enunciado-acoes' },
        botao('🤖 Dica do Bit', () => mostrarDica(app), { tipo: 'secundario' }),
        botao('Manual', () => app.abrirManual(), { tipo: 'secundario' }),
        !chamado.tutorial && botao('Cancelar pedido', () => {
          app.confirmar({
            titulo: 'Cancelar este pedido?',
            mensagem: 'O pedido voltará para o celular. Nenhuma peça será gasta e você poderá aceitá-lo novamente. Os erros que você já cometeu nele continuam contando.',
            confirmarTexto: 'Cancelar pedido',
            cancelarTexto: 'Continuar conserto',
            aoConfirmar: () => {
              cancelarAtendimento(estado);
              app.ir('celular');
              app.atualizar();
            },
          });
        }, { tipo: 'cancelar' }),
      ),
    ),
    fotoDaBancada(app, chamado, teste),
    finalizado ? resultadoFinal(app, chamado) : h('div', { class: 'bancada-faixa-acoes' }, controles),
  );
}
