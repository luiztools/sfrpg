# Regras da franquia Dragon (pasta `v2/dragon/`)

Complementa a skill `personagem-sfrpg`: o que estiver lá vale aqui, e estas regras valem só para personagens desta pasta.

## Origem e crédito

- Fonte: ebook **Dragon: The Bruce Lee Story** da Shotokan RPG, de Eric "Musashi" Souza: uma aventura solo baseada no filme *Dragão: A História de Bruce Lee* (1993) e no game *Dragon: The Bruce Lee Story* (1994). Páginas 1-2: introdução e as seis cenas; páginas 3-4: fichas; páginas 5-6: mapas de hexágonos (não usados nos posts).
- **Crédito obrigatório em todo post desta franquia**, em itálico, antes das imagens e banners finais:
  ```html
  <em><strong>* Fontes:</strong> adaptação extraída e modificada a partir do ebook <strong>Dragon: The Bruce Lee Story</strong> da <a href="https://www.sfrpg.com.br/shotokan">Shotokan RPG</a>, de Eric "Musashi" Souza, baseada no filme Dragão: A História de Bruce Lee (1993) e no game Dragon: The Bruce Lee Story (1994). Créditos aos autores.</em>
  ```

## Post da franquia

- **Dragon RPG** (slug `dragon-rpg`, ID 15134, categoria Adaptação, tags `adaptacao` e `dragon rpg`): introdução, Bruce Lee como personagem jogador, as seis cenas (com os ganhos de Renome e XP), crédito e, no fim, a tabela de bustos "Personagens" (nome, busto, estilo e bandeira; Bruce Lee usa o busto `bruce-lee-face.jpg`, anexo 11714; Williams, Johnny Sun e Luke Sun têm bustos recortados das imagens dos posts, anexos 15572-15574). Todo personagem novo entra nela e na página `personagens` (lista por faixa de Posto, em duas colunas alfabéticas; Bruce e Williams em Iniciantes; Luke Sun, Johnny Sun, Senhor Han e Fantasma Samurai nas faixas das fichas deles), sem o banner da franquia (só franquias sem personagens listados têm banner nela). Logo no topo (`dragon-rpg-logo.png`, anexo 15145); destacada `dragon-rpg-banner.jpg` (anexo 15146).

## Ficha

- **Luke Sun** (`dragon/luke-sun.js`) segue o filme *Dragão: A História de Bruce Lee* (dez/2026), no lugar da ficha iniciante do ebook: irmão mais novo de Johnny, grande, que estudou o livro de Bruce e quase o vence no auge (Força e Vigor maiores, Throw, Kick Defense, Punch Defense e Foot Sweep, Honra + Glória 3), com o Posto pelo PC. Percepção e Prontidão são as do ebook, usadas na Cena 4 do `dragon-rpg`. No post, o que é só do game ou do ebook fica em trechos próprios ("no game", "no RPG (além do filme)"), e o crédito cita o filme.
- **Williams** (`dragon/williams.js`) segue o filme **Operação Dragão** (*Enter the Dragon*, 1973; `Cronica: "Operação Dragão"`), não o ebook: a versão iniciante (rival da universidade) foi removida a pedido do usuário. O post credita o filme e o site.
- **Johnny Sun** (`dragon/johnny-sun.js`) também segue o filme **Dragão: A História de Bruce Lee** (1993), não o ebook: a versão iniciante foi substituída a pedido do usuário (dez/2026), sem segunda versão, com o Posto calculado pelo PC; na página `personagens` ele está em Medianos. No post, o texto principal segue o filme (o irmão Luke e a vingança também são do filme); o post **não cita o game nem o ebook** (nem no texto nem no crédito), a pedido do usuário, e o crédito é só do filme e do site, no lugar do crédito obrigatório da franquia.
- **Senhor Han** (`dragon/senhor-han.js`) segue o filme **Operação Dragão** (1973; `Cronica: "Operação Dragão"`), não o ebook nem o game, a pedido do usuário (dez/2026): sem segunda versão, `Kung Fu` (monge Shaolin renegado), prótese da mão como `Cibernético`, armas `Garra` e `Lança`, antecedente Arena, Posto pelo PC. O post não cita o game nem o ebook e credita só o filme e o site, no lugar do crédito obrigatório da franquia; o herói do filme é Lee, personagem de Bruce Lee.
- Fora essas exceções e a do Bruce Lee, uma única versão (`Cronica: "Dragon"`, `Jogador: "NPC"`), sem `age`; o arquivo termina com `const npc = calcPC(<Funcao>());`.
- **Posto pela média de PC por Posto** (skill `posto-sfrpg`), pois o ebook não define e Bruce começa como iniciante. Divisão `Livre`, ou `Duelistas` para quem porta arma (Senhor Han, Fantasma Samurai).
- Adaptações: Fantasma Samurai (estilo "Desconhecido") → `Sojutsu`, técnica Lança 5 com a arma `Naginata`; a armadura (+2 Absorção) fica só no texto do post. Tem o antecedente `Espectro` 3 (volta sempre, ilusão do corpo, naginata ligada a ele), com a seção "Fantasma Samurai como Espectro", o banner e a tag `espectro` e o item na lista "Personagens Espectros" do post `netherrealm` (franquia "Dragon", linkando `dragon-rpg`). Luke Sun tem combo com Spinning Back Fist sem tê-la na lista: a manobra foi acrescentada. Williams tem "Segurança" sem pontos no ebook: ficou 1. As linhas repetidas de Jab/Strong na tabela do Williams são erro de diagramação e foram ignoradas.

## Post do personagem

- **Tag da franquia (obrigatória):** `dragon rpg` (`term_taxonomy_id` 340).
- **Banner da adaptação** (fornecido pelo usuário, "Este personagem é da adaptação, clique aqui para ver todos") ao final de **todo post desta adaptação, exceto o principal** (`dragon-rpg`), linkando para o post principal; inclusive no artigo do Bruce Lee. Fica logo depois do banner do personagem (ou depois do banner do personagem e antes dos banners de categoria, como Duelistas):
  ```html
  <p align="center"><a href="https://www.sfrpg.com.br/post/dragon-rpg"><img class="size-full wp-image-15171 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/11/dragon-bruce-lee-banner.jpg" alt="Dragon: The Bruce Lee Story" width="450" height="253" /></a></p>
  ```
  O `dragon-rpg-banner.jpg` (anexo 15146) é só a imagem destacada do post principal.
- **Botão de planilha:** o genérico `planilha` (anexo 13516), `title="Planilha em Dragon"`, link `_character.php?name=dragon/<slug>`.
- Imagem principal: os retratos do game que estão nas fichas do ebook (pequenos, exibidos na largura real). Altura, peso e nascimento `?` (exceto Bruce Lee).
- **Bruce Lee tem duas versões** em `dragon/bruce-lee.js`: a do ebook (padrão, sem `age`; o estudante iniciante) e a **versão Sensei** (`age=sensei`, função `BruceLeeSensei`), criada pelo site para narradores que queiram usá-lo em crônicas: o final da carreira (1973), com as sugestões de evolução do ebook, Deflecting Punch, Flying Kick, Kippup, Instrução 5 e o nunchaku (técnica Mangual 4, arma `Nunchaku`, `Divisao: "Duelistas"`), com o Posto pela média de PC. No post, o botão dela fica no parágrafo "Bruce Lee como Sensei" da seção "Bruce Lee no RPG", com a regra do nunchaku; por causa do nunchaku o post tem a tag `duelista`, o banner de Duelistas e o Bruce está na tabela "Outros" do post `duelistas` ("Nunchaku (versão Sensei)"). Na página `personagens` ele continua em Iniciantes (versão do ebook).
- **Bruce Lee não tem post próprio:** a ficha (`dragon/bruce-lee.js`) foi incorporada ao artigo publicado **Vida e Obra de Bruce Lee** (slug `bruce-lee`, ID 592, categoria Artigos + Personagens): botão da planilha e dados físicos no topo, seção "Bruce Lee em Dragon RPG" antes da imagem do Fei Long, banner `bruce-lee-dragon-banner.jpg` (anexo 15147, também a destacada) e o banner da franquia no fim.
- Listas cruzadas: Senhor Han (Garra e lança) e Fantasma Samurai (Naginata) estão na tabela "Outros" do post `duelistas`; Senhor Han também em `lutando-com-facas`. Bustos `senhor-han-face.jpg` (15148) e `demonio-samurai-face.jpg` (15149).
- **Seção "<personagem> em Dragon:"** traz o papel no filme (1993, ator) e no game (Virgin Interactive, 1994; fases pelo manual do Jaguar no AtariAge): Williams é o **Scott** do game (fases 3 e 6; o filme não tem esse rival; Williams é homenagem do ebook a Jim Kelly), Johnny Sun (John Cheung; fases 4 e 7, a de 60 segundos), Luke (Ong Soo Han; fase 8, Ice House de The Big Boss), Senhor Han é o **"Claw Man"** (fase 9, set de Operação Dragão; não está no filme) e o Fantasma Samurai é **"The Phantom"** (Sven-Ole Thorsen; fase 10, cemitério, arma "Kwondon").
- **Slugs:** `bruce-lee` (artigo), `williams`, `johnny-sun`, `luke-sun`, `senhor-han`, `fantasma-samurai`.
