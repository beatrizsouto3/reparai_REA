import { h } from '../ui/h.js';
import { botao, falaDoBit, avatarCliente, titulo } from '../ui/componentes.js';
import { ORIGENS } from '../dados/chamados.js';
import { aceitarChamado, garantirChamadoTutorial } from '../logica/chamados.js';

export function telaTutorial(app) {
  const chamado = garantirChamadoTutorial(app.estado);
  const aceitar = () => {
    // Se o atendimento guiado já estava aberto (ex.: recarregou a página), só volta para ele.
    if (!app.estado.atendimento) {
      const resultado = aceitarChamado(app.estado, chamado.id);
      if (!resultado.ok) {
        app.avisar({ ...resultado, titulo: 'Atenção' });
        return;
      }
    }
    app.ir('bancada');
    app.atualizar();
  };

  return h('section', { class: 'tela-tutorial' },
    titulo('⭐ Primeiro dia na oficina'),
    falaDoBit('Oi! Sou o Bit, seu parceiro de oficina. Chegou a primeira mensagem de um cliente! Leia o pedido e aceite. Na bancada, faça testes e descubra qual peça tem problema. Se precisar, me peça uma dica.'),
    h('ol', { class: 'passos primeiro-dia' },
      h('li', {}, '📱 Leia o pedido do cliente.'),
      h('li', {}, '🔎 Faça testes e observe o que acontece.'),
      h('li', {}, '🛠️ Descubra a peça, a família dela e conserte.'),
    ),
    h('div', { class: 'celular' },
      h('div', { class: 'celular-topo' }, '📱 Mensagens da oficina'),
      h('div', { class: 'chamado' },
        h('div', { class: 'chamado-cliente' }, avatarCliente(chamado.cliente), h('div', {}, h('strong', {}, chamado.cliente), h('small', {}, ORIGENS[chamado.origem]))),
        h('p', { class: 'balao' }, chamado.mensagem),
        h('div', { class: 'chamado-acoes' }, botao('✔ Aceitar', aceitar, { tipo: 'sucesso' })),
      ),
    ),
  );
}
