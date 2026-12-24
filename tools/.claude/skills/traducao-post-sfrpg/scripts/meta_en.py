#!/usr/bin/env python3
"""Gera tools/manobras-meta-en.js (Descrição e Sistema em inglês para a API, ?lang=en-US) a partir dos posts já traduzidos.

Rodar a partir de tools/, depois de traduzir o post de uma manobra nova ou alterada:
  meta_en.py            gera o arquivo e lista os trechos que não achou no post (ficam em português na API)
Trechos que o post não tem iguais (meta escrito à mão) vão em ../manual.json: {"texto em português": "texto em inglês"}.
"""
import difflib, html, json, os, re, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import traduzir as T

def objeto(nome, src):
    """lê as entradas "Nome": { ID, Desc, Sis } do manobras-meta.js"""
    for m in re.finditer(r'^\t"((?:[^"\\]|\\.)*)": \{\n(.*?)^\t\},', src, re.S | re.M):
        campos = {k: json.loads('"%s"' % v) for k, v in re.findall(r'^\t\t(ID|Desc|Sis): "((?:[^"\\]|\\.)*)",', m.group(2), re.M)}
        yield json.loads('"%s"' % m.group(1)), campos

ROTULO = re.compile(r'^\s*(Sistema|System|Descrição|Description)\s*:\s*', re.I)
def linhas(conteudo):
    """parágrafos do post em texto puro, sem o rótulo "Sistema:" """
    conteudo = re.sub(r'<!--.*?-->', '', conteudo, flags=re.S)
    conteudo = re.sub(r'</(p|li|h\d|div|tr)>|<br\s*/?>', '\n', conteudo)
    texto = html.unescape(re.sub(r'\[/?(caption|youtube|embed)[^\]]*\]|<[^>]+>', '', conteudo))
    return [ROTULO.sub('', l.replace('\xa0', ' ')).strip() for l in texto.split('\n') if l.strip()]

def chave(s): return re.sub(r'\W+', '', s).lower()

def main():
    tmp = os.environ.get('TMPDIR', '/tmp')
    meta = list(objeto('manobrasMeta', open('manobras-meta.js', encoding='utf-8-sig').read()))
    slugs = sorted({c['ID'].split('#')[0] for _, c in meta if c.get('ID')})
    saida = T.sql("SELECT p.post_name, HEX(p.post_content), HEX(m.meta_value) FROM wp_posts p JOIN wp_postmeta m ON m.post_id=p.ID AND m.meta_key='_en_content' "
                  "WHERE p.post_status='publish' AND p.post_type='post' AND p.post_name IN (%s);" % ','.join("'%s'" % s for s in slugs if re.fullmatch(r'[\w%-]+', s)), tmp)
    posts = {}
    for l in saida.splitlines():
        n, pt, en = l.split('\t')
        posts[n.lower()] = (linhas(bytes.fromhex(pt).decode()), linhas(bytes.fromhex(en).decode()))
    manual_arq = os.path.join(AQUI, '..', 'manual.json')
    manual = json.load(open(manual_arq)) if os.path.exists(manual_arq) else {}
    res = {}; faltam = {}
    for nome, c in meta:
        pt, en = posts.get((c.get('ID') or '').split('#')[0].lower(), ([], []))
        chaves = [chave(x) for x in pt]
        for campo in ('Desc', 'Sis'):
            texto = c.get(campo, '')
            if not texto: continue
            if texto in manual: res.setdefault(nome, {})[campo] = manual[texto]; continue
            trad = []
            for par in texto.split('\n'):
                if not par.strip(): trad.append(''); continue
                alvo = chave(ROTULO.sub('', par))
                i = chaves.index(alvo) if alvo in chaves else None
                if i is None and chaves:
                    perto = difflib.get_close_matches(alvo, chaves, 1, 0.85)
                    if perto: i = chaves.index(perto[0])
                if i is None or len(pt) != len(en): trad = None; break
                trad.append(en[i])
            if trad is None: faltam.setdefault(texto, []).append('%s.%s' % (nome, campo))
            else: res.setdefault(nome, {})[campo] = '\n'.join(trad)
    j = lambda x: json.dumps(x, ensure_ascii=False)
    with open('manobras-meta-en.js', 'w', encoding='utf-8-sig') as f:
        f.write('// Descrição e Sistema das manobras em inglês, tirados dos posts traduzidos; usado pela API v2/_maneuvers.php (?lang=en-US).\n'
                '// Gerado por .claude/skills/traducao-post-sfrpg/scripts/meta_en.py: não edite à mão. Não é minificado.\n'
                'const manobrasMetaEn = {\n')
        for nome, c in res.items():
            f.write('\t%s: {%s},\n' % (j(nome), ', '.join('"%s": %s' % (k, j(v)) for k, v in c.items())))
        f.write('};\n')
    json.dump(faltam, open(os.path.join(tmp, 'meta_en_faltam.json'), 'w'), ensure_ascii=False, indent=0)
    print('manobras com texto em inglês', len(res), '| trechos sem correspondência', len(faltam), '->', os.path.join(tmp, 'meta_en_faltam.json'))

main()
