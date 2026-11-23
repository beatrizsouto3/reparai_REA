// Tela de boas-vindas: Jogar, Como jogar, Créditos.

import { h } from '../ui/h.js';
import { botao } from '../ui/componentes.js';
import { abrirModal } from '../ui/modal.js';

function comoJogar() {
  return h(
    'ol',
    { class: 'passos' },
    h('li', {}, 'Faça o tutorial para conhecer as peças do computador.'),
    h('li', {}, 'Abra o 📱 celular e aceite o pedido de um cliente.'),
    h('li', {}, 'Na 🛠️ bancada, faça testes e descubra qual peça tem problema.'),
    h('li', {}, 'Escolha o reparo certo e receba TechCoins, XP e reputação.'),
    h('li', {}, 'Use as TechCoins na 🛒 loja para comprar peças novas.'),
    h('li', {}, 'Ficou em dúvida? O 📖 manual está sempre aberto para você. Errar não tira pontos!'),
  );
}

export function telaInicio(app) {
  const comecou = app.temProgresso();
  const jogar = () => app.ir(app.estado.tutorial.concluido ? 'oficina' : 'tutorial');

  return h(
    'section',
    { class: 'inicio' },
    h('div', { class: 'inicio-logo', 'aria-hidden': 'true' }, '🛠️'),
    h('h1', { class: 'inicio-titulo' }, 'Reparaí'),
    h('p', { class: 'inicio-sub' }, 'Aprender tecnologia, um conserto de cada vez.'),
    h('p', {}, 'Você é dono de uma pequena assistência técnica de computadores. Ajude os clientes do bairro, descubra o que está com defeito e faça sua oficina crescer!'),
    h(
      'div',
      { class: 'inicio-botoes' },
      botao(comecou ? '▶ Continuar' : '▶ Jogar', jogar, { tipo: 'sucesso' }),
      botao('❓ Como jogar', () => abrirModal('Como jogar', comoJogar()), { tipo: 'secundario' }),
      botao('📜 Créditos e licença', () => app.ir('creditos'), { tipo: 'secundario' }),
      comecou &&
        botao('↺ Começar do zero', () => {
          if (confirm('Apagar todo o progresso salvo neste navegador?')) app.reiniciar();
        }, { tipo: 'link' }),
    ),
    h('p', { class: 'apagado pequeno' }, 'Recurso Educacional Aberto · 5º ano · BNCC Computação EF05CO05'),
  );
}
