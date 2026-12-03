// Bancada principal: os objetos da cena levam às áreas do jogo.

import { h } from '../ui/h.js';
import { decoracoesDaOficina } from '../ui/decoracao.js';
import { chamadosNoCelular, todosConcluidos } from '../logica/chamados.js';
import { montagemDisponivel } from '../logica/montagem.js';
import { perguntasLiberadas, perguntaAtual } from '../logica/perguntas.js';
import { buscarChamado } from '../dados/chamados.js';

function objeto(nome, detalhe, destino, aoClicar, destaque = false) {
  return h(
    'button',
    {
      type: 'button',
      class: `objeto-bancada objeto-${destino}${destaque ? ' objeto-destaque' : ''}`,
      onClick: aoClicar,
      'aria-label': `${nome}: ${detalhe}`,
    },
    destino === 'celular' && Number(detalhe.match(/^\d+/)?.[0]) > 0 && h('span', { class: 'objeto-notificacoes', 'aria-hidden': 'true' }, detalhe.match(/^\d+/)[0]),
    h('span', { class: 'objeto-legenda' }, h('strong', {}, nome), h('small', {}, detalhe)),
  );
}

export function telaOficina(app) {
  const { estado } = app;
  const chamados = chamadosNoCelular(estado);
  const atendimento = estado.atendimento ? buscarChamado(estado.atendimento.chamadoId, estado) : null;
  const pecasNoEstoque = Object.values(estado.estoque).reduce((total, quantidade) => total + quantidade, 0);
  const notificacoes = chamados.length + (montagemDisponivel(estado) ? 1 : 0);
  const orientacao = atendimento
    ? `O serviço de ${atendimento.cliente} está em andamento. Abra o celular para voltar à mesa de reparo.`
    : notificacoes
      ? `${notificacoes} ${notificacoes === 1 ? 'notificação espera' : 'notificações esperam'} no celular. Abra as conversas para escolher um serviço.`
      : todosConcluidos(estado)
        ? `🎉 Você alcançou o nível máximo desta versão! Abra o quadro de progresso para ${perguntasLiberadas(estado) && perguntaAtual(estado) ? 'responder às perguntas finais' : 'ver suas conquistas'}.`
        : 'Sua oficina está em dia. Explore os objetos da bancada para se preparar.';

  return h(
    'section',
    { class: 'tela-oficina bancada-principal' },
    h('div', { class: 'bancada-cena' },
      h('header', { class: 'bancada-boas-vindas' },
        h('span', { class: 'bancada-selo' }, 'SUA OFICINA'),
        h('h1', {}, 'Bancada de trabalho'),
        h('p', {}, orientacao),
      ),
      h('div', { class: 'bancada-decoracoes' }, decoracoesDaOficina(app)),
      h('nav', { class: 'bancada-objetos', 'aria-label': 'Objetos da bancada de trabalho' },
        objeto('Progresso', `${estado.concluidos.length} consertos`, 'progresso', () => app.ir('conquistas')),
        objeto('Estoque', `${pecasNoEstoque} peças`, 'estoque', () => app.ir('estoque')),
        objeto('Loja', 'Comprar peças', 'loja', () => app.ir('loja')),
        objeto('Celular', `${notificacoes} ${notificacoes === 1 ? 'notificação' : 'notificações'}`, 'celular', () => app.ir('celular'), notificacoes > 0 || !!atendimento),
        objeto('Manual', 'Consultar as peças', 'manual', () => app.abrirManual()),
      ),
      h('p', { class: 'bancada-dica' }, 'Toque em um objeto para explorar a oficina.'),
      h('button', { type: 'button', class: 'bancada-melhorar', onClick: () => app.ir('melhorias') }, '🎨 Melhorar a oficina'),
    ),
  );
}
