#!/usr/bin/env python3
"""Gera tools/personagens-meta.js (API v2/api.php, resource=characters) e tools/personagens-filtro-dados.js (filtros da
página Personagens).

Uso (a partir de tools/):  source .claude/skills/personagem-sfrpg/scripts/wp.sh; wp_db_open
                           python3 .claude/skills/personagem-sfrpg/scripts/personagens_meta.py "$WP_CNF"; wp_db_close
Fontes: posts com a tag `personagem` e os linkados na página Personagens (título = nome completo, slug, linha "País:" do
corpo, links da planilha _character.php?name=<pasta>/<arquivo>[&age=]) e as fichas .js de v2/ (avaliadas pelo ficha_meta.js).
Posts sem planilha (grupos, genéricos) não entram. Nenhum dos dois arquivos é minificado.

Qual personagem da ficha é o do post: em arquivo compartilhado por um time o age escolhe o personagem, então só contam as
versões cujo Nome tem mais palavras em comum com o post; em arquivo de um post só, basta uma palavra em comum (Devil Jin,
True Ogre). A API usa a versão padrão do personagem; os filtros da página, o Posto e a Divisão de todas as versões.
"""
import html, json, re, subprocess, sys, os, unicodedata

cnf = sys.argv[1]
aqui = os.path.dirname(os.path.abspath(__file__))

def consulta(q):
    r = subprocess.run(['mysql', f'--defaults-extra-file={cnf}', '-N', '--batch', '-e', q], capture_output=True, check=True)
    return [l.split('\t') for l in r.stdout.decode().splitlines()]

def texto(hexa):
    return bytes.fromhex(hexa).decode('utf-8', 'replace')

def palavras(t):
    t = unicodedata.normalize('NFD', t).encode('ascii', 'ignore').decode().lower()
    return set(re.findall(r'[a-z0-9]+', t)) - {'e', 'a', 'o', 'de', 'da', 'do', 'the', 'of', 'and'}

# Posts com a tag personagem (API) e os das linhas de lutadores da página (filtros; os capangas ficam fora).
com_tag = {l[0] for l in consulta("SELECT p.post_name FROM wp_posts p JOIN wp_term_relationships r ON r.object_id=p.ID "
    "JOIN wp_term_taxonomy tt ON tt.term_taxonomy_id=r.term_taxonomy_id AND tt.taxonomy='post_tag' "
    "JOIN wp_terms t ON t.term_id=tt.term_id AND t.slug='personagem' WHERE p.post_status='publish' AND p.post_type='post'")}
listados, na_faixa = set(), False
for linha in re.findall(r'<tr[^>]*>(.*?)</tr>', texto(consulta("SELECT HEX(post_content) FROM wp_posts WHERE ID=12")[0][0]), re.S):
    if 'colspan="4"' in linha:
        na_faixa = bool(re.search(r'\(Posto \d+', linha))
    elif na_faixa and 'colspan' not in linha:  # grupos e banners ocupam duas colunas cada
        listados.update(re.findall(r'/post/([a-z0-9_\-]+)', linha))

posts = {}
for slug, t, c in consulta("SELECT post_name, HEX(post_title), HEX(post_content) FROM wp_posts WHERE post_status='publish' AND post_type='post' ORDER BY post_name"):
    if slug not in com_tag and slug not in listados: continue
    corpo = texto(c)
    links = re.findall(r'_character\.php\?name=([A-Za-z0-9_/\-]+)(?:(?:&|&amp;|&#038;)age=([A-Za-z0-9_\-]+))?', corpo)
    if not links: continue  # sem planilha
    titulo = html.unescape(texto(t)).strip()
    m = re.search(r'<strong>\s*Pa[íi]s[^<]*</strong>\s*:?\s*(.*)', corpo)
    pais = html.unescape(re.sub(r'<[^>]+>', '', m.group(1).split('\n')[0])).strip() or None if m else None
    versoes = []  # a padrão de cada ficha vem antes das versões por age
    for nome in dict.fromkeys(n for n, _ in links):
        with open(f'v2/{nome}.js', encoding='utf-8-sig') as arq:
            ages = [a for n, a in links if n == nome and a] + re.findall(r"""age\s*===?\s*['"]([A-Za-z0-9_\-]+)['"]""", arq.read())
        versoes += [nome] + [f'{nome}?age={a}' for a in dict.fromkeys(ages)]
    posts[slug] = {'titulo': titulo, 'pais': pais, 'versoes': versoes}

fichas = sorted({v for p in posts.values() for v in p['versoes']})
r = subprocess.run(['node', os.path.join(aqui, 'ficha_meta.js'), 'v2'], input=json.dumps(fichas).encode(), capture_output=True, check=True)
dados = json.loads(r.stdout)

posts_da_ficha = {}
for slug, p in posts.items():
    for v in p['versoes']:
        posts_da_ficha.setdefault(v.split('?')[0], set()).add(slug)

sem_nome = []
for slug, p in posts.items():
    todas = []  # (versão, dados de um personagem da versão)
    for v in p['versoes']:
        d = dados.get(v) or {}
        if 'Todos' not in d:
            print('ficha com erro:', v, d.get('erro'))
            continue
        todas += [(v, c) for c in d['Todos']]
    titulo = palavras(slug + ' ' + p['titulo'])
    pontos = [len(palavras(c['Nome']) & titulo) for _, c in todas]
    melhor = max(pontos, default=0)
    if melhor:
        p['proprias'] = [x for x, n in zip(todas, pontos) if n == melhor or (n and len(posts_da_ficha[x[0].split('?')[0]]) == 1)]
    else:  # nenhum Nome parecido: vale o da primeira planilha do post
        primeira = p['versoes'][0].split('?')[0] + ''.join('?age=' + v.split('?age=')[1] for v in p['versoes'][1:2] if '?age=' in v)
        nome = next((c['Nome'] for v, c in todas if v == primeira), todas[0][1]['Nome'] if todas else None)
        p['proprias'] = [x for x in todas if x[1]['Nome'] == nome]
        sem_nome.append(f'{slug}={nome}')

def grava(arquivo, linhas, encoding='utf-8'):
    with open(arquivo, 'w', encoding=encoding) as f:
        f.write('\n'.join(linhas) + '\n')

# API: a versão padrão do personagem (a primeira das próprias).
itens = []
for slug, p in posts.items():
    if slug not in com_tag: continue
    versao, c = p['proprias'][0] if p['proprias'] else (p['versoes'][0], {})
    campos = {'Nome': p['titulo'], 'Pais': p['pais'], 'Estilo': c.get('Estilo'), 'Posto': c.get('Posto'), 'Ofc': bool((dados.get(versao) or {}).get('Ofc')), 'Ficha': versao}
    itens.append('\t%s: { %s }' % (json.dumps(slug), ', '.join('%s: %s' % (k, json.dumps(v, ensure_ascii=False)) for k, v in campos.items())))
grava('personagens-meta.js', [
    '// Dados dos personagens para a API v2/api.php (resource=characters): gerado por .claude/skills/personagem-sfrpg/scripts/personagens_meta.py.',
    '// Chave = slug do post; Nome = título do post (nome completo), Pais = linha "País:" do post, Estilo e Posto = versão padrão do personagem (Ficha), Ofc = personagem oficial dos livros (lista das fichas protegidas).',
    'const personagensMeta = {', ',\n'.join(itens), '};'], 'utf-8-sig')

# Filtros da página Personagens.
tags_post, nomes_tags = {}, {}
for slug, tag, nome in consulta("SELECT p.post_name, t.slug, HEX(t.name) FROM wp_posts p JOIN wp_term_relationships r ON r.object_id=p.ID "
        "JOIN wp_term_taxonomy tt ON tt.term_taxonomy_id=r.term_taxonomy_id AND tt.taxonomy='post_tag' JOIN wp_terms t ON t.term_id=tt.term_id "
        "WHERE p.post_status='publish' AND p.post_type='post'"):
    if slug not in listados or slug not in posts or tag == 'personagem': continue
    tags_post.setdefault(slug, []).append(tag)
    nomes_tags[tag] = html.unescape(texto(nome))
divisoes = {'Estilo Livre': 'Livre'}
filtro = {}
for slug in sorted(listados & set(posts)):
    pares = {(c['Posto'], divisoes.get(c['Divisao'], c['Divisao'])) for _, c in posts[slug]['proprias'] if c['Posto']}
    filtro[slug] = [sorted(pares), sorted(tags_post.get(slug, []))]
grava('personagens-filtro-dados.js', [
    '// Gerado por .claude/skills/personagem-sfrpg/scripts/personagens_meta.py; não edite à mão.',
    '// personagens: slug do post => [[[Posto, Divisão] de cada versão], tags]',
    'window.sfrpgFiltro = ' + json.dumps({'tags': dict(sorted(nomes_tags.items())), 'personagens': filtro}, ensure_ascii=False, separators=(',', ':')) + ';'])

print('API:', len(itens), 'personagens;', len(fichas), 'versões; sem país:', sum(1 for s, p in posts.items() if s in com_tag and not p['pais']))
print('filtro:', len(filtro), 'personagens;', len(nomes_tags), 'tags')
print('sem Nome parecido com o post:', sem_nome)
print('listados sem planilha:', sorted(listados - set(posts)))
