import { CONQUISTAS } from '../dados/conquistas.js';

// Confere todas as conquistas e devolve as que acabaram de ser ganhas.
export function verificarConquistas(estado) {
  const novas = CONQUISTAS.filter((c) => !estado.conquistas.includes(c.id) && c.condicao(estado));
  estado.conquistas.push(...novas.map((c) => c.id));
  return novas;
}
