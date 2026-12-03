// As "famílias" de peças trabalhadas na habilidade EF05CO05.
// A RAM fica separada como "memória temporária" para não confundir com
// armazenamento (seção 6, módulo B, do documento de concepção).

export const CATEGORIAS = {
  entrada: {
    id: 'entrada',
    nome: 'Entrada',
    cor: '#2563eb',
    resumo: 'Manda informações para o computador.',
  },
  saida: {
    id: 'saida',
    nome: 'Saída',
    cor: '#15803d',
    resumo: 'Mostra ou toca o resultado para a pessoa.',
  },
  processamento: {
    id: 'processamento',
    nome: 'Processamento',
    cor: '#dc2626',
    resumo: 'Executa as instruções dos programas.',
  },
  armazenamento: {
    id: 'armazenamento',
    nome: 'Armazenamento',
    cor: '#9333ea',
    resumo: 'Guarda arquivos mesmo com o computador desligado.',
  },
  memoria: {
    id: 'memoria',
    nome: 'Memória temporária',
    cor: '#b45309',
    resumo: 'Ajuda os programas abertos e se apaga ao desligar.',
  },
  conexao: {
    id: 'conexao',
    nome: 'Conexão',
    cor: '#0e7490',
    resumo: 'Liga equipamentos e transporta sinais entre eles.',
  },
};

export const LISTA_CATEGORIAS = Object.values(CATEGORIAS);
