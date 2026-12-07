// Parâmetros de balanceamento do jogo.
// Todos os números aqui são PROPOSTAS (seção 12 do documento de concepção)
// e podem ser ajustados pelo grupo sem mexer na lógica.

export const CONFIG = {
  // Dinheiro com que a oficina começa depois do tutorial.
  saldoInicial: 100,

  // Peças que já estão no armário no começo (seção 10.3).
  estoqueInicial: {
    teclado: 2,
    mouse: 2,
    monitor: 1,
    caixas_som: 1,
    ssd: 1,
    cabo_usb: 1,
    cabo_hdmi: 1,
  },

  // XP ganho por objetivo pedagógico em cada chamado (seção 12.2).
  // Cada objetivo só rende XP uma vez por chamado.
  xpPorObjetivo: {
    identificar: 10, // acertar a família da peça (entrada, saída...)
    interpretarTeste: 15, // usar os testes para achar a peça envolvida
    concluir: 20, // escolher o reparo certo
  },

  // Reputação ganha na primeira conclusão de cada chamado (seção 12.4).
  reputacaoPrimeiraConclusao: 5,
  reputacaoMaxima: 100,

  nivelCasosDificeis: 4,

  penalidadePorErro: 5, // aplicada ao segundo e ao terceiro erro do atendimento

  // Chave usada para salvar o progresso no navegador (localStorage).
  chaveSalvamento: 'reparai:progresso:v1',
  chaveSom: 'reparai:som',
};
