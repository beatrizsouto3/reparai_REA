// Celular: lista de chamados para aceitar ou adiar (seção 8).

import { h } from '../ui/h.js';
import { botao, avatarCliente, titulo } from '../ui/componentes.js';
import { ORIGENS, buscarChamado } from '../dados/chamados.js';
import { chamadosNoCelular, aceitarChamado, adiarChamado, ehViavel } from '../logica/chamados.js';
import { perspectivaTecnico } from '../ui/perspectiva.js';

function cartaoChamado(app, chamado) {
  const { estado } = app;
  const viavel = ehViavel(estado, chamado);

  return h(
    'article',
    { class: 'chamado' },
    h(
      'div',
      { class: 'chamado-cliente' },
      avatarCliente(chamado.cliente),
      h('div', {}, h('strong', {}, chamado.cliente), h('small', {}, ORIGENS[chamado.origem])),
      h('span', { class: 'chamado-pagamento' }, `🪙 ${chamado.pagamento}`),
    ),
    h('p', { class: 'balao' }, chamado.mensagem),
    chamado.repetivel && h('p', { class: 'apagado pequeno' }, 'Pedido rápido: pode aparecer de novo e não dá XP.'),
    h(
      'p',
      { class: viavel ? 'ok pequeno' : 'alerta pequeno' },
      viavel
        ? '✔ A oficina tem o que precisa para este pedido.'
        : '⚠ Falta peça no estoque. Pense em qual peça pode ser, consulte o manual e passe na loja.',
    ),
    h(
      'div',
      { class: 'chamado-acoes' },
      botao('✔ Aceitar', () => {
        const r = aceitarChamado(estado, chamado.id);
        app.avisar(r.mensagem);
        if (r.ok) {
          app.ir('bancada');
          app.atualizar();
        }
      }, { tipo: 'sucesso', desativado: !viavel || Boolean(estado.atendimento) }),
      !chamado.repetivel &&
        botao('⏸ Adiar', () => {
          app.avisar(adiarChamado(estado, chamado.id).mensagem);
          app.atualizar();
        }, { tipo: 'secundario' }),
    ),
  );
}

export function telaCelular(app) {
  const { estado } = app;
  const chamados = chamadosNoCelular(estado);
  const emAtendimento = estado.atendimento ? buscarChamado(estado.atendimento.chamadoId) : null;

  return h(
    'section',
    { class: 'tela-celular' },
    titulo('📱 Meu celular', 'Leio os pedidos e decido qual atendimento assumir.'),
    perspectivaTecnico(
      'O celular vibra na minha mão',
      'Antes de aceitar, comparo o sintoma com os testes disponíveis e confiro se tenho a peça no estoque. Posso adiar um pedido para voltar a ele depois.',
      'perspectiva-celular',
    ),
    h(
      'div',
      { class: 'celular' },
      h('div', { class: 'celular-topo' }, `Mensagens · ${chamados.length} pedido(s)`),
      emAtendimento &&
        h(
          'div',
          { class: 'cartao destaque' },
          `🛠️ Você está atendendo ${emAtendimento.cliente}. `,
          botao('Ir para a bancada', () => app.ir('bancada')),
        ),
      chamados.length === 0
        ? h('p', { class: 'apagado' }, 'Nenhum pedido novo agora. Suba de nível para receber mais clientes!')
        : chamados.map((c) => cartaoChamado(app, c)),
    ),
  );
}
