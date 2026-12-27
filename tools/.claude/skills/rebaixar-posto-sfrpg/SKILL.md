---
name: rebaixar-posto-sfrpg
description: Diminui o Posto das fichas de uma franquia (ou de personagens) do sfrpg.com.br, enfraquecendo técnicas, Chi, FdV e Saúde sem perder manobras, respeitando os tetos do novo Posto e revisando Habilidades e Antecedentes pelo lore, com relatório do que mudou em cada personagem. Use quando o usuário pedir para diminuir, baixar, rebaixar ou reduzir o Posto de uma franquia ou de personagens, ou para enfraquecer uma adaptação.
---

# Rebaixar o Posto de uma franquia

Cada versão de cada ficha perde **1 Posto** (outro número, se o usuário pedir). O novo Posto precisa bater com o PC: use as faixas da skill `posto-sfrpg`. Leia também o `REGRAS.md` da pasta.

## Regras

**Antes de tudo** (decisão do usuário em 2026-12-23; detalhes e lista na skill `posto-sfrpg`): capanga é sempre Posto 1, com PC até o do Genin Matador e sem limite de XP, decisão de 2026-12-26 (quem está abaixo não muda), e não precisa cumprir os mínimos de criação (Saúde de 6 a 10). Oficiais dos livros, capangas ou não, **não são alterados sem permissão** na versão SF2 ou na única versão: o `analisar.js` marca essas fichas e o `--conferir` acusa qualquer mudança nelas (`--autorizado` só com a permissão do usuário). Um pedido genérico ("todos os capangas", "a franquia toda") não é permissão para elas.

Tetos do novo Posto P:

- Glória + Honra ≤ 2 × P
- Chi + FdV ≤ 2 × P
- Saúde ≤ 11 + P, no máximo 20 (regra do livro; decisão do usuário em 2026-12-25)
- PC dentro da faixa de P

O que pode mudar para o PC caber na faixa: **técnicas, Chi, FdV e Saúde**. Atributos, manobras, combos e armas não mudam. Cortar técnica, Chi, FdV e Saúde também baixa o XP de combate, e com ele a referência de XP livre (0,46 × XP de combate, seção "XP livre" da `posto-sfrpg`). O `reduzir.js` imprime, por ficha, o XP de combate e o livre antes e depois e, se o livre passar da referência (mais de 25%, mínimo 15 XP), lista os candidatos a reduzir **que o PC ignora**: Sociais, Habilidades, Antecedentes (fora os que entram no PC ou nas manobras) e técnicas de ataque fora das três maiores, cada um com o XP de 1 ponto. Escolha entre eles pelo lore (revisão de Habilidades e Antecedentes, abaixo) até o livre chegar perto da referência; confira os pré-requisitos antes de baixar uma técnica.

- **Nenhuma manobra é perdida:** nenhum pré-requisito (campo `PR`) que a ficha cumpria pode deixar de ser cumprido, e Chi/FdV não ficam abaixo do custo da manobra mais cara. Chi e FdV não ficam abaixo dos iniciais do estilo (`chiFdVEstilos`).
- **Evite diminuir a técnica principal de ataque** (a da arma, num duelista).
- **Reduza o Foco ao mínimo exigido pelas manobras**, mesmo quando não muda o PC. Exceção: estilos Kabaddi e Soul Power, e quem tem antecedente que substitui o Foco (Cibernético, Elemental, Criatura Sobrenatural).
- **Habilidades e Antecedentes:** revise todos pelo lore (época, profissão, fama, mestre, capangas, riqueza). Não contam no PC. Não mexa nos que contam ou afetam manobras (Cibernético, Elemental, Criatura Sobrenatural, Híbrido Animal, Fúria Assassina, Artefato...). Antecedentes vão até 5. Leia os posts dos personagens e não crie nem mude um antecedente que o post explica de outro jeito (ex.: capangas descritos como Aliados não viram Staff).
- **Versões do mesmo personagem** continuam na ordem de Posto e PC (regras 4 a 6 da `posto-sfrpg`).
- Se não der para chegar à faixa só com o que pode mudar, pare na melhor opção e avise; não mexa em atributos sem o usuário autorizar.

## Fluxo

A partir de `tools/`:

1. Levante a situação (tetos, faixa alvo, mínimo de cada técnica, requisitos já descumpridos):
   ```sh
   node .claude/skills/rebaixar-posto-sfrpg/scripts/analisar.js v2/<pasta>
   ```
2. Leia os posts (`https://www.sfrpg.com.br/wp-json/wp/v2/posts?slug=a,b,c&_fields=slug,content`) e edite as fichas, preservando as quebras de linha de cada arquivo.
2b. Para fazer o corte das técnicas, Chi, FdV e Saúde de uma vez, simule e grave com `node .claude/skills/rebaixar-posto-sfrpg/scripts/reduzir.js <Posto alvo> v2/<pasta>/<ficha>.js ... [--max N] [--gravar]`: ele só mexe nesses campos, respeita os mínimos das manobras e do estilo e corta do que menos descaracteriza ao que mais (quem luta com arma pode ficar com Bloqueio 2, já que a manobra Aparar usa a técnica da arma; decisão do usuário em 2026-12-25). Revise o resultado: fichas com muito a cortar ficam estranhas (Chi 3, Bloqueio 1) e pedem alternativas. Para a lógica inversa, veja a skill `elevar-posto-sfrpg`.
3. Confira contra o git (ou outra referência: `--conferir <ref>`; outra queda: `--queda 2`) até não sobrar `!!`:
   ```sh
   node .claude/skills/rebaixar-posto-sfrpg/scripts/analisar.js v2/<pasta> --conferir
   ```
4. Registre no `REGRAS.md` da franquia só o critério e a data da decisão. **`REGRAS.md` não lista Postos de personagens** (decisão do usuário em 2026-12-20), salvo exceção que ele pedir para registrar.
5. **Mostre o resultado antes de publicar qualquer coisa** (FTP, banco do WordPress, cache), mesmo com a autorização geral de publicar: personagem por personagem, as mudanças e o porquê, e o que ficou de fora.
6. Só depois do ok: envie as fichas por FTP (`wp_ftp_put`), corrija os posts que citam Posto ou níveis alterados e mova na página Personagens (ID 12) quem mudou de faixa (passo 5 da `posto-sfrpg`).
