---
name: elevar-posto-sfrpg
description: Fortalece fichas de personagem do sfrpg.com.br até o PC chegar ao piso da faixa do Posto (ex.: herói de Posto 10 com PC abaixo de 349), aumentando técnicas, Chi, FdV e Saúde dentro dos tetos e, se pedido, acrescentando o combo "Bloqueio para <manobra de maior PC>". É a lógica inversa da skill rebaixar-posto-sfrpg. Use quando o usuário pedir para aumentar, subir ou fortalecer personagens para caberem no Posto, ou quando um Posto estiver acima do que o PC da ficha sustenta.
---

# Elevar o PC de uma ficha até o piso do Posto

Inverso da skill `rebaixar-posto-sfrpg` (que enfraquece até o teto da faixa): aqui a ficha é fortalecida só até o **piso** da faixa do Posto (faixas na skill `posto-sfrpg`; Posto 10 = 349 ou mais). Heróis de Posto 10 ficam no piso, sem passar muito dele (decisão do usuário em 2026-12-25). Regras de proteção (oficiais dos livros, capangas) são as da `posto-sfrpg`: não altere sem permissão.

## O que pode mudar

Técnicas, Chi, FdV e Saúde, dentro dos tetos do Posto P: Chi + FdV ≤ 2 × P (cada um até 10), Saúde ≤ 11 + P (até 20), técnicas até 5, Glória + Honra ≤ 2 × P. Subir técnicas, Chi, FdV e Saúde aumenta o XP de combate e a referência de XP livre (0,46 × XP de combate, seção "XP livre" da `posto-sfrpg`). O `elevar.js` imprime o XP de combate e o livre antes e depois e, se o livre ficar abaixo da referência (mais de 25%, mínimo 15 XP), lista o que o PC ignora e pode subir (Sociais, Habilidades, Antecedentes que não entram no PC e técnicas fora das três maiores de ataque), com o XP de 1 ponto: escolha pelo lore, sem mexer no que conta para o PC. **Não mudam** atributos, manobras, armas e antecedentes. O combo é a única adição de texto, e só com `--combo`.

Ordem dos aumentos (inversa dos cortes do rebaixar): técnica principal até 5, outras técnicas até 4, Chi/FdV até 5, Saúde, Chi/FdV até o teto, técnicas até 5 e, por último, o Foco (que se mantém no mínimo exigido pelas manobras). Cada passo escolhe o aumento que chega ao piso sem passar dele.

## Combo "Bloqueio para <manobra>"

Com `--combo`: se faltam até 2 PC, o combo fecha a conta antes de mexer em qualquer número; senão entra no fim. O alvo é a manobra do personagem de maior PC que causa dano (o `getPCManobra` decide). Vale +1 PC, e +2 com `(Dizzy)`, que o script acrescenta se um ponto só não bastar. Exige Bloqueio ≥ 1 na ficha.

## Fluxo

A partir de `tools/`:

1. Simule: `node .claude/skills/elevar-posto-sfrpg/scripts/elevar.js <Posto> v2/<pasta>/<ficha>.js ... [--combo] [--min N]` (`--min N` troca o piso).
2. Confira o relatório (técnicas, Chi, FdV, Saúde, combo) e grave com `--gravar` (preserva as quebras de linha; só altera os campos listados).
3. Se o PC ficar **acima** do piso (a ficha já estava forte demais), use `.claude/skills/rebaixar-posto-sfrpg/scripts/reduzir.js <Posto> ... --max <piso>`; o par `reduzir` + `elevar --combo` deixa o PC exatamente no piso.
4. Confira com `node .claude/skills/posto-sfrpg/scripts/calcular.js v2/<pasta> --diff`. Antes de publicar (FTP, banco, página Personagens), mostre o resultado ao usuário.
