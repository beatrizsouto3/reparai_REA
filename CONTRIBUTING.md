# Como contribuir com o Reparaí

Este guia mostra como o código está organizado e o passo a passo das mudanças mais comuns.
Antes de qualquer coisa, rode o jogo (`npm start`) e os testes (`npm test`).

## Regra de ouro

Toda funcionalidade nova deve ajudar o estudante a **identificar componentes, entender suas
funções ou aplicar isso em uma situação simples** (seção 25 do documento de concepção).
Se não ajuda nisso, fica para depois.

## As três camadas

```
src/dados/   O QUÊ   -> conteúdo: peças, chamados, níveis, preços
src/logica/  COMO    -> regras: pagar, dar XP, gastar peça, liberar chamado
src/telas/   ONDE    -> desenho das telas e botões
```

- **Dados** não têm lógica (são listas e objetos).
- **Lógica** não mexe na tela (não usa `document`). Por isso dá para testar com `npm test`.
- **Telas** não decidem regras: chamam funções de `src/logica/` e mostram o resultado.

Fluxo de uma ação, por exemplo "comprar":

```
botão na tela (telas/loja.js)
  -> comprar(estado, 'monitor')          (logica/loja.js)
  -> app.atualizar()                     (main.js: salva e redesenha)
```

## Receitas

### Adicionar uma peça nova

1. Em `src/dados/componentes.js`, copie um bloco e troque `id`, `nome`, `categoria`, `funcao`,
   `exemplo`, `preco` e `nivelLoja`.
2. Desenhe o ícone em `assets/componentes/<id>.svg` (64×64, formas simples). Se usar arte de
   outra pessoa, ela precisa ter licença aberta e ser registrada no `CREDITS.md`.
3. Pronto: a peça aparece sozinha no tutorial, manual, estoque, loja e bancada.
4. Se quiser que ela já comece no armário, ajuste `estoqueInicial` em `src/dados/config.js`.

> O tutorial separa as peças em "mesa" e "gabinete" na lista `NA_MESA`/`NO_GABINETE`
> de `src/telas/tutorial.js` — adicione o id lá também.

### Adicionar um chamado (pedido de cliente)

Em `src/dados/chamados.js`, copie um bloco e ajuste. Exemplo:

Cada bloco é um **modelo de problema**. O jogo sorteia o modelo e cria um novo identificador,
nome de cliente e origem para cada pedido. O campo `cliente` do modelo serve apenas como exemplo.

```js
{
  id: 'C010',
  cliente: 'Tiago',                  // pessoa fictícia!
  origem: 'mora_no_bairro',          // uma chave de ORIGENS
  mensagem: 'Meu computador não toca música.',
  nivelMinimo: 2,
  pagamento: 65,
  componente: 'caixas_som',
  acao: 'substituir',                // 'substituir' | 'instalar' | 'ajustar'
  testes: [
    { id: 'volume', nome: 'Verificar o volume', resultado: 'O volume está alto.' },
    { id: 'som_teste', nome: 'Tocar um som de teste', resultado: 'As caixas não tocam.', decisivo: true },
  ],
  explicacao: 'As caixas de som são dispositivos de SAÍDA.',
},
```

Cuidados pedagógicos (seções 8.3 e 9):

- Marque `decisivo: true` no teste que **confirma** o problema. O aluno só consegue diagnosticar
  depois de fazer esse teste, então ele nunca "chuta" a peça.
- Sintomas como "sem som", "sem imagem" e "lento" têm várias causas: inclua testes que
  descartam outras possibilidades.
- Linguagem curta, de 5º ano. Nada de reparo elétrico real.

Rode `npm test`: a simulação confere se pedidos gerados podem levar ao nível máximo.

### Criar uma tela nova

1. Crie `src/telas/minhaTela.js`:

   ```js
   import { h } from '../ui/h.js';
   import { titulo, botao } from '../ui/componentes.js';

   export function telaMinhaTela(app) {
     return h('section', {},
       titulo('Minha tela'),
       botao('Voltar', () => app.ir('oficina')),
     );
   }
   ```

2. Em `src/main.js`, importe e registre em `TELAS`.
3. Para abrir: `app.ir('minhaTela')`. Se quiser um botão no topo, adicione em `src/ui/cabecalho.js`.

O ajudante `h(tag, props, ...filhos)` cria elementos sem `innerHTML`:
`h('button', { class: 'btn', onClick: fazerAlgo }, 'Texto')`.

Dentro da tela:

- `app.estado` — progresso do jogador.
- `app.atualizar()` — salve e redesenhe depois de mudar o estado.
- `app.ui` — memória temporária da tela (ex.: qual peça está selecionada). Some ao trocar de tela.
- `app.avisar('texto')` — aviso rápido no rodapé.
- `app.abrirManual('monitor')` — abre o manual em uma peça.

### Mudar números do jogo (balanceamento)

Tudo está em `src/dados/config.js` e `src/dados/niveis.js`. Depois de mudar, rode `npm test`:
alguns testes conferem a tabela da seção 12.6 e podem precisar ser atualizados junto.

### Escrever um teste

Os testes usam o executor que já vem no Node (`node:test`), sem instalar nada.
Veja `tests/logica.test.js`. Um teste típico:

```js
test('comprar sem saldo não funciona', () => {
  const e = criarEstadoInicial();
  e.saldo = 0;
  assert.equal(comprar(e, 'mouse').ok, false);
});
```

## Depurar no navegador

Abra o console (F12) e use `reparai`:

```js
reparai.estado            // ver o progresso
reparai.estado.saldo = 999; reparai.atualizar()   // trapacear para testar :)
reparai.reiniciar()       // começar do zero
```

## Regras do REA (obrigatórias)

- Só use bibliotecas, fontes, imagens e sons com **licença aberta e compatível**.
  "Grátis para baixar" não basta.
- Registre todo recurso de terceiros no `CREDITS.md` (origem, autor, link, licença).
- Não colete dados pessoais de crianças. O jogo não tem cadastro.
- Hoje o projeto não tem nenhuma dependência externa. Antes de adicionar uma, combine com o grupo.

## Ideias de próximas tarefas

- [ ] Desafio final: montar um computador (seção 14).
- [ ] Diagnóstico inicial e verificação final de aprendizagem (seção 20).
- [ ] Mais chamados e personagens (níveis 4 e 5).
- [ ] Ilustrações e mascote da equipe de design no lugar dos emojis.
- [ ] Completar a perspectiva em "primeira pessoa": a oficina já apresenta os pontos de trabalho
      sobre a bancada e as telas do celular e da bancada narram a ação do técnico. Ainda faltam
      mãos segurando o celular, mais elementos sobre a mesa e a tela do computador como monitor.
      Dá para continuar essa melhoria em `src/telas/` e `styles/`, sem mexer nas regras de `src/logica/`.
- [ ] Narração/áudio opcional.
- [ ] `GUIA_DOCENTE.md` para professores.
- [x] Publicar a licença MIT do código-fonte e a CC BY-NC-SA 4.0 dos conteúdos autorais.
