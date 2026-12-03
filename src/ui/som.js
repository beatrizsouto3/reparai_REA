import { CONFIG } from '../dados/config.js';

const NOTAS = {
  acerto: [[523, 0], [659, 0.09]],
  erro: [[247, 0], [208, 0.12]],
  compra: [[784, 0], [988, 0.07]],
  conclusao: [[523, 0], [659, 0.11], [784, 0.22], [1047, 0.33]],
};

let contexto = null;

export function somLigado() {
  try {
    return localStorage.getItem(CONFIG.chaveSom) !== 'desligado';
  } catch {
    return true;
  }
}

export function alternarSom() {
  const ligado = !somLigado();
  try {
    localStorage.setItem(CONFIG.chaveSom, ligado ? 'ligado' : 'desligado');
  } catch {
    return ligado;
  }
  return ligado;
}

export function tocarSom(nome) {
  const Audio = window.AudioContext;
  if (!Audio || !NOTAS[nome] || !somLigado()) return;
  contexto ??= new Audio();
  if (contexto.state === 'suspended') contexto.resume().catch(() => {});
  for (const [frequencia, atraso] of NOTAS[nome]) {
    const inicio = contexto.currentTime + atraso;
    const oscilador = contexto.createOscillator();
    const volume = contexto.createGain();
    oscilador.type = 'triangle';
    oscilador.frequency.value = frequencia;
    volume.gain.setValueAtTime(0.0001, inicio);
    volume.gain.exponentialRampToValueAtTime(0.12, inicio + 0.02);
    volume.gain.exponentialRampToValueAtTime(0.0001, inicio + 0.22);
    oscilador.connect(volume).connect(contexto.destination);
    oscilador.start(inicio);
    oscilador.stop(inicio + 0.24);
  }
}
