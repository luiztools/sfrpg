// Filtros da página Personagens (ID 12): Nome, Posto, Tag e Divisão, só manipulando o DOM.
// Carregado pelo mu-plugin wordpress/mu-plugins/sfrpg-personagens-filtro.php, depois de personagens-filtro-dados.js
// (gerado por .claude/skills/personagem-sfrpg/scripts/personagens_meta.py).
(function () {
    var dados = window.sfrpgFiltro;
    var tabela = document.querySelector('.entry-content table');
    if (!dados || !tabela) return;

    var en = /[?&]lang=en/i.test(location.search);
    var T = en
        ? { titulo: 'Find characters:', nome: 'Name', posto: 'Rank', tag: 'Tag', divisao: 'Division', todos: 'All', todas: 'All', livre: 'Freestyle', duelistas: 'Duelists', tradicional: 'Traditional', limpar: 'Clear', um: ' character found', varios: ' characters found', versoes: 'Some characters have different versions, so they may appear in the "wrong" ranking below.' }
        : { titulo: 'Encontre personagens:', nome: 'Nome', posto: 'Posto', tag: 'Tag', divisao: 'Divisão', todos: 'Todos', todas: 'Todas', livre: 'Livre', duelistas: 'Duelistas', tradicional: 'Tradicional', limpar: 'Limpar', um: ' personagem encontrado', varios: ' personagens encontrados', versoes: 'Alguns personagens possuem diferentes versões e por isso podem aparecer "errados" na classificação abaixo.' };

    // "Híbrido Animal" -> "hibrido-animal", no formato dos slugs de tag do WordPress
    function sanitizar(texto) {
        return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    }

    // Nome: expressão regular sem acentos nem maiúsculas ("^ry", "lee$", "ken|ryu"); se for inválida, vale como texto.
    function padraoDoNome(texto) {
        var t = texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
        if (!t) return null;
        try { return new RegExp(t); }
        catch (e) { return new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); }
    }

    function nomeDaCelula(celula) {
        return celula.textContent.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
    }

    function slugDoLink(celula) {
        var a = celula.querySelector('a[href*="/post/"]');
        var m = a && a.getAttribute('href').match(/\/post\/([^\/?#]+)/);
        return m ? m[1] : null;
    }

    // Seção = linha de título (uma célula na largura toda) e as linhas até o próximo título.
    var secoes = [], secao = null, estiloDireita = '';
    Array.prototype.forEach.call(tabela.rows, function (linha) {
        var c = linha.cells;
        if (c.length === 1 && c[0].colSpan === 4) {
            secoes.push(secao = { titulo: linha, linhas: [], outras: [], esquerda: [], direita: [], geradas: [] });
        } else if (secao && (c.length === 4 || c.length === 2) && c[0].colSpan === 1) {
            // a última linha de uma seção pode ter só o par da esquerda
            secao.linhas.push(linha);
            if (slugDoLink(c[0])) secao.esquerda.push({ slug: slugDoLink(c[0]), nome: c[0], estilo: c[1] });
            if (c[2] && slugDoLink(c[2])) {
                secao.direita.push({ slug: slugDoLink(c[2]), nome: c[2], estilo: c[3] });
                estiloDireita = estiloDireita || c[2].getAttribute('style') || '';
            }
        } else if (secao && !linha.querySelector('img[class*="wp-image"][style*="block"]')) {
            secao.outras.push(linha); // grupos de capangas; os banners ficam sempre visíveis
        }
    });
    // Em cada seção a ordem alfabética desce a coluna da esquerda e continua na da direita.
    secoes.forEach(function (s) { s.pares = s.esquerda.concat(s.direita); });

    var caixa = document.createElement('div');
    caixa.id = 'sfrpg-filtro';
    function opcoes(lista) {
        return lista.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('');
    }
    var postos = [['', T.todos]];
    for (var i = 1; i <= 10; i++) postos.push([i, i]);
    caixa.innerHTML =
        // Uma linha só (os textos encolhem); em telas estreitas os campos quebram de dois em dois.
        '<style>#sfrpg-filtro{display:flex;flex-wrap:nowrap;gap:6px;align-items:flex-end;margin:0 0 4px}' +
        '#sfrpg-filtro label{display:flex;flex-direction:column;flex:0 0 auto;min-width:0;margin:0;font-size:12px;font-weight:700}' +
        '#sfrpg-filtro label.texto{flex:1 1 0}' +
        '#sfrpg-filtro select,#sfrpg-filtro input,#sfrpg-filtro button{height:34px;box-sizing:border-box;margin:0;font-size:13px}' +
        '#sfrpg-filtro input{width:100%;padding:4px 6px}' +
        '#sfrpg-filtro button{flex:0 0 auto;padding:0 8px}' +
        '#sfrpg-contagem{margin:0 0 12px;font-size:12px}' +
        '@media (max-width:480px){#sfrpg-filtro{flex-wrap:wrap}#sfrpg-filtro label,#sfrpg-filtro label.texto{flex:1 1 40%}}</style>' +
        '<label class="texto">' + T.nome + '<input type="text" name="nome" autocomplete="off"></label>' +
        '<label>' + T.posto + '<select name="posto">' + opcoes(postos) + '</select></label>' +
        '<label class="texto">' + T.tag + '<input type="text" name="tag" list="sfrpg-tags" autocomplete="off"></label>' +
        '<label>' + T.divisao + '<select name="divisao">' + opcoes([['', T.todas], ['Livre', T.livre], ['Duelistas', T.duelistas], ['Tradicional', T.tradicional]]) + '</select></label>' +
        '<button type="button">' + T.limpar + '</button>' +
        '<datalist id="sfrpg-tags">' + Object.keys(dados.tags).sort().map(function (t) { return '<option value="' + dados.tags[t] + '">'; }).join('') + '</datalist>';
    var titulo = document.createElement('h3'), contagem = document.createElement('p');
    titulo.textContent = T.titulo;
    contagem.id = 'sfrpg-contagem';
    contagem.setAttribute('aria-live', 'polite');
    [titulo, caixa, contagem].forEach(function (e) { tabela.parentNode.insertBefore(e, tabela); });

    var nome = caixa.querySelector('[name=nome]'), posto = caixa.querySelector('[name=posto]'), tag = caixa.querySelector('[name=tag]'),
        divisao = caixa.querySelector('[name=divisao]');

    // Tag digitada por inteiro vale só ela; incompleta vale todas as que começam com o texto.
    function tagsProcuradas() {
        var t = sanitizar(tag.value);
        if (!t) return null;
        var slugs = Object.keys(dados.tags);
        var exatas = slugs.filter(function (s) { return s === t || sanitizar(dados.tags[s]) === t; });
        return exatas.length ? exatas : slugs.filter(function (s) { return s.indexOf(t) === 0 || sanitizar(dados.tags[s]).indexOf(t) === 0; });
    }

    function filtrar() {
        var padrao = padraoDoNome(nome.value), tags = tagsProcuradas(), p = +posto.value, d = divisao.value;
        var ativo = !!(padrao || tags || p || d), total = 0;
        secoes.forEach(function (s) {
            s.geradas.forEach(function (l) { l.remove(); });
            s.geradas = [];
            var achados = !ativo ? [] : s.pares.filter(function (par) {
                var x = dados.personagens[par.slug]; // [[[posto, divisão] de cada versão], tags]
                return x && (!padrao || padrao.test(nomeDaCelula(par.nome))) && 
                    // Posto e Divisão têm que valer na mesma versão.
                    (!(p || d) || x[0].some(function (v) { return (!p || v[0] === p) && (!d || v[1] === d); })) &&
                    (!tags || x[1].some(function (t) { return tags.indexOf(t) >= 0; }));
            });
            total += achados.length;
            s.titulo.style.display = ativo && !achados.length ? 'none' : '';
            s.linhas.concat(s.outras).forEach(function (l) { l.style.display = ativo ? 'none' : ''; });

            var metade = Math.ceil(achados.length / 2), depois = s.titulo;
            for (var i = 0; i < metade; i++) {
                var linha = document.createElement('tr');
                [achados[i], achados[i + metade]].forEach(function (par, coluna) {
                    var celulaNome = par ? par.nome.cloneNode(true) : document.createElement('td');
                    var estilo = par ? par.estilo.cloneNode(true) : document.createElement('td');
                    if (coluna) celulaNome.setAttribute('style', estiloDireita);
                    else celulaNome.removeAttribute('style');
                    linha.appendChild(celulaNome);
                    linha.appendChild(estilo);
                });
                depois.parentNode.insertBefore(linha, depois.nextSibling);
                depois = linha;
                s.geradas.push(linha);
            }
        });
        contagem.textContent = ativo ? total + (total === 1 ? T.um : T.varios) + (total ? '. ' + T.versoes : '') : '';
    }

    nome.addEventListener('input', filtrar);
    posto.addEventListener('change', filtrar);
    divisao.addEventListener('change', filtrar);
    tag.addEventListener('input', filtrar);
    caixa.querySelector('button').addEventListener('click', function () {
        nome.value = posto.value = divisao.value = tag.value = '';
        filtrar();
    });
    filtrar();
})();
