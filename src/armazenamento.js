// Salvamento local no navegador (localStorage).
// Só guarda o progresso do jogo — nenhum nome ou dado pessoal.

import { CONFIG } from './dados/config.js';
import { mesclarComInicial } from './logica/estado.js';

export function salvarProgresso(estado) {
  try {
    localStorage.setItem(CONFIG.chaveSalvamento, JSON.stringify(estado));
  } catch {
    // Navegador sem localStorage (ex.: modo privado): o jogo segue sem salvar.
  }
}

export function carregarProgresso() {
  try {
    const texto = localStorage.getItem(CONFIG.chaveSalvamento);
    return texto ? mesclarComInicial(JSON.parse(texto)) : null;
  } catch {
    return null;
  }
}

export function apagarProgresso() {
  try {
    localStorage.removeItem(CONFIG.chaveSalvamento);
  } catch {
    // nada a fazer
  }
}
