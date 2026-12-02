# CLAUDE.md

Ferramentas do **Street Fighter RPG Brasil** (sfrpg.com.br): fichas de personagens/NPCs e cálculo de manobras do sistema Street Fighter RPG. Todo o conteúdo (código, nomes de campos, textos) é em **português**, exceto nomes de manobras, que ficam em inglês (ex.: "Dragon Punch").

Não há build, bundler, testes nem package.json. É HTML + JavaScript puro (jQuery), servido estaticamente em produção a partir de `https://www.sfrpg.com.br/tools/`.

## Estrutura

- [scripts.js](scripts.js) — renderização da ficha e regras gerais: `AutoGeradorP(npc)` (gera o HTML da ficha), `calcPC(char)` (pontos de criação/XP), `getParameterByName`, `newCaracteristica(nome, valor)`, `CarregarEdicao` etc.
- [manobras.js](manobras.js) — base de dados das manobras (`const manobras = { "Nome": { Tecnica, ModVel, ModDano, ModMov, Chi, FdV, Sistema } }`) e de armas (`const armas`), mais os cálculos derivados: `prepareNpc`, `carregarTabela(npc)` (tabela de manobras com Vel/Dano/Mov finais), `carregarCartas(npc)`, `calculaDano/Velocidade/Movimento`, `getPCManobra(nome)`. Campo `PP` das manobras: Pontos de Poder do post (`[{ "Karatê Shotokan": 4 }, { "Outros": 6 }]`), usados por `calcXP(npc)` em [scripts.js](scripts.js), que o template [v2/_framework.html](v2/_framework.html) chama depois da ficha (sem reatribuir `npc`, que é `const` em algumas fichas) para o XP das manobras: antecedente da ficha listado na manobra tem prioridade, depois o menor custo entre os estilos (o estilo entre parênteses também vale), depois `"Outros"`; sem `"Outros"`, 1 a mais que o custo mais caro. A chave `"Estilos Armados"` vale para os estilos de `estilosArmados` em [scripts.js](scripts.js) (Kenjutsu, Bojutsu, Maculelê; inclua ali os novos). As chaves de estilo têm que ser iguais ao `Estilo` das fichas (título do post do estilo, ex.: "Majestic Crow Kung Fu", "Jeet Kune Dô", "Sanbo", "Thai Kickboxe"): grafia diferente se corrige nos dados, não com tratamento no código. O XP aparece na ficha abaixo dos Pontos de Combate ("XP em Manobras: N (+M em combos)"). Nomes de manobras não têm hífen (espaços: "Double Hit Kick", "Zan Ei", "Two Sided Jumping Kick"), nas chaves e nas fichas; nomes de armas em português mantêm o hífen ("Maça-Estrela").
- [manobras-meta.js](manobras-meta.js) — dados das manobras tirados dos posts (`const manobrasMeta`, mesmas chaves e ordem de `manobras`): `ID` (slug do post), `Oficial`, `Tecnica` (categoria), `PR` (pré-requisitos), `Descricao`, `Sistema`, `Img` (imagem: caminho dentro de `wp-content/uploads/`, ex.: `2009/01/dragon-punch.gif`; a API devolve `ID`, `PR` e `Img` como `Slug`, `PreRequisitos` e `Imagem`, com a URL completa). Não é carregado pelas fichas (por isso os Pontos de Poder ficam no `PP` do `manobras.js`); serve a API [v2/_maneuvers.php](v2/_maneuvers.php), que junta os dois arquivos em JSON (filtros `nome`, `exato`, `tecnica`, `oficial`). Toda manobra adicionada, editada ou excluída em `manobras.js` (ou no post) atualiza também este arquivo (formato na skill `manobra-sfrpg`), exceto sinônimos (nomes alternativos da manobra) e seções extras do post (Houserule, Conflitos, Atenção, "X com outras manobras" etc.), que ficam só no post e nunca entram na `Descricao` nem no `Sistema`.
- [StyleSheet.css](StyleSheet.css) + [sheet-img/](sheet-img/) — visual da ficha (imagens de bolinhas de pontuação, logo). [styles.css](styles.css) é CSS do tema WordPress do site, não da ficha.
- [gerador.html](gerador.html) — formulário do gerador de personagem. [personagem.html](personagem.html) — página antiga de exibição de personagem.
- [v2/](v2/) — fichas de personagens, uma por arquivo:
  - subpastas por franquia: `sf/` (Street Fighter), `ex/` (Street Fighter EX), `ff/` (Final Fight), `kof/`, `mk/` (Mortal Kombat), `tekken/`, `killer/` (Killer Instinct), `breakers/` (Breakers), `darkstalkers/` (Darkstalkers), `dragon/` (Dragon: The Bruce Lee Story), `kungfudo/`, `mma/`, `rpg/` (NPCs originais/de campanhas).
  - `v2/<franquia>/REGRAS.md`: regras específicas da franquia (eras e Saúde, botões, cronologia, crédito, banners de times, tags, slugs), lidas pela skill `personagem-sfrpg` antes de criar ou alterar um personagem daquela pasta. Não são enviados ao servidor.
  - [v2/_framework.html](v2/_framework.html) é o template; [v2/_character.php](v2/_character.php) lê `?name=<pasta>/<arquivo>` (ex.: `sf/ryu`, `kof/terry-bogard`; não há mais fichas na raiz de `v2/`). Links antigos sem pasta (`?name=ryu`) ainda funcionam: o PHP procura em `sf/` e depois nas demais pastas. Novos links sempre levam a pasta e substitui `[NPCHERE]` pelo conteúdo do `.js`.
- Arquivos de apoio (não usados em runtime): `Planilha de Manobras Especiais - Shotokan.csv` (fonte das manobras; convertida para JSON e colada em `manobras.js`), `ajustes tabelas de manobras.txt` (notas de renomeações/custos de manobras), `champs.txt` (regras de balanceamento para criar manobras).

## Rodando localmente

```sh
cd v2 && php -S localhost:8000
# http://localhost:8000/_character.php?name=sf/ryu&age=sfa
# http://localhost:8000/_character.php?name=mk/scorpion&age=mkx
```

Atenção: `_framework.html` carrega `manobras.js`, `scripts.js` e o CSS **da produção** (sfrpg.com.br), não os arquivos locais. Para testar alterações nesses arquivos localmente, aponte temporariamente o template para os arquivos locais (e não commite isso).

Parâmetros de query: `age` (versão/era do personagem), `format=json` (dump do objeto) e `format=cards` (cartas de manobras).

## Formato de uma ficha em `v2/`

Arquivos `.js` (formato atual) definem uma função por versão do personagem e terminam escolhendo uma pelo parâmetro `age`, sempre atribuindo à variável global `npc` e passando por `calcPC`:

```js
function RyuSF2() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Sensei", 5);
    return {
        Nome: "Ryu", Estilo: "Karate Shotokan", Forca: 5, /* ... */
        Antecedentes: antecedentes,
        ManobrasEspeciais: "Dragon Punch, Fireball, Jump",   // separadas por vírgula, nomes iguais às chaves de `manobras`
        Combos: "Jab para Fireball (Dizzy), Short para Short", // "para" entre manobras, "(Dizzy)" quando aplicável
        Chi: 9, ForcaVontade: 9, Saude: 18, /* ... */
    };
}
let npc;
if (getParameterByName('age') === 'sfa') npc = RyuSFZ3();
else npc = RyuSF2();
npc = calcPC(npc);
```

- Campos sem acento (`Forca`, `Manipulacao`, `Raciocinio`...). Opcionais: `NovasTecnicas`, `NovosTalentos`, `NovasPericias`, `NovosConhecimentos` (arrays de `newCaracteristica`) e `Armas` (array de nomes de `armas`).
- **Item de Poder** (post `item-de-poder`; artefatos e equipamentos sem implante, que antes eram simulados com Cibernético): cada item é um antecedente `newCaracteristica("Item de Poder (<nome>)", N)` e as manobras que ele dá ficam em `ItensDePoder: { "<nome>": "Manobra, Manobra" }`. Manobra só do item fica fora de `ManobrasEspeciais`: a tabela a mostra com o maior entre o custo pago por ela no item (menor custo em PP) e a técnica do lutador no lugar do Foco, ou da técnica da manobra, e nunca com o nível total do item (`npcComItem`, em [manobras.js](manobras.js)). Arma com modificadores reforçados (entrada própria em `armas`, como Fuenken) não pode ter manobras, e vice-versa (`erroItemArmaComManobras` mostra o erro na tabela); reforço ou manobra já tornam a arma indestrutível sem custo e ela não conta no PC nem no XP. A manobra do item fica sempre só em `ItensDePoder`, nunca repetida em `ManobrasEspeciais` (a planilha ainda daria +1 de dano a manobra nos dois campos, regra do livro que as fichas do site não usam). No `calcPC`, cada ponto de Item de Poder vale 1 PC. Regras de nível e de post na skill `personagem-sfrpg`.
- Valores comuns de `age`: `sf1`, `sf2` (padrão), `sfa`, `sf4`, `sf5`, `sf6`, `mk2`, `mk3`, `mk4`, `mkx`.
- `sf3` é sinônimo de `sf5` e `sf4` é sinônimo de `sf2`: a ficha com versão SF5 testa `=== 'sf5' || === 'sf3'`, a com versão SF2 explícita testa `=== 'sf2' || === 'sf4'` (sem SF2, uma versão SF4 testa `=== 'sf4' || === 'sf2'`). Nenhum personagem tem versões SF3 e SF5, ou SF2 e SF4, separadas. O PC das versões cresce na ordem dos jogos: SF1/Alpha (`sfa`) < SF2/SF4 < SF5/SF3 < SF6 (exceção: M. Bison é mais forte na Alpha do que em SF2 e SF5, mas a SF6 supera a Alpha).
- Antecedentes "únicos" (Elemental, Híbrido Animal, Tarkatan, Fúria Assassina, Paranormal, Criatura Sobrenatural...) afetam manobras; ver lista em `prepareNpc` em [manobras.js](manobras.js). Criatura Sobrenatural substitui o Foco quando é maior (`focoEfetivo`: alcance, dano e movimento; o Cibernético também, só quando é maior), e no nível 3+ a Criatura Sobrenatural vale como Híbrido Animal no dano das manobras de Híbrido (básicas como Claw, Bite, Horn, Wing Slash, Tongue Slap... e especiais como Tearing Bite), em `prepareNpc`. Básicas grátis: 1 no nível 3 ou 4, 2 no nível 5; as demais custam 1 Ponto de Poder cada no `calcXP` (`isBasicaHibrido`, em [manobras.js](manobras.js), identifica as básicas pelo `Sistema` "Básica de Híbrido Animal"). Quem tem Criatura Sobrenatural 3+ deve ter as básicas que combinam com o corpo na ficha (regra em `v2/darkstalkers/REGRAS.md`).
- Muitas fichas antigas (principalmente em `v2/rpg/` e `v2/mma/`) ainda são `.html` autocontidas. O caminho atual é migrar para `.js` no formato acima (remover o `.html` e criar o `.js` equivalente).

## Convenções e cuidados

- Ao adicionar/alterar manobra, edite o objeto `manobras` em [manobras.js](manobras.js). O nome usado em `ManobrasEspeciais` precisa bater exatamente com a chave; manobra (ou arma) não encontrada ainda vale 1 PC e aparece na tabela sem cálculos, com a mensagem de erro em vermelho na coluna Especial (`erroTabela`), sem interromper a montagem da tabela.
- `Tecnica` com barra lista técnicas alternativas: nas manobras armadas (`"Bastão/Espada/..."`) o dano usa a arma da maior técnica; sem arma, usa a maior técnica que o personagem tiver (ex.: `Bite`, `"Híbrido Animal/Mordida"`, usada também pelos mascotes símios).
- `ModVel`/`ModDano`/`ModMov` podem ser número ou string (`"Um"`, `"Nenhum"`, `"Especial"`, `"0/0/0"` para multi-hit). `ModMov: "+<Técnica>"` (ex.: `"+Foco"`) soma o valor daquela técnica do personagem no movimento final (Esportes + Foco); no PC da manobra vale +2 fixo (o PC da manobra nunca usa atributos ou técnicas da ficha). Já `ModMov: "<Técnica>+N"` (ex.: `"Foco+2"`, Ashura Senku) usa a técnica no lugar de Esportes no movimento final (Foco + 2); no PC da manobra só conta o N. O PC da manobra (`getPCManobra`/`calculaPCManobra`; mede a eficiência em combate, não é custo) vem dos campos (sem `Vantagens`/`Desvantagens`, eles são deduzidos do texto de `Sistema` por regex): modificadores (`ModDano` numérico soma todos os hits, com +2 em cada; sem dano vale -2; `"Especial"` vale +1), hits do `ModDano`, `Alcance` (só quando o `ModDano` é numérico), `Vantagens`/`Desvantagens` (+1/-1 cada; `Ignora Vigor` e `Anula Ataque` valem +2, `Área`, `Aérea` e `Agachamento` valem 0 (`Esquiva de Projétil` vale +1), a desvantagem `Condição Rara` vale -3; nomes repetidos contam uma vez), Chi/FdV (custo total 1 vale -1, 2 vale -3) e, nas manobras "Especial", o campo `PC` (sem ele valem 1). Regras completas na skill `manobra-sfrpg`. Na ficha (`calcPC`), o PC soma, com peso 2 (cada ponto vale 2 PC), atributos (Força, Destreza, Vigor, Percepção, Inteligência, Raciocínio) e técnicas (Elemental ou Cibernético substituem o Foco se forem maiores; Híbrido Animal ou Criatura Sobrenatural, equivalentes no PC, substituem o menor entre Apresamento e Esportes se forem maiores que ele); com peso 1, FdV, Chi e Saúde; +1 por ponto de Item de Poder (as manobras que só o item dá ficam de fora); +1 se tiver Fúria Assassina (na ficha sempre com o tipo: `"Fúria Assassina (SnH)"`, `"(Orochi)"` ou `"(Devil)"`; antecedente único que em dez/2026 juntou Satsui no Hadou, Devil Gene e Sangue de Orochi, hoje só variantes de história; post `furia-assassina`, e `/post/satsui-no-hadou` redireciona para ele; os demais antecedentes não contam), combos ("para", "(Dizzy)", "2x", "3x") e só as 10 manobras de maior PC (incluindo as básicas com a melhor arma do personagem); as demais são ignoradas.
- Antecedentes e manobras sem post próprio, explicados numa seção de outro post (Devil Gene → `furia-assassina#devil-gene`; Espectro → `netherrealm#espectros`; Irmão(s) das Sombras → `netherrealm#irmaos-das-sombras`; manobras básicas de Híbrido Animal (Bite, Claw, Horn, Tail Slash, Fin Slash, Quill Sweep, Tentacle Squeeze) → `hibrido-animal#manobras-basicas`), são mapeados em `secoes`, dentro de `GeraLinkValido` em [scripts.js](scripts.js); a seção de destino precisa de um `id` no post.
- A tabela de manobras da ficha (`carregarTabela`) mostra as básicas e as linhas de armas na ordem fixa e depois as especiais em ordem alfabética; buffs e passivas (não consomem o turno: jogadas com outra carta ou passivas) vão para uma segunda tabela (`#tbBuffs`: Buffs/Passivas, Custo, Efeito), também alfabética. Critério em `isBuffPassiva`: sem modificador numérico de Vel, Dano e Mov, salvo o campo `Buff: true/false` da manobra (ex.: Bull Horn e Flight com `Buff: false`).
- Personagem com arma branca e a manobra Telekinesis ganha na tabela uma linha "<arma> Telekinesis" por arma (`linhasTelekinesisArmas` em [manobras.js](manobras.js); armas de fogo ficam de fora): Velocidade, Movimento e Custo de Telekinesis, Alcance igual a Foco; Dano da arma com modificador +0, com Inteligência no lugar de Força e Raciocínio no lugar de Destreza.
- Regras de balanceamento de manobras novas estão em [champs.txt](champs.txt).
- `manobras.js` e `scripts.js` são UTF-8 **com BOM**; preserve o encoding e os acentos.
- Indentação: tabs em `manobras.js`, 4 espaços em `scripts.js` e nas fichas.
- Após mudar `manobras.js`/`scripts.js`, atualize o cache-buster `?date=AAAAMMDDhhmm` nos `<script>` de [v2/_framework.html](v2/_framework.html) e [gerador.html](gerador.html).
- `v2/wp-config.php` é configuração do WordPress; não leia nem exponha seu conteúdo.
- As pastas `shinbushi/` e `shotokan/` da raiz do servidor são **outros sites, de outras pessoas**: NUNCA altere, apague ou envie nada nelas (nem em limpezas de arquivos).
- Mensagens de commit em português, curtas e descritivas (ex.: "adaptações da Shotokan finalizadas").
