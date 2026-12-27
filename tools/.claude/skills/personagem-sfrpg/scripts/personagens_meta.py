#!/usr/bin/env python3
"""Gera tools/personagens-meta.js (dados dos personagens para a API v2/api.php, resource=characters).

Uso (a partir de tools/):  source .claude/skills/personagem-sfrpg/scripts/wp.sh; wp_db_open
                           python3 .claude/skills/personagem-sfrpg/scripts/personagens_meta.py "$WP_CNF"; wp_db_close
Fontes: posts com a tag `personagem` (título = nome completo, slug, linha "País:" do corpo, link da planilha
_character.php?name=<pasta>/<arquivo>) e a ficha .js em v2/ (Estilo e Posto da versão padrão, avaliada pelo ficha_meta.js).
Posts sem planilha (grupos, genéricos) não entram: a API só devolve personagens com ficha. Não é minificado.
Gera também tools/personagens-filtro-dados.js (filtros da página Personagens): Posto, Divisão e tags de cada post linkado
na página, com o Posto e a Divisão de todas as versões da ficha (padrão, age dos links do post e da própria ficha).
Em arquivos compartilhados por um time o age escolhe o personagem: só contam as versões cujo Nome é o do post.
Em arquivo de um post só, basta uma palavra em comum (Devil Jin, True Ogre).
"""
import html, json, re, subprocess, sys, os, unicodedata

cnf = sys.argv[1]
aqui = os.path.dirname(os.path.abspath(__file__))
sql = ("SELECT p.post_name, HEX(p.post_title), HEX(p.post_content) FROM wp_posts p "
       "JOIN wp_term_relationships r ON r.object_id=p.ID JOIN wp_term_taxonomy tt ON tt.term_taxonomy_id=r.term_taxonomy_id AND tt.taxonomy='post_tag' "
       "JOIN wp_terms t ON t.term_id=tt.term_id AND t.slug='personagem' WHERE p.post_status='publish' AND p.post_type='post' ORDER BY p.post_name")
linhas = subprocess.run(['mysql', f'--defaults-extra-file={cnf}', '-N', '--batch', '-e', sql], capture_output=True, check=True).stdout.decode().splitlines()

posts = []
for l in linhas:
    slug, t, c = l.split('\t')
    titulo = html.unescape(bytes.fromhex(t).decode('utf-8', 'replace')).strip()
    corpo = bytes.fromhex(c).decode('utf-8', 'replace')
    m = re.search(r'<strong>\s*Pa[íi]s[^<]*</strong>\s*:?\s*(.*)', corpo)
    pais = None
    if m:
        pais = html.unescape(re.sub(r'<[^>]+>', '', m.group(1).split('\n')[0])).strip() or None
    f = re.search(r'_character\.php\?name=([A-Za-z0-9_/\-]+)', corpo)
    if not f: continue  # sem planilha = agrupamento de personagens (ou post sem ficha), não entra na API
    posts.append((slug, titulo, pais, f.group(1)))

fichas = sorted({p[3] for p in posts if p[3]})
r = subprocess.run(['node', os.path.join(aqui, 'ficha_meta.js'), 'v2'], input=json.dumps(fichas).encode(), capture_output=True, check=True)
dados = json.loads(r.stdout)

erros = [n for n, d in dados.items() if not d or 'erro' in d]
out = ['// Dados dos personagens para a API v2/api.php (resource=characters): gerado por .claude/skills/personagem-sfrpg/scripts/personagens_meta.py.',
       '// Chave = slug do post; Nome = título do post (nome completo), Pais = linha "País:" do post, Estilo e Posto = versão padrão da ficha (Ficha), Ofc = personagem oficial dos livros (lista das fichas protegidas).', 'const personagensMeta = {']
itens = []
for slug, titulo, pais, ficha in posts:
    d = dados.get(ficha) if ficha else None
    d = d if d and 'erro' not in d else {}
    campos = {'Nome': titulo, 'Pais': pais, 'Estilo': d.get('Estilo'), 'Posto': d.get('Posto'), 'Ofc': bool(d.get('Ofc')), 'Ficha': ficha}
    itens.append('\t%s: { %s }' % (json.dumps(slug), ', '.join('%s: %s' % (k, json.dumps(v, ensure_ascii=False)) for k, v in campos.items())))
out.append(',\n'.join(itens))
out.append('};\n')
with open('personagens-meta.js', 'w', encoding='utf-8-sig') as f:
    f.write('\n'.join(out))
print(len(posts), 'personagens;', len(fichas), 'fichas;', 'sem país:', sum(1 for p in posts if not p[2]), '; fichas com erro:', erros[:10], len(erros))

# Filtros da página Personagens (ID 12): só os posts linkados na tabela.
def consulta(q):
    r = subprocess.run(['mysql', f'--defaults-extra-file={cnf}', '-N', '--batch', '-e', q], capture_output=True, check=True)
    return [l.split('\t') for l in r.stdout.decode().splitlines()]

pagina = bytes.fromhex(consulta("SELECT HEX(post_content) FROM wp_posts WHERE ID=12")[0][0]).decode('utf-8')
# Só os posts das linhas de lutadores (abaixo dos títulos "... (Posto 7 a 9)"); os capangas ficam fora.
listados, na_faixa = set(), False
for linha in re.findall(r'<tr[^>]*>(.*?)</tr>', pagina, re.S):
    if 'colspan="4"' in linha:
        na_faixa = bool(re.search(r'\(Posto \d+', linha))
    elif na_faixa:
        listados.update(re.findall(r'/post/([a-z0-9_\-]+)', linha))

candidatas, titulos = {}, {}
for slug, t, c in consulta("SELECT post_name, HEX(post_title), HEX(post_content) FROM wp_posts WHERE post_status='publish' AND post_type='post'"):
    if slug not in listados: continue
    corpo = bytes.fromhex(c).decode('utf-8', 'replace')
    links = re.findall(r'_character\.php\?name=([A-Za-z0-9_/\-]+)(?:(?:&|&amp;|&#038;)age=([A-Za-z0-9_\-]+))?', corpo)
    if not links: continue
    titulos[slug] = slug + ' ' + html.unescape(bytes.fromhex(t).decode('utf-8'))
    lista = []
    for nome in dict.fromkeys(n for n, _ in links):
        with open(f'v2/{nome}.js', encoding='utf-8-sig') as arq:
            ages = [a for n, a in links if n == nome and a] + re.findall(r"""age\s*===?\s*['"]([A-Za-z0-9_\-]+)['"]""", arq.read())
        lista += [nome] + [f'{nome}?age={a}' for a in dict.fromkeys(ages)]
    candidatas[slug] = lista

def palavras(texto):
    texto = unicodedata.normalize('NFD', texto).encode('ascii', 'ignore').decode().lower()
    return set(re.findall(r'[a-z0-9]+', texto)) - {'e', 'a', 'o', 'de', 'da', 'do', 'the', 'of', 'and'}

r = subprocess.run(['node', os.path.join(aqui, 'ficha_meta.js'), 'v2'], input=json.dumps(sorted({v for l in candidatas.values() for v in l})).encode(), capture_output=True, check=True)
versoes = json.loads(r.stdout)

tags_post, nomes_tags = {}, {}
for slug, tag, nome in consulta("SELECT p.post_name, t.slug, HEX(t.name) FROM wp_posts p JOIN wp_term_relationships r ON r.object_id=p.ID "
        "JOIN wp_term_taxonomy tt ON tt.term_taxonomy_id=r.term_taxonomy_id AND tt.taxonomy='post_tag' JOIN wp_terms t ON t.term_id=tt.term_id "
        "WHERE p.post_status='publish' AND p.post_type='post'"):
    if slug not in candidatas or tag == 'personagem': continue
    tags_post.setdefault(slug, []).append(tag)
    nomes_tags[tag] = html.unescape(bytes.fromhex(nome).decode('utf-8'))

divisoes = {'Estilo Livre': 'Livre'}
itens = {}
sem_nome = []
posts_da_ficha = {}
for slug, lista in candidatas.items():
    for versao in lista:
        posts_da_ficha.setdefault(versao.split('?')[0], set()).add(slug)
for slug, lista in sorted(candidatas.items()):
    todas = []  # (ficha, Nome, Posto, Divisão)
    for versao in lista:
        d = versoes.get(versao) or {}
        if 'Todos' not in d:
            print('filtro, ficha com erro:', versao, d.get('erro'))
            continue
        todas += [(versao.split('?')[0], nome, posto, divisao) for nome, posto, divisao in d['Todos']]
    # No arquivo compartilhado ficam os nomes com mais palavras em comum com o post (o irmão de mesmo sobrenome tem menos);
    # no arquivo de um post só, qualquer palavra em comum indica outra versão do mesmo personagem.
    titulo = palavras(titulos[slug])
    pontos = [len(palavras(v[1]) & titulo) for v in todas]
    melhor = max(pontos, default=0)
    if melhor:
        proprias = [v for v, n in zip(todas, pontos) if n == melhor or (n and len(posts_da_ficha[v[0]]) == 1)]
    else:  # nenhum Nome parecido: vale o da primeira planilha do post
        proprias = [v for v in todas if v[1] == todas[0][1]]
        sem_nome.append(f'{slug}={todas[0][1]}' if todas else slug)
    pares = {(posto, divisoes.get(divisao, divisao)) for _, _, posto, divisao in proprias if posto}
    itens[slug] = [sorted(pares), sorted(tags_post.get(slug, []))]
    fora = sorted({v[1] for v in todas if v not in proprias and v[0] in {p[0] for p in proprias}})
    if fora and palavras(' '.join(fora)) & titulo:
        print('filtro, confira', slug, 'fica:', sorted({v[1] for v in proprias}), 'fora:', fora)
print('filtro, sem Nome parecido com o post:', sem_nome)
with open('personagens-filtro-dados.js', 'w', encoding='utf-8') as f:
    f.write('// Gerado por .claude/skills/personagem-sfrpg/scripts/personagens_meta.py; não edite à mão.\n')
    f.write('// personagens: slug do post => [[[Posto, Divisão] de cada versão], tags]\n')
    f.write('window.sfrpgFiltro = ' + json.dumps({'tags': dict(sorted(nomes_tags.items())), 'personagens': itens}, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('filtro:', len(itens), 'personagens;', len(nomes_tags), 'tags; linkados sem planilha:', sorted(listados - set(candidatas)))
