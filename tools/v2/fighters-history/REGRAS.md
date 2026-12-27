# Regras da franquia Fighter's History (pasta `v2/fighters-history/`)

Complementa a skill `personagem-sfrpg`: o que estiver lá vale aqui, e estas regras valem só para personagens desta pasta.

## Origem e crédito

- Fonte: suplemento **Fighter's History** (PDF), escrito, editado, revisado e publicado pelo **Interpretativo Podcast**, baseado nos jogos Fighter's History (Data East) e em criações originais de Iago Amorim (créditos na página 3). Páginas 4-6: introdução (post principal); 12: ganchos de crônica por personagem; 13-40: os 14 lutadores; 45-48: Terroristas da Shadaloo; 49: Leões Brancos e Ursos Polares; 50: Deathoriano.
- **Crédito obrigatório em todo post desta franquia**, em itálico, antes dos banners finais:
  ```html
  <em><strong>* Fontes:</strong> adaptação extraída e modificada a partir do suplemento <strong>Fighter's History</strong>, escrito, editado, revisado e publicado pelo <strong>Interpretativo Podcast</strong>, baseado nas histórias dos jogos Fighter's History da Data East e em criações originais de Iago Amorim. Créditos aos autores.</em>
  ```

## Post da franquia

- **Fighter's History RPG** (slug `fighters-history-rpg`, ID 15587, categoria Adaptação, tags `adaptacao` e `fighters history`): introdução (série, jogos, história, adaptação, personagens, Great Grapple), tabela de bustos "Os Lutadores", tabela "Outros desafiantes" (Terroristas e Deathoriano), lista das equivalências de manobras e crédito. Destacada e banner no topo: `fighters-history-rpg-banner.jpg` (anexo 15647). Todo personagem novo entra numa das tabelas e na página `personagens` (lista por faixa de Posto), sem o banner da franquia (só franquias sem personagens listados têm banner nela).

## Ficha

- Uma única versão (`Cronica: "Fighter's History"`, `Jogador: "NPC"`), sem `age`; o arquivo termina com `const npc = calcPC(<Funcao>());`.
- **Equivalências de manobras** (definidas pelo usuário): Elbow Uppercut → Elbow Smash (se já tiver, Power Uppercut; se tiver as duas, combo "Elbow Smash para Power Uppercut (Dizzy)"); Rushing Thunder Shoulder → Hyper Tackle; Flaming Dashing Punch → Dragon Punch (se já tiver, Flaming Dragon Punch); Sliding Dive → Slide Kick; Flaming Speed Kick → Slash Kick; Flying Ax Kick → Ax Kick + Light Feet; Multi-Hit Kick → Spin Kick; Reverse Flash Kick → Somersault Kick; Rushing Flying Kick → Flying Kick + Light Feet (Karnov); Face Crusher → Daikyou Burning; Feet Juggling → Ground Fighting; Palm Push → Reaping Palm; Spinning Back Breaker → Tornado Throw; Ballom Flight → Flight; Air Sonic Boom → Flying Fireball; Charging Energy → Condensed Energy; Fire Power → Power Up; Homing Fireball → Accuracy. Grafias corrigidas: Flying Trust → Flying Thrust Kick, Tight Press → Thigh Press, Flying Knee Trust → Flying Knee Thrust, Arm Lock → Dislocate Limb. "Front Backflip Kick" (Matlok) era erro de grafia de Forward Backflip Kick: não mencionar o nome errado no post.
- Estilos sem nome no jogo: Chelnov → `Jeet Kune Dô`; Clown → `Capoeira`; Jean Pierre (ginasta e florista francês) → `Savate` (o suplemento dava Forças Especiais, trocado por decisão do usuário: combina com a acrobacia e o aristocrata francês); Lee (Bājíquán) → `Kung Fu`; Feilin (Louva-a-Deus) → `Majestic Crow Kung Fu`.
- O antecedente "Escola" do suplemento é `Arena`; "Elementalista" é `Elemental (Fogo)` (Zazie).
- Terroristas da Shadaloo (Boris Maksim, Kassia Svetlana e Alexei Smirnov) ficam agrupados em `v2/rpg/terroristas-shadaloo.js` (sem `age`, o Boris; `age=boris-maksim`, `kassia-svetlana` e `alexei-smirnov`), com `Cronica: "Great Grapple"`; o botão de planilha dos posts usa `name=rpg/terroristas-shadaloo&amp;age=<slug>`. As pistolas (e o fuzil de Boris, as adagas de Kassia como `Faca`) estão em `Armas`; regra da aventura: ao zerar a Saúde, uma última ação com a pistola, dano agravado. Kassia é `Duelistas`.
- **Deathoriano** não faz parte dos Terroristas da Shadaloo (sem `Equipe`/`Time`, sem as tags `shadaloo` e `terroristas da shadaloo`, fora do post do time): ficha em `v2/rpg/deathoriano.js`, com `Cronica: "Great Grapple"`; o post usa `name=rpg/deathoriano`.
- Assinaturas "Aqui" do PDF (Marstorius, Samchay) foram inventadas pela história.
- Senseis citados (Gentoku, pai do Mizoguchi, Gengorō) não terão post próprio.
- **Posto** sem teto: Posto pela média de PC (skill `posto-sfrpg`), subindo ou descendo, inclusive 9; **Posto 10 só para bosses ou personagens explicitamente super poderosos** (decisão do usuário em 2026-11-30).
- Leão Branco e Urso Polar ficam em `v2/rpg/` (`Cronica: "Animais"`), **genéricos**: não associar a Fighter's History (sem tag, banner ou link da franquia), como os mascotes canídeos e símios. Entram na "Lista de Mascotes" do post `mascote`.

## Fichas protegidas (decisão do usuário)

- Os personagens com ficha no suplemento **não têm a ficha ajustada sem permissão do usuário** (atributos, técnicas, Chi, FdV, Saúde, Posto, manobras, antecedentes etc.; vale também para revisões em lote, como calibrar Posto ou PC): Chelnov, Clown, Jean Pierre, Karnov, Lee Diendou, Liu Feilin, Liu Yungmie, Makoto Mizoguchi, Marstorius, Matlok Jade, Ray McDougal, Ryoko Kano, Samchay Tomyamgun, Zazie Muhaba, Boris Maksim (Coronel Aço Negro no PDF), Kassia Svetlana (Sombra Noturna), Alexei Smirnov (Dr. Malícia), Deathoriano, Leão Branco e Urso Polar.
- Ao **sugerir** um ajuste a uma dessas fichas, conferir antes a lore do personagem no post dele (história, aparência, interpretação) para ver se a mudança faz sentido, e só então apresentar a sugestão ao usuário.

## Post do personagem

- **Fontes do cânone:** manual americano do Super NES (`~/Downloads/manual.pdf`, 1994): nacionalidade, status, altura, peso, idade, tipo sanguíneo, ponto fraco e golpes dos 11 lutadores do primeiro jogo (é a história oficial: prevalece sobre o Wikipedia, sobre o suplemento e sobre dados passados antes; ex.: Marstorius húngaro, Samchay com 48 anos, Ray com 25). Complementos do Wikipedia para Dynamite e Mizoguchi Kiki Ippatsu!!.
- **Cronologia:** o jogo se passa em 1993; nascimento no formato `21/03/1967 (26 anos em Fighter's History)`.

- Modelo: posts de Eternal Champions (`blast`). Topo com imagem, botão `planilha-fighters-history` (18805, `uploads/2026/12/planilha-fighters-history.jpg`) com `name=fighters-history/<slug>`, Altura/Peso/País/Nascimento, história, "X em Fighter's History", "Golpes de X em Fighter's History" (equivalências), Aparência, Interpretando, "Usando X na crônica" (gancho da página 12), seções (Arena, Elemental, Armas), crédito e banner da adaptação.
- **Tag da franquia (obrigatória):** `fighters history` (`term_taxonomy_id` 347); Terroristas também com `shadaloo`.
- **Banner da adaptação** ao final de todo post da franquia, exceto o principal:
  ```html
  <p align="center"><a href="https://www.sfrpg.com.br/post/fighters-history-rpg"><img class="size-large wp-image-15647 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/11/fighters-history-rpg-banner-1024x576.jpg" alt="Fighter's History RPG" width="474" height="267" /></a></p>
  ```
- Sem banner próprio de personagem (o PDF não tem): posts sem destacada até o usuário fornecer.
- Slugs: `lee-diendou`, `ray-mcdougal` e `ryoko-kano` (entram nas desambiguações `lee`, `ray` e `kano`; o Kano de MK passou para `kano-mk`), `samchay`, `makoto-mizoguchi`.
