#!/usr/bin/env python3
"""Versão em inglês dos posts do sfrpg.com.br (campos _en_title, _en_content e _en_md5).

Rodar a partir de tools/:
  traduzir.py pendentes                      lista posts publicados sem inglês ou com o português alterado depois
  traduzir.py extrair DIR [slug...]          grava os pacotes a traduzir em DIR (sem slugs: todos os pendentes)
  traduzir.py aplicar DIR                    monta os posts com DIR/tr/*.txt e grava no banco os que estão completos
  traduzir.py corrigir DIR                   aplica no post em português as correções de DIR/corr/*.txt (rodar depois de aplicar, e aplicar de novo)
  traduzir.py atualizado slug...             depois de ajustar o inglês à mão, tira o post dos pendentes
  traduzir.py marcar                         registra o português atual dos posts que têm inglês e ainda não têm _en_md5
"""
import collections, difflib, glob, hashlib, html, json, os, re, subprocess, sys

WPSH = '.claude/skills/personagem-sfrpg/scripts/wp.sh'
LIMITE = 20000  # caracteres por pacote

def sql(consulta, dirt):
    arq = os.path.join(dirt, 'consulta.sql')
    open(arq, 'w').write(consulta)
    r = subprocess.run(['bash', '-c', 'source %s; wp_db_open; wp_sql -N --max-allowed-packet=64M < "$1"; rc=$?; wp_db_close; exit $rc' % WPSH, '_', arq],
                       capture_output=True, text=True)
    if r.returncode: sys.exit('ERRO no banco: ' + r.stderr[:500])
    return r.stdout

def hexa(s): return "CONVERT(0x%s USING utf8mb4)" % s.encode().hex() if s else "''"

PUBLICADOS = "p.post_status='publish' AND p.post_type IN ('post','page')"
PENDENTE = ("(NOT EXISTS(SELECT 1 FROM wp_postmeta m WHERE m.post_id=p.ID AND m.meta_key='_en_title') OR NOT EXISTS("
            "SELECT 1 FROM wp_postmeta m WHERE m.post_id=p.ID AND m.meta_key='_en_md5' AND m.meta_value=MD5(CONCAT(p.post_title,'\\n',p.post_content))))")

def baixar(dirt, filtro):
    saida = sql("SELECT p.ID, p.post_name, HEX(p.post_title), HEX(p.post_content), MD5(CONCAT(p.post_title,'\\n',p.post_content)) FROM wp_posts p WHERE %s AND %s ORDER BY p.post_name;" % (PUBLICADOS, filtro), dirt)
    posts = []
    for l in saida.splitlines():
        i, n, t, c, m = l.split('\t')
        posts.append([int(i), n, bytes.fromhex(t).decode(), bytes.fromhex(c).decode(), m])
    return posts

# ---------------- segmentos
BLOCK = r'(<!--.*?-->|<(?:script|style)\b.*?</(?:script|style)>|</?(?:p|h[1-6]|ul|ol|li|table|tbody|thead|tr|td|th|div|blockquote|br|hr|center|iframe|pre|figure|figcaption)\b[^>]*>|\r?\n)'
def split(c): return re.split(BLOCK, c, flags=re.S | re.I)
ATALHO = r'\[/?(?:caption|youtube|embed|gallery|video|audio)\b[^\]]*\]'
def precisa(s):
    nu = re.sub(r'<[^>]+>|%s|&\w+;|https?://\S+' % ATALHO, '', s)
    return bool(re.search(r'[A-Za-zÀ-ú]{2}', nu)) or bool(re.search(r'(title|alt)="[^"]*[ãõçéíáóúâêô]', s))

def protege(s):
    tags = []
    def guarda(m):
        tags.append(m.group(0)); return '{%d}' % (len(tags) - 1)
    def link(m):
        tags.append(m.group(1)); return '[%s]%d' % (m.group(2), len(tags) - 1)
    s = re.sub(r'</a>(?=\d)', '</a> ', s.strip())
    s = re.sub(ATALHO, guarda, s)
    s = re.sub(r'(<a\b[^>]*>)((?:(?!<a\b|</a>).)*?)</a>', link, s, flags=re.S)
    s = re.sub(r'<[^>]*>|https?://[^\s<\[\]{}]+', lambda m: m.group(0) if re.match(r'</?(?:b|i|em|strong|u)>$', m.group(0)) else guarda(m), s)
    return s, tags

def marcas(t): return sorted(re.findall(r'\{\d+\}|\]\d+', t))

def volta(t, tags, gl):
    def titulo(tag):
        def f(m):
            v = html.unescape(m.group(2)).strip()
            return '%s="%s"' % (m.group(1), html.escape(gl.get(v, v), quote=True))
        return re.sub(r'\b(title|alt)="([^"]*)"', f, tag) if tag.startswith('<') else tag
    def link(m): return titulo(tags[int(m.group(2))]) + m.group(1) + '</a>'
    for _ in range(3): t = re.sub(r'\[((?:(?!\]\d)[^\[])*)\](\d+)', link, t)
    return re.sub(r'\{(\d+)\}', lambda m: titulo(tags[int(m.group(1))]), t)

# ---------------- glossário e tradução automática
def glossario():
    src = open('manobras-en.js', encoding='utf-8-sig').read()
    gl = dict((json.loads(a), json.loads(b)) for a, b in re.findall(r'^\t\t("(?:[^"\\]|\\.)*"): ("(?:[^"\\]|\\.)*"),?$', src.split('\n\tsis:')[0], re.M))
    extra = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'glossario.json')
    if os.path.exists(extra): gl.update(json.load(open(extra)))
    return gl

PT = re.compile(r'[ãõçéíáóúâêô]|\b(de|do|da|dos|das|e|o|a|os|as|em|um|uma|com|para|por|no|na|que|se|ou|meu|sua|seu)\b', re.I)
def nome_proprio(x):
    x = x.strip(' *:-–()"\'.,!?')
    return not x or (not PT.search(x) and len(x.split()) <= 5 and all(p[:1].isupper() or not p[:1].isalpha() for p in x.split()))

def automatico(p, gl):
    """segmentos que são só links, nomes próprios e pontuação: traduzidos pelo glossário"""
    labels = re.findall(r'\[((?:(?!\]\d)[^\[])*)\]\d+', p)
    resto = re.sub(r'\[((?:(?!\]\d)[^\[])*)\]\d+|\{\d+\}|</?\w+>|&\w+;', ' | ', p)
    for pedaco in re.split(r'[|,;/•·+]', resto):
        pedaco = pedaco.strip(' *:-–()"\'.!?0123456789\xa0')
        if pedaco and pedaco not in gl and not (nome_proprio(pedaco) and len(pedaco.split()) <= 3 and labels): return None
    for bruto in labels:
        l = re.sub(r'<[^>]+>|[*]', '', bruto).strip()
        if l in gl:
            if gl[l] != l: p = p.replace('[' + bruto + ']', '[' + bruto.replace(l, gl[l]) + ']', 1)
        elif not nome_proprio(l): return None
    for pedaco in set(x.strip(' *:-–()"\'.!?') for x in re.split(r'[,;/]', resto.replace('|', ','))):
        if pedaco in gl and gl[pedaco] != pedaco and len(pedaco) > 3: p = re.sub(r'(?<![\w\[])%s(?![\w\]])' % re.escape(pedaco), gl[pedaco], p)
    return p

def carregar(dirt, nome, padrao):
    a = os.path.join(dirt, nome)
    return json.load(open(a)) if os.path.exists(a) else padrao

def extrair(dirt, slugs):
    os.makedirs(os.path.join(dirt, 'pacotes'), exist_ok=True); os.makedirs(os.path.join(dirt, 'tr'), exist_ok=True)
    if slugs: filtro = "p.post_name IN (%s)" % ','.join(hexa(s) + ' COLLATE utf8mb4_unicode_ci' for s in slugs)
    else: filtro = PENDENTE
    posts = baixar(dirt, filtro)
    gl = glossario()
    tm = carregar(dirt, 'tm.json', {})     # memória: segmento em português -> em inglês (HTML)
    fila = carregar(dirt, 'fila.json', [])  # segmentos já numerados: o número não muda entre extrações
    ids = {s: i for i, s in enumerate(fila)}
    auto = carregar(dirt, 'auto.json', {})
    pacotes = [[]]; tam = 0
    for pid, slug, titulo, conteudo, md5 in posts:
        linhas = []
        for s in [titulo] + split(conteudo)[::2]:
            s = s.strip()
            if not s or s in tm or s in ids: continue
            if not precisa(s): continue
            ids[s] = len(fila); fila.append(s)
            p = protege(s)[0]
            a = (gl.get(s) or (s if nome_proprio(s) else None)) if s == titulo.strip() else automatico(p, gl)
            if a is None: linhas.append('%d|%s' % (ids[s], p))
            else: auto[str(ids[s])] = a
        if linhas: pacotes[-1].append('# %s :: %s' % (slug, titulo))
        for l in linhas:
            if tam + len(l) > LIMITE and tam: pacotes.append(['# %s (continuação)' % slug]); tam = 0
            pacotes[-1].append(l); tam += len(l)
    n = len(glob.glob(os.path.join(dirt, 'pacotes', 'p*.txt')))
    for x in pacotes:
        if not any(not l.startswith('#') for l in x): continue
        n += 1; open(os.path.join(dirt, 'pacotes', 'p%04d.txt' % n), 'w').write('\n'.join(x) + '\n')
    json.dump(posts, open(os.path.join(dirt, 'posts.json'), 'w'), ensure_ascii=False)
    json.dump(fila, open(os.path.join(dirt, 'fila.json'), 'w'), ensure_ascii=False)
    json.dump(auto, open(os.path.join(dirt, 'auto.json'), 'w'), ensure_ascii=False)
    src = '\n'.join(p[3] for p in posts)
    with open(os.path.join(dirt, 'glossario.txt'), 'w') as f:
        for k, v in sorted(gl.items()):
            if k != v and 2 < len(k) < 40 and k[:1].isupper() and k in src: f.write('%s = %s\n' % (k, v))
    total = sum(len(open(a).read()) for a in glob.glob(os.path.join(dirt, 'pacotes', 'p*.txt')))
    print('posts', len(posts), '| pacotes', n, '| caracteres a traduzir', total)

def aplicar(dirt):
    posts = carregar(dirt, 'posts.json', []); fila = carregar(dirt, 'fila.json', []); tm = carregar(dirt, 'tm.json', {})
    gl = glossario(); tr = {int(k): v for k, v in carregar(dirt, 'auto.json', {}).items()}
    for f in sorted(glob.glob(os.path.join(dirt, 'tr', '*.txt'))):
        for l in open(f, errors='replace'):
            m = re.match(r'(\d+)\|(.*)$', l.rstrip('\n'))
            if m: tr[int(m.group(1))] = m.group(2)
    ruins = []
    for i, t in tr.items():
        if i >= len(fila): continue
        p, tags = protege(fila[i])
        if marcas(p) != marcas(t): ruins.append(i); continue
        try: tm[fila[i]] = volta(t, tags, gl)
        except (IndexError, ValueError): ruins.append(i)
    json.dump(tm, open(os.path.join(dirt, 'tm.json'), 'w'), ensure_ascii=False)
    enviados = carregar(dirt, 'enviados.json', {})
    lote = []; novos = {}; faltando = []; feitos = 0; bytes_lote = 0
    def descarrega():
        nonlocal lote, novos, bytes_lote
        if lote:
            sql('START TRANSACTION;\n' + '\n'.join(lote) + '\nCOMMIT;\n', dirt)
            enviados.update(novos); json.dump(enviados, open(os.path.join(dirt, 'enviados.json'), 'w'))
        lote = []; novos = {}; bytes_lote = 0
    for pid, slug, titulo, conteudo, md5 in posts:
        segs = split(conteudo); falta = []
        for k in range(0, len(segs), 2):
            s = segs[k].strip()
            if s and precisa(s):
                if s in tm: segs[k] = segs[k].replace(s, tm[s])
                else: falta.append(s)
        t = titulo.strip()
        if t and precisa(t) and t not in tm: falta.append(t)
        if falta: faltando.append((slug, len(falta))); continue
        feitos += 1
        c = ''.join(segs); te = gl.get(t) or tm.get(t, t)
        d = hashlib.md5((te + c + md5).encode()).hexdigest()
        if enviados.get(str(pid)) == d: continue
        novos[str(pid)] = d
        lote.append("DELETE FROM wp_postmeta WHERE post_id=%d AND meta_key IN ('_en_title','_en_content','_en_md5');" % pid)
        ins = "INSERT INTO wp_postmeta (post_id,meta_key,meta_value) VALUES (%d,'_en_title',%s),(%d,'_en_md5','%s')" % (pid, hexa(html.unescape(te)), pid, md5)
        if c.strip(): ins += ",(%d,'_en_content',%s)" % (pid, hexa(c))
        lote.append(ins + ';')
        bytes_lote += len(ins)
        if bytes_lote > 6_000_000: descarrega()
    descarrega()
    print('posts completos', feitos, '| incompletos', len(faltando), '| segmentos com marcador errado', len(ruins), ruins[:20])
    if faltando and len(faltando) <= 30: print('faltam:', faltando)

def corrigir(dirt):
    """correções de ortografia/gramática no post em português: só mudanças pequenas, e só se o post não mudou desde a extração"""
    posts = carregar(dirt, 'posts.json', []); fila = carregar(dirt, 'fila.json', []); tm = carregar(dirt, 'tm.json', {})
    orig = os.path.join(dirt, 'posts_antes_das_correcoes.json')
    troca = {}; recusadas = []
    for f in sorted(glob.glob(os.path.join(dirt, 'corr', '*.txt'))):
        for l in open(f, errors='replace'):
            m = re.match(r'(\d+)\|(.*)$', l.rstrip('\n'))
            if not m or int(m.group(1)) >= len(fila): continue
            s = fila[int(m.group(1))]; p, tags = protege(s); novo = m.group(2).strip()
            if s not in tm or novo == p or marcas(novo) != marcas(p): continue
            pouco = sum(max(i2 - i1, j2 - j1) for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, p, novo, autojunk=False).get_opcodes() if op != 'equal')
            numeros = lambda x: re.findall(r'\d+', re.sub(r'\{\d+\}|\]\d+', '', x))
            if pouco > max(12, len(p) * 0.08) or numeros(p) != numeros(novo): recusadas.append(m.group(1)); continue
            troca[s] = volta(novo, tags, {})
    antes = carregar(dirt, 'posts_antes_das_correcoes.json', {})
    lote = []; mudou = []; alterados = []
    for post in posts:
        pid, slug, titulo, conteudo, md5 = post
        segs = split(conteudo); achados = []
        for k in range(0, len(segs), 2):
            s = segs[k].strip()
            if s in troca and troca[s] != s:
                segs[k] = segs[k].replace(s, troca[s]); achados.append((slug, s, troca[s]))
        t = troca.get(titulo.strip(), titulo)
        if t != titulo and t != titulo.strip(): achados.append((slug, titulo, t))
        else: t = titulo
        if not achados: continue
        for _, a, b in achados: tm[b] = tm.get(a, tm.get(b))
        c = ''.join(segs)
        antes.setdefault(str(pid), [slug, titulo, conteudo])
        lote.append("UPDATE wp_posts SET post_title=%s, post_content=%s, post_modified=NOW(), post_modified_gmt=UTC_TIMESTAMP() WHERE ID=%d AND MD5(CONCAT(post_title,'\\n',post_content))='%s';" % (hexa(t), hexa(c), pid, md5))
        alterados.append((post, t, c)); mudou += achados
    json.dump(antes, open(orig, 'w'), ensure_ascii=False)
    for i in range(0, len(lote), 100): sql('START TRANSACTION;\n' + '\n'.join(lote[i:i + 100]) + '\nCOMMIT;\n', dirt)
    for post, t, c in alterados:
        post[2], post[3], post[4] = t, c, hashlib.md5((t + '\n' + c).encode()).hexdigest()
    json.dump(posts, open(os.path.join(dirt, 'posts.json'), 'w'), ensure_ascii=False)
    json.dump(tm, open(os.path.join(dirt, 'tm.json'), 'w'), ensure_ascii=False)
    with open(os.path.join(dirt, 'corrigidos.log'), 'a') as f:
        for slug, a, b in mudou: f.write('%s\n  - %s\n  + %s\n' % (slug, a, b))
    print('posts corrigidos', len(alterados), '| trechos', len(mudou), '| correções recusadas por mudarem demais', len(recusadas))

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    tmp = os.environ.get('TMPDIR', '/tmp')
    if cmd == 'pendentes':
        print(sql("SELECT p.ID, p.post_name FROM wp_posts p WHERE %s AND %s ORDER BY p.ID;" % (PUBLICADOS, PENDENTE), tmp).rstrip() or 'nada pendente')
    elif cmd == 'extrair': extrair(sys.argv[2], sys.argv[3:])
    elif cmd == 'aplicar': aplicar(sys.argv[2])
    elif cmd == 'corrigir': corrigir(sys.argv[2])
    elif cmd == 'atualizado':  # o inglês já foi ajustado à mão: regrava o _en_md5 com o português atual
        lista = ','.join("'%s'" % s for s in sys.argv[2:] if re.fullmatch(r'[\w%-]+', s))
        sql("UPDATE wp_postmeta m JOIN wp_posts p ON p.ID=m.post_id SET m.meta_value=MD5(CONCAT(p.post_title,'\\n',p.post_content)) WHERE m.meta_key='_en_md5' AND p.post_name IN (%s);" % lista, tmp)
        print('ok')
    elif cmd == 'marcar':
        sql("INSERT INTO wp_postmeta (post_id,meta_key,meta_value) SELECT p.ID,'_en_md5',MD5(CONCAT(p.post_title,'\\n',p.post_content)) FROM wp_posts p WHERE %s "
            "AND EXISTS(SELECT 1 FROM wp_postmeta m WHERE m.post_id=p.ID AND m.meta_key='_en_title') AND NOT EXISTS(SELECT 1 FROM wp_postmeta m WHERE m.post_id=p.ID AND m.meta_key='_en_md5');" % PUBLICADOS, tmp)
        print('ok')
    else: print(__doc__)
