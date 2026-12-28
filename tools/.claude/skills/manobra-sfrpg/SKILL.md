---
name: manobra-sfrpg
description: Cadastra uma Manobra Especial nova no sfrpg.com.br — entrada em manobras.js (com cálculo de PC) e em manobras-meta.js (dados do post servidos pela API v2/api.php), post do blog como rascunho, imagem, e atualização das listas da técnica, de Movimentos Comuns e dos posts de estilo, além das fichas que usam a manobra e da versão em inglês (post, listas e texto da ficha). Use quando o usuário pedir para cadastrar, adicionar, criar ou adaptar uma manobra especial, colar o texto de uma manobra (Pré-requisitos, Pontos de Poder, Sistema, Custo...) ou ajustar listas de manobras dos posts de técnicas e estilos.
---

# Cadastro de Manobra Especial (SF RPG Brasil)

Tudo em português, exceto o nome da manobra, que fica em inglês. O nome da manobra não tem hífen: use espaço ("Double Hit Kick", "Zan Ei"), mesmo que o post ou a fonte use hífen. Antes de começar, leia o CLAUDE.md do projeto: encoding com BOM, tabs em `manobras.js`, minificação e a proibição de ler `v2/wp-config.php`.

Os scripts de banco e FTP são os da skill de personagens (`.claude/skills/personagem-sfrpg/scripts/wp.sh`), e o tratamento de imagens está na skill `imagem-sfrpg`. A seção "Banco (WordPress)" da skill de personagens vale aqui também: nunca imprima credenciais, grave o texto em hex, use `wp_post_get`/`wp_post_put` para editar posts existentes e mostre o `diff` antes de gravar.

## Fluxo

1. **Ler o texto da manobra.** O usuário cola o texto completo (Pré-requisitos, Pontos de Poder, descrição, Sistema, Custo, Velocidade, Dano, Movimento). Se não disser de onde a manobra vem, veja as fichas que já a citam (passo 2); a origem delas costuma indicar a fonte. Pergunte para confirmar e não invente crédito.
2. **Procurar usos e nomes parecidos:**
   ```sh
   grep -n -i '<parte do nome>' manobras.js
   grep -rln -i '<nome da manobra>' v2
   ```
   Fichas que citam uma manobra que ainda não está em `manobras.js` contam 1 PC para ela e não a mostram na tabela de cálculos. Depois do cadastro, elas passam a mostrar.
3. **Entrada em `manobras.js`.** Ver "manobras.js".
4. **Validar o PC (eficiência) da manobra.** Ver "manobras.js". Minificar e enviar por FTP só quando o usuário mandar (no máximo pergunte). **PC 10 é a referência (baseline):** é o PC de toda manobra básica de soco e chute (Jab, Strong, Fierce, Short, Forward, Roundhouse), que o lutador tem de graça. Se uma manobra especial que causa dano ficar com PC menor que 10, avise o usuário que ela ficou fraca demais (rende menos que uma básica e não vale o XP), a menos que seja "escada" (pré-requisito de outras manobras). Antes de avisar, confira se algum efeito do Sistema ficou sem vantagem (ver "Cada Vantagem").
5. **Imagem.** Ver "Imagem". Antes de subir qualquer arquivo, verifique se a imagem já existe no blog.
6. **Post da manobra como rascunho.** Ver "Post da manobra".
7. **Listas cruzadas** (posts publicados): post da técnica, Movimentos Comuns, posts de estilo, posts das armas (`espada`, `faca`, `bastao`, `lanca`) quando a manobra usa arma branca e, se for Aérea, Manobras Aéreas. Ver "Listas cruzadas".
   - **Coluna PC de Estilos de Luta:** em seguida, atualize na tabela do post `/estilos-de-luta` as linhas dos estilos que recebem a manobra. Ver "Coluna PC de Estilos de Luta".
8. **`manobras-meta.js` e API:** crie a entrada da manobra com os dados do post, envie por FTP e confira na API. Ver "manobras-meta.js e API".
9. **Versão em inglês** (sempre, em toda manobra nova ou alterada): post, listas cruzadas e `Sis` da ficha. Ver "Versão em inglês".
10. **Fichas:** se o usuário pedir para colocar a manobra em um personagem, edite todas as versões (`age`) da ficha, valide em Node e envie por FTP (fluxo da skill personagem-sfrpg).
11. **Informar** o link de edição `https://www.sfrpg.com.br/wp-admin/post.php?post=<ID>&action=edit` e juntar todas as dúvidas no fim.

Quando o usuário mandar correções uma por mensagem, aplique cada uma e siga em frente. Se ele editar algo pelo wp-admin no meio do caminho, baixe o post de novo antes de mexer (o `wp_post_put` aborta se o post mudou).

## manobras.js

- O objeto `manobras` é agrupado por técnica, com comentários (`//Esportes`, `//Apresamento`...). Coloque a entrada no bloco da técnica, perto de uma manobra relacionada (ex.: logo depois do pré-requisito).
- **Técnica = a primeira técnica dos Pré-requisitos.** Essa é a categoria da manobra: vira o `Tec` da entrada, a tag do post e a lista do post da técnica. Ex.: "Esportes 4, Flying Heel Stomp" → `Tec: "Esportes"`.
  - **Cada manobra tem UMA categoria só:** uma única tag de técnica e uma única lista de técnica. Se os pré-requisitos estiverem fora de ordem, reordene no post para que a categoria venha primeiro (ex.: Take Down → "Apresamento 3, Chute 3").
  - Exceção: a categoria pode seguir a manobra pré-requisito.
  - O `Tec` em `manobras.js` é a técnica usada no **cálculo do dano**. Normalmente é a mesma da categoria, mas não quando o Sistema diz outra (Take Down: categoria Apresamento, mas "o dano é calculado com Chute" → `Tec: "Chute"`).
  - Manobra de Foco exclusiva de Elemental (ex.: Flaming Fist, "Foco 1, Soco 1, Elemental 2") é da categoria Foco e fica no post Elemental, não na lista de Soco.
- Formato (uma linha, tab no início):
  ```js
  	"Multiple Stomp": { Tec: "Esportes", Vel: -1, Dano: "0/0/0", Mov: -1, FdV: 1, Vant: ["Aérea", "Esquiva de Projétil", "Acerta Agachamento"], Sis: "Três hits; Aérea; Linha Reta; esquiva de projétil como Jump; oponente em manobra de agachamento ainda é atingido pelo último chute" },
  ```
  - `Chi: N` e/ou `FdV: N` conforme o custo (omita quando o custo for "nenhum").
  - `Mov`: número, ou `"Nenhum"`, `"Um"`, `"Dois"`, `"Três"`, `"Especial"`. Também `"+<Técnica>"` (ex.: `"+Foco"`, Double Jump): Esportes + a técnica; e `"<Técnica>+N"` (ex.: `"Foco+2"`, Ashura Senku): a técnica no lugar de Esportes, + N.
  - Multi-hit: `Dano` com um valor por acerto (`"1/1"`, `"0/0/0"`, `"2/0"`), e o `Sis` começa com "Dois hits" ou "Três hits".
  - `Alc`: omitido = adjacente (no Apresamento, omitido = mesmo hex); `0` = mesmo hex; número fixo; `"Foco"`; `"Raciocinio+Foco"`.
  - `Buff` (opcional, `true`/`false`): a tabela de manobras da ficha separa numa segunda tabela (Buffs/Passivas, Custo, Efeito) os buffs e passivas, manobras que não consomem o turno (jogadas em conjunto com outra carta, como Toughskin, Psychokinetic Channeling e Battojutsu, ou passivas, como Kippup e Breakfall). Por padrão, contam como buff/passiva as manobras sem nenhum modificador numérico de Vel, Dano e Mov; use `Buff: false` na manobra sem modificadores numéricos que consome o turno (ex.: Flight) e `Buff: true` na que tem modificador numérico mas não consome o turno.
  - `Vant` e `Desv`: listas com os nomes padronizados abaixo (omita a lista vazia). Se a manobra não tiver nenhum dos dois campos, eles são deduzidos do texto do `Sis` por regex (`inferirVantagens`, mesmas regras da migração), assim como os hits citados só no texto (`inferirHits`). Prefira sempre preencher os campos.
  - `PP`: os Pontos de Poder do post, logo antes do `Sis` (omita sem Pontos de Poder, como nas básicas). Um objeto por estilo, com o custo do seu grupo (`"Kung Fu, Wu Shu 3; Outros 4"` → `PP: [{ "Kung Fu": 3 }, { "Wu Shu": 3 }, { "Outros": 4 }]`). "Outros", "Outros Estilos", "Qualquer Estilo" viram `"Outros"`; "grátis" vale `0`; observação do custo vai em `Obs` no mesmo objeto (`{ "Outros": 5, Obs: "custo cai em 1 se..." }`); sem `*`. A grafia do estilo tem que ser **igual ao título do post do estilo** e ao `Estilo` das fichas (`Aikidô`, `Tae Kwon Dô`, `Karatê Shotokan`, `Luta-Livre Nativo Americana`, `Jeet Kune Dô`, `Majestic Crow Kung Fu`, `Thai Kickboxe`, `Sanbo`, `Sumô`), senão o XP da ficha cai no custo de "Outros". Antecedentes usam o nome da ficha (`Híbrido Animal`, `Paranormal` (o antigo Psycho Power, renomeado em dez/2026), `Elemental (Gelo)`, `Elemental (Fogo ou Magma)`, `Elemental (Qualquer)`). `"Estilos Armados"` vale para os estilos de `estilosArmados` em `scripts.js` (Kenjutsu, Bojutsu, Sojutsu, Maculelê, Medieval Europeu, Kyujutsu, Ninjitsu Espanhol, Ninjitsu, Kalaripayt); um estilo armado novo entra nessa lista. O `PP` é usado por `calcXP` (`scripts.js`) para o XP das manobras na ficha (antecedente tem prioridade, depois o menor custo entre os estilos da ficha, depois "Outros"; sem "Outros", 1 a mais que o custo mais caro) e sai como `PontosPoder` na API.
  - `MovPC: N`: hex andados que o `Mov: "Especial"` não mostra, só para o PC. **Teleporte usa `MovPC: 8`** (Inteligência 3 + Foco 5, os mínimos).
  - Alcance ou deslocamento que vem de atributo/técnica numa manobra "Especial" entra no `PC` pelo mínimo dos pré-requisitos, e o custo de Chi é descontado dele (Extendible Limbs `PC: 4`; Levitation e Portal Attack `PC: 5`).
  - `PCPassiva: true` (Disengage, Grappling Defense): conta como passiva só no PC (soma sempre, fora do limite de 10; sem penalidade de dano nem de mesmo hex), mas continua na tabela de manobras. Com número (`PCPassiva: 2`, Grappling Defense), só essa parcela soma sempre e o resto do PC disputa as 10 vagas.
  - Todo movimento (andar e os hits do `Impacto Dinâmico`) supõe Esportes 3 ou o exigido pela manobra, o que for maior.
  - `PCFixo: N`: valor **final** do PC, definido pelo usuário: nada soma nem desconta (custo, vantagens, desvantagens). Usado em buffs de utilidade (Aim Shot, Zen No Mind, Light Feet... = 2; Mu No Hadou = 3).
  - Passiva que causa dano por fórmula própria usa `DanoPC` mesmo com Vel/Dano/Mov "Especial" (Maka Wara `DanoPC: -3`). Manobra que causa Dano Agravado leva a vantagem `Dano Agravado`.
  - `PC: N`: só para manobra com `Vel`/`Dano`/`Mov` "Especial"; é o valor do bônus que ela dá (ex.: Rekka Ken +3 VEL → `PC: 3`). Manobra que não é usada em combate (Telepathy, Sense Element, Sense Orochi) tem `PC: 0` e vale 0, sem o mínimo de 1. Toda manobra "Especial" tem `PC` (use `PC: 1` quando não houver bônus numérico). Se a manobra tiver modificadores definidos no post (ex.: Lightness, "+1 (inicial)"), use os modificadores do turno inicial em vez de "Especial".
- **Como o PC da manobra é calculado** (`calculaPCManobra`; PC mede a eficiência em combate, não é custo):
  - Base: velocidade + dano + movimento (ou o campo `PC`).
  - Velocidade: **3 + modificador** (Destreza ou Raciocínio médio 3); `Vel` "Especial", "Nenhum" ou omitido vale 0.
  - Dano, **por hit**: técnica + modificador, no mínimo 1. A técnica é 3, ou o pré-requisito das técnicas do `Tec`, se maior. Força e Inteligência não entram (anuladas pelo Vigor da vítima). Soma-se cada hit (`"1/1"`, `"0/0/0"`). Sem dano (omitido, `"Nenhum"`, `""`, `"-"`) vale 0; `"Especial"` vale 1. O `DanoPC`, quando existe, substitui o `Dano` (dano dos turnos seguintes, ex.: Acid Puke `"4/2/0"`, ou fórmula própria, ex.: Tameshiwari).
  - **Não há bônus por hit** (o dano já conta cada um). No `Impacto Dinâmico` os hits são os hex andados (com o Esportes do pré-requisito, se maior que 3; no de dois movimentos, o 2º); no `Impacto Técnico`, a própria técnica (menos o campo `MenosHits`, quando o texto manda, ex.: Sonic Barrage, Foco - 1); o `Sustentado` conta o dano uma vez e leva +2. Essas três vantagens não somam o +1 comum. Hits condicionais contam, mas levam `Ataque Condicional`.
  - Movimento (os hex que a manobra anda, supondo Esportes 3, `MOV_ESPORTES`, ou o pré-requisito de Esportes dela, se maior; onde abaixo se lê "+ 3", é esse Esportes; a técnica citada no `Mov` (`"Foco+2"`, `"+Foco"`) e os hits do `Impacto Técnico` também valem 3 ou o pré-requisito dela): sem movimento (`"Nenhum"`, `"Especial"`, `""`, `"-"` ou omitido) = 0; fixos valem o número (`"Um"` = 1, `"Dois"` = 2, `"Três"` = 3); números valem modificador + 3, no mínimo 0 (-2 = 1, como Um; -3 ou menos = 0); `"+<Técnica>"` = 6 (supõe a técnica em 3, como modificador +3; o PC da manobra nunca usa atributos ou técnicas da ficha); `"<Técnica>+N"` = N + 3.
  - Alcance: mesmo hex -1 (manobras de Bloqueio sem dano nunca levam esse -1, pois o Alcance é desconsiderado); adjacente 0; fixo (2, 3...) o número - 1, sem máximo; um atributo ou uma técnica: 3 ou o pré-requisito dele, o que for maior; atributo + técnica: a soma das duas partes, cada uma 3 ou o pré-requisito (mínimo 6). Teto de 10. Só conta se o `Dano` for numérico (positivo ou negativo); com `Dano` `"Nenhum"`, `"Especial"` ou omitido, o campo `Alc` é desconsiderado (vale como omitido).
  - Cada Vantagem +1 (`Invulnerável`, `Controle` e `Cura` valem +3; `Ignora Vigor`, `Anula Ataque`, `Enfraquece Perm` e `Dano Passivo` (causa dano sem gastar o turno: Maka Wara, Elemental Skin de Fogo) valem +2; `Área` vale 0, porque acertar vários alvos só ajuda contra capangas fracos, e nenhuma manobra ganha PC por isso; `Aérea` e `Agachamento` valem 0, porque são só a postura da manobra (não apanha de um tipo de ataque mas fica exposta a outro); quem esquiva de projéteis ganha o +1 pela vantagem `Esquiva de Projétil`, que continua valendo; `Knockdown` (Causa KD) e `Atordoa` (2 PC), `Knockback`, `Move Depois` e `Anti-Aérea` (1 PC) são um grupo: pontua só a de maior valor); cada Desvantagem -1 (`Condição Rara` vale -3; nomes repetidos na mesma manobra contam uma vez só); técnica Apresamento +1 (se não tiver a vantagem `Ignora Bloqueio` nem `Absorção`; buff/passiva de Apresamento não leva esse +1 nem o -1 de mesmo hex); Bloqueio não tem bônus pela técnica: a manobra de bloqueio (técnica ou pré-requisito Bloqueio, e a Aparar) com `Absorção` vale, no lugar do +1 da vantagem, 1 PC por ponto de Bloqueio do pré-requisito (o menor entre alternativas; sem pré-requisito, 1); essa manobra de bloqueio com `Absorção` leva também a vantagem `Mais Velocidade` (+1: +2 Vel, -1 por ser só no turno seguinte), salvo se o texto disser que não ganha o bônus (San He); campo `Abs: N` soma N (ABS que a defesa dá além do bloqueio normal: Punch/Kick/Weapon Defense 2, +4 contra um tipo e -2 contra o resto; San He 3, supondo Bloqueio 3; Psycho Shield 2; na Aparar armada, o bônus de Aparar da arma); Chi e FdV subtraem **2 por ponto** ((Chi + FdV) × 2); mínimo 1.
  - Vantagens em uso: `Knockdown`, `Anti-Aérea` (KD só contra Aérea; no `Sis` continua escrito "KD vs. Aérea"), `Aérea`, `Esquiva de Projétil`, `Agachamento`, `Acerta Agachamento`, `Anula Ataque` (vale +2; Forward Flip Knee: se interromper, o ataque do oponente é cancelado; também Clinch e Stunning Shout), `Ignora Bloqueio` (inclui defesa restrita, ex.: só Kick Defense funciona), `Ignora Vigor`, `Ignora Toughskin`, `Anti-Esquiva` (não pode ser esquivada), `Área` (sem número, qualquer que seja o raio), `Sustentado`, `Impacto Técnico`, `Impacto Dinâmico`, `Dano Agravado`, `Knockback` (empurra, arremessa ou faz o alvo recuar hexes, ex.: Dragon Punch, Double Dread Kick, Hurricane Kick, Throw, Hair Throw), `Move Depois` (o atacante se move depois do dano: Backflip Kick, Hair Throw, Thunderstrike, Psycho Crusher, Rolling Attack...), `Atordoa` (o alvo perde turno: congela, fica Dizzy ou Atordoado pelo efeito da manobra, mesmo condicional; equivale a um Knockdown e entra no grupo Knockdown/Knockback/Move Depois/Anti-Aérea: Ice Blast, Aurora Execution, Eye Rake, Split Punch, Sleeper, Weapon Choke), `Enfraquece Temp` (+1: redutor no alvo por alguns turnos: Wounded Knee, Venom, Psychic Vise), `Enfraquece Perm` (+2: redutor até o fim do combate: Ripping Bite, Dim Mak, Zan Ei), `Contra Ataque` (+1: defesa que já contra-ataca, com o dano incluso: Deflecting Punch, Deflecting Weapon), `Cura` (+3: recupera Saúde do próprio lutador, mesmo que também cure outros; cura só de outros não pontua: Regeneration, Chi Kun Healing, Heal, Blood Bite, Leech, Absorb Soul). Banishing Flat e Energy Reflection, que dissipam projéteis, levam `Esquiva de Projétil`; Displacement, que esquiva do ataque interrompido, leva `Anula Ataque` (como Forward Flip Knee). `Impede KD` (+1) e `Absorção` (+1): defesas que absorvem (Block, Aparar, Punch/Kick/Weapon Defense, San He, Psycho Shield; Deflecting Punch/Weapon e Grappling Defense só `Absorção`); não use `Knockdown` para "impede KD". `Invulnerável` (+3: não pode ser atingido: Ashura Senku, Backflip, Ghost Form), `Controle` (+3: controla a mente, os sentidos ou o corpo do alvo: Mind Control, Blind, Telekinesis), `Descarta Rolagem` (+1: Triple Strike).
  - `Pode ser Esquivada` (decisão do usuário em 2026-12-23): **-1 por hit** da manobra. Vale para os projéteis e todo ataque que o texto diz poder ser esquivado (Jump ou saindo da linha/hex). Não leva quem o texto diz que não se esquiva (Flying Fireball, Ground Fireball, Ice Shower). Os turnos de dano do `DanoPC` (ácidos) não contam como hits.
  - Desvantagens em uso: `Condição Rara` (vale -3: a manobra só funciona numa situação rara: precisa interromper uma Aérea do oponente (Air Throw, Air Suplex, Air Baton Throw, Shishiruirui), alvo precisa estar em KD ou Dizzy (Pin, Daikyou Burning), só no turno após bloquear e interrompendo (Arm Wrist Lock), exige Sustentado antes (Leech), exige matar com Leech antes (Absorb Soul), o efeito principal só vem depois de 3 turnos de Sustentado (Sleeper, Weapon Choke) ou exige equipamento (Scuba Slash); essas não levam também `Ataque Condicional`. Interromper um ataque qualquer ou precisar sofrer um ataque antes é comum e continua `Ataque Condicional`, como em Displacement e Jaw Spin), `Mesmo Hex` (precisa entrar no hex do alvo; atravessar o hex do alvo, como em Hair Throw e Zan Ei, não pontua e fica só no `Sis`), `Ataque Condicional` (qualquer condição para poder atacar ou para o efeito valer: só interrompendo, só depois de sofrer um ataque, 2º hit condicional, exige Fúria Assassina ativada, só contra portador do Sangue de Orochi, precisa olhar nos olhos, precisa de contato com a terra), `Esquiva Condicional` (esquiva de projétil com restrição: não pode atacar quem lançou o projétil de que se esquiva, como Dragon Punch, ou esquiva mais difícil que a do Jump), `Concentração` (requer turno de concentração ou perde o efeito se sofrer dano), `Sem Dano Real` (vale -3: tem dano ou rolagem, mas não tira Saúde: só atordoa ou só prende: Heat Wave, Heart Punch, Web Spin, Clinch, Ice Clone), `Turno Seguinte` (vale -3: o efeito só acontece no turno seguinte: Tameshiwari, Power Up, Speed Of The Mongoose, Lightness), `Perde Honra` (o lutador perde Honra ao usar a manobra, sempre ou na forma normal de uso: Ear Pop, Eye Rake, Rabbit Punch, Split Punch, Flying Punch, Ansatsuken, Metsu Shoryuken, Metsu Hadouken, Instant Hell Murder; perder Honra só se matar o alvo não conta), `Não entra em combo`, `Não afeta Agachamento`, `Não afeta Aérea`. Manobra exclusiva de um personagem não leva desvantagem; isso fica só no `Sis`. Reaproveite um nome existente antes de criar outro.
  - Na ficha (`calcPC` em `scripts.js`): as 10 manobras de maior PC contam inteiras e as demais são ignoradas; buffs e passivas (`isBuffPassiva`) somam sempre, fora desse limite. Entram as especiais, as básicas desarmadas (`getManobrasBasicas`; só as que o lutador possui, com 1 ponto na técnica: Bloqueio em Bloqueio, Movimento em Esportes, as armadas na técnica da arma) e as básicas com a **melhor** arma do personagem (a que soma mais PC; ele usa uma arma por vez), como "Katana Fierce". `Berserk` custa 1 FdV.
- Antes de editar, confira se a produção é igual ao `HEAD`:
  ```sh
  git show HEAD:./manobras.js | cmp - <(curl -s https://www.sfrpg.com.br/tools/manobras.js) && echo PROD=HEAD
  ```
- Valide a sintaxe, o BOM e o PC, comparando com manobras parecidas e com o pré-requisito:
  ```sh
  head -c3 manobras.js | xxd | head -1   # efbb bf
  node --check manobras.js && node -e 'const vm=require("vm");const c={};vm.createContext(c);vm.runInContext(require("fs").readFileSync("manobras.js","utf8")+";this.g=getPCManobra",c);for(const n of ["<Nova>","<Pré-requisito>"])console.log(n,c.g(n))'
  ```
- Minificação (ver CLAUDE.md): **Só minifique e envie por FTP os arquivos minificados (`manobras.js`, `manobras-meta.js` e `scripts.js`, com os `.min.js` e as páginas que a minificação altera) quando o usuário mandar; no máximo pergunte se deve fazê-lo (decisão do usuário em dez/2026).** Quando ele mandar, depois de editar `manobras.js` e `manobras-meta.js`, rode `node minificar.js`; ele gera `manobras-AAAAMMDDhhmm.min.js` e `manobras-meta-AAAAMMDDhhmm.min.js` (o que não mudou mantém o nome), apaga os antigos e atualiza `v2/_framework.html`, `gerador.html` e `personagem.html`. Envie os fontes e as páginas, e os `.min.js` com `wp_ftp_minificados` (envia os novos, confere e apaga do servidor os antigos), e confira:
  ```sh
  source .claude/skills/personagem-sfrpg/scripts/wp.sh
  node minificar.js
  for f in manobras.js manobras-meta.js v2/_framework.html gerador.html personagem.html; do wp_ftp_put $f public/tools/$f; done
  wp_ftp_minificados
  for f in manobras.js v2/_framework.html gerador.html; do curl -s "https://www.sfrpg.com.br/tools/$f?x=$RANDOM" | cmp - $f && echo "OK $f"; done
  ```

## manobras-meta.js e API

`manobras-meta.js` (mesma pasta do `manobras.js`, UTF-8 **com BOM**, tabs) guarda os dados de cada manobra que vêm do post (campos com nomes curtos para o arquivo ficar menor: `Ofc`, `Tec`, `Desc`, `Sis`; a API devolve `Oficial`, `Tecnica`, `Descricao`, `Sistema`), com **as mesmas chaves, na mesma ordem e nos mesmos blocos de técnica** do `manobras.js`. A API `v2/api.php` lê os dois arquivos a cada requisição e junta tudo em JSON. **Sempre que uma manobra for adicionada, editada (no `manobras.js` ou no post: pré-requisitos, descrição, Sistema, imagem, nome/slug) ou excluída, atualize `manobras-meta.js` junto** (os Pontos de Poder e os pré-requisitos ficam nos campos `PP` e `PR` do `manobras.js`, não no meta, porque as fichas carregam só o `manobras.js`: o `PR` é usado pelo parâmetro `buff` da ficha), envie por FTP e confira a API. O `api.php` só precisa mudar se a estrutura dos campos mudar.

```js
	"Dragon Punch": {
		ID: "dragon-punch",
		Ofc: true,
		Tec: "Soco",
		Desc: "Parágrafo 1.\n\nParágrafo 2.",
		Sis: "o Dragon Punch é um salto...",
		Img: "2009/01/dragon-punch.gif",
	},
```

- `ID`: o slug (`post_name`) do post (sem `/post/`). Básicas: `manobras-basicas`; básicas de Híbrido Animal: `hibrido-animal#manobras-basicas`; poder sem post: `null`.
- `Ofc`: `false` para manobra não oficial (crédito "não é oficial"/"extraída do suplemento..." no fim do post, ou `*` nas listas); `true` para as da White Wolf.
- `Tec`: a categoria (a tag de técnica do post); sem tag de técnica (armas), o `Tec` do `manobras.js`.
- `PR` (pré-requisitos; fica no `manobras.js`, antes do `PP`, ou do `Sis` se não houver `PP`, e é omitido quando não há pré-requisitos), na ordem do post: manobra = string com o nome **igual à chave** de `manobras.js` (`"Jump"`); técnica/atributo/antecedente com nível = `{ "Soco": 4 }`, `{ "Elemental (Gelo)": 3 }`; restrição = campo `Obs` (`{ "Herança de Clã": 5, Obs: "somente Ninjitsu" }`, manobra com restrição `{ Manobra: "Hurricane Kick", Obs: "somente Shotokan" }`); alternativas = `{ Ou: [...] }`, e um array dentro do `Ou` agrupa itens que valem juntos (`"Foco 3 ou Foco 2, Elemental (Gelo) 2"` → `{ Ou: [{ "Foco": 3 }, [{ "Foco": 2 }, { "Elemental (Gelo)": 2 }]] }`).
- `Desc` e `Sis`: texto puro do post (sem HTML nem links, entidades decodificadas), parágrafos separados por `\n\n`. `Desc` vai do fim dos Pontos de Poder até "Sistema:"; `Sis` vai até "Custo:"/"Velocidade:" (sem o rótulo "Sistema:"). Sem post: `Desc: ""` e `Sis` igual ao `Sis` do `manobras.js` (e sem `PR` no `manobras.js`).
- **Seções extras do post não entram no `manobras-meta.js`:** `Desc` e `Sis` ficam só com o corpo da manobra (texto antes de "Sistema:" e o sistema até "Custo:"/"Velocidade:"). Fica de fora tudo o que vem em seção própria (`<h2>`/`<h3>`) ou depois dos números: Houserule(s), Conflito(s), Atenção, "Interrupção ou não?", "X com outras manobras", "X com Armas Brancas", "X em combos", "Interpretando X", Dicas, e as notas em itálico de OBS, Atenção e Fonte. Exceção: quando o `<h2>` é o próprio bloco da manobra (ex.: "Manobra Especial Ansatsuken", com Pré-requisitos, Sistema e Custo), o texto desse bloco vale normalmente.
- **Sinônimos não entram no `manobras-meta.js`:** nomes alternativos da manobra ("chamada de X no Kung Fu", "Em Breakers, Sho Kamui chama esta manobra de Y") ficam só no post. Ao acrescentar um sinônimo num post de manobra, altere apenas o post; não mexa na `Desc` nem envie o `manobras-meta.js` por isso.
- `Img`: caminho dentro de `wp-content/uploads/`, **sem** `https://www.sfrpg.com.br/wp-content/uploads/` (ex.: `2023/09/x.png`); a API completa a URL. Preferência: o GIF do post; senão a imagem destacada (arquivo original, sem `-1024x...`); senão a única imagem do post. Sem imagem: `null`.

Validar (minificar, enviar e conferir só quando o usuário mandar; no máximo pergunte):
```sh
head -c3 manobras-meta.js | xxd | head -1   # efbb bf
node --check manobras-meta.js && node -e 'const vm=require("vm"),fs=require("fs");const c={};vm.createContext(c);vm.runInContext(fs.readFileSync("manobras.js","utf8")+";"+fs.readFileSync("manobras-meta.js","utf8").replace(/^﻿/,"")+";this.a=Object.keys(manobras);this.b=Object.keys(manobrasMeta)",c);console.log(JSON.stringify(c.a)===JSON.stringify(c.b)?"chaves OK":"chaves DIFERENTES: "+c.a.filter(k=>!c.b.includes(k))+" / "+c.b.filter(k=>!c.a.includes(k)))'
node minificar.js   # a API lê o manobras-meta-<ts>.min.js mais recente
wp_ftp_put manobras-meta.js public/tools/manobras-meta.js
wp_ftp_minificados
curl -s "https://www.sfrpg.com.br/tools/v2/api.php?name=<Nome>&exact=1"
```
Parâmetros da API: `name` (parte do nome, sem acento/maiúsculas), `exact=1`, `technique` (categoria ou técnica do dano, ex.: `soco`, `bastao`) e `official=1|0` (todos em inglês; `resource=styles` devolve os estilos com Chi/FdV iniciais e as manobras de cada um, pelo `PP`). A resposta traz os campos do `manobras-meta.js` (com `ID` como `Slug`, `Img` como `Imagem` completa e `Link`), os modificadores do `manobras.js` (`ModVel`, `ModDano`, `ModMov`, `Chi`, `FdV`, `Alcance`, `Vantagens`, `Desvantagens`, `PC`: os nomes longos de antes; no `manobras.js` são `Vel`, `Dano`, `Mov`, `Alc`, `Vant`, `Desv`), `PontosPoder` (o `PP` do `manobras.js`), `PreRequisitos` (o `PR` do `manobras.js`), `TecnicaDano` (o `Tec` do `manobras.js`) e `Resumo` (o `Sis` do `manobras.js`).

## Post da manobra

Modelos: `double-hit-kick`, `brain-cracker`, `drunken-monkey-roll`. Linhas soltas com `<strong>` e links relativos `/post/<slug>`; o WordPress transforma as quebras em `<br>`/`<p>`.

```html
<strong>Pré-Requisitos:</strong> <a title="Esportes" href="/post/esportes">Esportes</a> 4, <a title="Flying Heel Stomp" href="/post/flying-heel-stomp">Flying Heel Stomp</a>
<strong>Pontos de Poder:</strong> <a title="Kung Fu" href="/post/kung-fu">Kung Fu</a>, <a title="Wu Shu" href="/post/wu-shu">Wu Shu</a>, <a title="Forças Especiais" href="/post/forcas-especiais">Forças Especiais</a> 3; Outros 4.

<descrição, um parágrafo por bloco>

<strong>Sistema:</strong> ... (links na primeira menção: /post/manobra-aerea, /post/manobra-de-projetil, /post/manobra-de-agachamento, /post/jump, /post/knockdown, técnicas e estilos)

<strong>Custo:</strong> 1 <a title="Força de Vontade" href="/post/forca-de-vontade">Força de Vontade</a>
<strong>Velocidade:</strong> -1
<strong>Dano:</strong> +0
<strong>Movimento:</strong> -1

<em>Manobra não oficial, extraída da adaptação "The King of Fighters" da Shotokan RPG. Créditos aos autores.</em>

<img ... />   (imagem vertical sempre aqui no fim; ver "Imagem")
```

- **Fiel à fonte.** Corrija só ortografia e pontuação. Não acrescente nada que não esteja no texto (ex.: uma frase "lutadores como King e Eiji usam esta manobra" foi removida pelo usuário).
- **Dano** é escrito como na fonte, mesmo em multi-hit (`+0`, não "+0 (três vezes)"), como na Double Hit Kick; o número de acertos fica no Sistema.
- Custo "nenhum": `<strong>Custo:</strong> nenhum.` Chi: link `/post/chi`.
- Confira os slugs dos links: `SELECT post_name FROM wp_posts WHERE post_status='publish' AND post_name IN (...)`.
- Crédito em itálico conforme a origem confirmada pelo usuário. Exemplos: `Manobra não oficial, extraída do suplemento Tekken 4 da Shotokan RPG. Créditos aos autores.`; `<strong>* OBS:</strong> manobra não-oficial retirada do suplemento Tempos de Glória da Shotokan RPG.`

**Inserir no banco** (como na skill de personagens): `post_status='draft'`, `post_type='post'`, `post_author=1`, `post_date` no horário de São Paulo, `post_date_gmt='0000-00-00 00:00:00'`, `post_name=<slug>`, depois `guid = CONCAT('https://www.sfrpg.com.br/?p=', ID)`. Confira o conteúdo gravado com `wp_post_get` + `cmp`.
- Categoria **Manobras Especiais** (`term_taxonomy_id` 17).
- Tags: `manobra especial` (30) e a tag da técnica (ex.: `esportes` 47, `apresamento`...; procure em `wp_terms`/`wp_term_taxonomy` com `taxonomy='post_tag'`). Não mexa no `count` (rascunho não conta).
- Metas: `_edit_last=1`, `_yoast_wpseo_primary_category=17`, `_yoast_wpseo_focuskw=<nome em minúsculas>`, `_yoast_wpseo_metadesc=<resumo da descrição, gravado em hex>`.

## Imagem

**Arquivos sem caminho:** imagem (ou outro arquivo) que o usuário cita só pelo nome, sem o caminho completo de pastas (ex.: `dragon-punch.gif`, `Downloads/dragon-punch.gif`), está na pasta Downloads da máquina local (`~/Downloads`): procure lá antes de perguntar.

1. **Procure antes se ela já existe no blog** e reaproveite o anexo se for igual ("Origem da imagem", na skill `imagem-sfrpg`).
2. Se for nova: converta e publique conforme "Conversão" (imagem avulsa) e "Publicação", na mesma skill.
3. **Posição:**
   - imagem **vertical** (altura > largura): sempre no **fim do post**, depois do crédito;
   - imagem horizontal: pode ficar entre a descrição e o Sistema (como na Double Hit Kick) ou no fim.
   - Marcação: `<img class="size-full wp-image-<ID> aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/AAAA/MM/<arquivo>" alt="" width="W" height="H" />`.
4. **Imagem destacada:** siga a regra de GIF animado em "Publicação", na skill `imagem-sfrpg`. Se a manobra só tiver GIF, o post fica sem destacada.

## Listas cruzadas (posts publicados)

Toda manobra nova entra nos três primeiros lugares da tabela abaixo; a manobra com arma branca entra também no quarto (o post de cada arma que ela usa) e a manobra Aérea, no quinto. Ao editar, excluir ou renomear uma manobra de arma, ou mudar as armas dos pré-requisitos, confira também as listas dos posts das armas. Edite sempre com `wp_post_get` → Python com `open(..., newline="")` → `diff` → `wp_post_put`. **Esses posts são antigos e usam CRLF**; preserve também a indentação de cada item (ex.: `" \t<li>"` com espaço e tab).

| Post | Onde | Formato do item |
|---|---|---|
| post da técnica (`esportes` ID 1387, `chute`, `soco`, `apresamento`, `foco`, `bloqueio`...) | lista "Manobras de <Técnica>", ordem alfabética | `<li><a href="https://www.sfrpg.com.br/post/<slug>">Nome</a>*</li>` |
| `movimentos-comuns` (ID 293) | coluna da técnica na tabela, ordem alfabética; **só se os Pontos de Poder tiverem "Outros"**, com o custo de Outros | `<a href="https://www.sfrpg.com.br/post/<slug>">Nome</a> (N)*` |
| post de **cada estilo** dos Pontos de Poder (ex.: `kung-fu` 368, `wu-shu` 412, `forcas-especiais` 377) | coluna da técnica na tabela de manobras do estilo, ordem alfabética, com o custo daquele estilo | `<a href="https://www.sfrpg.com.br/post/<slug>">Nome (N)</a>*` |
| posts das armas: `espada` (ID 3502), `faca` (ID 3625), `bastao` (ID 3622), `lanca` (ID 15793), **um para cada arma que a manobra usa** (critérios em "Manobras com Espadas / Facas / Bastões / Lanças", abaixo) | lista "Manobras com Espadas/Facas/Bastões/Lanças", ordem alfabética | `<li><a href="https://www.sfrpg.com.br/post/<slug>">Nome</a>*</li>` |
| `chicote` (ID 17330) e `machado` (ID 17340), **só se a manobra permitir Chicote ou Machado** (a técnica no `Tec` do `manobras.js` ou nos pré-requisitos, mesmo como alternativa; também as de "Arma Branca" genérica que aceitam a arma e as de arma escolhida, como Weapon Defense e Psychokinetic Channeling) | lista "Manobras com Chicote" / "Manobras com Machado", ordem alfabética; oficial com uso armado não oficial leva `*` e entra na nota em itálico logo depois da "* OBS" | `<li><a href="https://www.sfrpg.com.br/post/<slug>">Nome</a>*</li>` |
| `manobra-aerea` (ID 855), **só se a manobra for Aérea** (o post dela diz que é Manobra Aérea, mesmo que só durante a execução) | "Lista de Manobras Aéreas", ordem alfabética | `<li><a href="/post/<slug>">Nome</a> * <sup><small>EP</small></sup></li>` |

- **Manobras com Espadas / Facas / Bastões / Lanças:** toda manobra que pode ser usada com espada, faca, bastão ou lança entra na lista "Manobras com Espadas" do post `espada` (ID 3502), "Manobras com Facas" do `faca` (ID 3625), "Manobras com Bastões" do `bastao` (ID 3622) ou "Manobras com Lanças" do `lanca` (ID 15793): as de `Tec` com a arma em `manobras.js` (só ela ou várias armas, ex.: `"Bastão/Lança/Espada/..."`), as com a arma como primeiro pré-requisito mesmo que o `Tec` seja outro (Baton Throw: "Bastão 2, Apresamento 1"), as com a arma como pré-requisito alternativo (Air Blast: "... ou Espada 2"; entra também na coluna da sua técnica no post do estilo, ex.: Foco no Kenjutsu), as de arma branca com "arma escolhida" (Weapon Defense, Deflecting Weapon) as de qualquer estilo armado e as desarmadas que aceitam arma branca (Psychokinetic Channeling, Power Uppercut). Poder exclusivo de personagem sem post de manobra (Scuba Slash) não entra. Mesmo formato da lista do post da técnica (`<li><a href="https://www.sfrpg.com.br/post/<slug>">Nome</a>*</li>`, ordem alfabética, CRLF e `" \t<li>"`; a nota "* OBS" do asterisco fica logo depois do `</ul>`). Isso vale também para a categoria Armas, sem tag de técnica.
- **Arco e Arremesso** (decisão do usuário em dez/2026): toda manobra nova (ou alterada) com **Arco, Besta ou Arremesso nos Pré-Requisitos** (mesmo como alternativa) entra na lista "Manobras Especiais com Arcos e Bestas" do post `arco` (ID 17476; `besta` e `arquearia` redirecionam para ele, por `_wp_old_slug`) se tiver Arco ou Besta, e na lista "Manobras Especiais com Arremesso" do post `arremesso` (ID 3628) se tiver Arremesso (ordem alfabética, `<li><a href="https://www.sfrpg.com.br/post/<slug>">Nome</a>*</li>`, CRLF e `" \t<li>"`); ao tirar a técnica da manobra, ou excluí-la, tire-a da lista. Todas levam `*` (uso com arma de distância não é oficial; a nota em itálico depois da OBS cita as oficiais). No `manobras.js`, acrescente `Arco` e/ou `Arremesso` ao `Tec` das manobras mistas (ex.: `"Soco/Espada/Arco/Arremesso"`), para cair na regra de dano com arma (a arma vale se o lutador a porta e a técnica dela é maior ou igual à desarmada). Manobra que só aceita Arremesso (Accuracy) não entra na lista do Arco.
- **Kyujutsu** é estilo armado (`estilosArmados`). A manobra especial que **cita o Kyujutsu nos Pontos de Poder**, ou que **tem Arco/Arremesso nos Pré-Requisitos e "Outros" nos Pontos de Poder**, deve aparecer na tabela de manobras do post `kyujutsu` (ID 17001): coluna **Arco/Besta** (Soco, e Chute que aceita arma, ou com Arco/Arremesso) ou da técnica (Bloqueio, Apresamento, Esportes, Foco), em ordem alfabética, com link, custo do Kyujutsu (ou de "Outros", se não o citar) e `*` na manobra não oficial ou oficial com uso à distância não oficial (nota em itálico após a OBS).
- **Chicote:** toda manobra nova (ou alterada) que permita a técnica Chicote entra na lista "Manobras com Chicote" do post `chicote` (ID 17330); ao tirar o Chicote de uma manobra, ou excluí-la, tire-a da lista. No post da manobra, a primeira ocorrência da técnica Chicote (normalmente nos Pré-Requisitos) leva link para `/post/chicote` (`<a title="Chicote" href="/post/chicote">Chicote</a>`). "Corrente" não é técnica: as armas de corrente usam a técnica Chicote (`tecnicasEquivalentes`), e `/post/corrente` redireciona para `/post/chicote`.
- **Machado:** a mesma regra do Chicote vale para a técnica Machado: a manobra que a permita (Machado ou Martelo no `Tec` ou nos pré-requisitos, mesmo como alternativa, e as de arma branca genérica que aceitam machado) entra na lista "Manobras com Machado" do post `machado` (ID 17340), e no post da manobra a primeira ocorrência da técnica Machado leva link para `/post/machado` (`<a href="/post/machado">Machado</a>`). Martelo é equivalente (`tecnicasEquivalentes`) e `/post/martelo` redireciona para `/post/machado`.
- **Lança nos pré-requisitos:** a manobra com Lança nos pré-requisitos (mesmo como alternativa: "Bastão, Lança ou Espada 3", "Espada/Lança 4") entra também na lista "Manobras com Lanças" do post `lanca` (ID 15793), na coluna **Lança** da tabela do post `sojutsu` (ID 15794; `Nome (N)*`, ordem alfabética, com o custo de "Estilos Armados" ou do estilo armado mais barato dos Pontos de Poder) e, no post da manobra, a palavra "Lança" dos Pré-Requisitos leva link para `/post/lanca` (`<a title="Lança" href="/post/lanca">Lança</a>`). Sojutsu é estilo armado (`estilosArmados` em `scripts.js`).
- **Estilos armados pela arma dos pré-requisitos** (decisão do usuário em dez/2026): a manobra com a arma nos pré-requisitos (mesmo como alternativa) entra na tabela do estilo armado dessa arma **mesmo que o estilo não esteja nos Pontos de Poder dela**, para sinalizar que pode ser usada com a arma: **Lança** → `sojutsu` (ID 15794); **Bastão** → `bojutsu` (ID 433) e `maculele` (ID 334); **Espada** → `kenjutsu` (ID 2476); **Faca** → `maculele` (ID 334). O `ninjitsu-espanhol` (ID 187) é estilo armado desde dez/2026 (decisão do usuário): a segunda tabela do post (a do ninja armado) tem uma linha `colspan="2"` **Faca/Garra/Espada** com todas as manobras que aceitam essas técnicas com arma e cujos Pontos de Poder citam Ninjitsu Espanhol, "Estilos Armados", "Qualquer Estilo" ou "Outros" (custo nessa ordem de prioridade), em ordem alfabética, com `*` (não oficial, ou oficial com uso armado não oficial, citada na nota em itálico logo depois da tabela); a manobra de Soco que aceita arma e tem Ninjitsu Espanhol nos Pontos de Poder (ex.: Alacer Wrist) aparece também na coluna Soco da primeira tabela. O `medieval-europeu` (ID 17000; armas de guerra europeias: espada, lança, maça, martelo, machado, mangual, escudo) e o `kyujutsu` (ID 17001; Arco, Besta e armas de arremesso) também são estilos armados, mas só recebem nas tabelas as manobras que já estão nos Pontos de Poder deles ou nas listas do suplemento Samurai Shodown. Coluna da técnica da manobra (a categoria; no Sojutsu, a coluna Lança), ordem alfabética, com o custo que o estilo paga: o dele nos Pontos de Poder ou, se não estiver lá, o de "Estilos Armados" ou de "Outros" (ex.: Brain Cracker, "Soco ou Bastão 1", Outros 2 → "Brain Cracker (2)" no Bojutsu). Sem custo de "Outros", "Estilos Armados" nem do estilo, a manobra fica de fora da tabela do estilo (ex.: Stomach Pump fora do Kenjutsu, Bojutsu e Maculelê; decisão do usuário em dez/2026). Quando o custo seria igual ao de "Outros", **não** acrescente o estilo nos Pontos de Poder do post nem no `PP`; ele fica só na tabela do estilo. Essa é a exceção às duas regras abaixo sobre "Outros" em posts de estilo.
- **Ninjitsu** (estilo armado desde dez/2026, decisão do usuário; está em `estilosArmados`): o post `ninjitsu` (ID 296) tem duas tabelas, e **manobra com arma vai só na tabela específica, abaixo da seção "Ninjas Armados"** (`#ninjas-armados`; especialização Bukijutsu), nunca nas colunas de técnica da primeira tabela, que são do uso desarmado. Entra ali **toda** manobra que aceita arma (no `Tec` ou nos pré-requisitos) e tem Ninjitsu, a especialização Bukijutsu, "Estilos Armados" ou **"Outros"**/"Qualquer Estilo" nos Pontos de Poder (decisão do usuário em dez/2026), com o custo dessa ordem de prioridade: Bukijutsu, Ninjitsu, "Estilos Armados", "Outros". A tabela tem duas colunas, pela categoria (tag de técnica) da manobra: linhas **Soco | Chute**, **Apresamento | Bloqueio** e **Esportes | Foco**, e no fim a linha **Armas** (`colspan="2"`) para as sem tag de técnica (Dashing Blade, Strangle Throw, Weapon Choke). Os itens ficam em ordem alfabética dentro de cada célula, cada um com link (`<a href="https://www.sfrpg.com.br/post/<slug>">Nome (N)</a>*`); `*` e a nota em itálico depois da tabela seguem a regra do Ninjitsu Espanhol (não oficial, ou oficial com uso armado não oficial). Custo só do Bukijutsu (`Especialização Ninjitsu: Bukijutsu (5)` no post) vira `{ "Bukijutsu": 5 }` no `PP`. A manobra que também pode ser usada desarmada continua na primeira tabela, na coluna da técnica. A regra de "Qualquer Estilo" dos quatro estilos armados (abaixo) não vale para o Ninjitsu.
- **Kalaripayt** (estilo armado desde dez/2026, decisão do usuário; está em `estilosArmados`): o post `kalaripayt` (ID 612) tem a tabela desarmada e, na seção "Kalaripayt Armado" (`#kalaripayt-armado`), a tabela de manobras com armas brancas. Entra nela **toda** manobra que aceita técnica com arma (no `Tec` ou nos pré-requisitos, inclusive as de arma escolhida, como Psychokinetic Channeling e Weapon Defense) e tem Kalaripayt, "Estilos Armados" ou "Outros"/"Qualquer Estilo" nos Pontos de Poder, com o custo dessa ordem de prioridade. Layout (ajustado pelo usuário): primeira célula **Armas** (`colspan="2"`) com as de Soco, Chute e as sem tag, todas juntas; depois **Bloqueio | Esportes** e **Apresamento | Foco**, pela categoria (tag de técnica); ordem alfabética, `*` e nota em itálico como na do Ninjitsu Espanhol. A regra de "Qualquer Estilo" abaixo não vale para o Kalaripayt.
- **Exceção: Weapon Defense** (decisão do usuário em dez/2026): tem só "Outros 1" nos Pontos de Poder e Bloqueio 2 de pré-requisito, mas fica na seção Bloqueio das tabelas de todos os estilos armados (Kenjutsu, Bojutsu, Sojutsu, Maculelê, Medieval Europeu, Kyujutsu, Kalaripayt, Ninjitsu e Ninjitsu Espanhol, nas listas com armas) com `(1)*`, e nas listas dos posts das armas.
- **Estilos armados e "Qualquer Estilo"** (decisão do usuário em dez/2026): toda manobra de **Apresamento, Esportes ou Foco** (categoria = tag da técnica) cujos Pontos de Poder digam **"Qualquer Estilo"** entra nas tabelas dos quatro estilos armados (`kenjutsu` 2476, `bojutsu` 433, `sojutsu` 15794, `maculele` 334), na coluna da técnica, em ordem alfabética, com esse custo (ex.: Dream Cancel (1)*, Power Up (1)*). Não entram: **Clinch, Flying Tackle, Jump e Kippup**, que nunca aparecem nas tabelas de nenhum estilo armado (hoje Bojutsu, Kenjutsu, Maculelê, Kyujutsu, Sojutsu, Medieval Europeu e a tabela armada do Ninjitsu Espanhol, e os que vierem; decisão do usuário em dez/2026); custo de **"Outros"**/"Outros Estilos"; **"Qualquer N"** sem a palavra "Estilo" (Accuracy, Condensed Energy); "Elemental (Qualquer)" (Heal, Sense Element); e manobra com **Elemental, Sub-Elemental ou outro antecedente nos pré-requisitos, mesmo como alternativa** (Chill Touch, Lightning Bolt, Sonic Barrage, Elemental Rage). Ao cadastrar ou alterar uma manobra assim, atualize as quatro tabelas.
- **Manobras Aéreas:** a lista usa links relativos e ` *` (com espaço) para as não oficiais. `<sup><small>EP</small></sup>` vai só nas que **esquivam de projéteis**, e só quando o post da manobra diz isso explicitamente (esquivar não é regra geral das aéreas; vale o que está escrito na manobra). As que não esquivam ficam sem marcação. A legenda do EP já está no fim da lista. A manobra Aérea também recebe `"Aérea"` nas `Vantagens` em `manobras.js` (e `"Esquiva de Projétil"`, se esquivar).

- `*` marca manobra **não oficial** (fan-made), conforme a nota "* OBS" desses posts. Manobra oficial da White Wolf entra sem `*`.
- O custo de "Outros" vai **apenas** no Movimentos Comuns, nunca em post de estilo (exceto nos estilos armados pela arma dos pré-requisitos, acima). Nos posts, ele aparece como "Outros N", "Outros Estilos N", "Qualquer N" ou "Qualquer Estilo N"; todos contam.
- Manobra cujos Pontos de Poder são **só** "Qualquer Estilo"/"Outros" (sem estilo nomeado, ex.: Power Uppercut) **não entra** nas listas dos posts de estilo (exceto nos estilos armados pela arma dos pré-requisitos, acima); fica apenas no post da técnica e no Movimentos Comuns. Não aponte como faltando a ausência dela num post de estilo.
- No Movimentos Comuns, a coluna é a da tag de técnica da manobra. Manobras de arma sem tag de técnica (Dashing Blade...) ficam na linha **Armas** (`colspan="2"`, cabeçalho `background-color: silver`), no fim da tabela. Manobras comuns de Híbridos Animais ficam no post `explorando-os-hibridos-animais`.
- **O post da manobra é a fonte da verdade.** Se o custo de uma lista (Movimentos Comuns, post de estilo) for diferente do custo nos Pontos de Poder do post da manobra, corrija a lista.
- **Páginas de desambiguação:** `/post/push` explica que existem duas manobras com esse nome e aponta para elas: Push (Elemental), em `push-elemental`, e Push (Body), de Apresamento, em `push-body`. O título de todo post de desambiguação leva o sufixo ` - Desambiguação` (ex.: `Push - Desambiguação`), sem mudar o slug (`push`); modelo e regras na skill `personagem-sfrpg`. Nas listas, aponte sempre para a manobra, nunca para a desambiguação. Leia os custos sempre no post **atual** da manobra (o usuário pode ter editado).
- Ache a coluna pelo cabeçalho `<strong><Técnica></strong>`: a célula correspondente fica na linha `<tr>` seguinte, na mesma posição.
- Se um estilo dos Pontos de Poder não tiver post (ou não tiver tabela), liste como dúvida.
- **Itens colados:** em posts antigos, há itens sem quebra entre eles (`... (2)<a href=...`), que aparecem juntos na página. Ao editar uma lista, procure e separe com CRLF:
  ```python
  re.subn(r"(\)\**|</a>\**)[ \xa0]*(?=<a )", lambda m: m.group(1) + "\r\n", t)
  ```
- **Nomes antigos que não existem mais.** Se aparecerem numa lista que você estiver editando, remova o item (o nome atual já está listado) e confira os links com `SELECT ... WHERE post_content LIKE '%<slug-antigo>%'`:
  - Quesadilla Bomb, Dashing Shoulder, Shadow Shoulder → Hyper Tackle;
  - Ground Roll → Drunken Monkey Roll;
  - Flash Chop → Haymaker; Falling Sky → Choke Throw; Short Fireball → Energy Ball; Fajita Buster → Thigh Press.

  Para saber se um link morto é um nome antigo, veja para onde o site redireciona: `curl -s -o /dev/null -w "%{http_code} %{redirect_url}" https://www.sfrpg.com.br/post/<slug>` (301 → nome atual; 404 → manobra que não existe mais).
- **Seções especiais dos posts de técnica.** A lista principal fica sob "Manobras de <Técnica>", e as manobras exclusivas de um Antecedente Único ficam em seções próprias:
  - Soco: "Manobras com Tentáculos";
  - Esportes: "Manobras Exclusivas para Híbridos Animais";
  - Apresamento: "Manobras de Apresamento de Híbridos Animais";
  - Foco: "Manobras Exclusivas para Cibernéticos". As manobras de Elementais, Sub-Elementais, Fúria Assassina e Paranormal ficam nos posts desses antecedentes, e o post de Foco só aponta para eles.

  Manobra de Foco que tem alternativa sem antecedente (ex.: "Foco 3 ou Elemental (Gelo) 2") entra na lista principal de Foco. A que exige o antecedente em todas as alternativas (ex.: "Foco 2, Elemental 2") vai para o post do antecedente.
- **Conferir uma lista inteira:** a fonte de verdade são os posts publicados da categoria 17 com a tag da técnica. Ignore `manobras-basicas` e `movimentos-comuns`, que têm essas tags mas não são manobras, e as listas de exemplos dos posts (ex.: "Exemplos de Uso de Esportes"). Revisões antigas do post (`post_type='revision'`, `post_parent=<ID>`) guardam listas apagadas.

  O nome antigo pode continuar no texto do post da manobra como apelido ("Luchadores mexicanos chamam este movimento de Quesadilla Bomb"); isso está certo.

## Coluna PC de Estilos de Luta

A tabela do post `estilos-de-luta` (página, ID 30) tem as colunas **PC** e **Manobras** (quantas manobras entraram na soma). PC é a soma dos PC de todas as manobras que citam o estilo nos Pontos de Poder (o `PP` do `manobras.js`); "Outros", "Qualquer Estilo" e "Estilos Armados" não contam. O valor é fixo no post, então **toda manobra nova atualiza as linhas dos estilos que a recebem** (decisão do usuário em 2026-12-23). O mesmo vale quando uma alteração mexe nos estilos do `PP` ou nos campos que entram no PC de uma manobra. Cada estilo tem sua própria linha (o Maculelê separado da Capoeira).

Depois de editar o `manobras.js`, rode a partir de `tools/` (o script recalcula a tabela inteira e imprime só as linhas que mudaram; confira se são as dos estilos da manobra):

```sh
source .claude/skills/personagem-sfrpg/scripts/wp.sh; wp_db_open
wp_post_get 30 "$WP_TMP/estilos.orig"
node .claude/skills/manobra-sfrpg/scripts/pc-estilos.js "$WP_TMP/estilos.orig" "$WP_TMP/estilos.new" && wp_post_put 30 "$WP_TMP/estilos.orig" "$WP_TMP/estilos.new"
wp_db_close; wp_cache_purge /estilos-de-luta
```

A coluna soma só o que o `PP` diz: se o post de um estilo lista uma manobra cujos Pontos de Poder não o citam, é erro de cadastro (acrescente o estilo no post da manobra e no `PP`), salvo as exceções de "Listas cruzadas" (estilos armados pela arma dos pré-requisitos).

## Versão em inglês

A ficha e os posts aceitam `?lang=en-US`. É um post só por manobra: o inglês fica nos campos `_en_title` e `_en_content` (caixa "Versão em inglês" do editor). Manobra nova ou alterada ganha as três coisas abaixo no mesmo trabalho, sem esperar o usuário pedir.

**1. Post da manobra.** Traduza o post inteiro, inclusive as seções extras (sinônimos, Conflitos, Atenção, Houserule, OBS, crédito), com o mesmo HTML do português: mesmos links, imagens e parágrafos, traduzindo o texto, os `title` e os `alt`. Não mude os `href` (o mu-plugin acrescenta o `lang`). Grave num arquivo na pasta temporária e:
```sh
wp_post_en_put <ID> "<título em inglês>" novo-en.html   # o título costuma ser o próprio nome da manobra
```
- A tradução é do texto do post do site. Os livros oficiais em inglês (`~/Downloads/core.pdf`, `players.pdf`, `shadoloo.pdf`, `contenders.pdf`, `perfect.pdf`, `shades.pdf`; são páginas escaneadas) servem para conferir nomes, termos e valores: não copie o texto corrido deles para o site (direito autoral). Se o valor do livro divergir do post, avise o usuário.
- Termos: `Prerequisites:`, `Power Points:`, `System:`, `Cost:`, `Speed:`, `Damage:`, `Move:`, `none`, `Others`, `see description`, `Willpower`, `Soak`, `Abort Maneuver`, `Combat Card`, `Sustained Hold`, `Aerial`, `Crouching`, `Knockdown`, `Dizzy`, `Narrator`/`Storyteller`. Atributos, técnicas, habilidades, estilos e antecedentes: os nomes em inglês de `manobras-en.js` (`textos`). "Aparar" é Block/Deflecting Punch, nunca "Parry".

**2. Listas cruzadas.** Todo post de lista que você alterar em português (técnica, Movimentos Comuns, estilos, armas, Aéreas...) e que já tenha inglês recebe a mesma alteração no inglês, senão a lista em inglês fica desatualizada:
```sh
wp_post_en_get <ID> en.orig.html   # vazio = ainda sem inglês: não crie só para a lista
cp en.orig.html en.new.html        # edite en.new.html e confira o diff
wp_post_en_put <ID> "<título em inglês atual>" en.new.html
```
O título atual: `SELECT meta_value FROM wp_postmeta WHERE post_id=<ID> AND meta_key='_en_title'`. Depois, `wp_cache_purge` não é preciso para o inglês (não tem cache).

**3. `manobras-en.js`** (mostrado na coluna Especial da ficha e nas cartas). Em `sis`, acrescente a tradução do `Sis` com a chave **idêntica** ao `Sis` do `manobras.js` (se o `Sis` mudar, troque a chave). Estilo, antecedente ou arma novos ganham o nome em `textos`. Confira e envie (não é minificado):
```sh
node -e 'const vm=require("vm"),fs=require("fs");const c={};vm.createContext(c);vm.runInContext(fs.readFileSync("manobras.js","utf8").replace(/^\uFEFF/,"")+";"+fs.readFileSync("manobras-en.js","utf8").replace(/^\uFEFF/,"")+";this.f=Object.entries(manobras).filter(([k,m])=>m.Sis&&!MANOBRAS_EN.sis[m.Sis]).map(([k])=>k)",c);console.log(c.f.length?"SEM INGLÊS: "+c.f.join(", "):"Sis traduzidos")'
wp_ftp_put manobras-en.js public/tools/manobras-en.js
```

## Commit

Só quando o usuário pedir. Mensagem curta em português (ex.: "manobra Multiple Stomp").

## API em inglês

A API responde em inglês com `?lang=en-US`. A Descrição e o Sistema vêm do `manobras-meta-en.js`, gerado dos posts traduzidos: depois de publicar o inglês do post (e de atualizar o `manobras-meta.js`), rode em `tools/`
`python3 .claude/skills/traducao-post-sfrpg/scripts/meta_en.py` e envie com `wp_ftp_put manobras-meta-en.js public/tools/manobras-meta-en.js`. O script lista os trechos que não achou no post: traduza-os em `.claude/skills/traducao-post-sfrpg/manual.json` e rode de novo. Termo novo de pré-requisito ou Pontos de Poder vai em `TERMOS_EN`, no `v2/api.php`. Na exclusão de uma manobra, rodar o script de novo já a tira do arquivo.
