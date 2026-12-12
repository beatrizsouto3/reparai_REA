import { test } from 'node:test';
import assert from 'node:assert/strict';

import { criarEstadoInicial } from '../src/logica/estado.js';
import { CONFIG } from '../src/dados/config.js';

test('uma aba antiga não sobrescreve nem apaga o progresso atualizado em outra aba', async () => {
  const itens = new Map();
  globalThis.localStorage = {
    getItem: (chave) => itens.get(chave) ?? null,
    setItem: (chave, valor) => itens.set(chave, valor),
    removeItem: (chave) => itens.delete(chave),
  };

  try {
    itens.set(CONFIG.chaveSalvamento, JSON.stringify(criarEstadoInicial()));
    const abaAtual = await import('../src/armazenamento.js?aba=atual');
    const abaAntiga = await import('../src/armazenamento.js?aba=antiga');
    const atual = abaAtual.carregarProgresso();
    const antigo = abaAntiga.carregarProgresso();

    atual.xp = 45;
    assert.equal(abaAtual.salvarProgresso(atual), true);
    antigo.xp = 0;
    assert.equal(abaAntiga.salvarProgresso(antigo), false);
    assert.equal(abaAntiga.apagarProgresso(), false);
    assert.equal(JSON.parse(itens.get(CONFIG.chaveSalvamento)).xp, 45);

    const recarregado = abaAntiga.carregarProgresso();
    recarregado.xp = 90;
    assert.equal(abaAntiga.salvarProgresso(recarregado), true);
    assert.equal(JSON.parse(itens.get(CONFIG.chaveSalvamento)).xp, 90);
  } finally {
    delete globalThis.localStorage;
  }
});
