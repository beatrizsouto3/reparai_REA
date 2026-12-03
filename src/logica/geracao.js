// Monta pedidos novos a partir de casos pedagógicos escritos pela equipe.
// Sorteia a ordem dos casos e os clientes; não inventa diagnósticos sem pistas.

import { CONFIG } from '../dados/config.js';
import { CHAMADOS, ORIGENS } from '../dados/chamados.js';
import { buscarComponente } from '../dados/componentes.js';
import { nivelAtual } from './progressao.js';

const NOMES = ['Ana', 'Bruno', 'Camila', 'Davi', 'Elisa', 'Felipe', 'Giovana', 'Heitor', 'Iara', 'Joana', 'Kaique', 'Lara', 'Mateus', 'Nina', 'Otávio', 'Paula', 'Ravi', 'Sofia', 'Tiago', 'Yasmin'];
const SOBRENOMES = ['Almeida', 'Barros', 'Costa', 'Dias', 'Ferreira', 'Gomes', 'Lima', 'Melo', 'Nunes', 'Oliveira', 'Pereira', 'Ramos', 'Santos', 'Teixeira', 'Vieira'];

const MODELOS = CHAMADOS.filter((c) => !c.tutorial && !c.repetivel);
const ORIGENS_IDS = Object.keys(ORIGENS).filter((id) => id !== 'cliente_recorrente');

function sortear(lista, aleatorio) {
  return lista[Math.floor(aleatorio() * lista.length)];
}

function embaralhar(lista, aleatorio) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(aleatorio() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function ehCasoDificil(chamado) {
  return chamado.nivelMinimo >= CONFIG.nivelCasosDificeis;
}

function novoNome(estado, aleatorio) {
  const bases = NOMES.flatMap((nome) => SOBRENOMES.map((sobrenome) => `${nome} ${sobrenome}`));
  const usados = new Set(estado.nomesUsados);
  const disponiveis = bases.filter((nome) => !usados.has(nome));
  let nome = disponiveis.length ? sortear(disponiveis, aleatorio) : sortear(bases, aleatorio);
  if (!disponiveis.length) {
    let numero = 2;
    while (usados.has(`${nome} ${numero}`)) numero += 1;
    nome = `${nome} ${numero}`;
  }
  estado.nomesUsados.push(nome);
  return nome;
}

export function gerarNovoChamado(estado, { tutorial = false, modeloId = null } = {}, aleatorio = Math.random) {
  const nivel = tutorial ? 1 : nivelAtual(estado.xp).nivel;
  const elegiveis = MODELOS.filter((c) => c.nivelMinimo <= nivel);
  let possiveis = elegiveis.filter((c) => !estado.modelosUsados.includes(c.id));
  if (!possiveis.length) {
    estado.modelosUsados = [];
    possiveis = elegiveis;
  }
  const outros = possiveis.filter((c) => c.id !== estado.ultimoModelo && !estado.chamadosDisponiveis.some((p) => p.modeloId === c.id));
  const dificeis = outros.filter(ehCasoDificil);
  const candidatos = [dificeis, outros, possiveis].find((lista) => lista.length);
  const modelo = modeloId ? MODELOS.find((c) => c.id === modeloId) : sortear(candidatos, aleatorio);
  if (!modelo) throw new Error(`Modelo de chamado desconhecido: ${modeloId}`);

  estado.modelosUsados.push(modelo.id);
  estado.ultimoModelo = modelo.id;
  const componente = buscarComponente(modelo.componente);
  const chamado = {
    ...modelo,
    id: `G${estado.proximoChamado++}`,
    modeloId: modelo.id,
    cliente: novoNome(estado, aleatorio),
    testes: embaralhar(modelo.testes, aleatorio),
    origem: modelo.origemFixa ? modelo.origem : sortear(ORIGENS_IDS, aleatorio),
    tutorial,
    repetivel: false,
    dicas: tutorial ? {
      testes: 'Faça o teste e leia o resultado com atenção.',
      diagnostico: 'O resultado do teste aponta para qual peça?',
      categoria: `${componente.nome}: ${componente.funcao} A qual família pertence?`,
      solucao: 'Leia o teste de novo e escolha uma solução para este caso.',
    } : modelo.dicas,
  };
  return chamado;
}
