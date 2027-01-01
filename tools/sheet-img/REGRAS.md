# REGRAS da pasta `sheet-img/`

Imagens e fonte do visual da ficha de personagem, das cartas de combate e do gerador. São 63 arquivos: 55 JPG, 7 PNG e 1 TTF. Em produção ficam em `https://www.sfrpg.com.br/tools/sheet-img/`.

Imagens de personagens, manobras, banners e bandeiras não ficam aqui, e sim na biblioteca do WordPress (`wp-content/uploads/`, skill `imagem-sfrpg`).

## Bolinhas de pontuação

Cada imagem é a linha inteira de bolinhas, já pintada. O código monta o nome do arquivo com o valor da ficha, então **os nomes não podem mudar**.

| Arquivos | Tamanho | Conteúdo | Uso |
|---|---|---|---|
| `1-bluedot.jpg` a `5-bluedot.jpg` | 75x14 | N cheias, o resto vazio até 5 | Atributos, Habilidades, Antecedentes e Técnicas (`PintaCaracteristica`, em [scripts.js](../scripts.js)) |
| `6-bluedot.jpg`, `7-bluedot.jpg` | 89x14, 104x14 | só as N cheias | os mesmos, com valor 6 ou 7 |
| `8-bluedot.jpg` a `10-bluedot.jpg` | 60x14 a 90x14 | a bolinha verde escura com um 5 branco, que vale 5, e as N - 5 azuis que faltam | os mesmos, com valor de 8 a 10 (ex.: Goro, Kintaro, Aganos) |
| `5-greendot.jpg` | 15x14 | só a bolinha verde escura com o 5 | nenhum direto: é a peça das imagens de 8 a 10 |
| `5-whitedot.jpg` | 75x14 | 5 vazias | os mesmos, com valor 0 (não existe `0-bluedot.jpg`) |
| `0-10bluedot.jpg` a `10-10bluedot.jpg` | 150x14 | N cheias de 10 | Glória, Honra, Chi, Força de Vontade e Saúde (esta em duas linhas: até 10 e o que passar de 10) |

A bolinha com o 5 só vale para Atributos, Técnicas, Habilidades e Antecedentes acima de 7; até 7, são só bolinhas azuis (decisão do usuário em 2027-01-01).

**Linha verde** (decisão do usuário em 2027-01-01): Chi e Força de Vontade acima de 10 e Saúde acima de 20 ganham, abaixo da linha normal, uma linha a mais de bolinhas verdes (`linhaVerde`, em [scripts.js](../scripts.js)). Só aparece nesses casos (ex.: Shinnok corrompido).

| Arquivos | Tamanho | Conteúdo |
|---|---|---|
| `1-10greendot.jpg` a `10-10greendot.jpg` | 150x14 | N verdes (a `greendot.jpg`) de 10, o resto vazio |

Limites: 10 nas características, em Glória e em Honra, 20 em Chi e Força de Vontade, 30 na Saúde. Em Chi, Força de Vontade e Saúde, o que passar do limite não é desenhado; nos demais, o código pede um arquivo que não existe e a imagem aparece quebrada.

As `N-10bluedot.jpg` e `N-10greendot.jpg` também servem ao controle de perdas na luta (`marcadoresDeDano`, em [v2/_framework.html](../v2/_framework.html)), que acha as imagens pelo final `-10bluedot.jpg` ou `-10greendot.jpg`, lê o número no início do nome e põe uma área clicável a cada 15px. Ao refazê-las, mantenha 150x14, com 15px por bolinha.

## Botões de penalidade

PNG de 144x68 com fundo transparente, exibidos a 72x34, sob o bloco de manobras da ficha. Cada botão tem duas imagens: solto (claro, em relevo) e pressionado (vermelho, afundado, sufixo `-pressionado`).

| Solto | Pressionado | Aparece |
|---|---|---|
| `botao-vel-2.png` | `botao-vel-2-pressionado.png` | sempre |
| `botao-vel-1.png` | `botao-vel-1-pressionado.png` | só para quem tem a manobra Kippup |
| `botao-dizzy.png` | `botao-dizzy-pressionado.png` | sempre |

O funcionamento (efeitos na tabela de manobras e nas Cartas de Combate) está nos comentários de `botoesPenalidade`, em [v2/_framework.html](../v2/_framework.html), que monta os nomes dos arquivos.

## Logo

`logo.png` (127x63, fundo transparente): logo do Street Fighter no topo da ficha ([scripts.js](../scripts.js)), no verso das cartas ([v2/_framework.html](../v2/_framework.html)) e no topo do [gerador.html](../gerador.html).

## Fonte

`staccato222.ttf` (Staccato 222 BT, da Bitstream, com copyright): fonte oficial dos títulos. É declarada como `Staccato222` no [StyleSheet.css](../StyleSheet.css) e usada nos títulos de seção da ficha (`.titulo-secao`, gerados por `tituloSecao`) e no título das cartas (`.carta-titulo`).

O CSS tem que ser carregado do mesmo domínio da página (`/tools/StyleSheet.css`): com o www fixo, o navegador bloqueia a fonte por CORS.

## Títulos em imagem (`sf*.jpg`)

Títulos de seção em português, com o texto dentro da imagem. A ficha não os usa mais: lá os títulos são texto na fonte Staccato222, o que permite a versão em inglês. **Só o [gerador.html](../gerador.html) ainda depende deles**; título novo na ficha se faz com `tituloSecao`, não com imagem.

| Arquivo | Texto | Cor |
|---|---|---|
| `sfattributes.jpg` | Atributos | vermelho, com faixas laterais |
| `sfabilities.jpg` | Habilidades | vermelho, com faixas laterais |
| `sfadvantages.jpg` | Vantagens | vermelho, com faixas laterais |
| `sfphysical.jpg` | Físicos | azul |
| `sfsocial.jpg` | Sociais | azul |
| `sfmental.jpg` | Mentais | azul |
| `sftalents.jpg` | Talentos | azul |
| `sfskills.jpg` | Perícias | azul |
| `sfknowledges.jpg` | Conhecimentos | azul |
| `sfbackgrounds.jpg` | Antecedentes | azul |
| `sftechniques.jpg` | Técnicas | azul |
| `sfspecialmaneuvers.jpg` | Manobras Especias (sic: falta um "i") | azul |
| `sfrenown.jpg` | Renome | azul |
| `sfchi.jpg` | Chi | roxo |
| `sfwillpower.jpg` | Força de Vontade | vermelho |
| `sfhealth.jpg` | Saúde | verde |

## Sem uso no código do repositório

Nenhum arquivo do repositório os referencia. Antes de apagar, confira se algum post ou página do WordPress aponta para eles.

- `bluedot.jpg`, `greendot.jpg`, `emptydot.jpg`, `invisibledot.jpg` (15x14): bolinhas avulsas azul, verde, vazia e em branco. A `greendot.jpg` é a peça das `N-10greendot.jpg`: não a apague.
- `emptysquare.jpg` (17x17): quadrado vazio com sombra.
- `sfexperience.jpg` (211x115): título "Experiência" com uma caixa vermelha.

## Cuidados

- Os JPG têm fundo branco, sem transparência: só combinam com fundo branco.
- O `scripts.js` usa o endereço completo da produção nas imagens: arquivo novo ou alterado só aparece na ficha, mesmo no teste local, depois de enviado por FTP.
- Este `REGRAS.md` é só documentação e não vai para o servidor.
