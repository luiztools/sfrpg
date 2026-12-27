# Regras da franquia Guilty Gear (pasta `v2/guilty-gear/`)

Complementa a skill `personagem-sfrpg`: o que estiver lá vale aqui, e estas regras valem só para personagens desta pasta.

## Origem e crédito

- Os posts foram reescritos e as fichas recriadas pela SF RPG Brasil. **Nenhum post da franquia cita "suplemento" ou "netbook"** de origem, nem o seu título ou autor, em português ou em inglês (decisão do usuário em 2026-12-26). O "netbook" citado no restante deste arquivo é só referência interna.
- **Crédito obrigatório em todo post com a tag `guilty gear`** (personagens, post principal e equipes), em itálico, antes dos banners finais, igual para todos (sem crédito extra por jogo, convidado ou versão):
  ```html
  <em>Adaptação não-oficial feita pelo site SF RPG Brasil baseada na franquia Guilty Gear. Os personagens e marcas pertencem aos seus autores. Ajude o site: não copie sem linkar a página.</em>
  ```
  Em inglês:
  ```html
  <em>Unofficial adaptation made by the SF RPG Brasil website, based on the Guilty Gear franchise. The characters and trademarks belong to their authors. Help the site: do not copy without linking to the page.</em>
  ```

## Post da franquia

- **Guilty Gear RPG** (slug `guilty-gear-rpg`, ID 15474, categoria Adaptação, tags `adaptacao` e `guilty gear`): introdução, cap. 1 (O Mundo de Guilty Gear, com âncoras `#mafia`, `#gears`) e cap. 2 (Regras), e no fim a tabela de bustos "Os Lutadores".
- **Escopo: só o Guilty Gear de 1998** (decisão do usuário em 2026-12-10): os 13 lutadores do jogo (Sol, Ky, May, Millia, Axl, Potemkin, Chipp, Kliff, Zato, Baiken, Dr. Baldhead, Testament e Justice) estão todos fichados. O post diz na introdução, em negrito, que as fichas cobrem só o de 1998. Por pedido do usuário (2026-12-25), o post traz também o resumo da história central de cada jogo canônico, em seções `<h3>`: Guilty Gear (1998, antes da tabela de lutadores), X (2181), XX (2181, com #Reload, Slash e Accent Core), 2: Overture (2186), Xrd (2187) e Strive (2187); Isuka, Judgment, Dust Strikers e Petit ficam fora por serem spin-offs sem a história central. Os personagens das continuações só são citados na história (linkados apenas os 13 com ficha); não entram nesta pasta nem na tabela sem pedido do usuário. Fonte: Wikipedia e guiltygear.wiki.gg (as fontes divergem em alguns anos, ex.: Overture 2185/2186; vale o da wiki).
- Decisões do usuário no cap. 2: a seção Concentrar Energia (manobra Charge Attack) saiu e virou a seção "Power Up e Condensed Energy"; Super Ataques (Super Move) e Armas foram ignorados; Renome e Posto, Música Tema, Super-poderes, Deficiências Físicas e "Uma nota sobre estilos" ficaram.

## Ficha

- Uma única versão (`Cronica: "Guilty Gear"`), sem `age`; o arquivo termina com `const npc = calcPC(<Funcao>());`.
- **Todo personagem desta franquia tem a manobra `Power Up`**, e **todo personagem com `Fireball` também tem `Condensed Energy`**. `Charge Attack` e `Super Move` do netbook não entram nas fichas.
- Manobras adaptadas para armas (ex.: "Dragon Punch (Espada)") entram com o nome normal em `ManobrasEspeciais`; o post explica quais são usadas com a arma. **Exceção decidida pelo usuário:** quando a manobra desarmada não aceita a técnica da arma e existe uma versão armada que aceita, a versão armada a substitui na ficha, nos combos e no post. Hoje nenhuma manobra das fichas cai nessa exceção: o Dragon Punch aceita arma com lâmina desde dez/2026 (quando o Killing Blade foi excluído), o Tumbling Attack aceita Garra, Faca, Espada e Machado (a âncora de May) (o Tumbling Claw foi excluído em dez/2026; o Rolling Attack é `Tumbling Attack`, e May ganhou Backflip, pré-requisito dele) e o Power Uppercut aceita arma branca (o Weapon Uppercut foi excluído em dez/2026), inclusive a Foice de Guerra de Testament, de técnica Lança. Ky e Sol trocaram Flaming Dragon Punch por `Battojutsu`, e nos combos o Flaming Dragon Punch virou "Battojutsu + Dragon Punch" (o Battojutsu só uma vez por combo, porque exige a espada embainhada ou um turno só de movimento antes).
- Divisão e Posto: o netbook não define (Renome e Posto "não fazem sentido" no cenário). **Posto** sem teto: Posto pela média de PC (skill `posto-sfrpg`), subindo ou descendo, inclusive 9 e 10 (decisão do usuário em 2026-12-15: sem teto, o Posto é só o do PC; vale para todos, não só bosses); `Divisao: "Duelistas"` para quem porta arma ou tem Cibernético, `"Livre"` para os demais. Glória e Honra foram estimadas pela história.
- Adaptações: Ninjutsu → `Ninjitsu`; Kabbadi → `Kabaddi`; kickboxing ocidental → `Kickboxe`; quem luta com espada leva `(Kenjutsu)` no estilo e quem luta com arma de haste leva `(Sojutsu)` (Testament), exceto Baldhead, que é só `Sojutsu` (sem Kickboxe; decisão do usuário, com a célula da tabela de bustos e a tag `sojutsu` no lugar de `kickboxe`); Armas de Corrente → técnica `Chicote` (kusarigama); a foice de Testament é a arma `Foice de Guerra`, de haste, com a técnica `Lança` (a antiga técnica própria Foice deixou de existir); Ciência → `NovosConhecimentos` "Ciências"; Cibernética → `Cibernético`.
- Armas próprias em `manobras.js` (bloco `//armas de Guilty Gear`): `Furaiken` (Ky), `Fuenken` (Sol), `Zanryutou` (Kliff), `Foice de Guerra` (Testament). A **Furaiken** (Ky) e a **Fuenken** (Sol) são também `Artefato (Furaiken)` 7 e `Artefato (Fuenken)` 7, com as estatísticas do netbook mantidas por decisão do usuário (Arma Mágica: Velocidade +1 por 2 + Dano +2 por 4, sobre a katana; +1 da vantagem Indestrutível; os bônus já estão na arma em `manobras.js`), acima do limite de 5 por ser arma lendária; os posts têm a tag `artefato`, o banner de Artefato depois do de Duelistas e os dois estão na lista do post `artefato`. **Zato-One** tem `Criatura Sobrenatural` 2 (a sombra Eddie é uma Besta Proibida parasita no corpo dele; decisão do usuário, como o Donovan Baine), sem básicas de Híbrido, com a tag `criatura sobrenatural`, o banner do antecedente depois do banner da adaptação e lugar na lista do post `criatura-sobrenatural`. May trocou Lightning Leg por `Hyper Fist` (decisão do usuário; era o Hyper Weapon, excluído em dez/2026, e o Hyper Fist aceita arma branca, mas exige o Power Uppercut). Axl usa o `Foot Sweep` com a kusarigama (aceita Chicote; foi Weapon Sweep e depois Fist Sweep, que deixou de aceitar arma em dez/2026) e manteve o Buffalo Punch desarmado (o golpe com a arma não combina visualmente com a kusarigama; decisão do usuário; o Buffalo Strike foi excluído em dez/2026 e o Buffalo Punch aceita Espada, Lança, Machado e Bastão). A lâmina de Chipp usa `Katana`, o bisturi Rerere de Baldhead usa `Naginata` (técnica Lança; Foot Sweep (que aceita Lança), Spinning Clothesline (antes Spinning Weapon, excluído em dez/2026) e Dashing Blade no lugar de Hundred Hand Slap e Dashing Punch, por decisão do usuário), a âncora de May usa `Machado Grande`.

## Post do personagem

- **Tag da franquia (obrigatória):** `guilty gear`.
- **Banner da adaptação** (fornecido pelo usuário, "Este personagem é da adaptação do jogo, clique aqui para ver todos") em **todo post desta adaptação, exceto o principal**, linkando para o post principal, logo depois do crédito (antes dos banners de Duelistas, Ninja, Forças Especiais e Cibernéticos). Não é imagem destacada:
  ```html
  <p align="center"><a href="https://www.sfrpg.com.br/post/guilty-gear-rpg"><img class="size-full wp-image-15650 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/11/guilty-gear-banner.jpg" alt="Guilty Gear" width="450" height="253" /></a></p>
  ```
  O `guilty-gear-destaque.jpg` (anexo 15651) é só a imagem destacada do post principal.
- **Botão de planilha** (decisão do usuário em 2026-12-26; o `planilha-gg.jpg` antigo não se usa mais): `planilha-gg-1.jpg` (anexo 19335, "Guilty Gear 98, X e XX") e `planilha-gg-2.jpg` (anexo 19336, "Guilty Gear 2, Xrd e Strive"), em `uploads/2026/12/`, 200x50. Quem tem uma só versão leva o botão da era em que aparece; quem tem duas leva os dois, gg-1 antes (`&age=gg1`). Eddie (`age=ggxx`) usa o gg-1; Faust (`age=ggx`), o gg-2. `title` e `alt`: "Planilha em Guilty Gear ..." (inglês: "Character sheet in Guilty Gear ...", com `&lang=en-US` no link).
- Logo depois do Nascimento, a frase do personagem em itálico (`<em>"..."</em>`); depois da história, a linha `<strong>Música Tema:</strong>`.
- Dados físicos do netbook; o que ele não traz fica `?`. Nascimento `? (N anos em Guilty Gear)` quando o netbook dá a idade.
- Listas: `duelistas` e `cibernetico` têm um bloco **Guilty Gear**; `lutando-com-espadas` usa o rótulo "Guilty Gear".
- **Slugs:** `potemkin`, `chipp-zanuff`, `ky-kiske`, `sol-badguy`, `millia-rage`, `zato-one`, `kliff-undersn`, `dr-baldhead`, `axl-low` (na desambiguação `axl`), `may-gg` (na desambiguação `may`), `testament`, `baiken`, `justice`.

## Personagens de Guilty Gear X (2000)

- Pedido do usuário (2026-12-25): fichas e posts dos lutadores de Guilty Gear X que faltavam, criados pela SF RPG Brasil a partir do cânone e do gameplay do jogo (sem netbook). Elenco de X: Sol, Ky, May, Millia, Axl, Potemkin, Chipp, Zato-One, Baiken, Faust, Testament, Venom, Jam, Johnny, Anji e Dizzy (mais Justice e Kliff no X Plus). Os que já tinham ficha de 1998 servem também para X; os novos são `venom-gg`, `jam-kuradoberi`, `johnny-gg`, `anji-mito` e `dizzy-gg`. **Faust é o Dr. Baldhead** (decisão do usuário em 2026-12-25): não tem post nem ficha próprios; é a versão `age=ggx` de `dr-baldhead.js` (`FaustGGX`, `Cronica: "Guilty Gear X"`), com a seção `<h3 id="faust">` no post `dr-baldhead` (e `/post/faust` redireciona para ele). Robo-Ky (X Plus) ficou de fora.
- Ficha: `Cronica: "Guilty Gear X"`, Posto pelo PC (sem teto, como acima) e PC/XP comparados com os de GG1 e de oficiais de SF2. As manobras vêm dos golpes do jogo (os mapeamentos ficam no post, na seção da arma/golpes), e `Dizzy` é `Híbrido Animal` 4 (Gear verdadeiro) com estilo Jeet Kune Dô.
- Crédito do post: o padrão da franquia (seção "Origem e crédito"). O Lema é uma win quote real do GGX contra Sol; a frase do topo é a contra o próprio personagem.
- Imagens (enviadas pelo usuário em 2026-12-25): topo, banner e destaque dos cinco novos, bustos `<slug>-face.jpg` (inclusive `faust-face.jpg`, para a tabela de X, apontando para o post do Baldhead). Pendências: listas de armas (Duelistas, Espadas, Facas, Bastões, Lanças) e a tabela de Guilty Gear X no post principal.

## Personagens de Guilty Gear XX (2002)

- Pedido do usuário (2026-12-25): os lutadores de XX sem ficha, criados pela SF RPG Brasil a partir do cânone e do gameplay, no modelo dos de X (`Cronica: "Guilty Gear XX"`). Faltavam **Slayer**, **I-No**, **Zappa** e **Bridget**; os demais usam as fichas de 1998 e de X. **Eddie** é a versão `age=ggxx` de `zato-one.js` (autorizada pelo usuário em 2026-12-25), com a seção `<h3 id="eddie">` no post `zato-one`; a ficha padrão de Zato vale para 1998 e X. Robo-Ky não está no XX de arcade e ficou de fora.
- **Feitos:** `slayer` e `i-no` (PC e XP no nível dos chefes), `bridget` e `zappa` (nível de Jam e Anji), com golpes das páginas do Dustloop (que recusa a busca automática: o usuário salva em `~/Downloads`), imagens enviadas pelo usuário, bustos e a tabela de Guilty Gear XX no post principal. O ioiô de Bridget usa as estatísticas da `Kusari`; o post trata Bridget no feminino (cânone de Strive) e explica a situação em XX. A espada de Zappa é a arma `Espada`, e ele tem `Criatura Sobrenatural` 2.

## Personagens de Guilty Gear 2: Overture (2007)

- Pedido do usuário (2026-12-25): elenco jogável de Overture: Sol, Ky, Sin, Izuna, Valentine, Raven e Dr. Paradigm. Sol e Ky usam as fichas de 1998; os novos são `sin-kiske`, `izuna`, `valentine-gg` (na desambiguação `valentine`, com as Valentines de Xrd), `raven-gg` (na desambiguação `raven`) e `dr-paradigm` (`sin-kiske` está na desambiguação `sin`, com a S.I.N., que passou para `sin-sf`), criados pela SF RPG Brasil a partir do cânone e do gameplay (Dustloop e guiltygear.wiki.gg; o StrategyWiki recusa a busca automática).
- Ficha: `Cronica: "Guilty Gear 2: Overture"`, Posto pelo PC (sem teto) e PC/XP comparados primeiro com os personagens desta adaptação e com oficiais, depois com os demais. Estilos: Sin `Jeet Kune Dô (Sojutsu)`, Izuna `Kenjutsu`, Valentine `Soul Power`, Raven `Jeet Kune Dô`, Dr. Paradigm `Kabaddi`. A Valentine de Overture não é a Ramlethal Valentine.
- **Sol é o sensei de Sin** (`Sensei` 5): seção "Sol como Sensei" no post `sol-badguy` e Sol na tabela "Outros Senseis" do post `sensei`.
- Post principal: tabela "Lutadores de Guilty Gear 2: Overture" logo antes da seção de Xrd.

## Crônicas por jogo nos posts

- Pedido do usuário (2026-12-25): cada nova participação de um personagem em um jogo da lista do post `guilty-gear-rpg` (X, XX, Overture, Xrd, Strive) ganha no post dele o parágrafo `<strong>Crônica em <jogo> (<ano>):</strong>` (modelo do post `ryu`), antes de `Música Tema`, em ordem de jogo, também no inglês (`Chronicle in ...`). O jogo de estreia não ganha crônica (já é a história do post).
- Fontes: Wikipedia (inglês e japonês), as biografias oficiais de guiltygear.com/ggst e a guiltygear.wiki.gg, que recusa a busca automática: o usuário salva as páginas em `~/Downloads`. Finais alternativos não são tratados como cânone, e figuração de um só momento (ex.: Zappa, Raven e Paradigm no epílogo de Strive) não ganha crônica.
- **Feitos** (os 24 com participação posterior): `sol-badguy`, `ky-kiske`, `may-gg`, `millia-rage`, `axl-low`, `potemkin`, `chipp-zanuff`, `zato-one`, `baiken`, `dr-baldhead`, `testament`, `justice`, `venom-gg`, `jam-kuradoberi`, `johnny-gg`, `anji-mito`, `dizzy-gg`, `slayer`, `i-no`, `zappa`, `bridget`, `sin-kiske`, `raven-gg`, `dr-paradigm`.
- Sem crônica: Kliff (morre no jogo de 1998), Izuna e Valentine (sem participação em jogo posterior da lista).

## Personagens de Guilty Gear Xrd (2014 a 2017)

- Pedido do usuário (2026-12-25): os lutadores de Xrd (-SIGN-, -REVELATOR- e REV 2) sem ficha: `ramlethal-valentine`, `elphelt-valentine`, `bedman`, `leo-whitefang`, `jack-o-valentine`, `kum-haehyun` e `answer`, criados a partir do cânone (guiltygear.wiki.gg) e do gameplay (Dustloop, GGXRD-R2), que o usuário salva em `~/Downloads`. `Cronica: "Guilty Gear Xrd"`, Posto pelo PC. `leo` é a desambiguação com Leo Kliesen.
- Estilos: Ramlethal `Soul Power (Kenjutsu)` (arma `Espada Larga`), Elphelt `Jeet Kune Dô` (armas de fogo e granada, fora dos Duelistas), Bedman `Soul Power` (cama = `Artefato (Cama de Bedman)` 3, Flight; `Paranormal` 5), Leo `Medieval Europeu` (duas `Espada`), Jack-O' `Soul Power` (`Bola de Ferro`), Haehyun `Tae Kwon Dô` (Jeon Ryok = `Cibernético` 5), Answer `Ninjitsu Espanhol` (`Carta Arremessada`).
- Bedman usa imagens de Xrd (topo, banner e busto `bedman-face.jpg`), enviadas pelo usuário em 2026-12-25; não usar as de -Strive-, em que quem aparece na cama é Delilah.

## Personagens de Guilty Gear -Strive- (2021)

- Pedido do usuário (2026-12-25): os lutadores de Strive sem ficha: `nagoriyuki`, `giovanna`, `goldlewis-dickinson`, `happy-chaos`, `asuka-r-kreutz` (`asuka` é desambiguação com Asuka Kazama), `aba`, `delilah` (o "Bedman?" do jogo: a menina e a armação da cama numa ficha só; post junto do Bedman), `unika`, `lucy` e `ragna` (convidados: Cyberpunk: Edgerunners e BlazBlue) e `robo-ky`. `Cronica: "Guilty Gear -Strive-"`.
- Golpes pelas páginas `/Commands` da guiltygear.wiki.gg (o Dustloop recusa a busca automática). Unika, Lucy, Robo-Ky e Ragna não têm descrição dos golpes lá: a correspondência com as manobras é aproximada e pode ser revista se o usuário salvar as páginas do Dustloop.
- Delilah divide o post com o Bedman (`bedman`, título "Bedman e Delilah", formato dos gêmeos; decisão do usuário em 2026-12-26): a cama é o mesmo Artefato. Nas tabelas de bustos ela tem célula própria com link para `bedman`; `/post/delilah` redireciona. `dizzy-gg` vale para a Queen Dizzy (mesma pessoa).
- Pendência: `personagens-meta.js` depois de publicados os rascunhos de Strive.
- Blood Rage (decisão do usuário em 2026-12-26): mecânica só do Nagoriyuki, adaptada como `Fúria Assassina (GG)` 3 (sem Power Up), com a seção "Blood Rage (Guilty Gear)" no post `furia-assassina`. Ragna: `Leech` (Soul Eater, sem exigir o Sustentado a critério do Narrador) e `Artefato (Aramasa)` 1, Mutante (Espada Larga e Foice de Guerra).
- Unika (decisão do usuário em 2026-12-26): `Artefato (Arma de Truques)` 2, Mutante (lâmina, canhão de trilhos e moto flutuante); a moto segue as regras da cadeira de rodas de Belger (Movimento 5 atacando, Vigor 8 e Saúde 20, o dano vai nela primeiro). A.B.A fica sem `Leech`: em -Strive- o Paracelsus não rouba vida.
- A.B.A (decisão do usuário em 2026-12-26): `Artefato (Paracelsus)` 3, Arma Mágica (+1 Dano, +1 Movimento) e Indestrutível, com Acionamento (o Jealous Rage, ativado ao acertar o Choke Throw, sem teste); sem Mutante (não vira outra arma) e sem Power Up. A arma do modo é `Paracelsus (Jealous Rage)` em `armas`, na ficha junto do `Machado Grande` (só a arma do modo conta no PC). Posto 8.

## Equipe Zepp

- Zepp saiu do post principal e tem post próprio de equipe (`zepp`, tags `equipe`, `guilty gear` e `zepp`, categoria Personagens), pedido do usuário em 2026-12-26.
- Quem faz parte de Zepp leva `Equipe: "Zepp"` na ficha (e `Time: "Zepp"` se não tiver outro time), a tag `zepp` e o banner `zepp-banner.jpg` (2026/12), logo abaixo do banner da adaptação, linkando para `/post/zepp`. Hoje: só `potemkin`.

## Equipe Sacred Order

- A Ordem Sacra saiu do post principal e tem post próprio de equipe (`sacred-order`, tags `equipe`, `guilty gear` e `sacred order`), pedido do usuário em 2026-12-26.
- Quem faz ou fez parte leva `Equipe: "Sacred Order"` na ficha (e `Time: "Sacred Order"` se não tiver outro time), a tag `sacred order` e o banner `sacred-order-banner.jpg` (2026/12), logo abaixo do banner da adaptação, linkando para `/post/sacred-order`. Hoje: `ky-kiske`, `sol-badguy`, `kliff-undersn`, `testament` e `leo-whitefang`.

## Equipe Assassins Guild

- A Guilda dos Assassinos saiu do post principal e tem post próprio de equipe (`assassins-guild`, título "Assassin's Guild", tags `equipe`, `guilty gear` e `assassins guild`), pedido do usuário em 2026-12-26.
- Quem faz ou fez parte leva `Equipe: "Assassins Guild"` na ficha (e `Time: "Assassins Guild"` se não tiver outro time), a tag `assassins guild` e o banner `assassins-guild-banner.jpg` (2026/12, anexo 19315), logo abaixo do banner da adaptação, linkando para `/post/assassins-guild`. Hoje: `zato-one` (só a ficha padrão, não a versão Eddie), `venom-gg`, `millia-rage` e `slayer`.

## Versões por época e Posto 10

- Decisão do usuário em 2026-12-26: o Posto 10 segue o cânone (e não só o PC). Primeira leva revisada; os demais personagens ficam para depois.
- Quem joga antes e depois de Guilty Gear 2: Overture tem duas versões: a padrão (sem `age`) é a de **2, Xrd e Strive**, e `?age=gg1` é a de **98, X e XX**, um Posto abaixo (skill `rebaixar-posto-sfrpg`).
- Botões no post: `planilha-gg-1.jpg` ("Guilty Gear 98, X e XX", `age=gg1`) e `planilha-gg-2.jpg` ("Guilty Gear 2, Xrd e Strive", padrão).
- **Fichas do PDF intocáveis na `age=gg2`** (decisão do usuário em 2026-12-27): os personagens que têm ficha no netbook em PDF (Sol Badguy, Ky Kiske, May, Millia Rage, Axl Low, Potemkin, Chipp Zanuff, Kliff Undersn, Zato-One, Baiken, Dr. Baldhead, Testament e Justice) **não têm a ficha ajustada na `age=gg2`** (a versão de 2, Xrd e Strive, que é a padrão, sem `age`) **sem permissão do usuário**. Ao sugerir um ajuste, **confira antes a lore do personagem no post dele** para ver se a mudança faz sentido, e só então proponha.
