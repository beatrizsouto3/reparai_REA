// Estoque de peças da oficina (seção 10).
// A quantidade nunca fica negativa.

export function quantidade(estado, componenteId) {
  return estado.estoque[componenteId] ?? 0;
}

export function temPeca(estado, componenteId) {
  return quantidade(estado, componenteId) > 0;
}

export function adicionarPeca(estado, componenteId, qtd = 1) {
  estado.estoque[componenteId] = quantidade(estado, componenteId) + qtd;
}

// Retira uma peça. Retorna false (e não mexe em nada) se não houver peça.
export function consumirPeca(estado, componenteId) {
  if (!temPeca(estado, componenteId)) return false;
  estado.estoque[componenteId] -= 1;
  return true;
}

// Lista [{ id, quantidade }] só das peças que existem no estoque.
export function pecasEmEstoque(estado) {
  return Object.entries(estado.estoque)
    .filter(([, qtd]) => qtd > 0)
    .map(([id, qtd]) => ({ id, quantidade: qtd }));
}
