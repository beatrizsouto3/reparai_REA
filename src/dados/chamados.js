// Banco de modelos de chamados — seções 4.2, 8 e 12.1.
// A geração sorteia modelos e cria clientes novos. T001 e R001 ficam para
// compatibilidade com progressos salvos antes da geração de pedidos.
// As pessoas são FICTÍCIAS. Não use nomes de alunos ou pessoas reais.
//
// Para criar um chamado novo, copie um bloco e ajuste os campos:
//   id           identificador único (ex.: 'C010')
//   cliente      nome fictício
//   origem       chave de ORIGENS (como a pessoa conheceu a oficina)
//   mensagem     o que a pessoa escreveu no celular
//   nivelMinimo  nível do técnico para o pedido aparecer
//   pagamento    TechCoins recebidos ao concluir
//   componente   id da peça envolvida (src/dados/componentes.js)
//   pecaSolucao  (opcional) peça consumida se diferente do equipamento classificado
//   acao         'substituir' (troca a peça), 'instalar' (adiciona peça)
//                ou 'ajustar' (resolve sem gastar peça)
//   testes       testes da bancada. Marque `decisivo: true` no teste que
//                confirma o problema: o diagnóstico só vale depois dele.
//   explicacao   resumo mostrado ao final (retoma a função da peça)
//   repetivel    true = pode ser feito várias vezes (só dá TechCoins)
//   tutorial     true = usado apenas no atendimento guiado do tutorial
//   dicas        (opcional) mensagens do guia em cada etapa da bancada

export const ORIGENS = {
  passou_na_oficina: 'Passou em frente à oficina',
  mora_no_bairro: 'Mora no bairro',
  indicacao: 'Recebeu uma indicação',
  cliente_recorrente: 'Já foi atendido aqui',
  comercio_local: 'Tem um comércio no bairro',
};

export const DICAS_PRIMEIRO_CONSERTO = {
  testes: 'Escolha um teste na faixa de baixo e examine o computador. Leia o que você observou.',
  diagnostico: 'Releia o que você observou. Qual equipamento pode causar esse problema?',
  categoria: 'Toda peça é de uma família. Pense no que esta peça faz e leia o que cada família faz.',
  solucao: 'Use as pistas para decidir: trocar uma peça ou só ajustar?',
};

export const CHAMADOS = [
  // ---------- Primeiro conserto ----------
  {
    id: 'T001',
    cliente: 'Marina',
    origem: 'passou_na_oficina',
    mensagem: 'Oi! Meu monitor caiu e a tela quebrou. O computador liga normalmente.',
    nivelMinimo: 1,
    pagamento: 0,
    componente: 'monitor',
    acao: 'substituir',
    tutorial: true,
    testes: [
      {
        id: 'olhar_monitor',
        nome: 'Olhar a tela do monitor',
        resultado: 'A tela está rachada. A luz do computador acende normalmente.',
        decisivo: true,
      },
    ],
    explicacao: 'O monitor é um dispositivo de SAÍDA: ele mostra imagens, textos e vídeos.',
    dicas: DICAS_PRIMEIRO_CONSERTO,
  },

  // ---------- Nível 1: peças visíveis, relatos diretos ----------
  {
    id: 'C001',
    cliente: 'Clara',
    origem: 'passou_na_oficina',
    mensagem: 'Oi! Meu teclado está com algumas teclas sem funcionar. Você pode verificar?',
    nivelMinimo: 1,
    pagamento: 45,
    componente: 'teclado',
    acao: 'substituir',
    testes: [
      { id: 'cabo_teclado', nome: 'Verificar o cabo do teclado', resultado: 'O cabo está inteiro e bem encaixado.' },
      {
        id: 'teste_teclas',
        nome: 'Testar as teclas',
        resultado: 'As teclas A, S e D não respondem. As outras funcionam.',
        decisivo: true,
      },
    ],
    explicacao: 'O teclado é um dispositivo de ENTRADA: ele envia letras e comandos para o computador.',
  },
  {
    id: 'C002',
    cliente: 'Seu Antônio',
    origem: 'mora_no_bairro',
    mensagem: 'Meu mouse não responde. A setinha não mexe de jeito nenhum!',
    nivelMinimo: 1,
    pagamento: 35,
    componente: 'mouse',
    acao: 'substituir',
    testes: [
      { id: 'porta_usb', nome: 'Testar a porta com outro mouse', resultado: 'Com outro mouse, a setinha se mexe.' },
      {
        id: 'teste_mouse',
        nome: 'Testar em outro computador',
        resultado: 'A setinha também não se mexe no outro computador.',
        decisivo: true,
      },
    ],
    explicacao: 'O mouse é um dispositivo de ENTRADA: ele permite apontar e clicar.',
  },
  {
    id: 'C003',
    cliente: 'Luana',
    origem: 'indicacao',
    origemFixa: true,
    mensagem: 'Uma amiga me passou seu contato. Derrubei meu monitor e a tela rachou toda!',
    nivelMinimo: 1,
    pagamento: 80,
    componente: 'monitor',
    acao: 'substituir',
    testes: [
      {
        id: 'olhar_monitor',
        nome: 'Olhar a tela do monitor',
        resultado: 'A tela está rachada e não mostra imagem. O computador liga.',
        decisivo: true,
      },
    ],
    explicacao: 'O monitor é um dispositivo de SAÍDA: ele mostra imagens, textos e vídeos.',
  },

  // ---------- Nível 2: relacionar sintoma e função ----------
  {
    id: 'C004',
    cliente: 'Dona Célia',
    origem: 'mora_no_bairro',
    mensagem: 'Meu computador está sem som quando tento ver vídeos. Você consegue descobrir o problema?',
    nivelMinimo: 2,
    pagamento: 65,
    componente: 'caixas_som',
    acao: 'substituir',
    testes: [
      { id: 'volume', nome: 'Verificar o volume', resultado: 'O volume está alto e não está no mudo.' },
      { id: 'saida_audio', nome: 'Ver a saída de áudio escolhida', resultado: 'A saída de som escolhida está certa.' },
      {
        id: 'fone',
        nome: 'Ligar um fone no mesmo lugar',
        resultado: 'Com o fone, o som dos vídeos aparece.',
        decisivo: true,
      },
    ],
    explicacao: 'As caixas de som são dispositivos de SAÍDA: elas tocam os sons do computador.',
  },
  {
    id: 'C005',
    cliente: 'João',
    origem: 'comercio_local',
    origemFixa: true,
    mensagem: 'Tenho uma papelaria. Preciso de mais espaço no computador para guardar os arquivos da loja.',
    nivelMinimo: 2,
    pagamento: 100,
    componente: 'ssd',
    acao: 'instalar',
    testes: [
      { id: 'liga', nome: 'Ligar o computador', resultado: 'O computador liga e funciona normalmente.' },
      { id: 'programas', nome: 'Abrir vários programas juntos', resultado: 'Todos funcionam rápido, sem travar.', foto: 'ram' },
      {
        id: 'espaco',
        nome: 'Ver o espaço livre',
        resultado: 'Quase não sobra lugar para salvar arquivos novos.',
        decisivo: true,
      },
    ],
    explicacao: 'O SSD é um dispositivo de ARMAZENAMENTO: ele guarda arquivos mesmo com o computador desligado.',
  },
  {
    id: 'C006',
    cliente: 'Bia',
    origem: 'cliente_recorrente',
    mensagem: 'Nas chamadas de vídeo, ninguém escuta o que eu falo. Pode verificar?',
    nivelMinimo: 2,
    pagamento: 50,
    componente: 'microfone',
    acao: 'substituir',
    testes: [
      { id: 'mudo', nome: 'Ver a configuração da chamada', resultado: 'Nada está no mudo.' },
      {
        id: 'gravar',
        nome: 'Gravar a própria voz',
        resultado: 'A gravação fica em silêncio. Os vídeos tocam com som normal.',
        decisivo: true,
      },
    ],
    explicacao: 'O microfone é um dispositivo de ENTRADA: ele capta a voz e envia para o computador.',
  },

  // ---------- Nível 3: investigar antes de trocar ----------
  {
    id: 'C007',
    cliente: 'Rafael',
    origem: 'indicacao',
    origemFixa: true,
    mensagem: 'Me passaram seu contato. Uso meu computador para trabalhar e não aparece imagem no monitor.',
    nivelMinimo: 3,
    pagamento: 125,
    componente: 'monitor',
    acao: 'substituir',
    testes: [
      { id: 'liga', nome: 'Ver se o computador liga', resultado: 'O computador liga e faz o barulho normal.' },
      { id: 'cabo_video', nome: 'Verificar o cabo de vídeo', resultado: 'O cabo está inteiro e bem encaixado nos dois lados.' },
      {
        id: 'outro_pc',
        nome: 'Ligar em outro computador',
        resultado: 'No outro computador, com outro cabo, continua sem imagem.',
        decisivo: true,
      },
    ],
    explicacao: '"Sem imagem" pode ter várias causas. Os testes mostraram que o monitor, um dispositivo de SAÍDA, estava com defeito.',
  },
  {
    id: 'C008',
    cliente: 'Seu Jorge',
    origem: 'comercio_local',
    origemFixa: true,
    mensagem: 'O computador da minha padaria não encontra mais os meus arquivos!',
    nivelMinimo: 3,
    pagamento: 110,
    componente: 'ssd',
    acao: 'substituir',
    testes: [
      { id: 'liga', nome: 'Ver se o computador liga', resultado: 'O computador liga e mostra imagem normalmente.' },
      { id: 'contas_ok', nome: 'Rodar um teste de contas', resultado: 'As contas terminam sem erro.', foto: 'cpu' },
      {
        id: 'reconhece',
        nome: 'Procurar os arquivos da padaria',
        resultado: 'O lugar onde os arquivos ficam guardados não aparece no sistema.',
        decisivo: true,
      },
    ],
    explicacao: 'O SSD é de ARMAZENAMENTO. A troca deixa o computador funcionando, mas não traz os arquivos antigos de volta sozinha.',
  },
  {
    id: 'C009',
    cliente: 'Paula',
    origem: 'indicacao',
    mensagem: 'Meu computador fica muito lento quando abro vários programas ao mesmo tempo.',
    nivelMinimo: 3,
    pagamento: 120,
    componente: 'ram',
    acao: 'instalar',
    testes: [
      { id: 'espaco', nome: 'Ver o espaço livre no SSD', resultado: 'Há bastante espaço livre para arquivos.', foto: 'ssd' },
      { id: 'teste_cpu', nome: 'Fazer o teste do processador', resultado: 'O processador passou no teste.', foto: 'cpu' },
      {
        id: 'uso_memoria',
        nome: 'Abrir cinco programas juntos',
        resultado: 'Não sobra lugar para o que está aberto. Ao fechar alguns, tudo fica rápido.',
        decisivo: true,
      },
    ],
    explicacao: 'A memória RAM guarda por pouco tempo o que os programas abertos usam. Mais RAM ajuda com vários programas ao mesmo tempo.',
  },
  {
    id: 'C010',
    cliente: 'Cliente modelo',
    origem: 'indicacao',
    mensagem: 'O computador liga, mas trava sempre que tento abrir programas. Pode investigar?',
    nivelMinimo: 3,
    pagamento: 150,
    componente: 'cpu',
    acao: 'substituir',
    testes: [
      { id: 'memoria', nome: 'Verificar a memória RAM', resultado: 'A memória RAM passou no teste.', foto: 'ram' },
      { id: 'armazenamento', nome: 'Verificar o SSD', resultado: 'O SSD responde normalmente.', foto: 'ssd' },
      { id: 'contas_falha', nome: 'Rodar um teste de contas', resultado: 'As instruções do programa param no meio do teste.', decisivo: true },
    ],
    explicacao: 'O processador executa as instruções dos programas. Neste caso, os testes indicaram defeito nele.',
  },
  {
    id: 'C011',
    cliente: 'Nina',
    origem: 'indicacao',
    mensagem: 'O computador liga, mas meu monitor ficou sem imagem depois que mudei a mesa.',
    nivelMinimo: 2,
    pagamento: 55,
    componente: 'monitor',
    pecaSolucao: 'cabo_hdmi',
    acao: 'substituir',
    testes: [
      { id: 'liga', nome: 'Ver se o computador liga', resultado: 'O computador liga normalmente.' },
      { id: 'olhar_monitor', nome: 'Examinar a tela do monitor', resultado: 'A tela está inteira, sem rachaduras.' },
      { id: 'cabo_hdmi', nome: 'Examinar a ligação de vídeo', resultado: 'Uma das pontas está amassada. Com outra ligação, a imagem aparece.', decisivo: true },
    ],
    explicacao: 'O monitor continua sendo de SAÍDA. A tela estava boa; o cabo HDMI danificado foi a peça trocada.',
    dicas: {
      testes: 'Investigue a tela, o computador e a conexão de vídeo antes de decidir.',
      diagnostico: 'O equipamento que ficou sem imagem pertence a qual peça da bancada?',
      categoria: 'O monitor mostra o resultado do computador. Qual é o grupo dele?',
      solucao: 'A tela está inteira. O que precisa ser trocado?',
    },
  },
  {
    id: 'C012',
    cliente: 'Lara',
    origem: 'comercio_local',
    mensagem: 'Meu teclado com cabo USB removível parou de responder de repente. Pode verificar?',
    nivelMinimo: 2,
    pagamento: 45,
    componente: 'teclado',
    pecaSolucao: 'cabo_usb',
    acao: 'substituir',
    testes: [
      { id: 'teste_teclado', nome: 'Testar o teclado', resultado: 'Nenhuma tecla responde.' },
      { id: 'cabo_usb', nome: 'Examinar a ligação do teclado', resultado: 'A capa do fio está rompida. Com outro fio igual, as teclas respondem.', decisivo: true },
    ],
    explicacao: 'O teclado é de ENTRADA. O defeito estava no cabo USB removível, então não foi necessário trocar o teclado.',
    dicas: {
      testes: 'Observe o teclado e aproxime a vista do cabo removível.',
      diagnostico: 'Qual equipamento deixou de enviar comandos?',
      categoria: 'O teclado envia letras ao computador. Qual é o grupo dele?',
      solucao: 'Com outro fio, as teclas responderam. O que precisa ser trocado?',
    },
  },

  {
    id: 'C013',
    cliente: 'Cliente modelo',
    origem: 'mora_no_bairro',
    mensagem: 'O computador liga e roda tudo, mas meus trabalhos somem de um dia para o outro.',
    nivelMinimo: 4,
    pagamento: 130,
    componente: 'ssd',
    acao: 'substituir',
    testes: [
      { id: 'programas', nome: 'Abrir vários programas juntos', resultado: 'Todos funcionam rápido, sem travar.', foto: 'ram' },
      { id: 'contas_ok', nome: 'Rodar um teste de contas', resultado: 'As contas terminam sem erro.', foto: 'cpu' },
      { id: 'salvar', nome: 'Salvar, desligar e ligar de novo', resultado: 'O trabalho salvo não aparece depois de ligar de novo.', decisivo: true },
    ],
    explicacao: 'O SSD é de ARMAZENAMENTO: ele deveria guardar o trabalho mesmo com o computador desligado.',
  },
  {
    id: 'C014',
    cliente: 'Cliente modelo',
    origem: 'mora_no_bairro',
    mensagem: 'Edito fotos. Com uma foto aberta vai bem. Com dez, tudo para.',
    nivelMinimo: 4,
    pagamento: 130,
    componente: 'ram',
    acao: 'instalar',
    testes: [
      { id: 'arquivos_ok', nome: 'Abrir as fotos guardadas', resultado: 'As fotos abrem, uma de cada vez.', foto: 'ssd' },
      { id: 'contas_ok', nome: 'Rodar um teste de contas', resultado: 'As contas terminam sem erro.', foto: 'cpu' },
      { id: 'fotos', nome: 'Abrir uma foto e depois dez', resultado: 'Com dez, não sobra lugar para o que está aberto. Ao fechar, o lugar volta.', decisivo: true },
    ],
    explicacao: 'A memória RAM guarda por pouco tempo o que está aberto. Com mais RAM, cabem mais fotos abertas.',
  },
  {
    id: 'C015',
    cliente: 'Cliente modelo',
    origem: 'mora_no_bairro',
    mensagem: 'Os jogos fecham sozinhos, até quando abro um só.',
    nivelMinimo: 4,
    pagamento: 160,
    componente: 'cpu',
    acao: 'substituir',
    testes: [
      { id: 'arquivos_ok', nome: 'Abrir os arquivos guardados', resultado: 'Todos abrem normalmente.', foto: 'ssd' },
      { id: 'lugar_ok', nome: 'Ver o lugar dos programas abertos', resultado: 'Sobra bastante lugar.', foto: 'ram' },
      { id: 'contas_falha', nome: 'Rodar um teste de contas', resultado: 'As instruções param no meio, mesmo com um programa só.', decisivo: true },
    ],
    explicacao: 'O processador executa as instruções dos programas. As outras peças passaram nos testes.',
  },
  {
    id: 'C016',
    cliente: 'Cliente modelo',
    origem: 'mora_no_bairro',
    mensagem: 'Na aula pela internet, a turma me ouve, mas eu não ouço ninguém.',
    nivelMinimo: 4,
    pagamento: 90,
    componente: 'caixas_som',
    acao: 'substituir',
    testes: [
      { id: 'voz_ok', nome: 'Gravar a própria voz', resultado: 'A voz foi gravada direitinho.', foto: 'microfone' },
      { id: 'volume_ok', nome: 'Ver o volume', resultado: 'O volume está alto e a saída de som está certa.' },
      { id: 'fone', nome: 'Ligar um fone no mesmo lugar', resultado: 'Com o fone, as vozes da turma aparecem.', decisivo: true },
    ],
    explicacao: 'As caixas de som são de SAÍDA: elas tocam o som para a pessoa. O microfone, que é de ENTRADA, estava bom.',
  },
  {
    id: 'C017',
    cliente: 'Cliente modelo',
    origem: 'mora_no_bairro',
    mensagem: 'A setinha anda, mas eu clico e nada acontece. Será que o computador travou?',
    nivelMinimo: 4,
    pagamento: 70,
    componente: 'mouse',
    acao: 'substituir',
    testes: [
      { id: 'pelo_teclado', nome: 'Abrir programas pelo teclado', resultado: 'Os programas abrem normalmente.', foto: 'teclado' },
      { id: 'respostas', nome: 'Ver se o computador travou', resultado: 'Ele responde rápido a tudo que não precisa de clique.' },
      { id: 'outro_clique', nome: 'Testar em outro computador', resultado: 'A setinha anda, mas os cliques também não chegam.', decisivo: true },
    ],
    explicacao: 'O mouse é de ENTRADA. Ele tem mais de uma tarefa: o movimento funcionava, mas os cliques não.',
  },
  {
    id: 'C018',
    cliente: 'Cliente modelo',
    origem: 'mora_no_bairro',
    mensagem: 'Liguei um aparelho novo no computador. Agora o vídeo roda, mas não escuto nada.',
    nivelMinimo: 4,
    pagamento: 60,
    componente: 'caixas_som',
    acao: 'ajustar',
    testes: [
      { id: 'volume_ok', nome: 'Ver o volume', resultado: 'O volume está alto.' },
      { id: 'outro_video', nome: 'Abrir outro vídeo', resultado: 'O outro vídeo também roda, mas sem som.' },
      { id: 'saida_errada', nome: 'Ver para onde o som está indo', resultado: 'O som ia para o aparelho novo. Ao trocar a saída, ele voltou.', decisivo: true },
    ],
    explicacao: 'As caixas de som são de SAÍDA e estavam boas. Bastou escolher a saída de som certa.',
  },

  // ---------- Chamado de recuperação (evita travar sem dinheiro) ----------
  {
    id: 'R001',
    cliente: 'Dona Rosa',
    origem: 'mora_no_bairro',
    mensagem: 'Meu mouse parou de funcionar de repente! Pode dar uma olhada?',
    nivelMinimo: 1,
    pagamento: 10,
    componente: 'mouse',
    acao: 'ajustar',
    repetivel: true,
    testes: [
      {
        id: 'cabo_mouse',
        nome: 'Verificar o cabo do mouse',
        resultado: 'O cabo do mouse estava solto da porta!',
        decisivo: true,
      },
      { id: 'teste_mouse', nome: 'Testar o mouse', resultado: 'Com o cabo no lugar, o mouse funciona. Ele não tem defeito.' },
    ],
    explicacao: 'Nem todo conserto precisa de peça nova! O mouse (ENTRADA) só estava desconectado.',
  },
  {
    id: 'A001', cliente: 'Cliente modelo', origem: 'mora_no_bairro',
    mensagem: 'O teclado parou de responder de repente, mas ontem funcionava normalmente.',
    nivelMinimo: 1, pagamento: 30, componente: 'teclado', acao: 'ajustar',
    testes: [
      { id: 'cabo_teclado', nome: 'Verificar a conexão do teclado', resultado: 'O cabo do teclado está solto. Depois de reconectar, as teclas funcionam.', decisivo: true },
    ],
    explicacao: 'O teclado envia comandos ao computador. Neste caso, bastou reconectar o cabo.',
  },
  {
    id: 'A002', cliente: 'Cliente modelo', origem: 'mora_no_bairro',
    mensagem: 'As caixas de som não estão tocando nada. Pode verificar?',
    nivelMinimo: 2, pagamento: 35, componente: 'caixas_som', acao: 'ajustar',
    testes: [
      { id: 'volume', nome: 'Verificar o volume', resultado: 'O volume estava no mudo. Ao ativar o som, as caixas funcionam.', decisivo: true },
    ],
    explicacao: 'As caixas de som são de saída. O problema era apenas o volume no mudo.',
  },
  {
    id: 'A003', cliente: 'Cliente modelo', origem: 'mora_no_bairro',
    mensagem: 'A tela ficou sem imagem depois que mudei o computador de lugar.',
    nivelMinimo: 2, pagamento: 40, componente: 'monitor', acao: 'ajustar',
    testes: [
      { id: 'cabo_video', nome: 'Verificar o cabo de vídeo', resultado: 'O cabo de vídeo está solto. Após reconectar, o monitor mostra imagem.', decisivo: true },
    ],
    explicacao: 'O monitor é de saída. O cabo solto impedia a imagem de aparecer.',
  },
  {
    id: 'A004', cliente: 'Cliente modelo', origem: 'mora_no_bairro',
    mensagem: 'Ninguém me escuta na chamada de vídeo, mas o microfone funcionava ontem.',
    nivelMinimo: 2, pagamento: 35, componente: 'microfone', acao: 'ajustar',
    testes: [
      { id: 'mudo', nome: 'Verificar a configuração do microfone', resultado: 'O microfone estava no mudo. Após ativar, ele capta a voz normalmente.', decisivo: true },
    ],
    explicacao: 'O microfone é de entrada. O ajuste resolveu sem trocar a peça.',
  },
];

export const CHAMADOS_POR_ID = Object.fromEntries(CHAMADOS.map((c) => [c.id, c]));

export function buscarChamado(id, estado) {
  const chamado = estado?.chamadosDisponiveis?.find((c) => c.id === id)
    ?? (estado?.chamadoTutorial?.id === id ? estado.chamadoTutorial : null)
    ?? CHAMADOS_POR_ID[id];
  if (!chamado) throw new Error(`Chamado desconhecido: ${id}`);
  return chamado;
}
