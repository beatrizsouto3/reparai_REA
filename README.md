# Reparaí

> Aprender tecnologia, um conserto de cada vez.

Reparaí é um **Recurso Educacional Aberto (REA)** em forma de jogo para estudantes do **5º ano**.
O jogador é dono de uma pequena assistência técnica de computadores: recebe pedidos de clientes
no celular, faz testes na bancada, descobre qual peça tem problema, conserta e usa as moedas
para comprar peças novas.

- **BNCC Computação — EF05CO05** (eixo Mundo Digital): identificar os componentes principais
  de um computador (dispositivos de entrada/saída, processadores e armazenamento).
- 2D simples, roda no navegador, **sem cadastro e sem coleta de dados pessoais**.
- **Sem dependências**: só HTML, CSS e JavaScript puro.

## Como rodar

Você precisa do [Node.js](https://nodejs.org) 18 ou mais novo (só para o servidor local e os testes).

```bash
npm start
```

Abra **http://localhost:5173** no navegador.

> Por que precisa de servidor? O jogo usa módulos JavaScript (`import`/`export`), e o navegador
> não carrega módulos abrindo o `index.html` direto. Qualquer servidor estático serve, por exemplo
> `python -m http.server 5173`.

### Testes

```bash
npm test
```

Os testes ficam em `tests/` e verificam saldo, estoque, XP sem duplicar, geração de pedidos,
penalidades, recusa do cliente, salvamento e progressão até o nível máximo.

## Como jogar

1. **Tutorial**: conheça as 8 peças, classifique cada uma na família certa e faça o primeiro
   atendimento guiado.
2. **Celular**: leia os pedidos e aceite um que a oficina consegue resolver (ou adie).
3. **Bancada**: faça os testes, descubra a peça envolvida, diga a família dela e escolha o reparo.
4. **Recompensas**: TechCoins (dinheiro do jogo), XP (aprendizado, sobe de nível) e reputação
   (mais clientes no celular).
5. **Loja e estoque**: compre peças para atender novos pedidos.
6. **Manual**: disponível o tempo todo, sem custo.

Na bancada, a primeira resposta incorreta em uma etapa custa até 5 TechCoins e permite tentar de novo. A segunda custa até 10 TechCoins e o cliente encerra o atendimento, sem pagamento nem XP. O saldo nunca fica negativo. Outro cliente aparece com um novo pedido. No tutorial de classificar peças, os dois primeiros erros por peça têm os mesmos custos; depois a função da peça é destacada para revisão. Consultar o manual é gratuito. O XP de um pedido é concedido apenas quando o reparo termina com sucesso.

## O que já tem nesta primeira versão (v0.1)

| Parte | Situação |
| --- | --- |
| Tela inicial, como jogar, créditos | ✅ |
| Tutorial (conhecer peças, classificar, 1º atendimento guiado) | ✅ |
| Manual consultável em qualquer tela | ✅ |
| Celular com chamados, aceitar e adiar | ✅ clientes gerados a partir de casos variados |
| Bancada: testes, diagnóstico, família da peça, reparo | ✅ |
| Estoque e loja (com confirmação de compra) | ✅ 8 peças |
| TechCoins, XP, níveis 1–5, reputação, limite de chamados | ✅ |
| Conquistas e resumo de aprendizagem | ✅ 5 conquistas |
| Salvamento local no navegador | ✅ |
| Interface com perspectiva do técnico na oficina, no celular e na bancada | ✅ primeira versão |
| Desafio final de montagem de PC | ⏳ melhoria futura |
| Arte final, mascote desenhado, sons | ⏳ equipe de design |
| Diagnóstico inicial e verificação final (seção 20) | ⏳ |

## Decisões para a versão demonstrativa e melhorias futuras

A versão demonstrativa gera clientes e alterna casos pedagógicos escritos pela equipe até o jogador alcançar 700 XP (nível 5). Os nomes não se repetem durante essa progressão; os tipos de problema podem voltar em outra ordem e com outro cliente.

| Tema | Decisão para a demo | Melhoria futura | Prioridade |
| --- | --- | --- | --- |
| Erros e desafio | Primeiro erro da etapa: até 5 TechCoins. Segundo: até 10 TechCoins e encerramento do pedido. Um novo cliente aparece; não há XP pelo atendimento recusado. | Testar com crianças se a penalidade motiva sem gerar frustração e ajustar os valores. | Alta |
| Acesso e progresso | Abrir direto no navegador, sem login. O progresso fica no armazenamento local deste navegador e pode ser apagado pelo jogador. | Só discutir perfis ou sincronização se houver necessidade pedagógica concreta e avaliação de privacidade. | Baixa |
| Tempo de jogo | Não usar cronômetro nem prazo para concluir pedidos; cada criança avança no seu ritmo. | Dar controle para mostrar de uma vez as falas animadas do Bit e manter avisos importantes visíveis até serem lidos. Testar leitura, teclado e leitor de tela. | Alta |
| Linguagem | Usar **segunda pessoa** nas instruções e nos retornos ao jogador ("você", "faça"). Reservar **primeira pessoa** para falas de personagens, mensagens dos clientes e narração identificada como pensamento do técnico. | Revisar as telas para remover mudanças de voz dentro do mesmo bloco de texto e validar a clareza com o público-alvo. | Média |
| Verificação da aprendizagem | Tutorial, manual e atendimentos compõem a experiência atual. | Criar diagnóstico inicial e verificação final curtos, sem nota punitiva, para observar o que foi aprendido. | Média |
| Conteúdo extra | Novos clientes usam casos variados de troca, instalação e ajuste. | Ampliar o banco de casos, sobretudo nos níveis 4 e 5; desafio de montagem de PC. | Baixa |
| Apresentação e apoio | Manter a interface atual para a demo. | Arte final e mascote; áudio/narração opcional; completar a perspectiva visual do técnico; guia docente. | Baixa |

O progresso local não acompanha a criança em outro navegador ou dispositivo e pode desaparecer se os dados do navegador forem apagados. A hora mostrada no celular faz parte do cenário; não há contagem regressiva nem penalidade por demora.

## Estrutura do projeto

```
index.html            página única do jogo
styles/estilo.css     todo o visual
assets/componentes/   ícones SVG das peças (autorais)
scripts/servidor.js   servidor local sem dependências (npm start)
tests/                testes das regras (npm test)
src/
  main.js             liga tudo: estado, telas e navegação
  armazenamento.js    salvar/carregar progresso (localStorage)
  dados/              CONTEÚDO do jogo — dá para editar sem programar muito
    config.js           números de balanceamento (saldo inicial, XP, estoque...)
    componentes.js      as peças (nome, família, função, preço...)
    categorias.js       famílias: entrada, saída, processamento...
    chamados.js         pedidos dos clientes e testes da bancada
    niveis.js           níveis e faixas de reputação
    conquistas.js       conquistas
  logica/             REGRAS do jogo (sem nada de tela, por isso dá para testar)
    estado.js           formato do progresso do jogador
    progressao.js       XP, níveis, reputação
    estoque.js          peças no armário
    loja.js             compras
    chamados.js         o que aparece no celular, aceitar, adiar
    geracao.js          sorteio de novos clientes e casos
    atendimento.js      etapas da bancada e pagamento
    tutorial.js         regras do tutorial
    conquistas.js       verificar conquistas
  ui/                 pedaços de interface reutilizáveis
  telas/              uma tela por arquivo (oficina, celular, bancada, loja...)
```

A ideia principal: **dados** (o quê) ficam separados das **regras** (como funciona), que ficam
separadas das **telas** (como aparece). A equipe pedagógica mexe em `src/dados/`, a equipe técnica
em `src/logica/` e `src/telas/`, e a equipe de design em `styles/` e `assets/`.

Na oficina, os pontos de trabalho aparecem como objetos sobre a bancada. As telas do celular e da
bancada narram o que o técnico está fazendo, e a oficina mostra a fila de chamados, os atendimentos
concluídos e as peças disponíveis.

Quer contribuir? Leia o [CONTRIBUTING.md](CONTRIBUTING.md) — tem o passo a passo para
criar uma peça, um chamado ou uma tela nova.

## Licenças

Os conteúdos educacionais autorais do Reparaí (textos, manual e ilustrações) são disponibilizados sob [Creative Commons Atribuição-NãoComercial-CompartilhaIgual 4.0 Internacional (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br). É permitido compartilhar e adaptar esses conteúdos para fins não comerciais, com crédito à equipe e distribuição das adaptações sob a mesma licença.

**Imagens das cenas:** as quatro fotografias em [`assets/cenarios/`](assets/cenarios/) vêm do Wikimedia Commons, com licença Creative Commons verificável: duas sob **CC BY 2.0** e duas sob **CC BY-SA 4.0**. O jogo usa cópias redimensionadas dessas fotos, sem recriação por IA. Cada uma mantém a licença de sua fonte, com crédito ao fotógrafo e link para o arquivo original em [CREDITS.md](CREDITS.md). O enquadramento e o contraste são ajustados apenas na interface.

Todo o código-fonte está disponível para estudo, modificação e (re)distribuição sob a [licença MIT](LICENSE), mantendo o aviso de autoria e licença. A MIT também permite uso comercial do código; isso não altera a restrição não comercial dos conteúdos autorais sob CC BY-NC-SA 4.0. As fotografias têm as licenças CC próprias indicadas acima e em [CREDITS.md](CREDITS.md).
