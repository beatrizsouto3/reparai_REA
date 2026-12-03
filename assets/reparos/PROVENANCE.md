# Fotografias da bancada de reparo

As 17 imagens desta pasta foram geradas para o Reparaí em 03/12/2026 com a ferramenta integrada de geração de imagem, sem fotografias externas de referência. São conteúdos autorais do projeto sob CC BY-NC-SA 4.0, com atribuição à equipe Reparaí. As saídas PNG foram exportadas em JPEG com qualidade 86. Nenhuma imagem contém interface do jogo; enunciados, áreas de clique, respostas e resultados são HTML/CSS.

| Arquivo | Cena solicitada no prompt | Uso no jogo |
| --- | --- | --- |
| `teclado.jpg` | Teclado preto real visto de cima na bancada, A/S/D levemente soltas, cabo USB conectado | Chamado de teclas que não respondem |
| `teclado-teclas.jpg` | Close fotográfico das fileiras QWE, ASD e ZXC, com A/S/D deslocadas | Teste interativo das teclas |
| `teclado-cabo-ok.jpg` | Close fotográfico do cabo USB do teclado firmemente conectado | Teste do cabo quando o defeito está nas teclas |
| `teclado-cabo-solto-mesa.jpg` | Teclado real visto de cima, teclas intactas e cabo USB desconectado | Chamado de teclado com cabo solto |
| `teclado-cabo-solto.jpg` | Close fotográfico do plugue USB separado da porta | Teste do cabo solto |
| `mouse-conectado.jpg` | Mouse com fio sobre a bancada e cabo conectado | Chamados de mouse com defeito interno |
| `mouse.jpg` | Mouse com fio e plugue USB solto sobre a bancada | Chamado de mouse desconectado |
| `monitor.jpg` | Monitor real na bancada, tela apagada e cabo visível | Chamados de monitor e testes gerais |
| `monitor-rachado.jpg` | Monitor real na bancada com vidro da tela rachado, sem marcas nem interface | Chamados em que a queda quebrou a tela |
| `monitor-cabo-solto.jpg` | Close fotográfico do conector de vídeo separado da porta do monitor | Chamado de monitor com cabo solto |
| `cabo-hdmi-danificado.jpg` | Monitor inteiro e desligado na bancada; conector HDMI amassado em primeiro plano | Inspeção do cabo HDMI que precisa ser trocado |
| `cabo-usb-danificado.jpg` | Teclado intacto com conector USB-C removível e cabo descascado em primeiro plano | Inspeção do cabo USB que precisa ser trocado |
| `caixas_som.jpg` | Par de caixas de som reais com cabo de áudio na bancada | Chamados de som |
| `microfone.jpg` | Microfone USB real com pedestal e cabo na bancada | Chamados de microfone |
| `ssd.jpg` | SSD real em manta antiestática, contatos visíveis | Chamados de armazenamento e testes cruzados |
| `ram.jpg` | Módulo RAM real em manta antiestática, chips e contatos visíveis | Chamados de memória e testes cruzados |
| `cpu.jpg` | Um único processador real em bandeja antiestática | Chamados de processamento e testes cruzados |

O conjunto de prompts pediu fotografia realista horizontal 16:9, equipamento em destaque sobre uma bancada de técnico com iluminação de trabalho clara, texturas físicas plausíveis e poucos instrumentos nas bordas. Cada prompt especificou o componente e a condição visual listados na tabela. Excluiu pessoas, mãos, marcas, logotipos, placas, interface, rótulos adicionados e marcas d'água. As vistas do teclado pediram posições legíveis para as teclas Q/W/E, A/S/D e Z/X/C, permitindo alinhar botões HTML transparentes à foto. As vistas dos cabos pediram conexão boa ou solta conforme o caso. O processador foi gerado novamente para que a versão final exibisse exatamente uma peça.

Essas fotografias representam o equipamento físico. Em casos de falha interna, a imagem não inventa dano externo: a causa é revelada pelos testes e seus resultados. Ao investigar SSD, RAM ou CPU como hipótese alternativa, a bancada mostra a fotografia do componente examinado. Os painéis de leitura exibidos sobre as fotografias são elementos HTML/CSS do jogo e aparecem apenas depois da inspeção. A lógica e o resultado de cada teste são definidos em `src/dados/chamados.js` e `src/logica/atendimento.js`.
