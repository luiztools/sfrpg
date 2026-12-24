<?php
// API de manobras do SF RPG Brasil: junta manobras.js (modificadores e regras de cálculo,
// Pontos de Poder (PP) e pré-requisitos (PR)) com manobras-meta.js (dados dos posts) e entrega em JSON.
//
// Parâmetros (todos opcionais, combináveis):
//   nome    = parte do nome, sem diferenciar maiúsculas nem acentos (ex.: ?nome=dragon)
//   exato   = 1 para exigir o nome completo (ex.: ?nome=Jump&exato=1)
//   tecnica = técnica da manobra (categoria do post, ex.: ?tecnica=soco); também casa com a técnica do cálculo de dano
//   oficial = 1 (só oficiais da White Wolf) ou 0 (só não oficiais)
//   lang    = en-US para os valores em inglês (nomes dos campos não mudam); o padrão é português.
//             Descrição e Sistema vêm de manobras-meta-en.js; o Resumo e os termos, de manobras-en.js
//
// Exemplos:
//   /tools/v2/_maneuvers.php
//   /tools/v2/_maneuvers.php?nome=dragon%20punch
//   /tools/v2/_maneuvers.php?tecnica=foco&oficial=1

const BASE_URL = 'https://www.sfrpg.com.br/';
// manobras-meta.js usa nomes curtos (Ofc, Tec, Desc, Sis); a API devolve os longos (Oficial, Tecnica, Descricao, Sistema)
// as imagens das manobras ficam todas em wp-content/uploads/; o manobras-meta.js guarda só o resto (ex.: 2009/01/dragon-punch.gif)
const UPLOADS_URL = BASE_URL . 'wp-content/uploads/';

// o servidor MCP (/mcp) inclui este arquivo com SFRPG_MCP definida e usa só consultarManobras()

// Converte um objeto literal JS (chaves sem aspas, comentários, vírgulas finais) em JSON.
function jsObjetoParaJson($src)
{
    $out = '';
    $n = strlen($src);
    $i = 0;
    while ($i < $n) {
        $c = $src[$i];
        if ($c === '"' || $c === "'") { // string: copia como está (aspas simples viram duplas)
            $q = $c;
            $buf = '"';
            $i++;
            while ($i < $n && $src[$i] !== $q) {
                if ($src[$i] === '\\') {
                    $buf .= $src[$i] . $src[$i + 1];
                    $i += 2;
                    continue;
                }
                $buf .= ($q === "'" && $src[$i] === '"') ? '\\"' : $src[$i];
                $i++;
            }
            $out .= $buf . '"';
            $i++;
        } elseif ($c === '/' && $i + 1 < $n && $src[$i + 1] === '/') { // comentário de linha
            while ($i < $n && $src[$i] !== "\n") $i++;
        } elseif ($c === '/' && $i + 1 < $n && $src[$i + 1] === '*') { // comentário de bloco
            $fim = strpos($src, '*/', $i + 2);
            $i = $fim === false ? $n : $fim + 2;
        } elseif (preg_match('/[A-Za-z_$]/', $c)) { // identificador: chave sem aspas ou literal
            $j = $i;
            while ($j < $n && preg_match('/[A-Za-z0-9_$]/', $src[$j])) $j++;
            $palavra = substr($src, $i, $j - $i);
            $k = $j;
            while ($k < $n && ctype_space($src[$k])) $k++;
            if ($k < $n && $src[$k] === ':') $out .= '"' . $palavra . '"';
            elseif ($palavra === 'undefined') $out .= 'null';
            else $out .= $palavra; // true, false, null
            $i = $j;
        } elseif ($c === ',') { // descarta vírgula final antes de } ou ]
            $k = $i + 1;
            while ($k < $n) {
                if (ctype_space($src[$k])) { $k++; continue; }
                if ($src[$k] === '/' && $k + 1 < $n && $src[$k + 1] === '/') { while ($k < $n && $src[$k] !== "\n") $k++; continue; }
                break;
            }
            if ($k >= $n || ($src[$k] !== '}' && $src[$k] !== ']')) $out .= ',';
            $i++;
        } else {
            $out .= $c;
            $i++;
        }
    }
    return $out;
}

// Lê "const <nome> = { ... };" de um arquivo .js e devolve o array associativo.
function lerObjetoJs($arquivo, $nome)
{
    $src = @file_get_contents($arquivo);
    if ($src === false) return null;
    $src = preg_replace('/^\xEF\xBB\xBF/', '', $src);
    $ini = strpos($src, 'const ' . $nome);
    if ($ini === false) return null;
    $ini = strpos($src, '{', $ini);
    // acha a chave de fechamento correspondente, ignorando strings e comentários
    $n = strlen($src);
    $nivel = 0;
    for ($i = $ini; $i < $n; $i++) {
        $c = $src[$i];
        if ($c === '"' || $c === "'") {
            for ($i++; $i < $n && $src[$i] !== $c; $i++) if ($src[$i] === '\\') $i++;
        } elseif ($c === '/' && $src[$i + 1] === '/') {
            while ($i < $n && $src[$i] !== "\n") $i++;
        } elseif ($c === '{') {
            $nivel++;
        } elseif ($c === '}') {
            if (--$nivel === 0) break;
        }
    }
    return json_decode(jsObjetoParaJson(substr($src, $ini, $i - $ini + 1)), true);
}

function semAcento($s)
{
    $s = mb_strtolower(trim((string)$s), 'UTF-8');
    return strtr($s, [
        'á' => 'a', 'à' => 'a', 'ã' => 'a', 'â' => 'a', 'é' => 'e', 'ê' => 'e', 'í' => 'i',
        'ó' => 'o', 'õ' => 'o', 'ô' => 'o', 'ú' => 'u', 'ü' => 'u', 'ç' => 'c',
    ]);
}

function urlCompleta($caminho)
{
    if ($caminho === null || $caminho === '') return null;
    if (preg_match('#^https?://#', $caminho)) return $caminho;
    return UPLOADS_URL . ltrim($caminho, '/');
}

// versão minificada mais recente (<nome>-AAAAMMDDhhmm.min.js, gerada por minificar.js); sem ela, o fonte
function arquivoJs($pasta, $nome)
{
    $min = glob($pasta . '/' . $nome . '-[0-9]*.min.js');
    if ($min) {
        sort($min);
        return end($min);
    }
    return $pasta . '/' . $nome . '.js';
}

// termos que o manobras-en.js não tem (ou tem com outro sentido aqui)
const TERMOS_EN = [
    'Soco' => 'Punch',
    'Chute' => 'Kick',
    'Bloqueio' => 'Block',
    'Apresamento' => 'Grab',
    'Esportes' => 'Athletics',
    'Foco' => 'Focus',
    'Movimento' => 'Movement',
    'Aparar' => 'Weapon Block',
    'Desarmar' => 'Disarm',
    'Arma Branca' => 'Melee Weapon',
    'Arco' => 'Bow',
    'Bastão' => 'Staff',
    'Lança' => 'Spear',
    'Espada' => 'Sword',
    'Machado' => 'Axe',
    'Faca' => 'Knife',
    'Garra' => 'Claw',
    'Mangual' => 'Flail',
    'Chicote' => 'Whip',
    'Híbrido Animal' => 'Animal Hybrid',
    'Mordida' => 'Bite',
    'Força' => 'Strength',
    'Destreza' => 'Dexterity',
    'Vigor' => 'Stamina',
    'Inteligência' => 'Intelligence',
    'Raciocínio' => 'Wits',
    'Percepção' => 'Perception',
    'Manipulação' => 'Manipulation',
    'Carisma' => 'Charisma',
    'Aparência' => 'Appearance',
    'Força de Vontade' => 'Willpower',
    'Outros' => 'Others',
    'Estilos Armados' => 'Weapon Styles',
    'Um' => 'One',
    'Dois' => 'Two',
    'Três' => 'Three',
    'Nenhum' => 'None',
    'Especial' => 'Special',
    'Aérea' => 'Aerial',
    'Anti-Aérea' => 'Anti-Air',
    'Esquiva de Projétil' => 'Projectile Dodge',
    'Agachamento' => 'Crouching',
    'Acerta Agachamento' => 'Hits Crouching',
    'Imune a Agachamento' => 'Immune to Crouching',
    'Anula Ataque' => 'Negates Attack',
    'Ignora Bloqueio' => 'Ignores Block',
    'Ignora Vigor' => 'Ignores Stamina',
    'Ignora Toughskin' => 'Ignores Toughskin',
    'Anti-Esquiva' => 'Cannot Be Dodged',
    'Área' => 'Area',
    'Sustentado' => 'Sustained',
    'Impacto Técnico' => 'Technique Impact',
    'Impacto Dinâmico' => 'Dynamic Impact',
    'Dano Agravado' => 'Aggravated Damage',
    'Move Depois' => 'Moves After',
    'Atordoa' => 'Dizzies',
    'Enfraquece Temp' => 'Temporary Weakening',
    'Enfraquece Perm' => 'Lasting Weakening',
    'Contra Ataque' => 'Counterattack',
    'Cura' => 'Healing',
    'Impede KD' => 'Prevents KD',
    'Absorção' => 'Soak',
    'Invulnerável' => 'Invulnerable',
    'Controle' => 'Control',
    'Descarta Rolagem' => 'Discards Roll',
    'Dano Passivo' => 'Passive Damage',
    'Mais Velocidade' => 'Extra Speed',
    'Mesmo Hex' => 'Same Hex',
    'Condição Rara' => 'Rare Condition',
    'Ataque Condicional' => 'Conditional Attack',
    'Não afeta Agachamento' => 'Does Not Affect Crouching',
    'Não afeta Aérea' => 'Does Not Affect Aerial',
    'Sem Dano Real' => 'No Real Damage',
    'Turno Seguinte' => 'Next Turn',
    'Concentração' => 'Concentration',
    'Esquiva Condicional' => 'Conditional Dodge',
    'Arma Branca Corpo-a-Corpo' => 'Melee Weapon (Close Combat)',
    'Arma Branca com Lâmina' => 'Bladed Melee Weapon',
    'Arma Branca de Corte or Contusão' => 'Cutting or Blunt Melee Weapon',
    'Arma Branca de Corte ou Contusão' => 'Cutting or Blunt Melee Weapon',
    'Arma Branca de Uma Mão' => 'One-Handed Melee Weapon',
    'Elemental (Qualquer)' => 'Elemental (Any)',
    'Elemental (Terra e Gelo)' => 'Elemental (Earth and Ice)',
    'Terra e Gelo' => 'Earth and Ice',
    'Qualquer' => 'Any',
    'Forca' => 'Strength',
    'Inteligencia' => 'Intelligence',
    'Percepcao' => 'Perception',
    'Raciocinio' => 'Wits',
    'Medicina' => 'Medicine',
    'Manobra' => 'Maneuver',
    'Manobra Básica de Híbrido Animal' => 'Animal Hybrid Basic Maneuver',
    'Garça Azul' => 'Blue Crane',
    'Garça Branca' => 'White Crane',
    'Mão de Veneno' => 'Poison Hand',
    'Punho do Leopardo' => 'Leopard Fist',
    'Soco e/ou Chute' => 'Punch and/or Kick',
    'com a mesma arma' => 'with the same weapon',
    'custo cai em 1 se o lutador possuir Honra 10 or Zen no Mind' => 'cost drops by 1 if the fighter has Honor 10 or Zen no Mind',
    'custo cai em 1 se o lutador possuir Honra 10 ou Zen no Mind' => 'cost drops by 1 if the fighter has Honor 10 or Zen no Mind',
    'mascotes' => 'pets',
    'somente Elementais' => 'Elementals only',
    'somente Híbrido Animal' => 'Animal Hybrid only',
    'somente Ler Drit' => 'Ler Drit only',
    'somente Ninjitsu' => 'Ninjitsu only',
    'somente Shotokan' => 'Shotokan only',
    'somente Soul Power e Kabaddi' => 'Soul Power and Kabaddi only',
    'somente ninjas' => 'ninjas only',
    'somente para quem tem Paranormal' => 'only for those with Paranormal',
    'somente se o lutador quiser aprender sem um sensei' => 'only if the fighter wants to learn it without a sensei',
    'ver descrição' => 'see description',
    'Não entra em combo' => 'Cannot Combo',
    'Pode ser Esquivada' => 'Can Be Dodged',
];
function termoEn($texto, $en)
{
    if (!is_string($texto) || $texto === '') return $texto;
    if (isset(TERMOS_EN[$texto])) return TERMOS_EN[$texto];
    if (isset($en['textos'][$texto])) return $en['textos'][$texto];
    // alternativas ("Bastão/Espada"), somas ("+Foco", "Foco+2") e especializações ("Elemental (Fogo ou Magma)")
    $partes = preg_split('#(/|\+|\(|\)| ou |, )#u', $texto, -1, PREG_SPLIT_DELIM_CAPTURE);
    if (count($partes) === 1) return $texto;
    foreach ($partes as $i => $p) {
        $limpo = trim($p);
        if ($p === ' ou ') $partes[$i] = ' or ';
        elseif ($i % 2 === 0 && $limpo !== '') $partes[$i] = str_replace($limpo, termoEn($limpo, $en), $p);
    }
    return implode('', $partes);
}
// pré-requisitos e Pontos de Poder: traduz as chaves (técnicas, atributos, estilos) e os textos
function estruturaEn($v, $en)
{
    if (!is_array($v)) return is_string($v) ? termoEn($v, $en) : $v;
    $r = [];
    foreach ($v as $k => $item) $r[is_string($k) ? termoEn($k, $en) : $k] = estruturaEn($item, $en);
    return $r;
}

// devolve ['total' => N, 'manobras' => [...]] conforme os parâmetros (os mesmos da URL), ou null se os dados não puderem ser lidos
function consultarManobras(array $p)
{
    $pasta = __DIR__ . '/..';
    $manobras = lerObjetoJs(arquivoJs($pasta, 'manobras'), 'manobras');
    $meta = lerObjetoJs(arquivoJs($pasta, 'manobras-meta'), 'manobrasMeta');
    if (!is_array($manobras) || !is_array($meta)) {
        return null;
    }

    // inglês (?lang=en-US): só os valores; sem tradução, o texto fica em português
    $ingles = isset($p['lang']) && is_string($p['lang']) && stripos($p['lang'], 'en') === 0;
    $en = $ingles ? lerObjetoJs($pasta . '/manobras-en.js', 'MANOBRAS_EN') : null;
    $metaEn = $ingles ? lerObjetoJs($pasta . '/manobras-meta-en.js', 'manobrasMetaEn') : null;
    $fNome = isset($p['nome']) ? semAcento($p['nome']) : '';
    $fExato = !empty($p['exato']);
    $fTecnica = isset($p['tecnica']) ? semAcento($p['tecnica']) : '';
    $fOficial = isset($p['oficial']) && $p['oficial'] !== '' ? (bool)(int)$p['oficial'] : null;

    $resultado = [];
    foreach ($manobras as $nome => $calc) {
        $m = isset($meta[$nome]) ? $meta[$nome] : [];
        $tecnica = isset($m['Tec']) ? $m['Tec'] : $calc['Tec'];

        if ($fNome !== '') { // em inglês, o nome vale nos dois idiomas
            $nomes = [semAcento($nome)];
            if ($ingles) $nomes[] = semAcento(termoEn($nome, $en));
            $achou = false;
            foreach ($nomes as $n) if ($fExato ? $n === $fNome : strpos($n, $fNome) !== false) $achou = true;
            if (!$achou) continue;
        }
        if ($fTecnica !== '') {
            $tecnicas = array_map('semAcento', array_merge(explode('/', $tecnica), explode('/', $calc['Tec'])));
            if ($ingles) foreach ($tecnicas as $t) $tecnicas[] = semAcento(termoEn($t, $en));
            if (!in_array($fTecnica, $tecnicas, true)) continue;
        }
        $oficial = isset($m['Ofc']) ? (bool)$m['Ofc'] : null;
        if ($fOficial !== null && $oficial !== $fOficial) continue;

        $slug = isset($m['ID']) ? $m['ID'] : null;
        $item = [
            'Nome' => $nome,
            'Slug' => $slug,
            'Link' => $slug ? BASE_URL . 'post/' . $slug : null,
            'Oficial' => $oficial,
            'Tecnica' => $tecnica,
            'TecnicaDano' => $calc['Tec'],
            'PreRequisitos' => isset($calc['PR']) ? $calc['PR'] : [],
            'PontosPoder' => isset($calc['PP']) ? $calc['PP'] : [],
            'Descricao' => isset($m['Desc']) ? $m['Desc'] : '',
            'Sistema' => isset($m['Sis']) ? $m['Sis'] : '',
            'Resumo' => isset($calc['Sis']) ? $calc['Sis'] : '',
            'Imagem' => urlCompleta(isset($m['Img']) ? $m['Img'] : null),
        ];
        // modificadores e regras de cálculo do manobras.js (só os campos presentes); no manobras.js os campos têm nomes
        // curtos (Tec, Vel, Dano, Mov, Alc, Vant, Desv, Sis), mas a API mantém os nomes longos de antes
        foreach (['Vel' => 'ModVel', 'Dano' => 'ModDano', 'Mov' => 'ModMov', 'Chi' => 'Chi', 'FdV' => 'FdV', 'Alc' => 'Alcance',
            'Vant' => 'Vantagens', 'Desv' => 'Desvantagens', 'PC' => 'PC'] as $campo => $saida)
            if (array_key_exists($campo, $calc)) $item[$saida] = $calc[$campo];

        if ($ingles) {
            $item['Nome'] = termoEn($nome, $en);
            if ($item['Link']) $item['Link'] = preg_replace('/(#|$)/', '?lang=en-US$1', $item['Link'], 1);
            foreach (['Tecnica', 'TecnicaDano', 'PreRequisitos', 'PontosPoder', 'ModVel', 'ModDano', 'ModMov', 'Alcance', 'Vantagens', 'Desvantagens'] as $campo)
                if (isset($item[$campo])) $item[$campo] = estruturaEn($item[$campo], $en);
            if (isset($metaEn[$nome]['Desc'])) $item['Descricao'] = $metaEn[$nome]['Desc'];
            if (isset($metaEn[$nome]['Sis'])) $item['Sistema'] = $metaEn[$nome]['Sis'];
            if (isset($en['sis'][$item['Resumo']])) $item['Resumo'] = $en['sis'][$item['Resumo']];
        }

        $resultado[] = $item;
    }

    return ['total' => count($resultado), 'manobras' => $resultado];
}

if (!defined('SFRPG_MCP')) {
    header('Content-Type: application/json; charset=utf-8');
    header('Access-Control-Allow-Origin: *');
    $resposta = consultarManobras($_GET);
    if ($resposta === null) {
        http_response_code(500);
        $resposta = ['erro' => 'Não foi possível ler manobras.js ou manobras-meta.js'];
    }
    echo json_encode($resposta, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
}
