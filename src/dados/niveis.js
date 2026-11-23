// Níveis do técnico e faixas de reputação (seções 12.3, 12.4 e 12.5).
// `xp` é o XP TOTAL acumulado para chegar ao nível (o XP nunca zera).
// `chamados` é quantos pedidos podem aparecer ao mesmo tempo no celular.
// O jogo usa o MENOR valor entre o limite do nível e o da reputação.

export const NIVEIS = [
  { nivel: 1, xp: 0, titulo: 'Técnico Aprendiz', chamados: 2 },
  { nivel: 2, xp: 100, titulo: 'Técnico Iniciante', chamados: 3 },
  { nivel: 3, xp: 250, titulo: 'Técnico Experiente', chamados: 4 },
  { nivel: 4, xp: 450, titulo: 'Técnico Especialista', chamados: 5 },
  { nivel: 5, xp: 700, titulo: 'Mestre da Oficina', chamados: 5 },
];

export const FAIXAS_REPUTACAO = [
  { minimo: 0, nome: 'Oficina recém-aberta', chamados: 2 },
  { minimo: 15, nome: 'Conhecida no bairro', chamados: 3 },
  { minimo: 35, nome: 'Bem recomendada', chamados: 4 },
  { minimo: 60, nome: 'Referência local', chamados: 5 },
  { minimo: 85, nome: 'Oficina muito procurada', chamados: 5 },
];
