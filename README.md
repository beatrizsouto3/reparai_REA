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

## Documentação do projeto

A [visão geral do projeto em PDF](reparaí_REA.pdf) está disponível neste repositório. As guias de Pedagogia, Design e Desenvolvimento estão no documento.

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

### Acessibilidade

O botão **Aa Acessibilidade** fica disponível durante todo o jogo (em telas estreitas, aparece como **Aa**). Ele permite escolher entre três tamanhos de texto, ativar alto contraste e reduzir animações. As preferências são salvas neste navegador, separadas do progresso do jogo. Também é possível usar **Tab** para percorrer controles, **Enter** ou **Espaço** para acioná-los, **Esc** para fechar janelas e o link **Ir para o conteúdo** no início da navegação por teclado. O jogo respeita a preferência de movimento reduzido do sistema.

No celular, os destinos da oficina e as peças do estoque e da loja aparecem em cartões tocáveis. A conversa, os detalhes das peças e o manual têm rolagem própria; o andamento do conserto continua disponível pela rolagem vertical da página.


1. **Perguntas iniciais**: três perguntas rápidas, sem nota, que podem ser puladas. No fim do jogo dá para responder de novo e comparar.
2. **Primeiro conserto**: o jogo não começa com uma aula sobre as peças. O primeiro cliente chega logo, e o Bit
   mostra só onde clicar. Qual é a peça e de que família ela é, você descobre pelos testes.
3. **Celular**: leia os pedidos e aceite um que a oficina consegue resolver (ou adie).
4. **Bancada**: depois de aceitar uma conversa no celular, observe o equipamento na mesa, faça os testes, identifique o equipamento, diga a família dele e escolha a peça que resolve o problema. Em alguns casos, o monitor ou o teclado está bom e só o cabo HDMI ou USB precisa ser trocado. No caso das teclas com defeito, pressione as teclas para comparar quais respondem. Se precisar, peça uma **dica ao Bit**: é grátis e não diz o nome da peça.
5. **Recompensas**: TechCoins (dinheiro do jogo), XP (aprendizado, sobe de nível) e reputação
   (mais clientes no celular). Cada conserto também revela a peça no quadro **Peças descobertas**, no Progresso.
6. **Loja e estoque**: compre peças para atender novos pedidos. No estoque, a peça que acabou aparece em preto e branco.
7. **Missão da comunidade** (nível 4): complete o computador da biblioteca escolhendo a peça certa para cada necessidade. A base já vem montada e errar não custa TechCoins.
8. **Perguntas finais**: depois da missão, ou no nível 5, seis perguntas curtas sobre reconhecer peças, entender funções e resolver problemas. Não valem nota.
9. **Melhorar a oficina**: use TechCoins para pôr uma placa, um cartaz das famílias, uma prateleira de peças e luzes na bancada. Não muda os consertos.
10. **Manual**: livro virtual com páginas sobre o jogo, famílias de peças e cada componente; disponível o tempo todo, sem custo.

Na bancada, os erros contam durante o conserto inteiro. No primeiro, o Bit dá uma dica sem descontar moedas. O segundo custa até 5 TechCoins. O terceiro custa até mais 5 TechCoins e o cliente encerra o atendimento, sem pagamento nem XP. O saldo nunca fica negativo. Outro cliente aparece com um novo pedido. Consultar o manual é gratuito. O XP de um pedido é concedido apenas quando o reparo termina com sucesso.

## O que a versão demonstrativa já tem

| Parte | Situação |
| --- | --- |
| Tela inicial, como jogar, créditos | ✅ |
| Primeiro conserto guiado, sem aula antes sobre as peças | ✅ |
| Peças descobertas nos consertos | ✅ 10 peças |
| Manual consultável em qualquer tela | ✅ |
| Celular com chamados, aceitar e adiar | ✅ clientes gerados a partir de casos variados |
| Bancada: testes, diagnóstico, família da peça, reparo | ✅ |
| Estoque e loja (com confirmação de compra) | ✅ 8 equipamentos e 2 cabos |
| TechCoins, XP, níveis 1–5, reputação, limite de chamados | ✅ |
| Conquistas e resumo de aprendizagem | ✅ 6 conquistas |
| Desafio de montagem do computador | ✅ nível 4 |
| Perguntas iniciais, com comparação no fim | ✅ 3 perguntas |
| Perguntas finais, sem nota | ✅ 6 perguntas |
| Casos difíceis | ✅ 6 casos no nível 4 |
| Dicas do Bit nos consertos | ✅ grátis, mais diretas a cada pedido |
| Clientes com rosto e mensagem no fim | ✅ desenhados por código |
| Melhorias visuais da oficina | ✅ 4 melhorias |
| Sons com botão de ligar e desligar | ✅ |
| Guia docente | ✅ na tela inicial e em [GUIA_DOCENTE.md](GUIA_DOCENTE.md) |
| Salvamento local no navegador | ✅ |
| Interface com perspectiva do técnico na oficina, no celular e na bancada | ✅ primeira versão |

## Planejamento e melhorias futuras

A demo gera clientes e alterna casos pedagógicos escritos pela equipe até o jogador alcançar 700 XP (nível 5). Os tipos de problema podem voltar em outra ordem e com outro cliente. A tabela abaixo é a referência para decidir o que entra nesta versão e o que fica para depois.

| Item | Decisão de escopo | Situação | Prioridade |
| --- | --- | --- | --- |
| Erros e consequência | Primeiro erro: dica do Bit, sem custo; segundo: até 5 TechCoins; terceiro no mesmo conserto: até mais 5 e cliente encerra o pedido. XP só na conclusão. | Feito na demo | — |
| Clientes e progressão | Sortear clientes e alternar casos até o nível 5; novos pedidos substituem os recusados. | Feito na demo | — |
| Acesso | Entrar direto no navegador, sem login; salvar progresso localmente. | Feito na demo | — |
| Tempo | Não usar cronômetro, prazo ou penalidade por demora. | Feito na demo | — |
| Linguagem | Títulos, instruções e narração dirigidos ao jogador em segunda pessoa. Primeira pessoa apenas nas falas do Bit e nas mensagens dos clientes. | Feito na demo | — |
| Experiência de leitura | Permitir mostrar a fala do Bit de uma vez e manter avisos importantes visíveis; verificar uso com teclado e leitor de tela. | Avaliar para a demo | Alta |
| Balanceamento | Observar se a perda de TechCoins motiva sem causar frustração e ajustar valores com crianças da faixa etária. | Validação da demo | Alta |
| Avaliação de aprendizagem | Verificação final curta, sem nota punitiva. | Feito na demo | — |
| Diagnóstico inicial | Três perguntas curtas antes do primeiro conserto, comparadas no fim. | Feito na demo | — |
| Aprender na prática | O tutorial que apresentava todas as peças antes de jogar virou o primeiro conserto: a peça e a família são descobertas pelos testes. | Feito na demo | — |
| Estoque fiel | A peça esgotada aparece em preto e branco na prateleira, e cada peça mostra quantas unidades restam. | Feito na demo | — |
| Desafio de montagem | Completar um computador básico para a comunidade. | Feito na demo | — |
| Conteúdo extra | Mais modelos de problemas e personagens. | Depois da demo | Baixa |
| Guia docente, sons e melhorias da oficina | Objetivos, mediação e avaliação para professores; sons opcionais; decoração comprada com TechCoins. | Feito na demo | — |
| Arte e apoio | Arte final, mascote, perspectiva visual mais completa e narração opcional. | Depois da demo | Baixa |
| Contas e sincronização | Considerar apenas se houver necessidade de usar o progresso em vários dispositivos; avaliar privacidade antes de projetar. | Fora da demo | Baixa |

O progresso local não acompanha a criança em outro navegador ou dispositivo e pode desaparecer se os dados do navegador forem apagados. A hora mostrada no celular faz parte do cenário. As falas do Bit aparecem letra por letra e os avisos breves somem após 5 segundos; isso não limita o tempo para jogar.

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
    clientes.js         traços dos rostos e falas finais
    montagem.js         missão de montagem do computador
    inicial.js          perguntas de antes do primeiro conserto
    perguntas.js        perguntas finais
    melhorias.js        melhorias visuais da oficina
  logica/             REGRAS do jogo (sem nada de tela, por isso dá para testar)
    estado.js           formato do progresso do jogador
    progressao.js       XP, níveis, reputação
    estoque.js          peças no armário
    loja.js             compras
    chamados.js         o que aparece no celular, aceitar, adiar
    geracao.js          sorteio de novos clientes e casos
    atendimento.js      etapas da bancada e pagamento
    descobertas.js      peças descobertas nos consertos
    dicas.js            dicas do Bit em cada etapa
    clientes.js         rosto e fala final de cada cliente
    conquistas.js       verificar conquistas
    montagem.js         regras da missão de montagem
    inicial.js          respostas iniciais e comparação
    perguntas.js        respostas e resumo das perguntas finais
    melhorias.js        compra das melhorias da oficina
  ui/                 pedaços de interface reutilizáveis
  telas/              uma tela por arquivo (oficina, celular, bancada, loja...)
```

A ideia principal: **dados** (o quê) ficam separados das **regras** (como funciona), que ficam
separadas das **telas** (como aparece). A equipe pedagógica mexe em `src/dados/`, a equipe técnica
em `src/logica/` e `src/telas/`, e a equipe de design em `styles/` e `assets/`.

Na oficina, os pontos de trabalho aparecem como objetos sobre a bancada. As telas do celular e da
bancada narram o que o técnico está fazendo, e a oficina mostra a fila de chamados, os atendimentos
concluídos e as peças disponíveis.

É professor? Abra **Guia para professores** na tela inicial do jogo ou leia o [guia docente completo](GUIA_DOCENTE.md).

Quer contribuir? Leia o [CONTRIBUTING.md](CONTRIBUTING.md) — tem o passo a passo para
criar uma peça, um chamado ou uma tela nova.

## Licenças

Os conteúdos educacionais autorais do Reparaí (textos, manual e ilustrações) são disponibilizados sob [Creative Commons Atribuição-NãoComercial-CompartilhaIgual 4.0 Internacional (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br). É permitido compartilhar e adaptar esses conteúdos para fins não comerciais, com crédito à equipe e distribuição das adaptações sob a mesma licença.

**Imagens das cenas:** três fotografias em uso vêm do Wikimedia Commons, com licença Creative Commons verificável: duas sob **CC BY 2.0** e uma sob **CC BY-SA 4.0**. São cópias redimensionadas, sem recriação por IA, com crédito ao fotógrafo e link para o arquivo original em [CREDITS.md](CREDITS.md). As duas imagens anteriores do estoque estão documentadas, mas não são mais carregadas. A bancada principal, as imagens das mãos com o celular e o manual, o mural de progresso e o estoque interativo usam imagens geradas para o projeto. No estoque, as peças são objetos visíveis da cena, com áreas clicáveis em HTML que consultam as quantidades reais do jogo. No manual, as páginas e os controles continuam em HTML sobre a imagem transparente do livro.

Todo o código-fonte está disponível para estudo, modificação e (re)distribuição sob a [licença MIT](LICENSE), mantendo o aviso de autoria e licença. A MIT também permite uso comercial do código; isso não altera a restrição não comercial dos conteúdos autorais sob CC BY-NC-SA 4.0. As fotografias têm as licenças CC próprias indicadas acima e em [CREDITS.md](CREDITS.md).

## 👤 Desenvolvedores

Planejamento, conteúdo, design e desenvolvimento do jogo:

- [Ana Beatriz Souto Silva](https://github.com/beatrizsouto3)
- [Davi Otaviano Bezerra Pontes](https://github.com/DaviOts)
- [Italo Bruno Brand Nardy](https://github.com/ItaloNardy)
- [Judson Vital da Silva](https://github.com/vitaljudson)
- [Kauê Rebouças de Araujo](https://github.com/kauerbcs)
- [Maurício Costa Pires](https://github.com/murisco11)
- Sarah Cristina Andrade Pontes
