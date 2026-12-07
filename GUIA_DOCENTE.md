# Guia docente do Reparaí

Este guia ajuda a usar o Reparaí em sala, no 5º ano. Não é preciso saber consertar computadores.

## O que é

O estudante cuida de uma oficina de computadores. Ele lê o pedido de um cliente, faz testes, descobre a peça com problema e escolhe o conserto. Os consertos são simulados: nenhum equipamento real é aberto.

## Objetivos pedagógicos

**BNCC Computação, EF05CO05** (eixo Mundo Digital): identificar os componentes principais de um computador (dispositivos de entrada/saída, processadores e armazenamento).

Ao jogar, o estudante pode:

| Objetivo | Onde aparece no jogo |
| --- | --- |
| Reconhecer as peças | Bancada, etapa 1; quadro Peças descobertas; perguntas finais 1 e 2 |
| Separar as peças por família | Bancada, etapa 2 |
| Explicar para que serve cada peça | Manual; montagem; perguntas finais 3 e 4 |
| Usar testes para achar o problema | Bancada, etapas 1 e 3; perguntas finais 5 e 6 |

## Preparação

1. Use um computador com navegador atualizado, mouse e teclado.
2. Instale o [Node.js](https://nodejs.org) 18 ou mais novo, rode `npm start` e abra `http://localhost:5173`. O [README](README.md) explica outra opção.
3. O progresso fica salvo no navegador. Se várias turmas usam o mesmo computador, apague o progresso em **Créditos e licença** antes de trocar de turma.
4. O botão **Som**, no alto da tela, liga e desliga os sons. Nenhuma informação depende do som.

O jogo não pede cadastro e não coleta dados pessoais.

## Como conduzir

Uma sugestão em três momentos. Ajuste o tempo à sua turma e jogue antes de aplicar.

### 1. Antes de jogar

Pergunte: "O que faz um computador ligar, mostrar uma imagem e guardar um trabalho?". Anote as respostas para comparar no final.

O jogo também faz três perguntas rápidas antes do primeiro conserto. Elas não valem nota, têm a opção "Ainda não sei" e podem ser puladas. O jogo não diz se a resposta está certa, para não interferir na comparação.

| Pergunta inicial | Resposta |
| --- | --- |
| Manda informações para o computador | Teclado |
| Mostra o resultado para a pessoa | Monitor |
| Guarda arquivos com o computador desligado | SSD |

### 2. Durante o jogo

- Comece pelo primeiro conserto. O jogo não apresenta as peças antes: a turma descobre a peça e a família pelos testes. Evite explicar as respostas antes de a turma tentar.
- Em dupla, um estudante usa o mouse e o outro explica a escolha. Troquem a cada cliente.
- Os testes mostram o que aconteceu, mas não dizem qual é a peça. A ordem deles muda a cada pedido.
- Peça que digam qual teste mostrou o problema antes de responder.
- Quando errarem, pergunte: "O que a pista disse?". Oriente a abrir o manual ou a pedir uma dica ao Bit. Os dois são gratuitos.

### 3. Depois de jogar

Peça que cada dupla conte um conserto: qual era o problema, qual teste ajudou e o que a peça faz. Volte às respostas do começo.

## Dúvidas comuns

| O estudante pensa que... | Como ajudar |
| --- | --- |
| RAM e SSD são a mesma coisa | "Se o computador desligar, o que continua guardado?" O SSD mantém os arquivos. A RAM se apaga. |
| Tela preta é sempre monitor quebrado | "O que mais leva a imagem até a tela?" Pode ser o cabo. |
| O processador guarda arquivos | "Quem faz as contas e quem guarda?" O processador executa instruções. |
| Trocar a peça sempre resolve | Mostre um pedido em que basta reconectar o cabo. |
| Sete peças bastam para montar um computador | Na missão de montagem, a base já vem com gabinete, placa-mãe, fonte e resfriamento. |

**Segurança:** reforce que ninguém deve abrir aparelhos ligados na tomada nem mexer em equipamentos sem um adulto responsável.

## Avaliação

Observe a explicação do estudante, não a quantidade de TechCoins.

| Critério | O que observar |
| --- | --- |
| Identificação | Reconhece as principais peças |
| Classificação | Separa entrada, saída, processamento e armazenamento |
| Compreensão | Liga a peça a uma função do dia a dia |
| Aplicação | Usa o resultado de um teste para escolher a peça |
| Autonomia | Consulta o manual e revisa a própria escolha |

O quadro **Progresso** mostra as peças descobertas, os diagnósticos com testes, as consultas ao manual, as dicas pedidas e as tentativas que ensinaram. Esses números servem para conversar com o estudante, não para dar nota.

### Perguntas finais

Aparecem no quadro **Progresso** depois da missão de montagem ou no nível 5. O estudante pode tentar de novo, e o resumo indica o que rever no manual. Quem respondeu às perguntas iniciais pode refazê-las ali e ver o antes e o depois.

| Pergunta | Resposta |
| --- | --- |
| 1. Peça da foto (placa verde comprida) | Memória RAM |
| 2. Equipamento da foto (dois aparelhos com círculo) | Caixas de som |
| 3. Quem guardou o desenho salvo? | SSD |
| 4. Quem executa as instruções do jogo? | Processador (CPU) |
| 5. Ninguém ouve o Leo na chamada | Microfone |
| 6. Imagem voltou com outro cabo | Cabo HDMI |

A missão de montagem aparece no celular a partir do nível 4. Se a turma não chegar lá, use as perguntas acima em uma conversa.

## Como funcionam os erros

- **Bancada:** os erros contam durante todo o conserto. No primeiro, o Bit ajuda sem descontar moedas. O segundo custa até 5 TechCoins. O terceiro custa até mais 5 e o cliente encerra o pedido.
- **Primeiro conserto:** segue as regras da bancada. Se o cliente encerrar o pedido, outro cliente chega para o primeiro conserto.
- **Montagem e perguntas finais:** errar não custa nada.

O saldo nunca fica negativo, e sempre há um pedido que não exige comprar peça.

## Atividades sem computador

- **Cartões:** a turma escreve o nome de uma peça em um cartão e a função em outro, embaralha e forma os pares.
- **Detetives:** uma dupla inventa um problema e três testes. A outra descobre a peça.

## Licença

Este guia segue a licença dos conteúdos do projeto: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br). Veja os [créditos](CREDITS.md).
