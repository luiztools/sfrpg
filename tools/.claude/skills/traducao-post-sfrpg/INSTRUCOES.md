# Instruções para traduzir pacotes (usadas por agentes ou direto na conversa)

Pasta de trabalho: a informada no pedido. Para CADA pacote `pacotes/pNNNN.txt` da sua faixa, escreva `tr/pNNNN.txt` antes de
ler o próximo (se já existir completo, pule). Leia um pacote inteiro por vez (até ~22 mil caracteres) e grave a saída com uma
única escrita.

Entrada e saída: uma linha por segmento, `id|texto`, com o mesmo id. Linhas com `#` (nome do post) não vão para a saída.

Marcadores, obrigatórios na tradução com os mesmos números (senão o post não é publicado):
- `[rótulo]12` é um link: traduza o rótulo e mantenha `[ ]12`.
- `{3}` é tag HTML, imagem, atalho ou URL: copie. `<b>`, `<strong>`, `<em>`, `<i>`, `<u>` e entidades como `&nbsp;`: mantenha.

Termos (procure em `glossario.txt`, formato `português = inglês`, quando tiver dúvida):
Pré-Requisitos=Prerequisites; Pontos de Poder=Power Points; Sistema=System; Custo=Cost; Velocidade=Speed; Dano=Damage;
Movimento=Move; nenhum=none; Outros=Others; Força de Vontade=Willpower; Absorção=Soak; Manobra de Interrupção=Abort Maneuver;
Carta de Combate=Combat Card; Apresamento=Grab; Apresamento Sustentado=Sustained Hold; Foco=Focus; Esportes=Athletics;
Agachamento=Crouching; Atordoado=Dizzied; Narrador=Narrator; Posto=Rank; Glória=Glory; Honra=Honor; Renome=Renown;
Antecedentes=Backgrounds; Antecedente Único=Unique Background; Fúria Assassina=Killing Intent; Equipe=Stable; Time=Team;
capangas=thugs; hexágono=hex; projeção=throw; Guerreiro Mundial=World Warrior; Lutador de Rua=Street Fighter.
"Aparar" nunca é "Parry" (use Block / Deflecting Punch). Nomes de manobras, pessoas, lugares, times e obras não se traduzem
(obras com título oficial em inglês usam o título em inglês). Termos do jogo seguem os livros oficiais em inglês.

Regras:
- A única fonte é o texto do post. Não copie texto dos livros oficiais, não acrescente nem corte nada. Traduza tudo, inclusive
  seções extras (sinônimos, conflitos, OBS, houserules, créditos) e títulos. O que já está em inglês fica igual.
- **Erros de português** (ortografia, acentuação, concordância, digitação) que encontrar podem ser corrigidos: grave em
  `corr/pNNNN.txt` a linha `id|segmento em português corrigido`, no mesmo formato de marcadores, mudando SÓ o erro. Não mexa
  em estilo, nomes próprios, nomes de manobras, gírias, falas propositalmente erradas, números ou regras. Na dúvida, não corrija.
- Resíduos como "àNone", "aoNone", "àsNone" são "à", "ao", "às" com lixo colado: traduza sem o "None" e registre em `corr/`.
- Só escreva em `tr/` e `corr/`. Não publique, não acesse banco ou FTP, não altere outros arquivos, não crie agentes.
- No fim, confira por script que cada id tem sua linha com os mesmos marcadores. Relatório final de UMA linha.
