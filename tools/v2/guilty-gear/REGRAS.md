# Regras da franquia Guilty Gear (pasta `v2/guilty-gear/`)

Complementa a skill `personagem-sfrpg`: o que estiver lá vale aqui, e estas regras valem só para personagens desta pasta.

## Origem e crédito

- Fonte: netbook **Guilty Gear – Anime, heavy metal e sangue** ("um cenário alternativo para Street Fighter: O Jogo de RPG"), de Thiago Rosa Shinken (autor nos metadados do PDF), baseado no Guilty Gear de 1998 (Arc System Works).
- **Crédito obrigatório em todo post desta franquia**, em itálico, antes dos banners finais:
  ```html
  <em><strong>* Fontes:</strong> adaptação extraída e modificada a partir do netbook <strong>Guilty Gear – Anime, heavy metal e sangue</strong>, de Thiago Rosa Shinken, um cenário alternativo para Street Fighter: O Jogo de RPG baseado no game Guilty Gear (1998), da Arc System Works. Créditos ao autor.</em>
  ```

## Post da franquia

- **Guilty Gear RPG** (slug `guilty-gear-rpg`, ID 15474, categoria Adaptação, tags `adaptacao` e `guilty gear`): introdução, cap. 1 (O Mundo de Guilty Gear, com âncoras `#zepp`, `#ordem-sacra`, `#guilda-dos-assassinos`, `#mafia`, `#gears`) e cap. 2 (Regras), e no fim a tabela de bustos "Os Lutadores".
- **Escopo: só o Guilty Gear de 1998** (decisão do usuário em 2026-12-10): os 13 lutadores do jogo (Sol, Ky, May, Millia, Axl, Potemkin, Chipp, Kliff, Zato, Baiken, Dr. Baldhead, Testament e Justice) estão todos fichados. O post diz na introdução, em negrito, que a adaptação não cobre as continuações (X, XX, 2, Xrd, Strive...). Personagens das continuações não entram nesta pasta nem no post sem pedido do usuário.
- Decisões do usuário no cap. 2: a seção Concentrar Energia (manobra Charge Attack) saiu e virou a seção "Power Up e Condensed Energy"; Super Ataques (Super Move) e Armas foram ignorados; Renome e Posto, Música Tema, Super-poderes, Deficiências Físicas e "Uma nota sobre estilos" ficaram.

## Ficha

- Uma única versão (`Cronica: "Guilty Gear"`), sem `age`; o arquivo termina com `const npc = calcPC(<Funcao>());`.
- **Todo personagem desta franquia tem a manobra `Power Up`**, e **todo personagem com `Fireball` também tem `Condensed Energy`**. `Charge Attack` e `Super Move` do netbook não entram nas fichas.
- Manobras adaptadas para armas (ex.: "Dragon Punch (Espada)") entram com o nome normal em `ManobrasEspeciais`; o post explica quais são usadas com a arma. **Exceção decidida pelo usuário:** quando existe a versão armada da manobra e ela aceita a técnica da arma, ela substitui a desarmada na ficha, nos combos e no post: Dragon Punch → `Killing Blade`, Rolling Attack → `Tumbling Claw` (o Power Uppercut continua com o nome normal: o Weapon Uppercut foi excluído em dez/2026 e o Power Uppercut aceita arma branca, inclusive a Foice de Guerra de Testament, de técnica Lança; Machado entrou no Tumbling Claw para isso, e May ganhou Backflip, pré-requisito do Tumbling Claw). Ky e Sol trocaram Flaming Dragon Punch por `Battojutsu`, e nos combos o Flaming Dragon Punch virou "Battojutsu + Killing Blade" (o Battojutsu só uma vez por combo, porque exige a espada embainhada ou um turno só de movimento antes).
- Divisão e Posto: o netbook não define (Renome e Posto "não fazem sentido" no cenário). **Posto** sem teto: Posto pela média de PC (skill `posto-sfrpg`), subindo ou descendo, inclusive 9; **Posto 10 só para bosses ou personagens explicitamente super poderosos** (decisão do usuário em 2026-11-30; confirmado em 2026-12-03: os demais vão pelo PC até 9): Justice e Testament (bosses de Guilty Gear) e Sol Badguy (protagonista com 3+ jogos; regra geral da skill `posto-sfrpg`) 10; Ky, Baiken, Chipp, Potemkin e Dr. Baldhead 9; Kliff 8; Axl e May 7; Millia e Zato-One 5 (revisão de 2026-12-03); `Divisao: "Duelistas"` para quem porta arma ou tem Cibernético, `"Livre"` para os demais. Glória e Honra foram estimadas pela história.
- Adaptações: Ninjutsu → `Ninjitsu`; Kabbadi → `Kabaddi`; kickboxing ocidental → `Kickboxe`; quem luta com espada leva `(Kenjutsu)` no estilo e quem luta com arma de haste leva `(Sojutsu)` (Testament), exceto Baldhead, que é só `Sojutsu` (sem Kickboxe; decisão do usuário, com a célula da tabela de bustos e a tag `sojutsu` no lugar de `kickboxe`); Armas de Corrente → técnica `Chicote` (kusarigama); a foice de Testament é a arma `Foice de Guerra`, de haste, com a técnica `Lança` (a antiga técnica própria Foice deixou de existir); Ciência → `NovosConhecimentos` "Ciências"; Cibernética → `Cibernético`.
- Armas próprias em `manobras.js` (bloco `//armas de Guilty Gear`): `Furaiken` (Ky), `Fuenken` (Sol), `Zanryutou` (Kliff), `Foice de Guerra` (Testament). A **Furaiken** (Ky) e a **Fuenken** (Sol) são também `Item de Poder (Furaiken)` 6 e `Item de Poder (Fuenken)` 6, com as estatísticas do netbook mantidas por decisão do usuário (Arma Mágica: Velocidade +1 por 2 + Dano +2 por 4, sobre a katana; a indestrutibilidade vem de graça com o reforço; os bônus já estão na arma em `manobras.js`; arma reforçada não pode ter manobras), acima do limite de 5 por ser arma lendária; os posts têm a tag `item de poder`, o banner de Item de Poder depois do de Duelistas e os dois estão na lista do post `item-de-poder`. **Zato-One** tem `Criatura Sobrenatural` 2 (a sombra Eddie é uma Besta Proibida parasita no corpo dele; decisão do usuário, como o Donovan Baine), sem básicas de Híbrido, com a tag `criatura sobrenatural`, o banner do antecedente depois do banner da adaptação e lugar na lista do post `criatura-sobrenatural`. May trocou Lightning Leg por `Hyper Fist` (decisão do usuário; era o Hyper Weapon, excluído em dez/2026, e o Hyper Fist aceita arma branca, mas exige o Power Uppercut). Axl trocou Foot Sweep por `Fist Sweep` (era o Weapon Sweep, excluído em dez/2026) e manteve o Buffalo Punch desarmado (o golpe com a arma não combina visualmente com a kusarigama; decisão do usuário; o Buffalo Strike foi excluído em dez/2026 e o Buffalo Punch aceita Espada, Lança, Machado e Bastão). A lâmina de Chipp usa `Katana`, o bisturi Rerere de Baldhead usa `Naginata` (técnica Lança; Fist Sweep (antes Weapon Sweep), Spinning Clothesline (antes Spinning Weapon, excluído em dez/2026) e Dashing Blade no lugar de Foot Sweep, Hundred Hand Slap e Dashing Punch, por decisão do usuário), a âncora de May usa `Machado Grande`.

## Post do personagem

- **Tag da franquia (obrigatória):** `guilty gear`.
- **Banner da adaptação** (fornecido pelo usuário, "Este personagem é da adaptação do jogo, clique aqui para ver todos") em **todo post desta adaptação, exceto o principal**, linkando para o post principal, logo depois do crédito (antes dos banners de Duelistas, Ninja, Forças Especiais e Cibernéticos). Não é imagem destacada:
  ```html
  <p align="center"><a href="https://www.sfrpg.com.br/post/guilty-gear-rpg"><img class="size-full wp-image-15650 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/11/guilty-gear-banner.jpg" alt="Guilty Gear" width="450" height="253" /></a></p>
  ```
  O `guilty-gear-destaque.jpg` (anexo 15651) é só a imagem destacada do post principal.
- **Botão de planilha:** `planilha-gg` (anexo 17214, `uploads/2026/12/planilha-gg.jpg`, 200x50, enviado pelo usuário; nunca o `planilha` genérico 13516) em todo personagem desta franquia, `title="Planilha em Guilty Gear"`, link `_character.php?name=guilty-gear/<slug>`.
- Logo depois do Nascimento, a frase do personagem em itálico (`<em>"..."</em>`); depois da história, a linha `<strong>Música Tema:</strong>`.
- Dados físicos do netbook; o que ele não traz fica `?`. Nascimento `? (N anos em Guilty Gear)` quando o netbook dá a idade.
- Listas: `duelistas` e `cibernetico` têm um bloco **Guilty Gear**; `lutando-com-espadas` usa o rótulo "Guilty Gear".
- **Slugs:** `potemkin`, `chipp-zanuff`, `ky-kiske`, `sol-badguy`, `millia-rage`, `zato-one`, `kliff-undersn`, `dr-baldhead`, `axl-low` (na desambiguação `axl`), `may-gg` (na desambiguação `may`), `testament`, `baiken`, `justice`.
