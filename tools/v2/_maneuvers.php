<?php
// API de manobras do SF RPG Brasil: junta manobras.js (modificadores e regras de cálculo,
// Pontos de Poder (PP) e pré-requisitos (PR)) com manobras-meta.js (dados dos posts) e entrega em JSON.
//
// Parâmetros (todos opcionais, combináveis):
//   nome    = parte do nome, sem diferenciar maiúsculas nem acentos (ex.: ?nome=dragon)
//   exato   = 1 para exigir o nome completo (ex.: ?nome=Jump&exato=1)
//   tecnica = técnica da manobra (categoria do post, ex.: ?tecnica=soco); também casa com a técnica do cálculo de dano
//   oficial = 1 (só oficiais da White Wolf) ou 0 (só não oficiais)
//
// Exemplos:
//   /tools/v2/_maneuvers.php
//   /tools/v2/_maneuvers.php?nome=dragon%20punch
//   /tools/v2/_maneuvers.php?tecnica=foco&oficial=1

const BASE_URL = 'https://www.sfrpg.com.br/';
// manobras-meta.js usa nomes curtos (Ofc, Tec, Desc, Sis); a API devolve os longos (Oficial, Tecnica, Descricao, Sistema)
// as imagens das manobras ficam todas em wp-content/uploads/; o manobras-meta.js guarda só o resto (ex.: 2009/01/dragon-punch.gif)
const UPLOADS_URL = BASE_URL . 'wp-content/uploads/';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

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

$pasta = __DIR__ . '/..';
$manobras = lerObjetoJs(arquivoJs($pasta, 'manobras'), 'manobras');
$meta = lerObjetoJs(arquivoJs($pasta, 'manobras-meta'), 'manobrasMeta');
if (!is_array($manobras) || !is_array($meta)) {
    http_response_code(500);
    echo json_encode(['erro' => 'Não foi possível ler manobras.js ou manobras-meta.js'], JSON_UNESCAPED_UNICODE);
    exit;
}

$fNome = isset($_GET['nome']) ? semAcento($_GET['nome']) : '';
$fExato = !empty($_GET['exato']);
$fTecnica = isset($_GET['tecnica']) ? semAcento($_GET['tecnica']) : '';
$fOficial = isset($_GET['oficial']) && $_GET['oficial'] !== '' ? (bool)(int)$_GET['oficial'] : null;

$resultado = [];
foreach ($manobras as $nome => $calc) {
    $m = isset($meta[$nome]) ? $meta[$nome] : [];
    $tecnica = isset($m['Tec']) ? $m['Tec'] : $calc['Tec'];

    if ($fNome !== '') {
        $n = semAcento($nome);
        if ($fExato ? $n !== $fNome : strpos($n, $fNome) === false) continue;
    }
    if ($fTecnica !== '') {
        $tecnicas = array_map('semAcento', array_merge(explode('/', $tecnica), explode('/', $calc['Tec'])));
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

    $resultado[] = $item;
}

echo json_encode(['total' => count($resultado), 'manobras' => $resultado], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
