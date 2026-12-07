// Tela de boas-vindas: jogar, recomeçar, instruções e materiais de apoio.

import { h } from '../ui/h.js';
import { botao } from '../ui/componentes.js';
import { abrirModal } from '../ui/modal.js';
import { inicialPendente } from '../logica/inicial.js';

function comoJogar() {
  return h(
    'ol',
    { class: 'passos' },
    h('li', {}, 'Atenda o primeiro cliente com a ajuda do Bit. As peças você descobre consertando.'),
    h('li', {}, 'Abra o 📱 celular e aceite o pedido de um cliente.'),
    h('li', {}, 'Na 🛠️ bancada, faça testes e descubra qual peça tem problema.'),
    h('li', {}, 'Escolha o reparo certo e receba TechCoins, XP e reputação.'),
    h('li', {}, 'Use as TechCoins na 🛒 loja para comprar peças novas.'),
    h('li', {}, 'Ficou em dúvida? Consulte o 📖 manual. No primeiro erro do conserto, o Bit ajuda sem cobrar. O segundo custa até 5 TechCoins; o terceiro custa até mais 5 e encerra o atendimento.'),
  );
}

export function telaInicio(app) {
  const comecou = app.temProgresso();
  const jogar = () => app.ir(app.estado.tutorial.concluido ? 'oficina' : inicialPendente(app.estado) ? 'inicial' : 'tutorial');

  return h(
    'section',
    { class: 'inicio' },
    h('div', { class: 'inicio-painel' },
      h('span', { class: 'inicio-selo' }, '✨ UMA OFICINA CHEIA DE MISSÕES'),
      h('div', { class: 'inicio-marca' },
        h('div', { class: 'inicio-logo', 'aria-hidden': 'true' }, '🤖'),
        h('h1', { class: 'inicio-titulo' }, 'Reparaí'),
      ),
      h('p', { class: 'inicio-sub' }, 'Aprender tecnologia, um conserto de cada vez!'),
      h('p', { class: 'inicio-convite' }, 'Os computadores do bairro precisam da sua ajuda. Investigue as pistas, descubra a peça com problema e faça o conserto!'),
      h('div', { class: 'inicio-botoes' },
        botao(comecou ? '▶ Continuar a jogar' : '▶ Começar a jogar', jogar, { tipo: 'sucesso' }),
        botao('❓ Como jogar', () => abrirModal('Como jogar', comoJogar()), { tipo: 'secundario' }),
        botao('👩‍🏫 Guia para professores', () => app.ir('guiaDocente'), { tipo: 'secundario' }),
        botao('📜 Créditos e licença', () => app.ir('creditos'), { tipo: 'secundario' }),
        comecou && botao('↺ Começar do zero', () => {
          app.confirmar({
            titulo: 'Começar do zero?',
            mensagem: 'Todo o progresso salvo nesta oficina será apagado. Você voltará à primeira missão.',
            confirmarTexto: 'Apagar progresso',
            cancelarTexto: 'Continuar jogando',
            tipo: 'perigo',
            aoConfirmar: () => app.reiniciar(),
          });
        }, { tipo: 'reiniciar' }),
      ),
      h('div', { class: 'inicio-passos', 'aria-label': 'Como funciona o jogo' },
        h('span', {}, '📱 ', h('strong', {}, '1. Receba'), ' um pedido'),
        h('span', {}, '🔎 ', h('strong', {}, '2. Descubra'), ' a pista'),
        h('span', {}, '🛠️ ', h('strong', {}, '3. Conserte'), ' e ganhe XP'),
      ),
    ),
    h('div', { class: 'inicio-rodape' },
      h('p', {}, 'Um jogo para aprender brincando · 5º ano'),
    ),
  );
}
