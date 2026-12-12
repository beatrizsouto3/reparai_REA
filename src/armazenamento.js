// Salvamento local no navegador (localStorage).
// Só guarda o progresso do jogo — nenhum nome ou dado pessoal.

import { CONFIG } from './dados/config.js';
import { mesclarComInicial } from './logica/estado.js';

let ultimoTextoConhecido;

export function salvarProgresso(estado) {
  try {
    const atual = localStorage.getItem(CONFIG.chaveSalvamento);
    if (ultimoTextoConhecido !== undefined && atual !== ultimoTextoConhecido) return false;
    const texto = JSON.stringify(estado);
    localStorage.setItem(CONFIG.chaveSalvamento, texto);
    ultimoTextoConhecido = texto;
    return true;
  } catch {
    // Navegador sem localStorage (ex.: modo privado): o jogo segue sem salvar.
    return false;
  }
}

export function carregarProgresso() {
  try {
    const texto = localStorage.getItem(CONFIG.chaveSalvamento);
    ultimoTextoConhecido = texto;
    return texto ? mesclarComInicial(JSON.parse(texto)) : null;
  } catch {
    return null;
  }
}

export function existeProgresso() {
  try {
    return localStorage.getItem(CONFIG.chaveSalvamento) !== null;
  } catch {
    return false;
  }
}

export function apagarProgresso() {
  try {
    if (ultimoTextoConhecido !== undefined && localStorage.getItem(CONFIG.chaveSalvamento) !== ultimoTextoConhecido) return false;
    localStorage.removeItem(CONFIG.chaveSalvamento);
    ultimoTextoConhecido = null;
    return true;
  } catch {
    // nada a fazer
    return false;
  }
}
