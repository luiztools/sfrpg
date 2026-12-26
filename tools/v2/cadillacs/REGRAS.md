# Regras da franquia Cadillacs & Dinossauros (pasta `v2/cadillacs/`)

Complementa a skill `personagem-sfrpg`: o que estiver lá vale aqui, e estas regras valem só para personagens desta pasta.

## Origem e crédito

- Fonte: ebook **Cadillacs & Dinosaurs** da Shotokan RPG, adaptado por Arnaldo Ferrão (agradecimentos a G. Rabello, E. Souza, I. Muller, Himsky, J. Aragão e P. Vitiello), baseado no arcade Cadillacs and Dinosaurs (Capcom, 1993) e nos quadrinhos Xenozoic Tales, de Mark Schultz.
- **Crédito obrigatório em todo post desta franquia** (decisão do usuário em 2026-12-25), em itálico, antes das imagens e banners finais, exatamente neste texto (em inglês: "Unofficial adaptation made by the SF RPG Brasil website, based on the game Cadillacs &amp; Dinosaurs. The characters and trademarks belong to their authors. Help the site: do not copy without linking the page."):
  ```html
  <em>Adaptação não-oficial feita pelo site SF RPG Brasil baseada no jogo Cadillacs &amp; Dinosaurs. Os personagens e marcas pertencem aos seus autores. Ajude o site: não copie sem linkar a página.</em>
  ```
- **Nenhum post (nem o crédito) cita o suplemento/ebook de origem** (Shotokan RPG, Arnaldo Ferrão etc.): os posts foram reescritos e as fichas recriadas. Texto como "Na aventura do ebook" vira "Na aventura da adaptação". A fonte acima é só para consulta ao criar fichas; não vai para o site.
- Posts fora da franquia (`hibrido-animal`, `armas-brancas-de-combate-a-distancia`, `lutando-com-bastoes`) também não citam o suplemento: dizem só "adaptação não oficial Cadillacs & Dinossauros" (decisão do usuário em 2026-12-25).
- Armas do ebook acrescentadas aos posts de armas levam `**` e a nota "** Armas marcadas com **" (posts `armas-de-fogo`, `armas-brancas` e `armas-brancas-de-combate-a-distancia`).

## Post da franquia

- **Cadillacs & Dinossauros RPG** (slug `cadillacs-e-dinossauros-rpg`, ID 15024, categoria Adaptação, tags `adaptacao` e `cadillacs e dinossauros`): história, tabela de XP por Posto, frenesi dos dinossauros, os 8 níveis (desafios), armas e itens, criação de personagens e, no fim, a lista de personagens (Heróis, Inimigos, Chefes, Animais).
- **Dinossauros** (slug `dinossauros`, ID 15036, categoria Características): um `<h2 id="<age>">` por animal, no modelo de `mascotes-canideos`, com a planilha `cadillacs/dinossauros&age=<age>`.

## Ficha

- `Cronica: "Cadillacs & Dinossauros"`; os vilões (membros dos Mercadores Negros) têm `Equipe: "Mercadores Negros"` e `Time: "Mercadores Negros"`, e o post deles leva a tag `mercadores negros cd` (`term_taxonomy_id` 342; a `mercadores negros`, 272, é só do time da Shadaloo) e o banner `mercadores-negros-banner.jpg` (anexo 15332, linkando para `mercadores-negros-cd`) logo depois do banner da adaptação. O grupo tem post próprio, `mercadores-negros-cd` (ID 15106, tags `equipe` e `cadillacs e dinossauros`); `mercadores-negros` é a desambiguação (o time da Shadaloo ficou em `mercadores-negros-sf`). Nos posts, linke `mercadores-negros-cd` na primeira menção.
- Divisão do ebook; quem porta arma branca é `"Duelistas"`. **Posto:** sem teto: Posto pela média de PC (skill `posto-sfrpg`), subindo ou descendo, inclusive 9; **Posto 10 só para bosses ou personagens explicitamente super poderosos** (decisão do usuário em 2026-11-30); cada dinossauro é avaliado à parte.
- **Heróis rebaixados (decisão do usuário em 2026-12-25):** Jack, Hannah, Mustapha e Mess têm PC e XP calibrados pelos heróis das primeiras versões de Final Fight (Haggar, Guy, Cody) e Streets of Rage (Axel, Blaze, Adam): PC médio por volta de 253. Baixaram técnicas, FdV, Saúde, Glória, Habilidades, Antecedentes e atributos sociais (que custam XP e não valem PC); Jack e Mess perderam a Turbo Spinning Clothesline e Hannah a Tumbling Attack (o combo do Mess usa a Spinning Clothesline e o da Hannah, a Roundabout Kick). Atributos físicos e mentais e o Chi inicial do estilo não mudaram.
- Dinossauros: técnica "Animal" do ebook → `NovasTecnicas` "Híbrido Animal" (calcula as básicas de Híbrido). Chi abaixo de 1 no ebook sobe para 1.
- Estilo "Nenhum"/"Briga" do ebook: capangas ficam com `Estilo: "Briga"`; chefes sem estilo ficam `Jeet Kune Dô`.
- Bumerangue (Slice): `"Bumerangue"` (de perto, técnica Soco, +2/+1/nenhum) e `"Bumerangue Arremessado"` (Arremesso, +0/+0/+0). Clava usa as estatísticas do ebook (+1/+0/+0, Bastão) e fica no post `lutando-com-bastoes` (não em `armas-brancas`), junto da Clava Grande (-1/+3/+0, a do Eyedol). Mascote do Bludge: Velociraptor.
- Sinônimos de manobras: Horn Lunge → `Horn`; Tongue Slap → básica de Híbrido `Tongue Slap`; Onslaught Header → `Hyper Tackle`; Stomp → `Shockwave`; Vôo → `Flight`; Arm/Wrist Lock → `Arm Wrist Lock`; Jump Forward → `Jumping Forward`.
- **Capangas dos Mercadores Negros num único arquivo**, `mercadores-negros.js`, com uma `age` por membro (`gneiss`, `ferris`, `driver`, `punk`, `thug`, `blade`, `razor`, `black-elmer`, `hammer-terhune`, `wrench-terhune`, `joe`, `gutter`, `skinner`, `bludge`); os botões dos posts usam `name=cadillacs/mercadores-negros&amp;age=<membro>`. Inimigo que aparece várias vezes no jogo (como o Bludge, inimigo comum das fases 5, 6 e 8) entra nesse arquivo. Só heróis, chefes e semichefes (Lash Terhune) têm arquivo próprio; os dinossauros ficam em `dinossauros.js`. Os grupos de capangas são times dos Mercadores Negros, com post `<Grupo> (C&D)` e o campo `Time` da ficha igual ao nome do grupo ("Membros de Gangue", "Os Anões", "Os Lâminas", "Os Gordos", "Os Caçadores"), que gera o link para o post do grupo; os slugs antigos (`punk-e-thug` etc.) redirecionam por `_wp_old_slug`. Formas transformadas na mesma ficha: `slice` (`age=slice`/`slissauro`) e `morgan` (`age=morgan`/`morgue`).

## Post do personagem

- **Tag da franquia (obrigatória):** `cadillacs e dinossauros` (`term_taxonomy_id` 336). Capangas (inimigos das págs. 21-27 do ebook) também levam `capanga`. **Lash Terhune não é capanga** (semichefe, decisão do usuário em 2026-12-26): o post dele não leva a tag `capanga` e o Posto sai do PC.
- **Botão de planilha:** o genérico `planilha` (anexo 13516), `title="Planilha em Cadillacs &amp; Dinossauros"`, link `_character.php?name=cadillacs/<slug>` (capangas: `cadillacs/mercadores-negros&amp;age=<membro>`).
- País "Desconhecido" e Nascimento "?" (o jogo e os quadrinhos não informam). Altura e peso só dos quatro heróis (do ebook).
- Parágrafo `<strong>X em Cadillacs and Dinosaurs (1993):</strong>` com o papel no jogo (nível em que aparece).
- **Banner da adaptação** em todo post, exceto o principal (`cadillacs-e-dinossauros-rpg`), logo depois do crédito (antes dos banners de Mascote, Arena, Duelistas, Forças Especiais e Híbridos Animais). É o `cadillacs-n-dinosaurs-banner.jpg` (anexo 15170, "Este personagem é da adaptação, clique aqui para ver todos"); o `cadillacs-e-dinossauros-banner.jpg` (15086) fica só como imagem destacada do post principal:
  ```html
  <p align="center"><a href="https://www.sfrpg.com.br/post/cadillacs-e-dinossauros-rpg"><img class="size-full wp-image-15170 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/11/cadillacs-n-dinosaurs-banner.jpg" alt="Cadillacs &amp; Dinossauros" width="450" height="253" /></a></p>
  ```
- No post `duelistas`, vão na tabela "Outros", sem citar a franquia. Listas cruzadas com bloco próprio "Cadillacs & Dinossauros": `arena`, `armas-brancas-de-combate-a-distancia`, `hibrido-animal` (Exemplos de Híbridos Animais).
- **Slugs:** `jack-tenrec`, `hannah-dundee`, `mustapha-cairo`, `mess-obradovich`, `membros-de-gangue` (Gneiss, Ferris e Driver), `os-anoes` (Punk e Thug), `os-laminas` (Blade e Razor), `os-gordos` (Black Elmer, Hammer e Wrench Terhune), `os-cacadores` (Joe, Gutter e Skinner), `lash-terhune`, `bludge`, `vice-terhune`, `butcher`, `hogg`, `slice`, `morgan`, `tyrog`, `dr-simon-fessenden`, `dinossauros`. Desambiguações: `jack`, `joe`, `blade`, `vice` (a Vice de KoF ficou em `vice-kof`), `mercadores-negros`, `hammer` (o Hammer da Força Excessiva ficou em `hammer-forca-excessiva`), `black` e `terhune` (Vice, Lash, Hammer e Wrench).
- **Elenco de Apoio:** o Dr. Simon Fessenden também é Elenco de Apoio (tag `elenco de apoio`, banner depois do de Mercadores Negros e seção "Cadillacs & Dinossauros" na Lista de NPCs Diversos do post `elenco-de-apoio`), e o Posto dele vai pelo PC, não pelo do ebook.
