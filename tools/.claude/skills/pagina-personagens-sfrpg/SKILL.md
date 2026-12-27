---
name: pagina-personagens-sfrpg
description: Atualiza a página Personagens (ID 12, /personagens) do sfrpg.com.br — tabela por faixa de Posto em português e inglês, qual versão da ficha decide a faixa, personagens repetidos ou fora da faixa, inclusão autorizada, bandeiras, banners, filtros (Nome, Posto, Tag, Divisão) e seus metadados, e os dados de personagens da API e do MCP. Use quando o usuário pedir para atualizar, conferir, corrigir ou regenerar a página Personagens, a lista ou os filtros dela, ou o personagens-meta.js, e depois de mudar Posto, Divisão, tags ou fichas de personagens.
---

# Página Personagens

Rode tudo a partir de `tools/`. A conexão: `source .claude/skills/personagem-sfrpg/scripts/wp.sh; wp_db_open` e, no fim, `wp_db_close` (ele apaga o diretório temporário: para reabrir, faça um `source` novo).

## Peças

| O quê | Onde |
|---|---|
| Tabela em português | `post_content` do post 12 |
| Tabela em inglês | meta `_en_content` do post 12 (título `Characters`) |
| Filtros (só DOM) | `personagens-filtro.js` + mu-plugin `wordpress/mu-plugins/sfrpg-personagens-filtro.php` |
| Dados dos filtros | `personagens-filtro-dados.js` (gerado) |
| API `resource=characters` e MCP | `personagens-meta.js` (gerado) |
| Gerador dos dois | `.claude/skills/personagem-sfrpg/scripts/personagens_meta.py` |
| Conferência e conserto da tabela | `scripts/pagina.py` (desta skill) |

## Regras da tabela

- Quatro faixas: Elite (só Posto 10), Poderosos (7 a 9), Medianos (4 a 6) e Iniciantes (1 a 3). Duas colunas preenchidas por coluna (a esquerda com a primeira metade), em ordem alfabética; a última linha pode ficar incompleta.
- Cada lutador aparece **uma vez**, com **uma** versão. Qual versão exibir é **decisão do usuário** e não precisa ser a padrão: não mova quem está numa faixa que alguma versão sua sustenta.
- Versão de referência (para quem entra na tabela ou precisa mudar de lugar): a ficha do link de planilha do post; nos de Street Fighter, a SF2 se houver, senão a mais recente (o primeiro link).
- Duplas e times podem ter uma célula por membro, todas com link para o mesmo post (Julia e Michelle Chang, Ling e Miharu): a célula leva o nome do membro e o Posto é o da ficha dele.
- **Só acrescente** personagem com autorização do usuário. Ao incluir: célula do nome, célula do estilo com a bandeira do país (mesmo `<img>` das outras), nas duas línguas.
- Banners de franquia no fim da tabela só para franquias **sem** personagens listados nela. Banners e grupos (capangas) ocupam duas colunas (`colspan="2"`); é por isso que o script e os filtros os distinguem dos lutadores, então mantenha assim.
- Toda mudança em português vale também para o inglês.

## Fluxo

1. **Conferir:** `python3 .claude/skills/pagina-personagens-sfrpg/scripts/pagina.py "$WP_CNF" <scratch> conferir`. Lista repetidos, quem está numa faixa que nenhuma versão sustenta, o mesmo post com nomes diferentes (dupla legítima ou repetido com outro nome) e diferenças entre PT e EN.
2. **Consertar:** `... arrumar [<slug>...] [<slug>=<Nome>...]`. Em português mexe só nos slugs informados (`slug=Nome` tira uma célula repetida com outro nome); em inglês sempre segue o português. Sem argumentos, apenas sincroniza o inglês. Mover quem está fora da faixa sem ser repetido exige que o usuário peça: mostre a lista antes.
3. **Gravar:** `wp_post_put 12 <scratch>/pt.html <scratch>/pt.novo.html && wp_post_en_put 12 Characters <scratch>/en.novo.html`.
4. **Regenerar os dados** (sempre que mudar a tabela, Posto, Divisão, tags, fichas ou posts de personagem): `python3 .claude/skills/personagem-sfrpg/scripts/personagens_meta.py "$WP_CNF"`, depois `wp_ftp_put personagens-meta.js public/tools/personagens-meta.js` e `wp_ftp_put personagens-filtro-dados.js public/tools/personagens-filtro-dados.js`.
5. `wp_cache_purge /personagens` e confira a página.

## Metadados (o que o gerador faz)

- **API:** uma entrada por post com a tag `personagem` e planilha; Posto e Estilo da versão padrão daquele personagem.
- **Filtros:** um item por post das linhas de lutadores, com **todos** os pares [Posto, Divisão] de todas as versões (o filtro exige os dois na mesma versão) e as tags do post. A página avisa que, por causa das versões, alguém pode aparecer numa faixa "errada".
- **Arquivos de time:** o `age` escolhe o personagem, não a versão. Só contam as versões cujo `Nome` é o do post; em arquivo de um post só, qualquer palavra em comum é outra versão (Devil Jin, True Ogre). Alter ego com nome sem nada em comum (Eddie, Kage, Unknown) não conta.

## Fichas no servidor

A página e a API mostram os valores **locais**: envie por FTP as fichas alteradas. Para achar o que difere, compare a listagem FTP (`MLSD`, tamanho e data) com os arquivos de `v2/` e envie numa única execução do `curl`. **Não baixe as fichas em massa por HTTP**: o servidor bloqueia o IP.
