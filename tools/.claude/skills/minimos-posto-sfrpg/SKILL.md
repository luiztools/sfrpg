---
name: minimos-posto-sfrpg
description: Verifica se as fichas de personagem de uma pasta de v2/ (ou fichas avulsas) cumprem o mínimo de um personagem de Posto 1 do sfrpg.com.br — atributos, técnicas, habilidades, antecedentes e Pontos de Poder da criação gastos por inteiro, Chi/FdV iniciais do estilo, Saúde, Honra + Glória, XP e PC dentro da faixa — e se cada personagem tem ao menos uma versão de Posto 1. Use quando o usuário pedir para conferir, auditar ou validar se as fichas de uma franquia/pasta têm os valores mínimos, se a ficha "fecha" como Posto 1, ou se uma franquia tem personagem de Posto 1.
---

# Mínimos de uma ficha de Posto 1 (SF RPG Brasil)

Uma ficha de Posto 1 é a base da criação: todos os pontos de criação gastos e nenhum valor abaixo dos mínimos. Esta skill só **audita** (não grava nada); as correções seguem as regras da skill `personagem-sfrpg` ("Valores mínimos") e do `REGRAS.md` da franquia, que prevalece (ex.: o chefe de uma franquia pode ser Posto 2 de propósito).

## Fluxo

1. Leia `v2/<pasta>/REGRAS.md` (exceções: chefes, capangas, animais, Posto fixo) e rode, a partir de `tools/`:
   ```sh
   node .claude/skills/minimos-posto-sfrpg/scripts/verificar.js v2/<pasta> [v2/<pasta>/<ficha>.js ...] [--so-falhas]
   ```
   Cada versão (`age`) é avaliada com o `calcPC` e o `calcXP` reais (`manobras.js` e `scripts.js` locais).
2. Separe o resultado:
   - **ERRO**: viola regra mínima obrigatória: Posto < 1; Atributos Físicos < 10 e Mentais < 8 (Kabaddi e Soul Power: 8 e 10); Técnicas < 8; Chi ou FdV abaixo do inicial do estilo (`chiFdVEstilos`); Saúde < 9 + Posto; Honra + Glória < 3; XP negativo. Suba até o limite e avise.
   - **AVISO**: criação não gasta por inteiro (atributos 3 + 7/5/3 por grupo mais bônus; Habilidades 9/7/4 pontos para Talentos, Perícias e Conhecimentos em qualquer ordem (7/7/9 nos estilos mentais); Antecedentes 5; Pontos de Poder 7 + bônus de poder), manobra sem dados, estilo fora de `chiFdVEstilos`, PC acima de 162 num Posto 1 com XP maior que zero (XP zero é Posto 1 com certeza), Posto diferente de 1, atributo abaixo de 1, Saúde < 10 (só vale para capanga/animal).
3. Cheque o que o script não sabe: capangas (tag `capanga`) e animais não têm os mínimos; Chi/FdV abaixo do inicial pode ser erro de `Estilo` na ficha; sobra de pontos de criação em NPCs pode ser decisão da franquia (veja o `REGRAS.md`).
**Capanga é sempre Posto 1, com PC até o do Genin Matador e sem limite de XP,** e não segue os mínimos (Saúde de 6 a 10). **Oficiais dos livros não são corrigidos sem permissão** na versão SF2 ou na única versão (lista na skill `posto-sfrpg`; o `verificar.js` os aponta no fim).

4. **Apresente a lista ao usuário antes de gravar** e corrija só o que ele aprovar; depois rode de novo o `verificar.js` e o `posto-sfrpg/scripts/calcular.js` (mudar a ficha muda o PC e pode mexer no Posto). Envio por FTP como em `personagem-sfrpg`.

## Observações

- "Tem ao menos uma ficha de Posto 1" = alguma versão do arquivo com `Posto: 1`; o fim da saída lista quem não tem.
- O script é só leitura. Não substitui o `calcular.js` do `posto-sfrpg` (Posto pelo PC).
