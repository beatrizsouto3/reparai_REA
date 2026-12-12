// Ponto de entrada do jogo.
//
// Como funciona:
//   - `app.estado` guarda o progresso (ver src/logica/estado.js).
//   - Cada tela é uma função em src/telas/ que recebe `app` e devolve um elemento.
//   - Depois de qualquer ação, chame `app.atualizar()`: salva e redesenha.
//   - `app.ui` guarda coisas temporárias da tela (ex.: mensagem de feedback)
//     e é limpo sempre que se troca de tela.
//
// Para criar uma tela nova: crie src/telas/minhaTela.js, importe aqui e
// registre em TELAS. Depois é só chamar app.ir('minhaTela').

import { criarEstadoInicial } from './logica/estado.js';
import { salvarProgresso, carregarProgresso, existeProgresso, apagarProgresso } from './armazenamento.js';
import { CONFIG } from './dados/config.js';
import { encerrarServicoTerminado } from './logica/atendimento.js';
import { tocarSom } from './ui/som.js';
import { mostrarAviso, fecharAviso } from './ui/aviso.js';
import { guardarPosicao, restaurarPosicao, focarTitulo } from './ui/posicao.js';
import { fecharModal, abrirConfirmacao } from './ui/modal.js';
import { desenharCabecalho } from './ui/cabecalho.js';
import { abrirManual } from './telas/manual.js';
import { iniciarAcessibilidade } from './ui/acessibilidade.js';

import { telaInicio } from './telas/inicio.js';
import { telaTutorial } from './telas/tutorial.js';
import { telaOficina } from './telas/oficina.js';
import { telaCelular } from './telas/celular.js';
import { telaBancada } from './telas/bancada.js';
import { telaEstoque } from './telas/estoque.js';
import { telaLoja } from './telas/loja.js';
import { telaInicial } from './telas/inicial.js';
import { telaMontagem } from './telas/montagem.js';
import { telaPerguntas } from './telas/perguntas.js';
import { telaMelhorias } from './telas/melhorias.js';
import { telaConquistas } from './telas/conquistas.js';
import { telaCreditos } from './telas/creditos.js';
import { telaGuiaDocente } from './telas/guiaDocente.js';

const TELAS = {
  inicio: telaInicio,
  tutorial: telaTutorial,
  oficina: telaOficina,
  celular: telaCelular,
  bancada: telaBancada,
  estoque: telaEstoque,
  loja: telaLoja,
  inicial: telaInicial,
  montagem: telaMontagem,
  perguntas: telaPerguntas,
  melhorias: telaMelhorias,
  conquistas: telaConquistas,
  creditos: telaCreditos,
  guiaDocente: telaGuiaDocente,
};

const app = {
  estado: carregarProgresso() ?? criarEstadoInicial(),
  tela: 'inicio',
  ui: {},

  ir(tela) {
    if (!TELAS[tela]) throw new Error(`Tela desconhecida: ${tela}`);
    if (tela !== 'bancada' && encerrarServicoTerminado(this.estado)) salvarProgresso(this.estado);
    this.tela = tela;
    this.ui = {};
    fecharModal();
    fecharAviso();
    this.desenhar();
    window.scrollTo(0, 0);
    focarTitulo();
  },

  atualizar() {
    salvarProgresso(this.estado);
    this.desenhar();
  },

  desenhar() {
    const proximoAntes = this.estado.proximoChamado;
    const posicao = guardarPosicao();
    const cabecalho = document.getElementById('cabecalho');
    cabecalho.replaceChildren(['inicio', 'inicial', 'guiaDocente'].includes(this.tela) ? '' : desenharCabecalho(this));
    document.getElementById('tela').replaceChildren(TELAS[this.tela](this));
    restaurarPosicao(posicao);
    if (this.estado.proximoChamado !== proximoAntes) salvarProgresso(this.estado);
  },

  abrirManual(componenteId) {
    this.estado.estatisticas.consultasManual += 1;
    salvarProgresso(this.estado);
    abrirManual(componenteId);
  },

  avisar(texto) {
    mostrarAviso(texto);
  },

  som(nome) {
    tocarSom(nome);
  },

  confirmar(opcoes) {
    abrirConfirmacao(opcoes);
  },

  temProgresso() {
    return existeProgresso();
  },

  reiniciar() {
    if (!apagarProgresso()) {
      this.estado = carregarProgresso() ?? criarEstadoInicial();
      this.ir('inicio');
      this.avisar('O progresso mudou em outra aba. Confira o jogo antes de reiniciar.');
      return;
    }
    this.estado = criarEstadoInicial();
    this.ir('inicio');
  },
};

// Deixa o `app` acessível no console do navegador para depurar: window.reparai
window.reparai = app;
iniciarAcessibilidade();
app.desenhar();

window.addEventListener('storage', (evento) => {
  if (evento.key !== CONFIG.chaveSalvamento) return;
  app.estado = carregarProgresso() ?? criarEstadoInicial();
  app.ui = {};
  if (!app.estado.atendimento && app.tela === 'bancada') app.tela = 'inicio';
  app.desenhar();
  app.avisar('Progresso atualizado em outra aba.');
});
