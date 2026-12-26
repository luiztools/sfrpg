#!/usr/bin/env python3
"""Gera tools/personagens-meta.js (dados dos personagens para a API v2/api.php, resource=characters).

Uso (a partir de tools/):  source .claude/skills/personagem-sfrpg/scripts/wp.sh; wp_db_open
                           python3 .claude/skills/personagem-sfrpg/scripts/personagens_meta.py "$WP_CNF"; wp_db_close
Fontes: posts com a tag `personagem` (título = nome completo, slug, linha "País:" do corpo, link da planilha
_character.php?name=<pasta>/<arquivo>) e a ficha .js em v2/ (Estilo e Posto da versão padrão, avaliada pelo ficha_meta.js).
Posts sem planilha (grupos, genéricos) não entram: a API só devolve personagens com ficha. Não é minificado.
"""
import html, json, re, subprocess, sys, os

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
