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

Os testes ficam em `tests/` e verificam as regras do jogo (saldo, estoque, XP sem duplicar,
níveis, reputação, limite de chamados, recuperação sem travar etc.).

## Como jogar

1. **Tutorial**: conheça as 8 peças, classifique cada uma na família certa e faça o primeiro
   atendimento guiado.
2. **Celular**: leia os pedidos e aceite um que a oficina consegue resolver (ou adie).
3. **Bancada**: faça os testes, descubra a peça envolvida, diga a família dela e escolha o reparo.
4. **Recompensas**: TechCoins (dinheiro do jogo), XP (aprendizado, sobe de nível) e reputação
   (mais clientes no celular).
5. **Loja e estoque**: compre peças para atender novos pedidos.
6. **Manual**: disponível o tempo todo, sem perder pontos.

Errar nunca tira moedas, XP ou reputação — só mostra uma dica.

## O que já tem nesta primeira versão (v0.1)

| Parte | Situação |
| --- | --- |
| Tela inicial, como jogar, créditos | ✅ |
| Tutorial (conhecer peças, classificar, 1º atendimento guiado) | ✅ |
| Manual consultável em qualquer tela | ✅ |
| Celular com chamados, aceitar e adiar | ✅ 8 chamados + 1 de recuperação |
| Bancada: testes, diagnóstico, família da peça, reparo | ✅ |
| Estoque e loja (com confirmação de compra) | ✅ 8 peças |
| TechCoins, XP, níveis 1–5, reputação, limite de chamados | ✅ |
| Conquistas e resumo de aprendizagem | ✅ 5 conquistas |
| Salvamento local no navegador | ✅ |
| Interface com perspectiva do técnico na oficina, no celular e na bancada | ✅ primeira versão |
| Desafio final de montagem de PC | ⏳ próximo passo |
| Arte final, mascote desenhado, sons | ⏳ equipe de design |
| Diagnóstico inicial e verificação final (seção 20) | ⏳ |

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
