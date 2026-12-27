# Regras da franquia Breakers (pasta `v2/breakers/`)

Complementa a skill `personagem-sfrpg`: o que estiver lá vale aqui, e estas regras valem só para personagens desta pasta.

## Origem e crédito

- Fonte: suplemento gratuito **Breakers – O Jogo de RPG** (março de 2023), criado por Ingo Müller (textos) e Eric Souza (layout, edição e revisão), baseado em Breakers (1996) e Breakers Revenge (1998), da Visco.
- **Crédito obrigatório em todo post desta franquia** (texto definido pelo usuário em 2026-12-22; não voltar a citar o suplemento no rodapé) (o post `breakers-rpg` e o de cada personagem), em itálico, antes das imagens e banners finais:
  ```html
  <em>Adaptação não-oficial feita pelo site SF RPG Brasil baseada no jogo Breakers. Os personagens e marcas pertencem aos seus autores. Ajude o site: não copie sem linkar a página.</em>
  ```

## Post da franquia

- **Breakers RPG** (slug `breakers-rpg`, ID 14721, categoria Adaptação, tags `adaptacao` e `breakers`): introdução, o torneio FIST, e a tabela de bustos "Os Lutadores".
- Todo personagem novo entra na tabela "Os Lutadores". Links para a franquia apontam para `/post/breakers-rpg`.

## Ficha

- Uma única versão (`Cronica: "Breakers"`), sem `age`; o arquivo termina com `const npc = calcPC(<Funcao>());`.
- Divisão e Posto: o suplemento não define; Posto rebaixado em 1 em toda a franquia, exceto Condor Heads (decisão do usuário em 2026-12-22); ninguém chega a 10 e não se recalibra de volta pela tabela antiga. Exceção pedida pelo usuário: Bai-Hu fica com Saúde 20, acima do teto, compensada com atributos mentais reduzidos (ele luta mais com golpes físicos) e `Divisao: "Livre"`, ou `"Duelistas"` para quem porta arma (Pielle, Maherl, Saizo, Bai-Hu) ou tem Híbrido Animal ou Criatura Sobrenatural (Rila, Alsion III).
- **Fichas do suplemento não se ajustam sem permissão** (decisão do usuário em 2026-12-27): Sho Kamui, Pielle Montario, Condor Heads, Rila Estancia, Tia Langray, Alsion III, Sheik Maherl, Dao Long, Saizo e Bai-Hu têm ficha no suplemento, então nenhuma delas é alterada (atributos, técnicas, Chi, FdV, Saúde, manobras, Posto etc.) sem o usuário permitir. Ao sugerir um ajuste, antes confira a lore do personagem no post dele, para ver se a mudança faz sentido.
- **Não usamos as regras de Super Moves e Super Combos** (decisão do usuário em 2026-12-22): os golpes são manobras e combos comuns, e nenhum post menciona SUPER, barra de SUPER nem golpe BREAKER.
- Alsion III é uma múmia desperta: `Criatura Sobrenatural` 4 (Monstruosidade) com a básica `Claw`, seção "Criatura Sobrenatural" no post, tag `criatura sobrenatural`, banner do antecedente e lista do post `criatura-sobrenatural`.
- Adaptações: Kickboxing Ocidental → `Kickboxe`; técnica Esgrima (Pielle) → `Espada`; Saizo é `Ninjitsu (Kenjutsu)`; Maherl é `Baraqah (Kenjutsu)`, com `Dashing Blade` e `Dragon Punch` (que aceita arma com lâmina) nos golpes de cimitarra (Punish Sword e Slash Sword); kunais de Saizo usam a arma `Shuriken` (o suplemento diz "igual ao shuriken"); "Aparar" das tabelas de armas não entra (não há Parry).

## Post do personagem

- **Lema:** em parágrafo próprio, logo depois de "Interpretando <personagem>" (antes de "Rival").
- **Tag da franquia (obrigatória):** `breakers` (`term_taxonomy_id` 332).
- **Botão de planilha:** o da franquia, `planilha-breakers` (`2026/12/planilha-breakers.jpg`, anexo 18804), com `title="Planilha em Breakers"` e o link `_character.php?name=breakers/<slug>` (sem `age`).
- **Nascimento:** `? (<idade> anos em Breakers)`, com as idades dos perfis oficiais (Saizo: "em Breakers Revenge").
- **História segue o cânone dos jogos** (Wikipedia EN/JA de Breakers) quando ela diverge do suplemento (ex.: Dao Long quer vingar o pai, que acredita estar morto; Tia procura o irmão desaparecido; Alsion III é um príncipe cujo pai foi morto por um servo possuído; o espírito de Condor é Manitou). Os posts não levam nota de observação sobre isso (decisão do usuário em 2026-12-22).
- **Rivais** (alter egos do mirror match: Jin Sawamura, Wang Liu-Khai, Shelly Tarlar, George, Red Gigars, Virgo Sandra, Atoum, Javar, Yukikage) não têm ficha nem post: no jogo usam os mesmos golpes do original e não têm história própria. Não há regra de rivais: a linha só explica quem é o rival, sem citar regras. Também **não usamos regras de animais em combate** (decisão do usuário em 2026-12-22). Os alter egos aparecem só citados, **sem link** (exceção à regra de linkar personagens), na linha `Rival` do lutador e na lista do `breakers-rpg`.
- Cada post traz os campos `Rival` (rival do suplemento), "Golpes de X em Breakers" (nome do golpe no jogo → manobra).
- **Tag e banner da franquia em todo post de Breakers** (o `breakers-rpg` e cada personagem): tag `breakers` e o banner `breakers-rpg-banner.jpg` (anexo 14854), linkando para o post Breakers RPG. Nos personagens fica logo depois do banner do personagem; no `breakers-rpg`, no fim do post:
  ```html
  <p align="center"><a href="https://www.sfrpg.com.br/post/breakers-rpg"><img class="size-full wp-image-14854 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/11/breakers-rpg-banner.jpg" alt="Breakers" width="450" height="253" /></a></p>
  ```
- **Arena:** a lista "Locais de Conflito" do post `arena` tem um bloco **Breakers**. As listas `duelistas`, `armas-brancas-de-combate-a-distancia` e `lutando-com-espadas` usam o rótulo "Breakers".
- **Slugs:** `sho-kamui`, `pielle-montario`, `condor-heads`, `rila-estancia`, `tia-langray`, `alsion-iii`, `sheik-maherl`, `dao-long`, `saizo`, `bai-hu`.
