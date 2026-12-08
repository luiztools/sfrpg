# Regras da franquia Martial Masters (pasta `v2/martial-masters/`)

Complementa a skill `personagem-sfrpg`: o que estiver lá vale aqui, e estas regras valem só para personagens desta pasta.

## Origem e crédito

- Fonte: suplemento **Martial Masters** (PDF de 11 páginas), escrito por **Guilherme Rabelo Alves**, baseado no jogo Martial Masters (IGS, 1999). Página 1: história e estilos de luta; 2-7: os 12 Mestres Marciais (ficha e tabela de manobras); 8-9: "Ao Narrador", background e referências de cada personagem, "Crônicas"; 9-11: a aventura "Busca Perigosa", que **não** é cadastrada no site (decisão do usuário).
- **Crédito obrigatório em todo post desta franquia**, em itálico, antes dos banners finais:
  ```html
  <em><strong>* Fontes:</strong> suplemento <strong>Martial Masters</strong>, escrito por Guilherme Rabelo Alves. Créditos ao autor.</em>
  ```

## Post da franquia

- **Martial Masters RPG** (slug `martial-masters-rpg`, ID 15872, categoria Adaptação, tags `adaptacao` e `martial masters`): editado pelo usuário no wp-admin (o jogo, História, tabela de bustos "Os Mestres Marciais", Ao Narrador, Crônicas e crédito); **não regravar**, só patch sobre a versão atual. Destacada: `martial-masters.jpg` (anexo 15922, 1280x700, o banner sem texto), também usada no bloco do post `adaptacoes` (ID 4881). O banner com texto `martial-masters-rpg-banner.jpg` (anexo 15885, 450x253, arquivo original sem cortes) é só o rodapé dos posts de personagem ("Este personagem faz parte da adaptação…"): não vai no post principal e **não passa pelo `img.py banner`**, que corta as faixas pretas como se fossem letterbox (erro corrigido em 2026-12-04).
- Os 12 personagens estão na página `personagens` (ID 12), sem o banner da franquia.
- **Seita do Lótus Branco** (post de Time `seita-do-lotus-branco`, ID 15929; tags Personagens, `time` 34, `equipe` 87, `martial masters` 356, `china` 190 e `seita do lotus branco` 357; listado em Times Poderosos do post `times` e na lista do post `equipes`; banners da franquia, de Equipe e de Times no fim): membros Mestre Lótus Branco, Escorpião e Cobra Vermelha, com `Equipe` e `Time` "Seita do Lótus Branco" na ficha, a tag 357 e, logo depois do banner da franquia, o banner `<p align="center"><a title="Seita do Lótus Branco" href="https://www.sfrpg.com.br/post/seita-do-lotus-branco"><img class="size-full wp-image-15930 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/12/seita-do-lotus-branco-banner.jpg" alt="Seita do Lótus Branco" width="450" height="253" /></a></p>`. Menções à seita nos posts linkam para o post do time. O Verdadeiro Mestre Lótus (True Lotus Master) é citado só no post do time.
- Desambiguação `lotus-branca` (ID 15931, "Lótus Branco - Desambiguação", com `_wp_old_slug` `white-lotus` e `lotus-branco`): Seita do Lótus Branco (Martial Masters) e Sociedade Secreta do Lótus Branco (Mortal Kombat, seção "White Lotus" do post `ordem-da-luz`).

## Ficha

- Uma única versão (`Cronica: "Martial Masters"`, `Jogador: "NPC"`), sem `age`; o arquivo termina com `const npc = calcPC(<Funcao>());`.
- **Estilos (decisão do usuário em 2026-12-04):** todos lutam variações de Kung Fu. Ficam os estilos do livro ligados ao Kung Fu: Hongjiaquan e Yulong Ti → `Wu Shu` (Huang, Chute Fantasma); He Quan → `Majestic Crow Kung Fu` (Crane); Taijin Quan e o estilo próprio de Saojin → `Jeet Kune Dô` (Reika, Saojin). Os demais usam `Kung Fu (<especialização>)` do post `especializacoes-do-kung-fu`: Zui Quan → `Kung Fu (Punho Bêbado)` (Mestre Bêbado), Hou Quan → `Kung Fu (Macaco)` (Menino Macaco), Hu Quan → `Kung Fu (Tigre)` (Tiger), Kung Fu Shaolin com ondas de choque → `Kung Fu (Palma de Ferro)` (Wu Chen), She Quan → `Kung Fu (Serpente)` (Cobra Vermelha), Tian Xie Zu → `Kung Fu (Escorpião)` (Escorpião; especialização criada no post `especializacoes-do-kung-fu` a pedido do usuário: Handstand Kick 1, Spinning Foot Sweep 1, Tumbling Attack 3 e Lightning Leg por 3), habilidades secretas do Lótus Branco → `Kung Fu (Dragão)` (Mestre Lótus Branco, que usa Inferno Strike). Nos posts: "(adaptado como Kung Fu, especialização X)", tag `kung fu` e "Kung Fu" nas tabelas de bustos e na página Personagens. Nenhum é Ninjitsu (fora do post `ninjas`).
- Armas: guarda-chuva de Saojin (Porrete) → `Bengala` com a técnica `Bastão` 3; arremesso da Crane → `Shuriken` (dardos chineses), técnica `Arremesso` 5. As duas são `Duelistas`. As "Garras" do Mestre Lótus Branco no PDF são as unhas naturais dele: sem arma nem técnica Garra, `Divisao: "Livre"` (decisão do usuário).
- Menino Macaco: técnica `Arremesso` 3 (do PDF), sem arma na ficha: ele e o seu mascote, um pequeno macaco, atiram frutas nos adversários (decisão do usuário).
- Especializações no `manobras.js`: chaves `"Serpente"` (Entrancing Cobra 4, igual ao Ninjitsu) e `"Escorpião"` (Handstand Kick 1, Spinning Foot Sweep 1, Tumbling Attack 3, Lightning Leg 3) no `PP`, para o XP das fichas (o `calcXP` aceita o estilo entre parênteses). O Escorpião não tem Entrancing Cobra (só Cobra Charm, decisão do usuário).
- O monge se chama **Wu Chen** (o PDF também diz "Chen Wu" na ficha; decisão do usuário). No jogo, só "Monk".
- **Posto** pelo PC (skill `posto-sfrpg`), com **teto 9**; só o chefe do jogo, o Mestre Lótus Branco, é liberado para qualquer Posto (decisão do usuário em 2026-12-04). Hoje: Mestre Lótus Branco 10 (PC 347); Huang (307) e Wu Chen (301) 9; Crane, Escorpião, Mestre Bêbado, Reika, Saojin e Tiger 8; Chute Fantasma, Cobra Vermelha e Menino Macaco 7.
- Huang tem Sensei 5: o mestre é o pai, de quem herdou o Hongjiaquan (no jogo, o Dragão Mestre Marcial é amigo dele e mestre de Tiger e do Menino Macaco). Os dois são citados, sem post, em "Também são senseis..." do post `sensei`.

## Post do personagem

- Modelo: posts de Fighter's History (`lee-diendou`). Topo com imagem, botão `planilha` (13516) com `name=martial-masters/<slug>`, Altura/Peso/País/Nascimento (sem dados no suplemento: `?`), história (background da página 8-9), "X em Martial Masters", Aparência, Interpretando, seções (Arena, arma, Mascote), crédito, banner do personagem, banner da franquia e banners de categoria.
- **Tag da franquia (obrigatória):** `martial masters` (`term_taxonomy_id` 356).
- **Banner da franquia** ao final de todo post de personagem, logo depois do banner dele:
  ```html
  <p align="center"><a href="https://www.sfrpg.com.br/post/martial-masters-rpg"><img class="size-full wp-image-15885 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/12/martial-masters-rpg-banner.jpg" alt="Martial Masters RPG" width="450" height="253" /></a></p>
  ```
- Slugs: `huang`, `saojin`, `crane`, `tiger-mm` (era `tiger`, hoje desambiguação com o Tiger de SoR e o Tiger Jackson), `mestre-bebado`, `wu-chen`, `menino-macaco`, `reika`, `chute-fantasma`, `cobra-vermelha`, `escorpiao`, `mestre-lotus-branco`.
- País: China para todos, exceto Tiger (Desconhecido: no jogo, é um órfão ocidental criado na China por um missionário americano).
- **Fontes do jogo:** perfis do Fighters Generation (`fightersgeneration.com/characters5/<personagem>.html`) e a Wikipedia. StrategyWiki, TV Tropes, Gamicus e o wiki do SuperCombo bloqueiam o WebFetch. **Onde o jogo contradiz o suplemento, vale o jogo** (decisão do usuário em 2026-12-04): Tiger órfão criado por missionário americano; Wu Chen busca vingança contra o Dragão Mestre Marcial, que o derrotou anos atrás; o Dragão (Dragon Fist) é amigo de Huang; o Mestre Lótus só se apresenta como líder da seita, cujo verdadeiro líder é o True Lotus Master. Os posts desses personagens (e de Huang e Menino Macaco) levam a nota "<em><strong>Observação:</strong> o texto deste personagem foi ajustado para seguir o cânone do jogo Martial Masters...</em>" abaixo do crédito. O resto do jogo vai no parágrafo "X em Martial Masters".
- Arenas (definidas a partir do background do jogo): Clínica Po Chi Lam (Huang e Saojin), Jardim do Grou Branco (Crane), Missão cristã em Cantão (Tiger), Templo Shaolin (Wu Chen), Vale nos arredores de Cantão (Menino Macaco), Ruínas da aldeia natal (Reika), Ruas do Cantão (Chute Fantasma), Mansão da família em Cantão (Cobra Vermelha), Bairro estrangeiro de Hong Kong (Escorpião), Palácio Imperial (Mestre Lótus Branco). O Mestre Bêbado não tem Arena.
