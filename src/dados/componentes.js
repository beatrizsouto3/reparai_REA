// Catálogo de componentes. Cada peça é usada no tutorial, no manual,
// no estoque, na loja e na bancada — por isso tudo fica num lugar só.
//
// Para adicionar uma peça nova:
//   1. Copie um bloco abaixo e troque o `id` (sem espaço nem acento).
//   2. Desenhe o ícone em assets/componentes/<id>.svg.
//   3. Pronto: ela aparece no manual, na loja e no tutorial.
//
// Campos:
//   id         identificador único (usado no estoque e nos chamados)
//   nome       nome que aparece na tela
//   sinonimos  outros nomes comuns
//   categoria  chave de src/dados/categorias.js
//   funcao     explicação curta (até duas frases)
//   exemplo    exemplo do dia a dia
//   atencao    confusão comum a evitar (opcional)
//   preco      preço na loja, em TechCoins (valor fictício)
//   nivelLoja  nível a partir do qual a peça aparece na loja

export const COMPONENTES = [
  {
    id: 'teclado',
    nome: 'Teclado',
    sinonimos: [],
    categoria: 'entrada',
    funcao: 'Envia letras, números e comandos para o computador.',
    exemplo: 'Escrever uma mensagem ou preencher um formulário.',
    onde: 'Sobre a mesa, ligado ao computador.',
    observar: 'Se as teclas não respondem, confira a conexão e teste antes de pensar em trocar.',
    preco: 20,
    nivelLoja: 1,
  },
  {
    id: 'mouse',
    nome: 'Mouse',
    sinonimos: [],
    categoria: 'entrada',
    funcao: 'Permite apontar, clicar e selecionar coisas na tela.',
    exemplo: 'Clicar em um ícone para abrir um programa.',
    onde: 'Ao lado do teclado, ligado ao computador.',
    observar: 'Se o ponteiro não se move, verifique a conexão e faça um teste.',
    preco: 15,
    nivelLoja: 1,
  },
  {
    id: 'monitor',
    nome: 'Monitor',
    sinonimos: ['tela'],
    categoria: 'saida',
    funcao: 'Mostra imagens, textos e vídeos.',
    exemplo: 'Ver uma apresentação ou assistir a um vídeo.',
    onde: 'À frente de quem usa o computador.',
    observar: 'Uma tela apagada pede uma checagem de energia, cabos e sinal de vídeo.',
    preco: 50,
    nivelLoja: 1,
  },
  {
    id: 'caixas_som',
    nome: 'Caixas de som',
    sinonimos: ['alto-falantes'],
    categoria: 'saida',
    funcao: 'Tocam os sons enviados pelo computador.',
    exemplo: 'Ouvir o áudio de uma aula ou de uma música.',
    onde: 'Perto do monitor ou da bancada.',
    observar: 'Sem som? Confira volume, conexão e saída de áudio antes da troca.',
    preco: 30,
    nivelLoja: 2,
  },
  {
    id: 'microfone',
    nome: 'Microfone',
    sinonimos: [],
    categoria: 'entrada',
    funcao: 'Capta a voz e outros sons e envia para o computador.',
    exemplo: 'Falar em uma chamada de vídeo.',
    onde: 'Na mesa, no headset ou no próprio aparelho.',
    observar: 'Se a voz não chega à chamada, confira a entrada de áudio e a conexão.',
    preco: 25,
    nivelLoja: 2,
  },
  {
    id: 'ssd',
    nome: 'SSD',
    sinonimos: ['unidade de estado sólido', 'disco SSD'],
    categoria: 'armazenamento',
    funcao: 'Guarda programas e arquivos mesmo com o computador desligado.',
    exemplo: 'Salvar fotos e documentos.',
    onde: 'Dentro do computador ou em uma unidade externa.',
    observar: 'Quando arquivos ou programas não abrem, investigue o armazenamento com testes.',
    atencao: 'Trocar um SSD com defeito não traz os arquivos antigos de volta sozinho.',
    preco: 60,
    nivelLoja: 2,
  },
  {
    id: 'ram',
    nome: 'Memória RAM',
    sinonimos: ['memória'],
    categoria: 'memoria',
    funcao: 'Guarda por pouco tempo o que os programas abertos estão usando.',
    exemplo: 'Ajudar o computador a trabalhar com vários programas abertos.',
    onde: 'Encaixada na placa principal do computador.',
    observar: 'Travamentos e lentidão podem ter várias causas; use testes para investigar a memória.',
    atencao: 'Não guarda arquivos para sempre como o SSD. Ao desligar, ela se apaga.',
    preco: 70,
    nivelLoja: 3,
  },
  {
    id: 'cpu',
    nome: 'Processador (CPU)',
    sinonimos: ['CPU', 'processador'],
    categoria: 'processamento',
    funcao: 'Executa as instruções que fazem os programas funcionarem.',
    exemplo: 'Trabalhar nas contas e tarefas quando você abre um jogo.',
    onde: 'Encaixado na placa principal, sob o sistema de resfriamento.',
    observar: 'Se o computador não processa tarefas como esperado, investigue antes de mexer nessa peça.',
    atencao: 'Não troque o processador "por chute": só depois que um teste indicar o problema.',
    preco: 100,
    nivelLoja: 3,
  },
  {
    id: 'cabo_usb',
    nome: 'Cabo USB',
    sinonimos: ['cabo USB-A para USB-C'],
    categoria: 'conexao',
    funcao: 'Liga um periférico ao computador e leva dados e energia. Este modelo USB-A para USB-C pode ser removido do teclado compatível.',
    exemplo: 'Conectar um teclado com entrada USB-C à porta USB-A do computador.',
    onde: 'Entre o equipamento e a porta USB do computador.',
    observar: 'Se um equipamento para de responder, veja se o cabo está solto ou rompido e teste com outro cabo.',
    atencao: 'Antes de trocar o teclado, confira se o defeito está no cabo removível.',
    preco: 12,
    nivelLoja: 1,
  },
  {
    id: 'cabo_hdmi',
    nome: 'Cabo HDMI',
    sinonimos: ['cabo de vídeo HDMI'],
    categoria: 'conexao',
    funcao: 'Leva imagem e som do computador até um monitor compatível.',
    exemplo: 'Mostrar a imagem do computador em um monitor.',
    onde: 'Entre a saída de vídeo do computador e o monitor.',
    observar: 'Se a tela fica sem imagem, veja se as pontas do cabo estão bem encaixadas e sem amassados.',
    atencao: 'Um monitor sem imagem pode estar funcionando; examine o cabo antes de trocá-lo.',
    preco: 18,
    nivelLoja: 1,
  },
];

export const COMPONENTES_POR_ID = Object.fromEntries(COMPONENTES.map((c) => [c.id, c]));

export function buscarComponente(id) {
  const componente = COMPONENTES_POR_ID[id];
  if (!componente) throw new Error(`Componente desconhecido: ${id}`);
  return componente;
}
