#!/usr/bin/env python3
"""Confere e conserta a tabela da página Personagens (ID 12), em português e inglês.

Uso (a partir de tools/, com a conexão aberta pelo wp.sh):
    python3 <este script> "$WP_CNF" <pasta de trabalho> conferir
    python3 <este script> "$WP_CNF" <pasta de trabalho> arrumar [<slug>...] [<slug>=<Nome>...]
Não grava no banco: "arrumar" deixa na pasta pt.html/en.html (como estavam) e pt.novo.html/en.novo.html, para gravar com
wp_post_put e wp_post_en_put.

arrumar, em português: só mexe nos slugs informados (tira repetidos e leva a entrada para a faixa da versão de referência;
quem está uma vez só numa faixa que alguma versão sua sustenta fica onde está, porque a versão exibida é escolha do dono).
"slug=Nome" tira a célula com esse nome (o mesmo personagem repetido com outro nome, ex.: samchay=Samchay).
arrumar, em inglês: sempre segue a distribuição do português pelas faixas; em dupla com as duas células de mesmo nome,
usa os nomes do português.

Versão de referência: entre as planilhas linkadas no post, as do personagem da célula (pelo Nome da ficha); entre elas, a
SF2 se houver, senão a do primeiro link.
"""
import html, json, os, re, subprocess, sys, unicodedata

cnf, pasta, comando, alvos = sys.argv[1], sys.argv[2], sys.argv[3], set(sys.argv[4:])
FICHA_META = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../personagem-sfrpg/scripts/ficha_meta.js')

def consulta(q):
    r = subprocess.run(['mysql', f'--defaults-extra-file={cnf}', '-N', '--batch', '-e', q], capture_output=True, check=True)
    return [l.split('\t') for l in r.stdout.decode().splitlines()]

def sem_acento(t):
    return unicodedata.normalize('NFD', t).encode('ascii', 'ignore').decode().lower()

def palavras(t):
    return set(re.findall(r'[a-z0-9]+', sem_acento(t))) - {'e', 'a', 'o', 'de', 'da', 'do', 'the', 'of', 'and'}

def visivel(celula):
    return html.unescape(re.sub(r'<[^>]+>', '', celula)).replace('\xa0', ' ').strip()

# ---------- página ----------
pt = bytes.fromhex(consulta("SELECT HEX(post_content) FROM wp_posts WHERE ID=12")[0][0]).decode('utf-8')
en = bytes.fromhex(consulta("SELECT HEX(meta_value) FROM wp_postmeta WHERE post_id=12 AND meta_key='_en_content' LIMIT 1")[0][0]).decode('utf-8')

def ler(pagina):
    """Faixas: [de, ate, inicio, fim, entradas, estilo da coluna da direita]; entrada = (slug, nome, célula, célula do estilo)."""
    faixas, atual = [], None
    for m in re.finditer(r'<tr[^>]*>.*?</tr>', pagina, re.S):
        linha = m.group(0)
        if 'colspan="4"' in linha:
            t = re.search(r'\((?:Posto|Rank) (\d+)(?: (?:a|to) (\d+))?\)', linha)
            atual = [int(t[1]), int(t[2] or t[1]), None, None, [[], []], ''] if t else None
            if atual: faixas.append(atual)
        elif 'colspan' in linha:
            atual = None  # grupos e banners: acabaram as linhas de lutadores
        elif atual:
            atual[2] = m.start() if atual[2] is None else atual[2]
            atual[3] = m.end()
            celulas = re.findall(r'<td([^>]*)>(.*?)</td>', linha, re.S)
            for i in range(0, len(celulas), 2):
                slug = re.search(r'/post/([a-z0-9_\-]+)', celulas[i][1])
                if slug: atual[4][i // 2].append((slug[1], visivel(celulas[i][1]), celulas[i], celulas[i + 1]))
                if i == 2 and not atual[5]: atual[5] = celulas[i][0]
    for f in faixas: f[4] = f[4][0] + f[4][1]  # a ordem alfabética desce a esquerda e continua na direita
    return faixas

def monta(entradas, estilo, nl):
    metade, linhas = (len(entradas) + 1) // 2, []
    for i in range(metade):
        tds = []
        for coluna in (0, 1):
            j = i + coluna * metade
            attr = estilo if coluna else ''
            if j < len(entradas):
                _, _, nome, est = entradas[j]
                tds += [f'<td{attr}>{nome[1]}</td>', f'<td{est[0]}>{est[1]}</td>']
            else:
                tds += [f'<td{attr}></td>', '<td></td>']
        linhas.append('<tr>' + nl + nl.join(tds) + nl + '</tr>')
    return nl.join(linhas)

# ---------- Posto de cada entrada ----------
versoes_do_post, demais_versoes = {}, {}
slugs = sorted({e[0] for p in (pt, en) for f in ler(p) for e in f[4]})
lista = ','.join("'%s'" % s for s in slugs)
for slug, c in consulta(f"SELECT post_name, HEX(post_content) FROM wp_posts WHERE post_status='publish' AND post_type='post' AND post_name IN ({lista})"):
    links = re.findall(r'_character\.php\?name=([A-Za-z0-9_/\-]+)(?:(?:&|&amp;|&#038;)age=([A-Za-z0-9_\-]+))?', bytes.fromhex(c).decode('utf-8', 'replace'))
    versoes_do_post[slug] = list(dict.fromkeys(n + ('?age=' + a if a else '') for n, a in links))
    outras = []  # versões que existem na ficha mas não têm link no post
    for nome in dict.fromkeys(n for n, _ in links):
        with open(f'v2/{nome}.js', encoding='utf-8-sig') as arq:
            outras += [nome] + [f'{nome}?age={a}' for a in re.findall(r"""age\s*===?\s*['"]([A-Za-z0-9_\-]+)['"]""", arq.read())]
    demais_versoes[slug] = [v for v in dict.fromkeys(outras) if v not in versoes_do_post[slug]]
todas = sorted({v for d in (versoes_do_post, demais_versoes) for l in d.values() for v in l})
r = subprocess.run(['node', FICHA_META, 'v2'], input=json.dumps(todas).encode(), capture_output=True, check=True)
dados = json.loads(r.stdout)

def do_personagem(versoes, nome):
    """[(versão, dados)] das versões que são do personagem da célula."""
    cands = [(v, c) for v in versoes for c in (dados.get(v) or {}).get('Todos', [])]
    if not cands: return []
    alvo = palavras(nome)
    pontos = [len(palavras(c['Nome']) & alvo) for _, c in cands]
    return [x for x, n in zip(cands, pontos) if n == max(pontos)]

def posto(slug, nome):
    """(Posto, versão) de referência, ou (None, None) se o post não tem planilha."""
    proprias = do_personagem(versoes_do_post.get(slug, []), nome)
    if not proprias: return None, None
    v, c = next((x for x in proprias if x[0].endswith('?age=sf2')), proprias[0])
    return c['Posto'], v

def cabe(slug, nome, faixa):
    """Alguma versão do personagem tem Posto nesta faixa?"""
    versoes = versoes_do_post.get(slug, []) + demais_versoes.get(slug, [])
    return any(c['Posto'] and faixa[0] <= c['Posto'] <= faixa[1] for _, c in do_personagem(versoes, nome))

def problemas(pagina):
    onde = {}
    for f in ler(pagina):
        for e in f[4]: onde.setdefault((e[0], e[1]), []).append((f[0], f[1]))
    rep, fora = [], []
    for (slug, nome), faixas in onde.items():
        p, v = posto(slug, nome)
        if len(faixas) > 1: rep.append(f'{nome} [{slug}] em {faixas}, Posto {p} ({v})')
        if p and not any(cabe(slug, nome, f) for f in faixas): fora.append(f'{nome} [{slug}] em {faixas}, Posto {p} ({v})')
    return set(onde), rep, fora

os.makedirs(pasta, exist_ok=True)
if comando == 'conferir':
    nomes = {}
    for idioma, pagina in (('PT', pt), ('EN', en)):
        chaves, rep, fora = problemas(pagina)
        nomes[idioma] = {s for s, _ in chaves}
        print(f'== {idioma}: {len(chaves)} entradas; repetidos {len(rep)}; sem versão na faixa {len(fora)}')
        for l in rep: print('  repetido:', l)
        for l in fora: print('  sem versão na faixa:', l)
    nomes_do_slug = {}
    for f in ler(pt):
        for e in f[4]: nomes_do_slug.setdefault(e[0], set()).add(e[1])
    print('mesmo post com nomes diferentes (dupla ou repetido?):', {s: sorted(n) for s, n in nomes_do_slug.items() if len(n) > 1})
    print('só no PT:', sorted(nomes['PT'] - nomes['EN']), '| só no EN:', sorted(nomes['EN'] - nomes['PT']))
elif comando == 'arrumar':
    def mover(faixas, entrada, origem, destino, mudadas):
        faixas[origem][4].remove(entrada); mudadas.add(origem)
        if destino is None: return
        lista = faixas[destino][4]
        k = next((n for n, x in enumerate(lista) if sem_acento(x[1]) > sem_acento(entrada[1])), len(lista))
        lista.insert(k, entrada); mudadas.add(destino)

    def grava(idioma, pagina, faixas, mudadas):
        nl = '\r\n' if '\r\n' in pagina else '\n'
        novo = pagina
        for i in sorted(mudadas, reverse=True):  # de trás para a frente, para os índices continuarem valendo
            f = faixas[i]
            novo = novo[:f[2]] + monta(f[4], f[5], nl) + novo[f[3]:]
        for nome, conteudo in ((f'{idioma}.html', pagina), (f'{idioma}.novo.html', novo)):
            with open(os.path.join(pasta, nome), 'w', encoding='utf-8', newline='') as arq: arq.write(conteudo)
        return novo

    faixas, mudadas = ler(pt), set()
    antes = {(e[0], e[1]) for f in faixas for e in f[4]}
    for slug, nome in (a.split('=', 1) for a in alvos if '=' in a):
        for i, f in enumerate(faixas):
            for e in [e for e in f[4] if (e[0], e[1]) == (slug, nome)]:
                mover(faixas, e, i, None, mudadas); antes.discard((slug, nome)); print(f'PT {nome}: removido de {f[0]}-{f[1]}')
    for chave in sorted(k for k in antes if k[0] in alvos):
        achados = [(i, e) for i, f in enumerate(faixas) for e in f[4] if (e[0], e[1]) == chave]
        if len(achados) == 1 and cabe(*chave, faixas[achados[0][0]]): continue
        p, v = posto(*chave)
        certa = next((i for i, f in enumerate(faixas) if p and f[0] <= p <= f[1]), None)
        if certa is None: print('sem Posto, não mexi:', chave); continue
        if len({visivel(e[3][1]) for _, e in achados}) > 1: print('estilos diferentes entre as cópias, confira:', chave)
        fica = next(((i, e) for i, e in achados if i == certa), achados[0])
        for i, e in achados:
            if (i, e) != fica or e is not fica[1]: mover(faixas, e, i, None, mudadas)
        if fica[0] != certa: mover(faixas, fica[1], fica[0], certa, mudadas)
        print(f'PT {chave[1]}: Posto {p} ({v}), fica em {faixas[certa][0]}-{faixas[certa][1]}, cópias removidas {len(achados) - 1}')
    novo_pt = grava('pt', pt, faixas, mudadas)
    assert {(e[0], e[1]) for f in ler(novo_pt) for e in f[4]} == antes, 'a lista de personagens mudou'

    # Inglês: cada entrada vai para a faixa da correspondente em português (mesmo slug; o nome pode ser traduzido).
    ref, faixas, mudadas = {}, ler(en), set()
    for i, f in enumerate(ler(novo_pt)):
        for e in f[4]: ref.setdefault(e[0], []).append((i, e[1]))
    meus = {}
    for i, f in enumerate(faixas):
        for e in f[4]: meus.setdefault(e[0], []).append((i, e))
    for slug, lista in sorted(meus.items()):
        livres = list(lista)
        for destino, nome in ref.get(slug, []):
            if not livres: print('falta no inglês:', slug, nome); continue
            origem, e = max(livres, key=lambda x: (len(palavras(x[1][1]) & palavras(nome)), x[0] == destino))
            livres.remove((origem, e))
            if [x[1][1] for x in lista].count(e[1]) > 1 and e[1] != nome:
                celula = (e[2][0], e[2][1].replace(f'>{e[1]}</a>', f'>{nome}</a>'))
                novo_e = (e[0], nome, celula, e[3])
                faixas[origem][4][faixas[origem][4].index(e)] = novo_e; mudadas.add(origem)
                print(f'EN {e[1]} renomeado para {nome}'); e = novo_e
            if origem != destino: mover(faixas, e, origem, destino, mudadas); print(f'EN {e[1]}: faixa {faixas[origem][0]}-{faixas[origem][1]} -> {faixas[destino][0]}-{faixas[destino][1]}')
        for origem, e in livres:
            if slug in ref: mover(faixas, e, origem, None, mudadas); print(f'EN {e[1]}: cópia removida de {faixas[origem][0]}-{faixas[origem][1]}')
            else: print('só no inglês, não mexi:', slug)
    print('faltam no inglês:', sorted(set(ref) - set(meus)))
    grava('en', en, faixas, mudadas)
else:
    sys.exit(__doc__)
