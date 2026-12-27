# REGRAS gerais (todas as franquias)

Regras que valem para qualquer pasta de `v2/`. As específicas de cada franquia ficam no `REGRAS.md` da pasta, que prevalece onde for mais específico.

## Abreviações de estilo em tabelas de personagens

Em tabelas de personagens que citem o estilo (tabelas de bustos nos posts, listas, etc.), use estas abreviações no lugar do nome completo:

| Estilo | Abreviação |
|---|---|
| Tae Kwon Do | TKD |
| Jeet Kune Do (Jeet Kune Dô) | JKD |
| Medieval Europeu | HEMA |
| Luta-Livre Nativo Americana | LLNA |
| Majestic Crow Kung Fu | MCKF |
| Thai Kickboxe | Muay Thai |
| Karatê Shotokan | Shotokan |

Vale só para tabelas; o `Estilo` da ficha `.js` e o texto corrido dos posts continuam com o nome completo (título do post do estilo).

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

- Campos sem acento (`Forca`, `Manipulacao`, `Raciocinio`...). Opcionais: `NovasTecnicas`, `NovosTalentos`, `NovasPericias`, `NovosConhecimentos` (arrays de `newCaracteristica`) e `Armas` (array de nomes de `armas`, inclusive escudos, e de `armaduras`).
- **Armaduras e escudos** (post `armaduras-e-escudos`): escudos ficam em `armas` (`Escudo: true`), armaduras em `armaduras` ([manobras.js](../manobras.js)), e os dois vão no `Armas` da ficha. O escudo só faz "Escudo Strike" e "Escudo Aparar" (`MANOBRAS_ESCUDO`; nos combos, "Escudo Strike", "Escudo Jumping Strike"). Penalidades de Vel/Mov se somam e valem em todas as manobras (em vermelho na tabela); regras nos comentários de `armaduras`.
- **Artefato** (post `artefato`; artefatos e equipamentos sem implante, que antes eram simulados com Cibernético): cada item é um antecedente `newCaracteristica("Artefato (<nome>)", N)` e as manobras que ele dá ficam em `Artefatos: { "<nome>": "Manobra, Manobra" }`. Manobra só do item fica fora de `ManobrasEspeciais`: a tabela a mostra com o maior entre o custo pago por ela no item (menor custo em PP) e a técnica do lutador no lugar do Foco, ou da técnica da manobra, e nunca com o nível total do item (`npcComArtefato`, em [manobras.js](../manobras.js)). Um artefato pode combinar modificadores reforçados (entrada própria em `armas`, como Fuenken) com manobras; a arma só é indestrutível com a vantagem Indestrutível (1 ponto) ou Elemental 2+. Manobra só do item não conta no PC nem no XP. A manobra do item fica sempre só em `Artefatos`, nunca repetida em `ManobrasEspeciais` (a planilha ainda daria +1 de dano a manobra nos dois campos, regra do livro que as fichas do site não usam). No `calcPC`, cada ponto de Artefato vale 1 PC. Regras de nível e de post na skill `personagem-sfrpg`.
- **Especializações de Wrestling** (post `luta-livre`, "Especializações de Luta-Livre"): `Estilo: "Wrestling (Lucha Libre)"`, `"Wrestling (Yagli Gures)"`, `"Wrestling (Glimae)"`. Os posts e as tags próprios desses estilos foram excluídos (dez/2026) e os Pontos de Poder deles saíram de `manobras.js`, exceto `"Lucha Libre": 3` no Light Feet (regra do post). Na ficha, `GeraLinkEstilo` liga "Wrestling" a `/post/wrestling` e a especialização a `/post/luta-livre#<slug>` (âncoras `lucha-libre`, `yagli-gures`, `glimae` no post); nos posts, as tabelas de bustos e os links também apontam para a âncora. O Glimae tem Chi 2 / FdV 5 iniciais (chave `"Wrestling (Glimae)"` em `chiFdVEstilos`) e Elemental (Gelo) 1 grátis, dado na ficha só a quem tem manobras de gelo.
- Valores comuns de `age`: `sf1`, `sf2` (padrão), `sfa`, `sf4`, `sf5`, `sf6`, `mk2`, `mk3`, `mk4`, `mkx`.
- `sf3` é sinônimo de `sf5` e `sf4` é sinônimo de `sf2`: a ficha com versão SF5 testa `=== 'sf5' || === 'sf3'`, a com versão SF2 explícita testa `=== 'sf2' || === 'sf4'` (sem SF2, uma versão SF4 testa `=== 'sf4' || === 'sf2'`). Nenhum personagem tem versões SF3 e SF5, ou SF2 e SF4, separadas. O PC das versões cresce na ordem dos jogos: SF1/Alpha (`sfa`) < SF2/SF4 < SF5/SF3 < SF6 (exceção: M. Bison é mais forte na Alpha do que em SF2 e SF5, mas a SF6 supera a Alpha).
- Antecedentes "únicos" (Elemental, Híbrido Animal, Tarkatan, Fúria Assassina, Paranormal, Criatura Sobrenatural...) afetam manobras; ver lista em `prepareNpc` em [manobras.js](../manobras.js). Criatura Sobrenatural substitui o Foco quando é maior (`focoEfetivo`: alcance, dano e movimento; o Cibernético também, só quando é maior), e no nível 3+ a Criatura Sobrenatural vale como Híbrido Animal no dano das manobras de Híbrido (básicas como Claw, Bite, Horn, Wing Slash, Tongue Slap... e especiais como Tearing Bite), em `prepareNpc`. Básicas grátis: 1 no nível 3 ou 4, 2 no nível 5; as demais custam 1 Ponto de Poder cada no `calcXP` (`isBasicaHibrido`, em [manobras.js](../manobras.js), identifica as básicas pelo `Sis` "Básica de Híbrido Animal"). Quem tem Criatura Sobrenatural 3+ deve ter as básicas que combinam com o corpo na ficha (regra em `v2/darkstalkers/REGRAS.md`).
- Muitas fichas antigas (principalmente em `v2/rpg/` e `v2/mma/`) ainda são `.html` autocontidas. O caminho atual é migrar para `.js` no formato acima (remover o `.html` e criar o `.js` equivalente).

## Capangas

Capangas (tag `capanga`) são sempre **Posto 1** e não seguem as regras de criação de personagem: podem ficar abaixo dos mínimos, com Saúde de 6 a 10. O teto de PC é o do **Genin Matador**, o capanga oficial mais forte do jogo; **não há limite de XP** (decisão do usuário em 2026-12-26): quem passar do PC pode ser rebaixado até o teto, e quem estiver abaixo está na faixa. As patentes ninja acima do Genin (Chunin e Jonin) ficam fora do teto, e o Chunin fica entre o Genin e o Jonin do mesmo arquivo (decisões do usuário em 2026-12-23).

## Oficiais dos livros

**Não altere sem permissão do usuário** a ficha de personagem oficial dos livros, capanga ou não, na versão SF2 ou na única versão que ele tiver (arquivos de grupo contam como vários personagens). Lista na skill `posto-sfrpg` (`scripts/protegidas.js`).

## Escolha de manobras na ficha

- **Rasteira de lutador armado** (decisão do usuário em dez/2026): personagem com arma branca usa `Foot Sweep` (aceita Espada, Bastão, Lança, Machado, Mangual e Chicote), nunca `Fist Sweep`, que é só de Soco; quem luta só com Faca, Garra, Leque ou arma de soco (Cestus) continua com o Fist Sweep se o tiver.
