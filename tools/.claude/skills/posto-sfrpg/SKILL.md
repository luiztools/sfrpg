---
name: posto-sfrpg
description: Calcula e revisa o Posto das fichas de personagem do sfrpg.com.br pelo PC (Pontos de Combate) — tabela fixa de PC médio por Posto, referência de XP livre, regras de teto e exceções por franquia, coerência entre versões (age) do mesmo personagem, aplicação nas fichas .js de v2/ e atualização das faixas da página Personagens. Use quando o usuário pedir para definir, calcular, calibrar, revisar ou conferir o Posto de um personagem ou de uma franquia, quando uma ficha nova não tiver Posto na fonte, quando um Posto parecer incoerente com o PC, ou quando pedir as médias de PC por Posto. A skill personagem-sfrpg usa esta skill para o Posto de fichas novas.
---

# Cálculo de Posto (SF RPG Brasil)

O Posto mede o status do lutador no circuito. Quando a fonte não define o Posto, ou quando o usuário pede uma revisão, veja **primeiro o XP da ficha** (`calcXP`, `XPTotal`): **XP zero é Posto 1 com certeza**, qualquer que seja o PC (decisão do usuário em 2026-12-23). Só com XP maior que zero o Posto sai do **PC da ficha** (`calcPC` em `scripts.js`, que mede a eficiência em combate; o XP não define o Posto, mas orienta quanto gastar fora do PC: seção "XP livre"): fica o maior Posto cujo piso de PC (faixas fixas da tabela abaixo) o personagem alcança. Depois aplique as regras de teto e as exceções da franquia.

## Tabela de referência (fixa)

Calibrada em 2026-12-23 **só com personagens oficiais dos livros** (decisão do usuário): as versões protegidas de `scripts/protegidas.js`, sem capangas. Recalibrada em 2026-12-26 depois da mudança nos pesos do PC (técnicas de ataque extras peso 2, Chi e FdV peso 1, limite de 10 Chi e 9 FdV nas 10 manobras, buffs e passivas contam no custo). As médias de 6 e 9 saíram invertidas (264,9 e 324,8) e foram ajustadas para o Posto anterior + 0,1 (266,2 e 327,7). Como 5/6 e 8/9 ficaram quase colados, o usuário decidiu em 2026-12-26 **trocar o ponto médio entre as médias por faixas fixas** (`PISOS`, no `calcular.js`): as médias viram só referência. Decisões do usuário em 2026-12-26: o **Posto 1 vai até 214, logo abaixo do PC do Korlov SF1** (215, o oficial de 0 XP mais forte do Posto 1, que fica no Posto 2); o **Posto 10 começa em 375, o PC do M. Bison** (o lutador oficial mais forte do jogo); o **Posto 9 em 344**; e os Postos 2 a 8 dividem igualmente o que sobra (215 a 343, 129 pontos em 7 faixas: 18 pontos cada, e 19 nos Postos 6, 7 e 8).

**Carta Branca (`agente-especial.js?age=carta-branca`) também fica fora da média** (decisão do usuário em 2026-12-27): é Posto 2 do livro com PC de Posto 3 (234), e o `calibrar.js` a ignora; o Posto 2 dela não muda pelo PC.

**Pisos dos Postos 5 a 9 baixados em 2026-12-27** (decisão do usuário, a pedido de mais oficiais dentro da própria faixa): 5 em 262, 6 em 275, 7 em 295, 8 em 315 e 9 em 335; os Postos 1 a 4 e 10 não mudam, e os Postos 4 e 5 passam a ter faixas de 11 e 13 pontos. A divisão "igual" de 18 a 19 pontos acima vale só para os Postos 2 a 4.

**Médias atualizadas em 2026-12-27** (depois dos ajustes de Posto do Genin, Jonin e Carta Branca e da exceção do Balrog): a de 6 continua em 266,2 (a calibragem deu 263,7, abaixo da de 5) e as demais são as da calibragem; as faixas fixas não mudam.

**Balrog (SF2) conta como Posto 8 na calibragem** (decisão do usuário em 2026-12-27, no lugar da exclusão de 2026-12-26): na ficha e no livro ele é Posto 9 e não muda, mas o PC dele (293) é muito mais fraco que os demais Postos 9, então o `calibrar.js` o põe na média do Posto 8. Números de referência: recalibre só quando o usuário pedir.

| Posto | PC médio (referência) | Faixa de PC que dá esse Posto (fixa) |
|---|---|---|
| 1 | 171,9 | até 214 |
| 2 | 211,0 | 215 a 232 |
| 3 | 239,5 | 233 a 250 |
| 4 | 248,3 | 251 a 261 |
| 5 | 266,1 | 262 a 274 |
| 6 | 266,2 | 275 a 294 |
| 7 | 289,0 | 295 a 314 |
| 8 | 323,3 | 315 a 334 |
| 9 | 326,9 | 335 a 374 |
| 10 | 353,7 | 375 ou mais |

As faixas estão em `PISOS` (piso de cada Posto) e as médias em `MEDIAS`, no script `calcular.js`; `elevar.js`, `reduzir.js` e `analisar.js` leem o `PISOS` de lá. **Recalibrar** só quando o usuário pedir (ou quando as regras de PC mudarem): rode `node .claude/skills/posto-sfrpg/scripts/calibrar.js` (só oficiais, nunca fichas não oficiais nem capangas), mostre as médias ao usuário, mostre as médias ao usuário e atualize esta tabela e o `MEDIAS`; os `PISOS` só mudam por decisão dele (aponte inversões das médias, mas elas não afetam as faixas).

## XP livre (referência de gasto fora do PC)

**O XP não define o Posto** (decisão do usuário em 2026-12-25): parte dele paga o que o PC ignora. O `XPTotal` já conta só o que passa dos valores iniciais da criação (pontos de criação e pontos bônus gastos antes), e se divide em:

- **XP de combate** (o PC mede): Técnicas, Físicos, Mentais, Manobras, Combos e Saúde;
- **XP livre** (o PC ignora): Sociais, Habilidades (Talentos, Perícias e Conhecimentos) e Antecedentes.

Serve para saber **quanto o personagem pode ou deveria gastar em Habilidades, Sociais e Antecedentes depois de pagar o combate**, ao criar ou revisar uma ficha. O `calcular.js` mostra `XP (combate N + livre M, referência R)`, e o `reduzir.js` (rebaixar) e o `elevar.js` (elevar) usam o `scripts/xplivre.js` para apontar, depois de cada ajuste, o que dá para mudar em Habilidades, Sociais, Antecedentes e técnicas fora do PC para aproximar o XP livre da referência.

Médias das oficiais dos livros (sem capangas), calculadas em 2026-12-25:

| Posto | XP total | XP de combate | XP livre |
|---|---|---|---|
| 1 | 35,9 | 9,1 | 26,8 |
| 2 | 52,3 | 37,1 | 15,2 |
| 3 | 122,8 | 78,9 | 43,8 |
| 4 | 171,7 | 109,3 | 62,4 |
| 5 | 294,4 | 204,9 | 89,5 |
| 6 | 241,3 | 169,8 | 71,6 |
| 7 | 362,4 | 249,8 | 112,6 |
| 8 | 658,4 | 477,1 | 181,3 |
| 9 | 593,5 | 418,1 | 175,4 |
| 10 | 943,0 | 576,0 | 367,0 |

O XP livre oscila por Posto (Posto 10 tem só 3 fichas; 1 > 2, 5 > 6 e 8 > 9), então **a referência usada é a razão**: XP livre ≈ **0,46 × o XP de combate** da ficha (`RAZAO_XP_LIVRE`, no `calcular.js`; cerca de um terço do XP total). É guia, não limite: o livro e a história do personagem mandam (um mestre tem mais Habilidades; um capanga, quase nenhuma). No Posto 1 com XP de combate quase zero, a razão não se aplica. Recalibrar só quando o usuário pedir: o `calibrar.js` imprime as duas tabelas.

## Antes de tudo: capangas e oficiais dos livros (decisão do usuário em 2026-12-23)

- **Capanga (tag `capanga`) é sempre Posto 1**, com PC até o do **Genin Matador** (`v2/rpg/genin-matador.js`), o capanga oficial mais forte do jogo. **Não há limite de XP** (decisão do usuário em 2026-12-26: estando no Posto 1, está certo). Quem passar do PC pode ser rebaixado até esse valor; quem estiver abaixo está na faixa e não precisa mudar. Exceção: as patentes ninja (Chunin e Jonin Matador, de `genin-matador.js`, são mais fortes que o Genin pela lore; o Chunin de `ninjas.js`, não oficial, fica entre o Genin e o Jonin do mesmo arquivo). A faixa de PC por Posto da tabela não vale para capanga, que não entra em recalibração. O `calcular.js` identifica os capangas pelas planilhas ligadas nos posts com a tag e avisa (`!!`) quem não está com Posto 1 ou passa do PC do Genin Matador.
- **Personagens oficiais dos livros, capangas ou não, não podem ser alterados sem permissão** (nada na ficha, não só o Posto) na versão SF2 ou, se só têm uma, nessa versão. Arquivos com vários personagens contam como vários. A lista está em `scripts/protegidas.js`:
  - os 16 lutadores de Street Fighter 2 (`v2/sf/`), na versão SF2;
  - em `v2/rpg/`: capangas, a-coisa, agente-especial, aka-zahn, alexander, arslan, arthur-parkington, asseclas-shadaloo, brett-e-natalie-hanson, castor-mitaxis, chimu-nihon, criatura-de-visoes, crusher, dhakmar, diablo, dragon-rising, drakis, dulcinea, dunatis, excalibur-producoes, extreme, forca-excessiva, gamal-qebesenef, genin-matador, gibson-girl, jackie-quace, jacques-desroche, jaq, jason-carahan, jean-lemonte, kai, karen-corr, kiritan, kraken, lady-kahn, massacre-anel-triplo, matrix, mercadores-negros, mestre-takashi, mestre-xaudo, meteora, midnight, mr-ray, ninjas, o-molusco, os-corvos, os-pressagios, paco-juarez, phoenix-bright, policial, praetorian, punhos-de-relampago, ravana, rix, robo-de-elite, rolling-thunder, rosa-radioativa, sai, samson-jr, sarah-lewis, shade, shadow-fist, shan-lung, soldados, ssslussthukha, venice, war-house, yuki-takada;
  - só a ficha de SF1: `edu`, `kiet`, `korlov` e `raj`; Edu SF1 (Vigor 3), Raj SF1 (Força 1, Percepção 1) Kiet SF1 (Vigor 3, Chi 2, FdV 5, Bloqueio 1) e Korlov SF1 (Soco 2, Bloqueio 1, sem combo) são **Posto 1 fixo**, com XP 0 (decisão do usuário em 2026-12-26);
  - só a versão SF2: `naldo` e `ravi`, **Posto 1 fixo** (decisão do usuário em 2026-12-26), nunca mexa neles. O Ybytu deixou de ser fixo em 2026-12-26 (Posto 2, pode ser revisado).
- **Não são oficiais**, apesar de estarem nesses arquivos: Chunin e Jonin Matador; o Chunin e o Ninja (Shuriken) de `ninjas.js`; o Martial Artist e o Motoqueiro de `capangas.js`; o Roger McRee (criado pelo usuário).
- A proteção vale acima das regras abaixo. Se uma delas pedir mudança numa ficha protegida, **pergunte antes**; com a permissão, use `--autorizado` no `aplicar.js` e no `analisar.js`.

## Regras

1. **Posto da fonte vale mais que o PC.** Se o livro, o PDF ou o suplemento define o Posto, ele fica, salvo decisão do usuário registrada no `REGRAS.md` da franquia. Exemplos fixados pelo usuário: os 16 lutadores de SF2 na versão SF2 (Ryu e Vega 10, os outros 9, valores do livro oficial, salvo M. Bison, 9 no livro e 10 no site por decisão do usuário; **jamais mudam**, nem em recalibração da tabela ou mudança nas regras de PC: o `aplicar.js` recusa gravar se o Posto da versão SF2 deles mudar; ver `v2/sf/REGRAS.md`); A Coisa Que Não Devia Existir, Posto 6 (`v2/rpg/REGRAS.md`).
2. **Teto padrão de 8** para Posto calculado pelo PC: 9 é só para a elite mundial e 10 é raríssimo, e PC alto sozinho não basta. Cada franquia pode ter regra própria de quem chega a 9 ou 10 (chefes, Hero Team, número de jogos...): **leia sempre o `REGRAS.md` da pasta** antes de aplicar. **Regra geral (decisão do usuário em 2026-11-30): o protagonista de uma franquia que já participou de pelo menos 3 jogos (contados até o jogo da versão) libera o Posto 10, se tiver PC para isso**, mesmo onde o `REGRAS.md` reserva o 10 aos chefes (ex.: Liu Kang MK4/MKX, Sol Badguy, Billy e Jimmy Lee, Demitri e Morrigan, Kairi em Fighting EX, Jago). Em revisões, o usuário pode suspender o teto; isso vale só para aquela revisão.
3. **Posto 0 não se usa:** quem estiver com Posto 0 recebe o Posto calculado (decisão do usuário em 2026-11-30).
4. **Ordem dos jogos:** um mesmo personagem, em versões diferentes, nunca cai de Posto em um jogo mais novo nem sobe de Posto em um jogo mais antigo; o Posto pode ficar igual. A ordem é a da cronologia da franquia (ex.: SF1 < Alpha < SF2/SF4 < SF5/SF3 < SF6; Tekken `tk1` < `tk3` < `tk4` < `tk8`; AoF/FF < KoF < Garou). Só vale outra coisa se houver exceção no `REGRAS.md` da pasta do personagem (ex.: M. Bison, mais forte na Alpha que na SF2). Se o PC pedir o contrário, iguale o Posto da versão em conflito ao da versão vizinha ou consulte o usuário.
5. **Coerência entre versões do mesmo personagem:** uma versão mais forte (PC maior) nunca tem Posto menor que uma versão mais fraca, "nem que seja por 1 ponto". Quando aparecer inversão, suba a versão mais forte até o Posto da mais fraca; se isso furar uma regra (teto, número de jogos, Posto do livro), baixe a mais fraca. Regras de versão das franquias continuam valendo: KoF (AoF/FF 1 a menos que a KoF), SF (pós-SF2 nunca abaixo da SF2; Alpha dos 16 de SF2 no máximo 8, exceto M. Bison 10, Ryu 9 e Akuma 9). Se uma regra de versão obrigar um Posto que o PC não sustenta, o usuário pode autorizar ajustar a ficha (ex.: Blue Mary FF3 perdeu 2 de Saúde e um combo para caber no Posto 7).
6. **Novas versões: no máximo 1 Posto de diferença** (decisão do usuário em dez/2026). Ao gerar uma versão nova a partir de outra (jogo mais antigo ou mais novo), o Posto é o do PC, mas o aumento ou a queda de PC não pode fazer o personagem ganhar ou perder mais de 1 Posto de uma vez em relação à versão de que partiu: ajuste a ficha (Técnicas, combos, Saúde dentro dos mínimos) até o PC caber no Posto vizinho.
7. **Arquivos agrupados** (`delta-red.js`, `ninjas.js`, `chimu-nihon.js`, `mercadores-negros.js`, `dinossauros.js`...): cada `age` é outro personagem, não outra versão; as regras 4 e 5 não se aplicam entre eles.
8. **"Primeira versão"** de um personagem é a mais iniciante (ex.: Edu, Raj e Kiet de 1987, `age=sf1`).

## Fluxo

1. Calcule (a partir de `tools/`):
   ```sh
   node .claude/skills/posto-sfrpg/scripts/calcular.js v2/<pasta> [v2/<pasta>/<ficha>.js ...] --diff
   ```
   Sem `--diff`, lista todas as versões; com `--tsv`, sai em colunas (pasta, arquivo, age, nome, crônica, PC, Posto atual, sugerido, XP, marcas, XP de combate, XP livre).
2. Aplique as regras acima e as do `REGRAS.md` da franquia. Em revisão de vários personagens, **apresente a lista ao usuário antes de gravar** (separando quem sobe e quem desce) e aplique só o que ele aprovar.
3. Grave com o `aplicar.js`: escreva os alvos em um arquivo no scratchpad (`<pasta> <arquivo.js> <age> <Posto>`, age `-` para a versão padrão), rode sem `--gravar` para simular, resolva os avisos `!!` (veja o cabeçalho do script) e rode com `--gravar`. Confira de novo com o `calcular.js` e com `git diff` (só linhas de Posto devem mudar).
4. Envie as fichas por FTP e confira (`wp_ftp_put`, da skill `personagem-sfrpg`), como em qualquer ficha:
   ```sh
   source .claude/skills/personagem-sfrpg/scripts/wp.sh
   wp_ftp_put v2/<pasta>/<ficha>.js public/tools/v2/<pasta>/<ficha>.js
   curl -s "https://www.sfrpg.com.br/tools/v2/<pasta>/<ficha>.js?x=$RANDOM" | cmp - v2/<pasta>/<ficha>.js && echo OK
   ```
   O post do personagem não mostra o Posto (ele está só na ficha), então o post não muda.
5. **Página Personagens** (`/personagens`, página ID 12): a tabela tem quatro faixas, Lutadores de Elite (só Posto 10), Poderosos (7 a 9), Medianos (4 a 6) e Iniciantes (1 a 3), em duas colunas preenchidas por coluna (a esquerda com a primeira metade, em ordem alfabética). Se um personagem **já listado** mudou de faixa, mova-o para a faixa nova, na ordem alfabética, e redistribua as colunas; a faixa de cada listado vem da ficha apontada pelo link de planilha do post dele (o primeiro `_character.php?name=...`). **Só acrescente** personagem à tabela com autorização do usuário (em dez/2026 ele mandou listar todos os de `sf/`, pelo Posto da versão SF2, ou da versão mais recente se não houver SF2; o banner Guerreiros Mundiais passou para o primeiro lugar da grade de banners depois da tabela). **Banners de franquia no fim da tabela:** só para franquias que **não** têm personagens listados nela (decisão do usuário em 2026-11-30); ao listar personagens de uma franquia, não acrescente o banner dela. Edite com `wp_post_get` → Python (`newline=""`) → conferir que a lista de personagens continua a mesma → `wp_post_put 12`, e limpe o cache com `wp_cache_purge /personagens`. Os filtros da página usam `personagens-filtro-dados.js`: regenere e suba (passo do `personagens_meta.py` na `personagem-sfrpg`). Abra a conexão (`wp_db_open`) depois de um `source` novo de `wp.sh`: o `wp_db_close` apaga o diretório temporário.
6. Se a regra for nova ou o usuário decidir algo sobre uma franquia, registre no `REGRAS.md` dela o critério (**sem Postos literais de personagens**, salvo exceção que o usuário pedir para registrar), e nesta skill se valer para todas.
