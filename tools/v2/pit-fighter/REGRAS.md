# Regras da franquia Pit-Fighter (pasta `v2/pit-fighter/`)

Complementa a skill `personagem-sfrpg`: o que estiver lá vale aqui, e estas regras valem só para personagens desta pasta.

## Origem e crédito

- Fonte: suplemento **Pit-Fighter** (`~/Downloads/PitFighter.pdf`, 3 páginas), escrito por **Ingo Müller**, baseado no jogo homônimo da Atari Games (arcade, 1990). Página 1: o jogo, a campanha e os oponentes (post principal); 2: fichas de Buzz, Ty e Kato; 3: mapa da arena em hexágonos (`pit-fighter-arena.jpg`, anexo 15969).
- **Crédito obrigatório em todo post desta franquia**, em itálico, antes dos banners finais:
  - Post principal, Buzz, Ty e Kato (fichas do PDF):
    ```html
    <em><strong>* Fontes:</strong> suplemento <strong>Pit-Fighter</strong>, escrito por Ingo Müller, baseado no jogo homônimo da Atari Games (1990). Créditos ao autor.</em>
    ```
  - Os 8 oponentes (fichas criadas pelo site a partir do jogo e das sugestões do suplemento): "personagem apresentado no suplemento <strong>Pit-Fighter</strong>, escrito por Ingo Müller, ... A ficha foi criada pelo SF RPG Brasil ... com XP equivalente ao dos protagonistas Buzz, Ty e Kato. Créditos ao autor."

## Post da franquia

- **Pit Fighter RPG** (slug `pit-fighter-rpg`, ID 15949, categoria Adaptação, tags `adaptacao` e `pit fighter`): logo (`pit-fighter-logo.png`, anexo 15967), texto da página 1, "Os Oponentes" (texto do suplemento), tabela de bustos "Os Lutadores" com os 11 (Buzz, Ty, Kato e os oponentes na ordem do jogo; nome, busto, estilo e bandeira só para Buzz e Ty, EUA), "As lutas" (Grudge Match, Championship Match, Power Pills), mapa da arena e crédito. Destacada: `pit-fighter.jpg` (anexo 15976, 1280x700, capa do jogo enviada pelo usuário), também no bloco do post `adaptacoes` (versão 1024x560 exibida em 450x246). A tela dos três protagonistas (`pit-fighter-rpg-banner.jpg`, anexo 15968, do PDF) fica só dentro do texto do post principal.
- Os 11 personagens estão na página `personagens`, sem o banner da franquia.

## Ficha

- Uma única versão (`Cronica: "Pit-Fighter"`, `Jogador: "NPC"`), sem `age`; o arquivo termina com `const npc = calcPC(<Funcao>());`. Todos com `Divisao: "Livre"` e `Posto: 1`, exceto o chefe final, o Masked Warrior: `Posto: 2` e mais XP e PC que todos os demais (decisão do usuário em 2026-12-04; hoje XP 40 e PC 182, contra no máximo 32 e 161 dos outros).
- **Mínimos de Posto 1** (decisão do usuário em 2026-12-21): todas as fichas, inclusive a do Masked Warrior, têm pelo menos os valores de criação de um Posto 1 (atributos 27 + bônus, Talentos 9, Perícias 7, Conhecimentos 4, Antecedentes 5, Técnicas 8, Pontos de Poder 7 + bônus, Chi e FdV iniciais do estilo, Saúde, Honra + Glória 3), escolhidos pela história e pelo jogo de cada um; o PC passar da faixa do Posto 1 por isso não é problema (verificação: skill `minimos-posto-sfrpg`).
- Estilos do PDF: Luta Livre → `Wrestling` (Buzz); Kickboxing Ocidental → `Kickboxe` (Ty); Karate → `Karatê Rindoukan` (Kato; decisão do usuário em 2026-12-04, tag `karate rindoukan`). O PDF não traz antecedentes: foram acrescentados os 5 pontos da criação (Fama, Contatos, Recursos), regra geral da skill para fontes sem Antecedentes.
- **Oponentes** (Executioner, Southside Jim, Angel, C.C. Rider, Mad Miles, Heavy Metal, Chainman Eddie; o Masked Warrior é a exceção acima): fichas criadas pelo site com **XP equivalente ao dos três protagonistas em cada parte da ficha** (calcXP: atributos 0, talentos/perícias 0, conhecimentos 0-13, técnicas 3-9, antecedentes 0, Saúde 10, manobras 0 (cabem nos 7 Pontos de Poder da criação + bônus), combos 0-16; total 3-32; valores depois da correção do calcXP de 2026-12-04, que passou a dar os 7 Pontos de Poder da criação). Estilos sugeridos pelo suplemento: Chainman Eddie `Sanbo`, Angel `Wu Shu`, Mad Miles `Forças Especiais`; os demais escolhidos pelo site: Executioner `Wrestling`, Southside Jim `Kickboxe` (coringa, decisão do usuário em 2026-12-21), C.C. Rider `Pankration` (nenhum personagem usa Briga: o usuário quer só estilos de verdade), Heavy Metal `Boxe`, Masked Warrior `Vale-Tudo` (com o antecedente Arena 2: os pits).
- As armas de Pit-Fighter são jogadas pela plateia: quem as usa no jogo tem só a técnica (Southside Jim e Mad Miles `Faca` 1, C.C. Rider `Bastão` 1), sem `Armas` na ficha e sem Duelistas.
- O "irmão gêmeo" de Chainman Eddie usa a mesma ficha (sem post próprio).
- **Imagens enviadas pelo usuário:** Buzz (`buzz.webp` 977x1610 no anexo 15961, busto refeito no 15964, banner `buzz-banner.jpg` anexo 15977, destacada; faixas pretas sob os olhos, calça azul justa, munhequeiras e botas brancas), Kato (`kato.webp` 1024x1536 no anexo 15963, busto refeito no 15966, banner `kato-banner.jpg` anexo 15970, destacada; Aparência revista: flat-top, calças azuis, luvas pretas), Ty (`ty.webp` 816x1134 no anexo 15962, busto refeito no 15965, banner `ty-banner.jpg` anexo 15971, destacada; descalço, calças vermelhas com faixa preta) e Executioner (`executioner.webp` anexo 15972, busto `executioner-face.jpg` 15973, banner `executioner-banner.jpg` 15974, destacada; máscara de luta-livre vinho e preta, barba, malha vinho).
- Imagens de topo e bustos dos outros 7 oponentes recortados da imagem de grupo `~/Downloads/pit-fighter.png` (fundo branco, 171 a 282px de largura, exibidas no tamanho real; bustos de baixa resolução): Southside Jim 15978/15979, Angel 15981/15982, C.C. Rider 15983/15984, Chainman Eddie 15985/15986, Heavy Metal 15987/15988, Mad Miles 15989/15990, Masked Warrior 15991/15992 (imagem/busto). Banners e destacadas: Southside Jim `southside-jim-banner.jpg` (15980), Angel `angel-pit-fighter-banner.jpg` (15993, recortada do topo até 16:9, 800x450), Heavy Metal `heavy-metal-banner.jpg` (15994, Grudge Match), C.C. Rider `cc-rider-banner.jpg` (15995, tela do arcade sem a barra preta de baixo e cortada no topo até 16:9), Chainman Eddie `chainman-eddie-banner.jpg` (15996, os dois Eddies no Grudge Match), Mad Miles `mad-miles-banner.jpg` (15997, 1024x562, cortada em cima e embaixo sem cortar os lutadores), Masked Warrior `masked-warrior-banner.jpg` (15998, 516x290, cortada em cima e embaixo até 16:9). Aparências revistas pelas imagens.

## Post do personagem

- Modelo: posts de Martial Masters (`tiger`). Topo com imagem (só Buzz, Ty e Kato, retratos do PDF em tamanho real), botão `planilha-pit-fighter` (anexo 18299, `uploads/2026/12/planilha-pit-fighter.jpg`, 200x50, enviado pelo usuário; nunca o genérico `planilha`) com `name=pit-fighter/<slug>`, Altura/Peso/País/Nascimento (`?`; País EUA para Buzz e Ty, Desconhecido para os demais), história, "X em Pit-Fighter" (ator das filmagens digitalizadas e golpes adaptados), Aparência, Interpretando, seções (Arena do Masked Warrior com o mapa da página 3), crédito e banner da franquia.
- **Tag da franquia (obrigatória):** `pit fighter` (`term_taxonomy_id` 358).
- **Banner da franquia** ao final de todo post de personagem, depois do crédito e do banner do personagem (`pit-fighter-banner.jpg`, anexo 15975, 450x253, com o texto "Este personagem faz parte da adaptação…"; enviado pelo usuário, não passa pelo `img.py banner`). Não vai no post principal:
  ```html
  <p align="center"><a href="https://www.sfrpg.com.br/post/pit-fighter-rpg"><img class="size-full wp-image-15975 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/12/pit-fighter-banner.jpg" alt="Pit Fighter RPG" width="450" height="253" /></a></p>
  ```
- Slugs: `buzz`, `ty`, `kato`, `carrasco` (Executioner; o antigo `executioner` redireciona por `_wp_old_slug`, e a ficha continua em `executioner.js`), `southside-jim`, `angel-pit-fighter` (na desambiguação `angel`), `cc-rider`, `mad-miles`, `heavy-metal`, `chainman-eddie` (na desambiguação `ed`), `masked-warrior`.
- Fontes do jogo: Wikipedia (atores, versões), swoproductions.com e cultfaction.com. GameFAQs, Sega Retro e arcade-museum bloqueiam o WebFetch.
