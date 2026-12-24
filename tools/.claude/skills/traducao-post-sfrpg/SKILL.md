---
name: traducao-post-sfrpg
description: Cria ou atualiza a versão em inglês (?lang=en-US) de posts e páginas do sfrpg.com.br, que o WordPress não traduz sozinho. Use quando o usuário pedir para traduzir um post, disser que cadastrou ou editou posts, quando uma página em inglês aparecer em português, ou para conferir o que está sem tradução. Também ao final de qualquer trabalho que publique ou altere um post.
---

# Tradução de posts para inglês (SF RPG Brasil)

Um post só por conteúdo: o inglês fica nos campos `_en_title` e `_en_content` (caixa "Versão em inglês" no editor) e é exibido com `?lang=en-US` pelo mu-plugin `wordpress/mu-plugins/sfrpg-idioma.php`, que também mantém o parâmetro nos links. `_en_md5` guarda o português que foi traduzido; quando o post muda, ele volta a aparecer como pendente.

Só posts e páginas **publicados**: rascunhos e Lixeira não são traduzidos.

## Fluxo (rodar a partir de `tools/`)

```sh
T=.claude/skills/traducao-post-sfrpg/scripts/traduzir.py
python3 -I $T pendentes                 # publicados sem inglês ou alterados depois da tradução
W=<pasta temporária nova>
python3 -I $T extrair $W                # todos os pendentes; ou: extrair $W slug1 slug2
# traduzir $W/pacotes/*.txt para $W/tr/, seguindo INSTRUCOES.md desta skill
python3 -I $T aplicar $W                # grava no banco os posts completos; pode repetir
python3 -I $T corrigir $W && python3 -I $T aplicar $W   # leva ao português as correções de $W/corr/ (só com autorização do usuário)
```

- Leia o `INSTRUCOES.md` desta skill (formato dos pacotes, marcadores, termos). Poucos pacotes: traduza você mesmo. Muitos (dezenas): agentes em paralelo, cada um com uma faixa de pacotes, só com autorização do usuário; só a conversa principal roda `aplicar`.
- `aplicar` informa posts incompletos e segmentos com marcador errado: corrija em `$W/tr/` e rode de novo.
- Confira uma amostra em `https://www.sfrpg.com.br/post/<slug>?lang=en-US`.
- A memória de tradução (`tm.json`) vale dentro da pasta de trabalho: trechos repetidos são traduzidos uma vez.
- Termos fixos ficam em `glossario.json` (acrescente nomes novos de atributos, estilos e antecedentes) e em `manobras-en.js`.
- Os livros oficiais em inglês servem para conferir nomes e termos; não copie o texto deles para o site (direito autoral).

## Fora dos posts

- Tag nova (nome em português): grave o nome em inglês no campo de termo `_en_name`.
- Categoria nova ou título de widget: lista `sfrpg_termo_en` no mu-plugin.
- `Sis` de manobra, textos de ficha, armas e armaduras: `manobras-en.js` (skill `manobra-sfrpg`).
