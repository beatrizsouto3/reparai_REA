// Aviso rápido que aparece no rodapé e some sozinho.

let temporizador = null;

export function mostrarAviso(texto) {
  const caixa = document.getElementById('aviso');
  caixa.textContent = texto;
  caixa.classList.add('visivel');
  clearTimeout(temporizador);
  temporizador = setTimeout(() => caixa.classList.remove('visivel'), 4000);
}
