// Testes das regras do jogo. Rode com: npm test
// Eles cobrem os critérios de aceite da seção 23 que dependem de lógica.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { criarEstadoInicial } from '../src/logica/estado.js';
import { nivelAtual, limiteChamados, concederXp } from '../src/logica/progressao.js';
import { quantidade, consumirPeca } from '../src/logica/estoque.js';
import { comprar } from '../src/logica/loja.js';
import { chamadosNoCelular, aceitarChamado, adiarChamado, todosConcluidos } from '../src/logica/chamados.js';
import {
  fazerTeste,
  escolherDiagnostico,
  escolherCategoria,
  escolherSolucao,
  cancelarAtendimento,
  finalizarAtendimento,
} from '../src/logica/atendimento.js';
import { buscarChamado, CHAMADOS } from '../src/dados/chamados.js';
import { buscarComponente } from '../src/dados/componentes.js';

// Resolve um chamado do começo ao fim, do jeito certo.
function resolver(estado, chamadoId) {
  const r = aceitarChamado(estado, chamadoId);
  assert.ok(r.ok, r.mensagem);
  const chamado = buscarChamado(chamadoId);
  for (const t of chamado.testes) fazerTeste(estado, t.id);
  assert.ok(escolherDiagnostico(estado, chamado.componente).correto);
  assert.ok(escolherCategoria(estado, buscarComponente(chamado.componente).categoria).correto);
  const opcao = chamado.acao === 'ajustar' ? { tipo: 'ajustar' } : { tipo: 'peca', componente: chamado.componente };
  const resultado = escolherSolucao(estado, opcao);
  assert.ok(resultado.correto, resultado.mensagem);
  finalizarAtendimento(estado);
  return resultado.recompensa;
}

test('estado inicial segue a seção 10.3 e 12.6', () => {
  const e = criarEstadoInicial();
  assert.equal(e.saldo, 100);
  assert.equal(e.xp, 0);
  assert.equal(e.reputacao, 0);
  assert.equal(quantidade(e, 'monitor'), 1);
  assert.equal(quantidade(e, 'cpu'), 0);
});

test('níveis seguem a tabela de XP acumulado', () => {
  assert.equal(nivelAtual(0).nivel, 1);
  assert.equal(nivelAtual(99).nivel, 1);
  assert.equal(nivelAtual(100).nivel, 2);
  assert.equal(nivelAtual(250).nivel, 3);
  assert.equal(nivelAtual(9999).nivel, 5);
});

test('XP da mesma chave só é concedido uma vez', () => {
  const e = criarEstadoInicial();
  assert.equal(concederXp(e, 'C001:concluir', 20).xp, 20);
  assert.equal(concederXp(e, 'C001:concluir', 20).xp, 0);
  assert.equal(e.xp, 20);
});

test('limite de chamados usa o menor entre nível e reputação', () => {
  const e = criarEstadoInicial();
  e.xp = 300; // nível 3 -> 4 chamados
  e.reputacao = 18; // faixa 15+ -> 3 chamados
  assert.equal(limiteChamados(e), 3);
});

test('estoque nunca fica negativo', () => {
  const e = criarEstadoInicial();
  assert.equal(consumirPeca(e, 'cpu'), false);
  assert.equal(quantidade(e, 'cpu'), 0);
});

test('comprar debita saldo e aumenta estoque; sem saldo não compra', () => {
  const e = criarEstadoInicial();
  assert.ok(comprar(e, 'monitor').ok);
  assert.equal(e.saldo, 50);
  assert.equal(quantidade(e, 'monitor'), 2);
  assert.equal(comprar(e, 'monitor').ok, true);
  assert.equal(comprar(e, 'monitor').ok, false); // saldo 0
  assert.equal(e.saldo, 0);
});

test('peça bloqueada por nível não pode ser comprada', () => {
  const e = criarEstadoInicial();
  e.saldo = 1000;
  assert.equal(comprar(e, 'cpu').ok, false);
});

test('celular no nível 1 mostra 2 chamados de nível 1', () => {
  const e = criarEstadoInicial();
  const lista = chamadosNoCelular(e);
  assert.equal(lista.length, 2);
  assert.ok(lista.every((c) => c.nivelMinimo === 1 && !c.repetivel));
});

test('adiar manda o chamado para o fim da fila', () => {
  const e = criarEstadoInicial();
  const [primeiro, segundo] = chamadosNoCelular(e);
  adiarChamado(e, primeiro.id);
  assert.equal(chamadosNoCelular(e)[0].id, segundo.id);
});

test('erros não tiram nada e diagnóstico exige o teste decisivo', () => {
  const e = criarEstadoInicial();
  aceitarChamado(e, 'C001');
  assert.equal(escolherDiagnostico(e, 'teclado').correto, false); // sem teste ainda
  fazerTeste(e, 'teste_teclas');
  assert.equal(escolherDiagnostico(e, 'monitor').correto, false);
  assert.equal(e.saldo, 100);
  assert.equal(e.xp, 0);
  assert.equal(escolherDiagnostico(e, 'teclado').correto, true);
});

test('cancelar atendimento não gasta peça', () => {
  const e = criarEstadoInicial();
  aceitarChamado(e, 'C001');
  cancelarAtendimento(e);
  assert.equal(quantidade(e, 'teclado'), 2);
  assert.equal(e.atendimento, null);
});

test('primeiros consertos batem com a simulação da seção 12.6', () => {
  const e = criarEstadoInicial();
  resolver(e, 'C002'); // mouse
  assert.deepEqual([e.saldo, e.xp, e.reputacao], [135, 45, 5]);
  resolver(e, 'C001'); // teclado
  assert.deepEqual([e.saldo, e.xp, e.reputacao], [180, 90, 5 + 5]);
  const r = resolver(e, 'C003'); // monitor
  assert.deepEqual([e.saldo, e.xp, e.reputacao], [260, 135, 15]);
  assert.equal(r.subiuDeNivel, true);
  assert.equal(nivelAtual(e.xp).nivel, 2);
  assert.equal(quantidade(e, 'monitor'), 0);
  assert.equal(limiteChamados(e), 3);
});

test('chamado concluído não paga de novo e some do celular', () => {
  const e = criarEstadoInicial();
  resolver(e, 'C002');
  assert.equal(aceitarChamado(e, 'C002').ok, false);
  assert.ok(!chamadosNoCelular(e).some((c) => c.id === 'C002'));
});

test('sem peças viáveis aparece o chamado de recuperação', () => {
  const e = criarEstadoInicial();
  e.estoque = {};
  const lista = chamadosNoCelular(e);
  assert.ok(lista.some((c) => c.repetivel));
  const antes = e.saldo;
  resolver(e, 'R001');
  assert.equal(e.saldo, antes + 10);
  assert.equal(e.xp, 0); // recuperação não dá XP
});

test('dá para zerar todos os chamados desta versão comprando peças', () => {
  const e = criarEstadoInicial();
  let voltas = 0;
  while (!todosConcluidos(e) && voltas++ < 100) {
    const lista = chamadosNoCelular(e);
    const viavel = lista.find((c) => !c.repetivel && (c.acao === 'ajustar' || quantidade(e, c.componente) > 0));
    if (viavel) {
      resolver(e, viavel.id);
      continue;
    }
    // Compra a peça do primeiro chamado da lista, se der.
    const alvo = lista.find((c) => !c.repetivel);
    if (alvo && comprar(e, alvo.componente).ok) continue;
    resolver(e, lista.find((c) => c.repetivel).id);
  }
  assert.ok(todosConcluidos(e), 'não conseguiu terminar');
  assert.ok(nivelAtual(e.xp).nivel >= 3);
  const regulares = CHAMADOS.filter((c) => !c.tutorial && !c.repetivel);
  assert.equal(e.concluidos.length, regulares.length);
});
