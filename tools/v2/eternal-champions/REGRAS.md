# Regras da franquia Eternal Champions (pasta `v2/eternal-champions/`)

Complementa a skill `personagem-sfrpg`: o que estiver lá vale aqui, e estas regras valem só para personagens desta pasta.

## Origem e crédito

- Fonte: ebook **Eternal Champions** da Shotokan RPG (com o blog Drakontinos RPG), traduzido e adaptado por Arnaldo Ferrão, baseado em Eternal Champions (1993) e Eternal Champions: Challenge from the Dark Side (1994), da Sega. Págs. 5-41: os 18 personagens; pág. 42: arma Tridente e manobra Constriction Snake.
- **Crédito obrigatório em todo post desta franquia**, em itálico, antes das imagens e banners finais:
  ```html
  <em><strong>* Fontes:</strong> adaptação extraída e modificada a partir do ebook <strong>Eternal Champions</strong> da <a href="https://www.sfrpg.com.br/shotokan">Shotokan RPG</a>, traduzido e adaptado por Arnaldo Ferrão, baseado nos jogos Eternal Champions (1993) e Eternal Champions: Challenge from the Dark Side (1994) da Sega. Créditos aos autores.</em>
  ```

## Post da franquia

- **Eternal Champions RPG** (slug `eternal-champions-rpg`, ID 15426, categoria Adaptação, tags `adaptacao` e `eternal champions`; `_wp_old_slug=eternal-champions`, então `/post/eternal-champions` redireciona para ele): a fala do Eternal Champion e "Quem é Eternal Champion?" (pág. 4 do ebook), o banner e a tabela de bustos "Os Campeões". Todo personagem novo entra nessa tabela. O Dark Champion fica na última linha, sozinho, linkando para `/post/eternal-champion#dark-champion` (busto `dark-champion-face.jpg`, anexo 15704). Imagem destacada e banner do post: `eternal-champions-topo.jpg` (anexo 15649, fornecido pelo usuário, 450x253).
- Na página `personagens`, os 17 lutadores estão listados nas faixas pelo Posto (decisão do usuário em 2026-12-01); o Eternal Champion e o Dark Champion (bosses) ficam de fora. Por isso a franquia não tem mais banner no fim da tabela.

## Ficha

- Uma única versão (`Cronica: "Eternal Champions"`), sem `age`; o arquivo termina com `const npc = calcPC(<Funcao>());`. Exceção: `eternal-champion.js` tem também a função `DarkChampion()` (`age=dark`, decisão do usuário: o Dark Champion é outro ser, oposto do Eternal Champion, mas fica no mesmo arquivo e no mesmo post, numa seção `<h3>Dark Champion</h3>` antes do crédito, com botão `planilha` e `age=dark`). Ficha = a do Eternal Champion com Elemental (Todos) 5 e manobras de desastres naturais; Honra 0.
- Cartel e Divisão do ebook; o Posto do ebook (7, exceto Raven 8 e Eternal Champion 10) foi trocado pelo **Posto** sem teto: Posto pela média de PC (skill `posto-sfrpg`), subindo ou descendo, inclusive 9; **Posto 10 só para bosses ou personagens explicitamente super poderosos** (decisão do usuário em 2026-11-30) (o boss Eternal Champion fica 10); `"Duelistas"` para quem porta arma branca ou tem Cibernético (Blade e RAX).
- Estilos adaptados: Kenpô (Kung Fu) → `Kung Fu (Kenpo)`; Kung Fu Macaco/Cobra → `Kung Fu`; Kickboxing Ocidental → `Kickboxe`; Hapkido (Kabaddi) → `Kabaddi` (Thanatos) e `Kabaddi (Bojutsu)` (Xavier, que luta com bastão; tag `bojutsu`); Eternal Champion (sem estilo) → `Jeet Kune Dô`. Shadow Yamoto (ninja japonesa, "Taijitsu, Ninjitsu" no jogo) → `Ninjitsu` (o ebook dava Ninjitsu Espanhol; corrigido a pedido do usuário).
- Antecedentes: Híbrido Morcego (Midknight, vampiro) → `Darkstalker` 3, com a básica `Bite`; Híbrido (Gorila) do Slash → `Híbrido Animal` 4; Trident → `Híbrido Animal (Peixe)` 3, com a básica `Fin Slash` (decisão do usuário; seção "Trident, o Atlante", tag `hibrido-animal`, banner e tabela do `hibrido-animal`); Thanatos → `Darkstalker` 3, com a básica `Claw` (decisão do usuário; seção "Thanatos, o deus da morte", tag `darkstalker`, banner do antecedente e lista do post `darkstalker`); Escola do ebook vai no campo `Escola`.
- Armas: Escopeta (Armas de Fogo), Cestus (Soco), Nunchaku (Mangual), Foice (Faca), adaga pirata da Riptide → `Faca` (o ebook dá katar; corrigido pelo cânone), Shuriken (Arremesso), Porrete → `Clava` (Bastão), bastão do Xavier → `Bastão Longo`, tridente do Trident (pequeno, preso ao pulso) → `Katar` com técnica Faca 3 (decisão do usuário; não usa a arma `Tridente`, de Lança; está na lista de `lutando-com-facas`).
- Sinônimos de manobras: Hyakurenko → `Hundred Hand Slap`; Sniper Kick → `Dive Kick`; Palm Press → `Reaping Palm`; Stomp → `Shockwave`. Manobras do Xavier ajustadas aos golpes de bastão do jogo (pedido do usuário): Spinning Back Fist → `Triple Blow`, Throw → `Baton Throw`, mais `Double Hit Blow` e `Weapon Sweep`. A Constriction Snake (pág. 42) tem post próprio (`constriction-snake`, ID 15700, rascunho): pré-requisitos Foco 2, Apresamento 2 e Telekinesis; Pontos de Poder Paranormal, Kabaddi e Ler Drit 3, Outros 4; o nome vem da sensação de uma cobra esmagando o corpo, mas é pura energia Chi. Está nas listas de `foco`, `movimentos-comuns`, `kabaddi`, `ler-drit` e na tabela do `psycho-power` (Nv. 3). O Xavier tem Telekinesis e o post dele resume a manobra com link (o `_wp_old_slug` foi removido).

## Post do personagem

- **Tag da franquia (obrigatória):** `eternal champions` (`term_taxonomy_id` 343).
- **Botão de planilha:** o genérico `planilha` (anexo 13516), `title="Planilha em Eternal Champions"`, link `_character.php?name=eternal-champions/<slug>`.
- Altura e peso `?`; Nascimento `? (morreu em <ano>)`, com o ano da morte do ebook (Raven: 1802, como nos jogos; o ebook dizia 1820). País pela história (Trident: Atlântida, sem tag; RAX, Slash e Eternal Champion: Desconhecido).
- Parágrafo `<strong>X em Eternal Champions:</strong>`: em qual jogo aparece (9 originais em EC 1993/Mega Drive e Challenge from the Dark Side 1995/Sega CD; 4 novos jogáveis: Dawson, Ramsés, Raven, Riptide; secretos: Blast, Chin Wo, Senador, Thanatos), diferenças do jogo para o ebook, cenário, frase do jogo e golpes/Vendetta/Cinekill (TV Tropes). Depois, `<strong>Final em Eternal Champions:</strong>` (só os 9 originais) e `<strong>Final em Challenge from the Dark Side:</strong>`, traduzidos dos FAQs de finais do GameFAQs (Psychochronic). Para os 9 originais, o texto do ebook (histórias dos quadrinhos de Sonic the Comic, 1994) fica em `<strong>X nos quadrinhos:</strong>`. Todos os posts estão publicados.
- **Banner da adaptação** (fornecido pelo usuário, "Este personagem é da adaptação do jogo, clique aqui para ver todos") em todo post, exceto o principal, logo depois do crédito (e do banner do personagem, se houver) e antes dos banners de categoria (Cibernéticos, Duelistas...):
  ```html
  <a href="/post/eternal-champions"><img class="size-full wp-image-15648 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/11/eternal-champions-banner.jpg" alt="Eternal Champions" width="450" height="253" /></a>
  ```
- **Banner do personagem** (fornecido pelo usuário, 1280x720): `<slug>-banner.jpg`, anexo filho do post, exibido na versão 1024x576 em 474x267 e também imagem destacada. Já recebido: Jonathan Blade (anexo 15678).
- Listas cruzadas com bloco próprio "Eternal Champions": `arena`, `duelistas`, `armas-brancas-de-combate-a-distancia`, `elemental`, `cibernetico`, `hibrido-animal`, `mascote`.
- **Slugs:** `jonathan-blade`, `blast`, `chin-wo`, `dawson-mcshane`, `jetta-maxx`, `larcen-tyler`, `midknight`, `ramses-iii`, `raven-gindhar`, `rax-coswell`, `riptide`, `senador`, `shadow-yamoto`, `slash-ec`, `thanatos`, `trident`, `xavier-pendragon`, `eternal-champion`. Desambiguações: `blade`, `raven` (com Raven e Master Raven, de Tekken) e `slash` (o Slash da Mad Gear ficou em `slash-ff`).
