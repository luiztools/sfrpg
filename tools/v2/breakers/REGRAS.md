# Regras da franquia Breakers (pasta `v2/breakers/`)

Complementa a skill `personagem-sfrpg`: o que estiver lá vale aqui, e estas regras valem só para personagens desta pasta.

## Origem e crédito

- Fonte: suplemento gratuito **Breakers – O Jogo de RPG** (março de 2023), criado por Ingo Müller (textos) e Eric Souza (layout, edição e revisão), baseado em Breakers (1996) e Breakers Revenge (1998), da Visco.
- **Crédito obrigatório em todo post desta franquia** (o post `breakers-rpg` e o de cada personagem), em itálico, antes das imagens e banners finais:
  ```html
  <em><strong>* Fontes:</strong> adaptação extraída e modificada a partir do suplemento gratuito <strong>Breakers – O Jogo de RPG</strong>, criado por Ingo Müller (textos) e Eric Souza (layout, edição e revisão), baseado nos games Breakers e Breakers Revenge da Visco. Créditos aos autores.</em>
  ```

## Post da franquia

- **Breakers RPG** (slug `breakers-rpg`, ID 14721, categoria Adaptação, tags `adaptacao` e `breakers`): introdução, o torneio FIST, a tabela de bustos "Os Lutadores" e as 12 regras opcionais do suplemento (quatro ataques, estilos proibidos, manobras de outros estilos, armas, arremesso, animais em combate, barra de SUPER, golpe BREAKER, SUPER especiais, SUPERs sem pré-requisitos, SUPER Combos e rivais).
- Todo personagem novo entra na tabela "Os Lutadores". Links para a franquia apontam para `/post/breakers-rpg`.

## Ficha

- Uma única versão (`Cronica: "Breakers"`), sem `age`; o arquivo termina com `const npc = calcPC(<Funcao>());`.
- Divisão e Posto: o suplemento não define; Posto pelo PC até 9 (revisão de 2026-12-03, decisão do usuário: só chefes chegam a 10; hoje todos 9) e `Divisao: "Livre"`, ou `"Duelistas"` para quem porta arma (Pielle, Maherl, Saizo, Bai-Hu) ou tem Híbrido Animal ou Criatura Sobrenatural (Rila, Alsion III). Bai-Hu, chefe do jogo e, no cânone, o lutador mais forte do mundo, tem `Posto: 10`.
- Os SUPER moves entram em `ManobrasEspeciais` como manobras comuns, e os SUPER Combos em `Combos`; o post explica que, pelas regras opcionais, eles só são ativados com a barra de SUPER.
- Alsion III é uma múmia desperta: `Criatura Sobrenatural` 4 (Monstruosidade) com a básica `Claw`, seção "Criatura Sobrenatural" no post, tag `criatura sobrenatural`, banner do antecedente e lista do post `criatura-sobrenatural`.
- Adaptações: Kickboxing Ocidental → `Kickboxe`; técnica Esgrima (Pielle) → `Espada`; Saizo é `Ninjitsu (Kenjutsu)`; Maherl é `Baraqah (Kenjutsu)`, com `Dashing Blade` e `Dragon Punch` (que aceita arma com lâmina) nos golpes de cimitarra (Punish Sword e Slash Sword); kunais de Saizo usam a arma `Shuriken` (o suplemento diz "igual ao shuriken"); "Aparar" das tabelas de armas não entra (não há Parry).

## Post do personagem

- **Tag da franquia (obrigatória):** `breakers` (`term_taxonomy_id` 332).
- **Botão de planilha:** o genérico `planilha` (anexo 13516), com `title="Planilha em Breakers"` e o link `_character.php?name=breakers/<slug>` (sem `age`).
- **Nascimento:** `? (<idade> anos em Breakers)`, com as idades dos perfis oficiais (Saizo: "em Breakers Revenge").
- **História segue o cânone dos jogos** (Wikipedia EN/JA de Breakers) quando ela diverge do suplemento (ex.: Dao Long quer vingar o pai, que acredita estar morto; Tia procura o irmão desaparecido; Alsion III é um príncipe cujo pai foi morto por um servo possuído; o espírito de Condor é Manitou). Esses posts levam, logo abaixo do crédito: `<em><strong>Observação:</strong> o texto deste personagem foi ajustado para seguir o cânone dos jogos Breakers e Breakers Revenge.</em>`
- **Rivais** (alter egos do mirror match: Jin Sawamura, Wang Liu-Khai, Shelly Tarlar, George, Red Gigars, Virgo Sandra, Atoum, Javar, Yukikage) não têm ficha nem post: no jogo usam os mesmos golpes do original e não têm história própria. Aparecem só citados, **sem link** (exceção à regra de linkar personagens), na linha `Rival` do lutador e na lista do `breakers-rpg`.
- Cada post traz os campos `Rival` (rival do suplemento), "Golpes de X em Breakers" (nome do golpe no jogo → manobra) e "Super Moves e Super Combos de X".
- **Tag e banner da franquia em todo post de Breakers** (o `breakers-rpg` e cada personagem): tag `breakers` e o banner `breakers-rpg-banner.jpg` (anexo 14854), linkando para o post Breakers RPG. Nos personagens fica logo depois do banner do personagem; no `breakers-rpg`, no fim do post:
  ```html
  <p align="center"><a href="https://www.sfrpg.com.br/post/breakers-rpg"><img class="size-full wp-image-14854 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/11/breakers-rpg-banner.jpg" alt="Breakers" width="450" height="253" /></a></p>
  ```
- **Arena:** a lista "Locais de Conflito" do post `arena` tem um bloco **Breakers**. As listas `duelistas`, `armas-brancas-de-combate-a-distancia` e `lutando-com-espadas` usam o rótulo "Breakers".
- **Slugs:** `sho-kamui`, `pielle-montario`, `condor-heads`, `rila-estancia`, `tia-langray`, `alsion-iii`, `sheik-maherl`, `dao-long`, `saizo`, `bai-hu`.
