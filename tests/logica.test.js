import { test } from 'node:test';
import assert from 'node:assert/strict';

import { criarEstadoInicial, mesclarComInicial } from '../src/logica/estado.js';
import { destinoAoContinuar } from '../src/logica/navegacao.js';
import { nivelAtual, concederXp } from '../src/logica/progressao.js';
import { quantidade, consumirPeca } from '../src/logica/estoque.js';
import { comprar } from '../src/logica/loja.js';
import { chamadosNoCelular, aceitarChamado, adiarChamado, garantirChamadoTutorial, todosConcluidos } from '../src/logica/chamados.js';
import { novoAtendimento, fazerTeste, testarTecla, escolherDiagnostico, escolherCategoria, escolherSolucao, cancelarAtendimento, finalizarAtendimento, clienteCitouEquipamento, tituloDaBancada, fotoMostraEquipamento, encerrarServicoTerminado } from '../src/logica/atendimento.js';
import { CHAMADOS, buscarChamado, DICAS_PRIMEIRO_CONSERTO } from '../src/dados/chamados.js';
import { buscarComponente, COMPONENTES } from '../src/dados/componentes.js';
import { ROSTOS, FALAS_FINAIS } from '../src/dados/clientes.js';
import { tracosDoCliente, falaFinalDoCliente } from '../src/logica/clientes.js';
import { dicasDaEtapa, pedirDica } from '../src/logica/dicas.js';
import { PERGUNTAS_INICIAIS } from '../src/dados/inicial.js';
import { inicialPendente, proximaInicial, responderInicial, pularInicial, acertosIniciais, inicialCompleta, podeCompararInicial } from '../src/logica/inicial.js';
import { gerarNovoChamado, ehCasoDificil } from '../src/logica/geracao.js';
import { MONTAGEM } from '../src/dados/montagem.js';
import { PERGUNTAS } from '../src/dados/perguntas.js';
import { montagemDisponivel, aceitarMontagem, colocarPeca, montagemCompleta, concluirMontagem } from '../src/logica/montagem.js';
import { perguntasLiberadas, perguntaAtual, responderPergunta, resumoDasPerguntas, recomecarPerguntas } from '../src/logica/perguntas.js';
import { MELHORIAS } from '../src/dados/melhorias.js';
import { temMelhoria, comprarMelhoria } from '../src/logica/melhorias.js';
import { CONQUISTAS } from '../src/dados/conquistas.js';
import { CATEGORIAS } from '../src/dados/categorias.js';
import { verificarConquistas } from '../src/logica/conquistas.js';
import { descobrirPecas, pecaDescoberta } from '../src/logica/descobertas.js';

function pronto() {
  const estado = criarEstadoInicial();
  estado.tutorial.concluido = true;
  return estado;
}

test('Continuar retoma a atividade salva, inclusive no primeiro conserto', () => {
  const estado = criarEstadoInicial();
  assert.equal(destinoAoContinuar(estado), 'inicial');
  estado.inicial.feito = true;
  assert.equal(destinoAoContinuar(estado), 'tutorial');
  estado.atendimento = { ...novoAtendimento('G1'), etapa: 'categoria' };
  assert.equal(destinoAoContinuar(mesclarComInicial(JSON.parse(JSON.stringify(estado)))), 'bancada');
  estado.atendimento = null;
  estado.tutorial.concluido = true;
  assert.equal(destinoAoContinuar(estado), 'oficina');
  estado.montagem.aceita = true;
  assert.equal(destinoAoContinuar(estado), 'montagem');
});

function resolver(estado, chamadoId) {
  const aceite = aceitarChamado(estado, chamadoId);
  assert.ok(aceite.ok, aceite.mensagem);
  const chamado = buscarChamado(chamadoId, estado);
  for (const teste of chamado.testes) fazerTeste(estado, teste.id);
  assert.ok(escolherDiagnostico(estado, chamado.componente).correto);
  assert.ok(escolherCategoria(estado, buscarComponente(chamado.componente).categoria).correto);
  const opcao = chamado.acao === 'ajustar' ? { tipo: 'ajustar' } : { tipo: 'peca', componente: chamado.pecaSolucao ?? chamado.componente };
  const resultado = escolherSolucao(estado, opcao);
  assert.ok(resultado.correto, resultado.mensagem);
  finalizarAtendimento(estado);
  return resultado.recompensa;
}

test('estado inicial, níveis e XP único', () => {
  const e = criarEstadoInicial();
  assert.deepEqual([e.saldo, e.xp, e.reputacao], [100, 0, 0]);
  assert.equal(quantidade(e, 'monitor'), 1);
  assert.equal(nivelAtual(100).nivel, 2);
  assert.equal(nivelAtual(700).nivel, 5);
  assert.equal(concederXp(e, 'teste', 20).xp, 20);
  assert.equal(concederXp(e, 'teste', 20).xp, 0);
});

test('compras respeitam saldo, nível e estoque', () => {
  const e = criarEstadoInicial();
  assert.equal(consumirPeca(e, 'cpu'), false);
  assert.ok(comprar(e, 'monitor').ok);
  assert.equal(e.saldo, 50);
  assert.equal(quantidade(e, 'monitor'), 2);
  assert.equal(comprar(e, 'cpu').ok, false);
});

test('cabos entram no aprendizado e pertencem ao grupo conexão', () => {
  const e = criarEstadoInicial();
  assert.ok(CHAMADOS.some((c) => c.pecaSolucao === 'cabo_usb') && CHAMADOS.some((c) => c.pecaSolucao === 'cabo_hdmi'));
  assert.equal(buscarComponente('cabo_hdmi').categoria, 'conexao');
  assert.equal(buscarComponente('cabo_usb').categoria, 'conexao');
});

test('fila gera clientes únicos, varia problemas e mantém pedidos após recarregar', () => {
  const e = pronto();
  const primeiros = chamadosNoCelular(e);
  assert.equal(primeiros.length, 2);
  assert.equal(new Set(primeiros.map((c) => c.cliente)).size, 2);
  assert.equal(new Set(primeiros.map((c) => c.modeloId)).size, 2);
  const salvo = mesclarComInicial(JSON.parse(JSON.stringify(e)));
  assert.deepEqual(chamadosNoCelular(salvo).map((c) => c.id), primeiros.map((c) => c.id));
  adiarChamado(salvo, primeiros[0].id);
  assert.equal(chamadosNoCelular(salvo)[1].id, primeiros[0].id);
});

test('primeiro erro é gratuito, segundo custa 5 e terceiro encerra o pedido', () => {
  const e = pronto();
  e.estoque = Object.fromEntries(COMPONENTES.map((c) => [c.id, 2]));
  const chamado = chamadosNoCelular(e)[0];
  assert.ok(aceitarChamado(e, chamado.id).ok);
  for (const teste of chamado.testes) fazerTeste(e, teste.id);
  const errado1 = COMPONENTES.find((c) => c.id !== chamado.componente).id;
  const errado2 = COMPONENTES.find((c) => c.id !== chamado.componente && c.id !== errado1).id;
  const primeira = escolherDiagnostico(e, errado1);
  assert.deepEqual([primeira.desconto, primeira.recusado, e.saldo], [0, false, 100]);
  assert.match(primeira.avisoBit, /errar mais uma vez.*5 TechCoins/);
  const segunda = escolherDiagnostico(e, errado2);
  assert.deepEqual([segunda.desconto, segunda.recusado, e.saldo], [5, false, 95]);
  const terceira = escolherDiagnostico(e, errado1);
  assert.deepEqual([terceira.desconto, terceira.recusado, e.saldo], [5, true, 90]);
  assert.equal(e.atendimento.moedasPerdidas, 10);
  assert.equal(e.atendimento.etapa, 'recusado');
  assert.equal(escolherDiagnostico(e, chamado.componente).correto, false);
  assert.equal(e.xp, 0);
  finalizarAtendimento(e);
  const novos = chamadosNoCelular(e);
  assert.ok(!novos.some((c) => c.id === chamado.id || c.cliente === chamado.cliente));
});

test('saldo não fica negativo e recusa não rende XP parcial', () => {
  const e = pronto();
  e.saldo = 3;
  e.estoque = Object.fromEntries(COMPONENTES.map((c) => [c.id, 2]));
  const chamado = chamadosNoCelular(e)[0];
  aceitarChamado(e, chamado.id);
  for (const teste of chamado.testes) fazerTeste(e, teste.id);
  escolherDiagnostico(e, chamado.componente);
  const errada = ['entrada', 'saida', 'processamento', 'armazenamento', 'memoria'].find((id) => id !== buscarComponente(chamado.componente).categoria);
  assert.equal(escolherCategoria(e, errada).desconto, 0);
  assert.equal(escolherCategoria(e, errada).desconto, 3);
  assert.equal(escolherCategoria(e, errada).recusado, true);
  assert.deepEqual([e.saldo, e.xp], [0, 0]);
});

test('erros em etapas diferentes somam no conserto e a recusa preserva o estoque', () => {
  const e = pronto();
  e.estoque = Object.fromEntries(COMPONENTES.map((c) => [c.id, 2]));
  const chamado = chamadosNoCelular(e)[0];
  aceitarChamado(e, chamado.id);
  for (const teste of chamado.testes) fazerTeste(e, teste.id);
  const diagnosticoErrado = COMPONENTES.find((c) => c.id !== chamado.componente).id;
  assert.equal(escolherDiagnostico(e, diagnosticoErrado).desconto, 0);
  escolherDiagnostico(e, chamado.componente);
  const categoriaErrada = ['entrada', 'saida', 'processamento', 'armazenamento', 'memoria'].find((id) => id !== buscarComponente(chamado.componente).categoria);
  assert.equal(escolherCategoria(e, categoriaErrada).desconto, 5);
  escolherCategoria(e, buscarComponente(chamado.componente).categoria);
  const antes = quantidade(e, chamado.componente);
  const opcaoErrada = chamado.acao === 'ajustar'
    ? { tipo: 'peca', componente: chamado.componente }
    : { tipo: 'ajustar' };
  assert.equal(escolherSolucao(e, opcaoErrada).recusado, true);
  assert.equal(e.atendimento.moedasPerdidas, 10);
  assert.equal(quantidade(e, chamado.componente), antes);
  assert.equal(e.xp, 0);
});

test('primeiro conserto segue três erros e troca de cliente após recusa', () => {
  const e = criarEstadoInicial();
  const primeiro = garantirChamadoTutorial(e);
  assert.ok(aceitarChamado(e, primeiro.id).ok);
  for (const teste of primeiro.testes) fazerTeste(e, teste.id);
  const errado = COMPONENTES.find((c) => c.id !== primeiro.componente).id;
  assert.equal(escolherDiagnostico(e, errado).desconto, 0);
  assert.equal(escolherDiagnostico(e, errado).desconto, 5);
  assert.equal(escolherDiagnostico(e, errado).recusado, true);
  assert.equal(e.saldo, 90);
  assert.equal(e.tutorial.concluido, false);
  assert.deepEqual(e.descobertas, []);
  finalizarAtendimento(e);
  const segundo = garantirChamadoTutorial(e);
  assert.notEqual(segundo.id, primeiro.id);
  assert.notEqual(segundo.cliente, primeiro.cliente);
  assert.notEqual(segundo.modeloId, primeiro.modeloId);
});

test('cancelar atendimento não gasta peça e mantém o pedido', () => {
  const e = pronto();
  const chamado = chamadosNoCelular(e)[0];
  e.estoque[chamado.componente] = 1;
  aceitarChamado(e, chamado.id);
  cancelarAtendimento(e);
  assert.equal(e.atendimento, null);
  assert.equal(quantidade(e, chamado.componente), 1);
  assert.ok(chamadosNoCelular(e).some((c) => c.id === chamado.id));
});

test('cancelar e aceitar de novo mantém os erros já cometidos', () => {
  const e = pronto();
  e.estoque = Object.fromEntries(COMPONENTES.map((c) => [c.id, 2]));
  const chamado = chamadosNoCelular(e)[0];
  const errado = COMPONENTES.find((c) => c.id !== chamado.componente).id;
  aceitarChamado(e, chamado.id);
  for (const teste of chamado.testes) fazerTeste(e, teste.id);
  assert.equal(escolherDiagnostico(e, errado).recusado, false);
  cancelarAtendimento(e);
  const salvo = mesclarComInicial(JSON.parse(JSON.stringify(e)));
  assert.ok(aceitarChamado(salvo, chamado.id).ok);
  for (const teste of chamado.testes) fazerTeste(salvo, teste.id);
  assert.equal(escolherDiagnostico(salvo, errado).desconto, 5);
  assert.equal(escolherDiagnostico(salvo, errado).recusado, true);
  assert.equal(salvo.saldo, 90);
  cancelarAtendimento(salvo);
  assert.ok(!chamadosNoCelular(salvo).some((c) => c.id === chamado.id));
  assert.deepEqual(salvo.tentativasGuardadas, {});
});

test('serviço terminado é encerrado ao sair da bancada', () => {
  const e = pronto();
  e.estoque = Object.fromEntries(COMPONENTES.map((c) => [c.id, 2]));
  const chamado = chamadosNoCelular(e)[0];
  aceitarChamado(e, chamado.id);
  assert.equal(encerrarServicoTerminado(e), false);
  for (const teste of chamado.testes) fazerTeste(e, teste.id);
  const errado = COMPONENTES.find((c) => c.id !== chamado.componente).id;
  escolherDiagnostico(e, errado);
  escolherDiagnostico(e, errado);
  assert.equal(encerrarServicoTerminado(e), false);
  escolherDiagnostico(e, errado);
  assert.equal(encerrarServicoTerminado(e), true);
  assert.equal(e.atendimento, null);
  assert.ok(!chamadosNoCelular(e).some((c) => c.id === chamado.id));
});

test('origem do cliente combina com a mensagem', () => {
  for (const [id, origem] of [['C003', 'indicacao'], ['C005', 'comercio_local'], ['C007', 'indicacao'], ['C008', 'comercio_local']]) {
    for (const sorteio of [0, 0.5, 0.99]) {
      assert.equal(gerarNovoChamado(pronto(), { modeloId: id }, () => sorteio).origem, origem, id);
    }
  }
});

test('todas as peças têm os textos usados no manual', () => {
  for (const componente of COMPONENTES) {
    for (const campo of ['funcao', 'exemplo', 'onde', 'observar']) assert.ok(componente[campo], `${componente.id}: ${campo}`);
  }
});

test('montagem abre no nível 4 e só pode ser concluída completa', () => {
  const e = pronto();
  e.xp = 449;
  assert.equal(montagemDisponivel(e), false);
  assert.equal(aceitarMontagem(e).ok, false);
  e.xp = 450;
  assert.equal(montagemDisponivel(e), true);
  assert.ok(aceitarMontagem(e).ok);
  const antes = { ...e.estoque };
  const saldo = e.saldo;
  assert.equal(colocarPeca(e, 'escrever', 'microfone').correto, false);
  assert.equal(e.saldo, saldo);
  assert.equal(concluirMontagem(e), null);
  for (const vaga of MONTAGEM.vagas) assert.ok(colocarPeca(e, vaga.id, vaga.componente).correto, vaga.id);
  assert.ok(montagemCompleta(e));
  assert.deepEqual(e.estoque, antes);
});

test('montagem dá a recompensa uma única vez', () => {
  const e = pronto();
  e.xp = 450;
  aceitarMontagem(e);
  for (const vaga of MONTAGEM.vagas) colocarPeca(e, vaga.id, vaga.componente);
  const recompensa = concluirMontagem(e);
  assert.deepEqual([recompensa.moedas, recompensa.xp, recompensa.reputacao], [180, 50, 10]);
  assert.deepEqual([e.saldo, e.xp, e.reputacao], [280, 500, 10]);
  assert.ok(e.conquistas.includes('computador_completo'));
  assert.equal(concluirMontagem(e), null);
  assert.equal(montagemDisponivel(e), false);
  assert.equal(e.saldo, 280);
});

test('montagem continua disponível no nível 5', () => {
  const e = pronto();
  e.xp = 720;
  assert.ok(todosConcluidos(e));
  assert.deepEqual(chamadosNoCelular(e), []);
  assert.equal(montagemDisponivel(e), true);
});

test('montagem cobre os grupos pedidos na proposta', () => {
  const grupos = MONTAGEM.vagas.map((v) => buscarComponente(v.componente).categoria);
  for (const grupo of ['entrada', 'saida', 'processamento', 'armazenamento', 'memoria', 'conexao']) assert.ok(grupos.includes(grupo), grupo);
  assert.equal(new Set(MONTAGEM.vagas.map((v) => v.componente)).size, MONTAGEM.vagas.length);
});

test('perguntas finais dão pista, aceitam nova tentativa e não mudam moedas nem XP', () => {
  const e = pronto();
  assert.equal(perguntasLiberadas(e), false);
  e.xp = 700;
  assert.equal(perguntasLiberadas(e), true);
  const { saldo, xp } = e;
  const primeira = perguntaAtual(e);
  const errada = primeira.opcoes.find((o) => o !== primeira.correta);
  assert.equal(responderPergunta(e, primeira.id, errada).correto, false);
  assert.equal(perguntaAtual(e).id, primeira.id);
  for (const p of PERGUNTAS) assert.ok(responderPergunta(e, p.id, p.correta).correto);
  assert.equal(perguntaAtual(e), null);
  assert.deepEqual([e.saldo, e.xp], [saldo, xp]);
  const { temas, revisar } = resumoDasPerguntas(e);
  assert.deepEqual(revisar, [primeira.correta]);
  assert.equal(temas.reduce((soma, t) => soma + t.deCara, 0), PERGUNTAS.length - 1);
  recomecarPerguntas(e);
  assert.equal(perguntaAtual(e).id, primeira.id);
});

test('perguntas finais são válidas e variam o lugar da resposta', () => {
  assert.ok(PERGUNTAS.length >= 4 && PERGUNTAS.length <= 6);
  assert.equal(new Set(PERGUNTAS.map((p) => p.tema)).size, 3);
  for (const p of PERGUNTAS) {
    assert.ok(p.opcoes.includes(p.correta), p.id);
    assert.equal(new Set(p.opcoes).size, p.opcoes.length, p.id);
    for (const id of p.opcoes) buscarComponente(id);
    if (p.imagem) assert.ok(!p.descricaoImagem.toLowerCase().includes(buscarComponente(p.correta).nome.toLowerCase()), p.id);
  }
  assert.equal(new Set(PERGUNTAS.map((p) => p.opcoes.indexOf(p.correta))).size, 3);
});

test('progresso antigo ganha os campos da montagem e das perguntas', () => {
  const antigo = criarEstadoInicial();
  delete antigo.montagem;
  delete antigo.perguntas;
  const e = mesclarComInicial(antigo);
  assert.equal(e.montagem.concluida, false);
  assert.deepEqual(e.perguntas, { respondidas: [], comPista: [] });
});

test('melhorias respeitam nível e saldo e são compradas uma só vez', () => {
  const e = pronto();
  assert.equal(comprarMelhoria(e, 'luzes').ok, false);
  assert.equal(e.saldo, 100);
  assert.ok(comprarMelhoria(e, 'placa').ok);
  assert.equal(e.saldo, 40);
  assert.ok(temMelhoria(e, 'placa'));
  assert.equal(comprarMelhoria(e, 'placa').ok, false);
  assert.equal(e.saldo, 40);
  e.xp = 100;
  assert.equal(comprarMelhoria(e, 'cartaz').ok, false);
  assert.throws(() => comprarMelhoria(e, 'inexistente'));
});

test('melhorias não mudam XP, reputação nem estoque', () => {
  const e = pronto();
  e.xp = 700;
  e.saldo = 1000;
  const estoque = { ...e.estoque };
  for (const melhoria of MELHORIAS) assert.ok(comprarMelhoria(e, melhoria.id).ok, melhoria.id);
  assert.deepEqual([e.xp, e.reputacao], [700, 0]);
  assert.deepEqual(e.estoque, estoque);
  assert.equal(e.saldo, 1000 - MELHORIAS.reduce((soma, m) => soma + m.preco, 0));
});

test('gastar tudo em melhorias não deixa o jogador sem pedido possível', () => {
  const e = pronto();
  e.saldo = 60;
  e.estoque = {};
  assert.ok(comprarMelhoria(e, 'placa').ok);
  assert.equal(e.saldo, 0);
  assert.ok(chamadosNoCelular(e).some((c) => c.acao === 'ajustar'));
});

test('progresso antigo começa sem melhorias', () => {
  const antigo = criarEstadoInicial();
  delete antigo.melhorias;
  assert.deepEqual(mesclarComInicial(antigo).melhorias, []);
});

test('teste decisivo mostra a pista sem dizer a resposta', () => {
  for (const chamado of CHAMADOS) {
    const decisivo = chamado.testes.find((t) => t.decisivo);
    const texto = `${decisivo.nome} ${decisivo.resultado}`.toLowerCase();
    assert.ok(!/defeito|problema está/.test(texto), chamado.id);
    assert.ok(!decisivo.foto, chamado.id);
    if (clienteCitouEquipamento(chamado)) continue;
    const { nome, sinonimos } = buscarComponente(chamado.componente);
    const palavras = nome.split(/[ ()]/).filter((p) => p.length > 3 || (p.length > 2 && p === p.toUpperCase()));
    for (const termo of [nome, ...sinonimos, ...palavras]) {
      assert.ok(!` ${texto.replace(/[^a-zà-ú]+/g, ' ')} `.includes(` ${termo.toLowerCase()} `), `${chamado.id}: ${termo}`);
    }
  }
});

test('teste decisivo muda de lugar a cada pedido', () => {
  const lugares = new Set();
  for (let i = 0; i < 200; i += 1) {
    const chamado = gerarNovoChamado(pronto(), { modeloId: 'C010' });
    assert.equal(chamado.testes.length, buscarChamado('C010').testes.length);
    lugares.add(chamado.testes.findIndex((t) => t.decisivo));
  }
  assert.deepEqual([...lugares].sort(), [0, 1, 2]);
});

test('nível 4 traz casos difíceis primeiro e os níveis anteriores não', () => {
  const dificeis = CHAMADOS.filter(ehCasoDificil);
  assert.ok(dificeis.length >= 6);
  for (const chamado of dificeis) assert.ok(chamado.testes.length >= 3, chamado.id);
  const antes = pronto();
  antes.xp = 449;
  antes.reputacao = 50;
  assert.ok(!chamadosNoCelular(antes).some(ehCasoDificil));
  antes.xp = 450;
  antes.reputacao = 60;
  assert.ok(ehCasoDificil(chamadosNoCelular(antes)[0]));
});

test('casos difíceis podem ser resolvidos até o fim', () => {
  for (const modelo of CHAMADOS.filter(ehCasoDificil)) {
    const e = pronto();
    e.xp = 450;
    e.estoque = Object.fromEntries(COMPONENTES.map((c) => [c.id, 1]));
    const chamado = gerarNovoChamado(e, { modeloId: modelo.id });
    e.chamadosDisponiveis.push(chamado);
    const recompensa = resolver(e, chamado.id);
    assert.deepEqual([recompensa.moedas, recompensa.xp], [modelo.pagamento, 45], modelo.id);
  }
});

test('perguntas iniciais podem ser puladas e não mudam o jogo', () => {
  const e = criarEstadoInicial();
  assert.equal(inicialPendente(e), true);
  pularInicial(e);
  assert.equal(inicialPendente(e), false);
  assert.equal(podeCompararInicial(e), false);
  const familias = PERGUNTAS_INICIAIS.map((p) => buscarComponente(p.correta).categoria);
  assert.deepEqual(familias, ['entrada', 'saida', 'armazenamento']);
  for (const p of PERGUNTAS_INICIAIS) {
    assert.ok(p.opcoes.includes(p.correta), p.id);
    assert.equal(p.opcoes.filter((id) => buscarComponente(id).categoria === buscarComponente(p.correta).categoria).length, 1, p.id);
  }
});

test('perguntas iniciais permitem comparar antes e depois', () => {
  const e = criarEstadoInicial();
  const { saldo, xp } = e;
  while (proximaInicial(e, 'antes')) responderInicial(e, 'antes', proximaInicial(e, 'antes').id, 'nao_sei');
  assert.equal(inicialPendente(e), false);
  assert.equal(acertosIniciais(e, 'antes'), 0);
  assert.equal(podeCompararInicial(e), false);
  e.tutorial.concluido = true;
  e.xp = 700;
  for (const p of PERGUNTAS) responderPergunta(e, p.id, p.correta);
  assert.equal(podeCompararInicial(e), true);
  const salvo = mesclarComInicial(JSON.parse(JSON.stringify(e)));
  while (proximaInicial(salvo, 'depois')) {
    const pergunta = proximaInicial(salvo, 'depois');
    responderInicial(salvo, 'depois', pergunta.id, pergunta.correta);
  }
  assert.equal(inicialCompleta(salvo, 'depois'), true);
  assert.deepEqual([acertosIniciais(salvo, 'antes'), acertosIniciais(salvo, 'depois')], [0, PERGUNTAS_INICIAIS.length]);
  assert.deepEqual([salvo.saldo, xp], [saldo, 0]);
});

test('quem já começou o tutorial não recebe as perguntas iniciais', () => {
  const antigo = criarEstadoInicial();
  delete antigo.inicial;
  antigo.tutorial.vistos = ['monitor'];
  assert.equal(inicialPendente(mesclarComInicial(antigo)), false);
  assert.equal(inicialPendente(pronto()), false);
});

test('dicas do Bit acompanham a etapa e não dizem o nome da peça', () => {
  for (const modelo of CHAMADOS.filter((c) => !c.tutorial && !c.repetivel)) {
    const e = pronto();
    e.xp = 450;
    e.estoque = Object.fromEntries(COMPONENTES.map((c) => [c.id, 1]));
    const chamado = gerarNovoChamado(e, { modeloId: modelo.id });
    e.chamadosDisponiveis.push(chamado);
    assert.ok(aceitarChamado(e, chamado.id).ok);
    const nome = buscarComponente(chamado.componente).nome;
    const conferir = () => {
      const dicas = dicasDaEtapa(e);
      assert.ok(dicas.length > 0, modelo.id);
      for (const dica of dicas) assert.ok(!dica.includes(nome), `${modelo.id}: ${dica}`);
    };
    conferir();
    for (const teste of chamado.testes) {
      fazerTeste(e, teste.id);
      if (clienteCitouEquipamento(chamado) === false) conferir();
    }
    escolherDiagnostico(e, chamado.componente);
    assert.equal(dicasDaEtapa(e).length, 2, modelo.id);
    for (const dica of dicasDaEtapa(e)) {
      for (const categoria of Object.values(CATEGORIAS)) {
        assert.ok(!dica.includes(categoria.resumo) && !dica.includes(categoria.nome), `${modelo.id}: ${dica}`);
      }
    }
    escolherCategoria(e, buscarComponente(chamado.componente).categoria);
    const peca = buscarComponente(chamado.pecaSolucao ?? chamado.componente).nome;
    for (const dica of dicasDaEtapa(e)) assert.ok(!dica.includes(peca), `${modelo.id}: ${dica}`);
  }
});

test('dica fica mais direta ao pedir de novo e não custa nada', () => {
  const e = pronto();
  const chamado = { ...buscarChamado('C010'), id: 'G-dica' };
  e.estoque.cpu = 1;
  e.chamadosDisponiveis.push(chamado);
  assert.ok(aceitarChamado(e, chamado.id).ok);
  for (const teste of chamado.testes) fazerTeste(e, teste.id);
  const { saldo, xp, reputacao } = e;
  const primeira = pedirDica(e, 0);
  const segunda = pedirDica(e, 1);
  assert.notEqual(primeira, segunda);
  assert.equal(pedirDica(e, 9), segunda);
  assert.deepEqual([e.saldo, e.xp, e.reputacao], [saldo, xp, reputacao]);
  assert.equal(e.estatisticas.dicas, 3);
  assert.equal(pedirDica(pronto(), 0), null);
});

test('rosto do cliente é sempre o mesmo e varia entre clientes', () => {
  assert.deepEqual(tracosDoCliente('Ana Lima'), tracosDoCliente('Ana Lima'));
  const nomes = Array.from({ length: 60 }, (_, i) => `Cliente ${i}`);
  const rostos = new Set(nomes.map((n) => JSON.stringify(tracosDoCliente(n))));
  assert.ok(rostos.size >= 55, String(rostos.size));
  for (const traco of ['pele', 'cabelo', 'roupa', 'penteado', 'oculos']) {
    assert.ok(new Set(nomes.map((n) => tracosDoCliente(n)[traco])).size >= 2, traco);
  }
});

test('cabelo e pele do cliente têm contraste', () => {
  const luz = (cor) => [1, 3, 5].map((i) => parseInt(cor.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((soma, c, i) => soma + c * [0.2126, 0.7152, 0.0722][i], 0);
  for (const pele of ROSTOS.peles) {
    for (const cabelo of pele.cabelos) {
      const [clara, escura] = [luz(pele.cor), luz(cabelo)].sort((a, b) => b - a);
      assert.ok((clara + 0.05) / (escura + 0.05) >= 1.8, `${pele.cor} ${cabelo}`);
    }
  }
});

test('cliente agradece ou se despede de acordo com o serviço', () => {
  for (const chamado of CHAMADOS) {
    assert.ok(FALAS_FINAIS[chamado.acao].includes(falaFinalDoCliente(chamado, false)), chamado.id);
    assert.ok(FALAS_FINAIS.recusado.includes(falaFinalDoCliente(chamado, true)), chamado.id);
  }
});

test('teste interativo do teclado responde a cada clique e registra a primeira falha', () => {
  const e = pronto();
  const chamado = chamadosNoCelular(e).find((c) => c.modeloId === 'C001')
    ?? (() => { const c = buscarChamado('C001'); e.chamadosDisponiveis.push({ ...c, id: 'G-teclado' }); return e.chamadosDisponiveis.at(-1); })();
  assert.ok(aceitarChamado(e, chamado.id).ok);
  assert.equal(testarTecla(e, 'Q').falhou, false);
  assert.equal(e.atendimento.testesFeitos.includes('teste_teclas'), false);
  assert.equal(testarTecla(e, 'A').concluido, true);
  assert.equal(e.atendimento.testesFeitos.includes('teste_teclas'), true);
  assert.equal(testarTecla(e, 'S').falhou, true);
  assert.equal(testarTecla(e, 'D').falhou, true);
  const salvo = mesclarComInicial(JSON.parse(JSON.stringify(e)));
  assert.deepEqual(salvo.atendimento.teclasTestadas, ['Q', 'A', 'S', 'D']);
  assert.equal(escolherDiagnostico(salvo, 'teclado').correto, true);
});

test('cabo HDMI resolve monitor sem imagem sem consumir o monitor', () => {
  const e = pronto();
  const chamado = { ...buscarChamado('C011'), id: 'G-hdmi' };
  e.chamadosDisponiveis.push(chamado);
  e.estoque.cabo_hdmi = 1;
  e.estoque.monitor = 1;
  assert.ok(aceitarChamado(e, chamado.id).ok);
  for (const teste of chamado.testes) fazerTeste(e, teste.id);
  assert.ok(escolherDiagnostico(e, 'monitor').correto);
  assert.ok(escolherCategoria(e, 'saida').correto);
  assert.equal(escolherSolucao(e, { tipo: 'peca', componente: 'monitor' }).correto, false);
  assert.ok(escolherSolucao(e, { tipo: 'peca', componente: 'cabo_hdmi' }).correto);
  assert.equal(quantidade(e, 'cabo_hdmi'), 0);
  assert.equal(quantidade(e, 'monitor'), 1);
});

test('cabo USB pode ser comprado e resolve teclado sem consumir o teclado', () => {
  const e = pronto();
  const chamado = { ...buscarChamado('C012'), id: 'G-usb' };
  e.chamadosDisponiveis.push(chamado);
  e.estoque.cabo_usb = 0;
  assert.equal(aceitarChamado(e, chamado.id).ok, false);
  assert.ok(comprar(e, 'cabo_usb').ok);
  assert.ok(aceitarChamado(e, chamado.id).ok);
  for (const teste of chamado.testes) fazerTeste(e, teste.id);
  assert.ok(escolherDiagnostico(e, 'teclado').correto);
  assert.ok(escolherCategoria(e, 'entrada').correto);
  const antes = quantidade(e, 'teclado');
  assert.ok(escolherSolucao(e, { tipo: 'peca', componente: 'cabo_usb' }).correto);
  assert.equal(quantidade(e, 'cabo_usb'), 0);
  assert.equal(quantidade(e, 'teclado'), antes);
});

test('ajuste só conclui casos de conexão solta ou configuração, em todos os modelos', () => {
  for (const chamado of CHAMADOS) {
    const e = pronto();
    e.estoque = Object.fromEntries(COMPONENTES.map((c) => [c.id, 2]));
    e.atendimento = novoAtendimento(chamado.id);
    for (const teste of chamado.testes) fazerTeste(e, teste.id);
    assert.ok(escolherDiagnostico(e, chamado.componente).correto, chamado.id);
    assert.ok(escolherCategoria(e, buscarComponente(chamado.componente).categoria).correto, chamado.id);
    const antes = { ...e.estoque };
    const resultado = escolherSolucao(e, { tipo: 'ajustar' });
    assert.equal(resultado.correto, chamado.acao === 'ajustar', chamado.id);
    assert.equal(e.atendimento.etapa, chamado.acao === 'ajustar' ? 'concluido' : 'solucao', chamado.id);
    assert.deepEqual(e.estoque, antes, chamado.id);
  }
});

test('título e foto não entregam a peça antes do diagnóstico', () => {
  for (const chamado of CHAMADOS) {
    const e = pronto();
    e.atendimento = novoAtendimento(chamado.id);
    const nome = buscarComponente(chamado.componente).nome;
    assert.ok(!tituloDaBancada(e).includes(nome), chamado.id);
    assert.equal(fotoMostraEquipamento(e), clienteCitouEquipamento(chamado), chamado.id);
    for (const teste of chamado.testes) fazerTeste(e, teste.id);
    assert.ok(escolherDiagnostico(e, chamado.componente).correto, chamado.id);
    assert.ok(tituloDaBancada(e).includes(nome), chamado.id);
  }
  for (const id of ['C004', 'C005', 'C006', 'C008', 'C009', 'C010', 'C013', 'C014', 'C015', 'C016', 'C017', 'C018']) {
    assert.equal(clienteCitouEquipamento(buscarChamado(id)), false, id);
  }
});

test('sem peças nem moedas surge pedido de ajuste que permite continuar', () => {
  const e = pronto();
  e.saldo = 0;
  e.estoque = {};
  const fila = chamadosNoCelular(e);
  const viavel = fila.find((c) => c.acao === 'ajustar');
  assert.ok(viavel);
  const recompensa = resolver(e, viavel.id);
  assert.ok(recompensa.moedas > 0);
  assert.equal(recompensa.xp, 45);
});

test('progresso antigo em atendimento continua após recarregar', () => {
  const e = pronto();
  const chamado = chamadosNoCelular(e)[0];
  e.estoque[chamado.componente] = 1;
  aceitarChamado(e, chamado.id);
  for (const teste of chamado.testes) fazerTeste(e, teste.id);
  escolherDiagnostico(e, chamado.componente);
  const salvo = JSON.parse(JSON.stringify(e));
  delete salvo.atendimento.objetivos;
  const carregado = mesclarComInicial(salvo);
  assert.deepEqual(carregado.atendimento.objetivos, ['interpretarTeste']);
  escolherCategoria(carregado, buscarComponente(chamado.componente).categoria);
  const opcao = chamado.acao === 'ajustar' ? { tipo: 'ajustar' } : { tipo: 'peca', componente: chamado.pecaSolucao ?? chamado.componente };
  assert.equal(escolherSolucao(carregado, opcao).recompensa.xp, 45);
});

test('pedidos variados permitem chegar ao nível máximo sem repetir clientes', () => {
  const e = pronto();
  e.saldo = 10000;
  e.estoque = Object.fromEntries(COMPONENTES.map((c) => [c.id, 100]));
  const nomes = new Set();
  let voltas = 0;
  while (!todosConcluidos(e) && voltas++ < 30) {
    const chamado = chamadosNoCelular(e)[0];
    assert.ok(chamado);
    assert.ok(!nomes.has(chamado.cliente));
    nomes.add(chamado.cliente);
    const recompensa = resolver(e, chamado.id);
    assert.equal(recompensa.xp, 45);
  }
  assert.ok(todosConcluidos(e));
  assert.equal(chamadosNoCelular(e).length, 0);
});

test('o jogo começa no primeiro cliente, sem aula sobre as peças', () => {
  const e = criarEstadoInicial();
  assert.deepEqual(e.tutorial, { concluido: false });
  assert.deepEqual(e.descobertas, []);
  assert.deepEqual(chamadosNoCelular(e), []);
  const chamado = garantirChamadoTutorial(e);
  assert.equal(chamado.tutorial, true);
  assert.equal(chamado.nivelMinimo, 1);
  resolver(e, chamado.id);
  assert.equal(e.tutorial.concluido, true);
  assert.ok(chamadosNoCelular(e).length > 0);
});

test('dicas do primeiro conserto ensinam onde clicar, sem dar a resposta', () => {
  for (const modelo of CHAMADOS.filter((c) => !c.tutorial && !c.repetivel && c.nivelMinimo === 1)) {
    const e = criarEstadoInicial();
    const chamado = gerarNovoChamado(e, { tutorial: true, modeloId: modelo.id });
    assert.equal(chamado.dicas, DICAS_PRIMEIRO_CONSERTO);
    const componente = buscarComponente(chamado.componente);
    const proibidos = [componente.nome, ...componente.sinonimos, componente.funcao, CATEGORIAS[componente.categoria].nome, CATEGORIAS[componente.categoria].resumo];
    for (const dica of Object.values(chamado.dicas)) {
      for (const termo of proibidos) assert.ok(!dica.toLowerCase().includes(termo.toLowerCase()), `${modelo.id}: ${dica}`);
    }
  }
  assert.equal(buscarChamado('T001').dicas, DICAS_PRIMEIRO_CONSERTO);
});

test('primeiro cliente com cabo solto se resolve com ajuste, sem gastar peça', () => {
  const e = criarEstadoInicial();
  e.chamadoTutorial = gerarNovoChamado(e, { tutorial: true, modeloId: 'A001' });
  const estoque = { ...e.estoque };
  assert.ok(aceitarChamado(e, e.chamadoTutorial.id).ok);
  for (const teste of e.chamadoTutorial.testes) fazerTeste(e, teste.id);
  assert.ok(escolherDiagnostico(e, 'teclado').correto);
  assert.ok(escolherCategoria(e, 'entrada').correto);
  assert.equal(escolherSolucao(e, { tipo: 'peca', componente: 'teclado' }).correto, false);
  assert.ok(escolherSolucao(e, { tipo: 'ajustar' }).correto);
  assert.equal(e.tutorial.concluido, true);
  assert.deepEqual(e.estoque, estoque);
});

test('consertar descobre a peça e o cabo usado, sem repetir', () => {
  const e = pronto();
  e.estoque.cabo_hdmi = 2;
  const chamado = { ...buscarChamado('C011'), id: 'G-hdmi-descoberta' };
  e.chamadosDisponiveis.push(chamado);
  const recompensa = resolver(e, chamado.id);
  assert.deepEqual(recompensa.descobertas, ['monitor', 'cabo_hdmi']);
  assert.ok(pecaDescoberta(e, 'monitor') && pecaDescoberta(e, 'cabo_hdmi'));
  assert.deepEqual(descobrirPecas(e, ['monitor']), []);
  assert.deepEqual(e.descobertas, ['monitor', 'cabo_hdmi']);
});

test('Olho de Técnico vem das peças descobertas nos consertos', () => {
  const e = pronto();
  const olho = CONQUISTAS.find((c) => c.id === 'olho_de_tecnico');
  descobrirPecas(e, ['teclado', 'mouse', 'monitor', 'caixas_som', 'microfone']);
  assert.equal(olho.condicao(e), false);
  descobrirPecas(e, ['ssd']);
  assert.ok(verificarConquistas(e).some((c) => c.id === 'olho_de_tecnico'));
});

test('progresso antigo no meio do tutorial continua no primeiro cliente', () => {
  const antigo = criarEstadoInicial();
  delete antigo.descobertas;
  antigo.tutorial = { concluido: false, etapa: 'B', vistos: ['monitor', 'teclado'], classificados: [], errosClassificacao: {}, revisaoPendente: null };
  const carregado = mesclarComInicial(JSON.parse(JSON.stringify(antigo)));
  assert.deepEqual(carregado.descobertas, []);
  assert.equal(inicialPendente(carregado), false);
  assert.ok(garantirChamadoTutorial(carregado));
});

test('progresso antigo no primeiro cliente perde as dicas que entregavam a peça', () => {
  const antigo = criarEstadoInicial();
  antigo.tutorial = { concluido: false, etapa: 'C', vistos: COMPONENTES.map((c) => c.id), classificados: COMPONENTES.map((c) => c.id), errosClassificacao: {}, revisaoPendente: null };
  antigo.chamadoTutorial = { ...gerarNovoChamado(antigo, { tutorial: true, modeloId: 'C003' }), dicas: { categoria: 'Monitor: Mostra imagens, textos e vídeos. A qual família pertence?' } };
  antigo.atendimento = novoAtendimento(antigo.chamadoTutorial.id);
  const carregado = mesclarComInicial(JSON.parse(JSON.stringify(antigo)));
  assert.deepEqual(carregado.chamadoTutorial.dicas, DICAS_PRIMEIRO_CONSERTO);
  assert.deepEqual(buscarChamado(carregado.atendimento.chamadoId, carregado).dicas, DICAS_PRIMEIRO_CONSERTO);
  assert.equal(mesclarComInicial(JSON.parse(JSON.stringify(criarEstadoInicial()))).chamadoTutorial, null);
});
