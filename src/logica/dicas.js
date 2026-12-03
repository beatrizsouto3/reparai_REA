import { buscarChamado } from '../dados/chamados.js';
import { buscarComponente } from '../dados/componentes.js';
import { CATEGORIAS } from '../dados/categorias.js';

function dicasDosTestes(atendimento, chamado, funcao) {
  const faltam = chamado.testes.filter((t) => !atendimento.testesFeitos.includes(t.id));
  if (faltam.length === chamado.testes.length) return ['Comece por um teste. Escolha um na faixa de baixo e examine.'];
  if (faltam.length) return [`Você já viu ${atendimento.testesFeitos.length} de ${chamado.testes.length} pistas. Falta: ${faltam[0].nome.toLowerCase()}.`];
  return ['Compare as pistas. Em qual delas algo deu errado?', `Procure a peça que faz isto: ${funcao}`];
}

export function dicasDaEtapa(estado) {
  const { atendimento } = estado;
  if (!atendimento) return [];
  const chamado = buscarChamado(atendimento.chamadoId, estado);
  const componente = buscarComponente(chamado.componente);
  if (atendimento.etapa === 'testes') return dicasDosTestes(atendimento, chamado, componente.funcao);
  if (atendimento.etapa === 'categoria') {
    return [`Lembre o que a peça faz: ${componente.funcao}`, `Procure o grupo que faz isto: ${CATEGORIAS[componente.categoria].resumo}`];
  }
  if (atendimento.etapa !== 'solucao') return [];
  if (chamado.acao === 'ajustar') return ['Releia as pistas. Alguma delas já resolveu o problema?', 'O problema sumiu durante o teste. Será que precisa gastar uma peça?'];
  const peca = buscarComponente(chamado.pecaSolucao ?? chamado.componente);
  return ['Releia as pistas. O que está com problema ou faltando?', `Procure no estoque a peça que faz isto: ${peca.funcao}`];
}

export function pedirDica(estado, grau) {
  const dicas = dicasDaEtapa(estado);
  if (!dicas.length) return null;
  estado.estatisticas.dicas += 1;
  return dicas[Math.min(grau, dicas.length - 1)];
}
