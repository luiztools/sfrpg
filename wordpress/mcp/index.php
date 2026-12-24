<?php
// Servidor MCP (Model Context Protocol, transporte Streamable HTTP, sem sessão) do SF RPG Brasil: https://www.sfrpg.com.br/mcp/
// Só leitura, sem autenticação. Entrega o mesmo conteúdo da API de manobras (tools/v2/api.php).
// No servidor: public/mcp/index.php. Documentação: https://www.sfrpg.com.br/docs

define('SFRPG_MCP', true);
foreach ([__DIR__ . '/../tools/v2/api.php', __DIR__ . '/../../tools/v2/api.php'] as $api)
    if (is_file($api)) { require $api; break; }

const VERSOES = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const LIMITE_PADRAO = 10;
const LIMITE_MAXIMO = 50;

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version');
header('Cache-Control: no-store');

$metodoHttp = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : 'GET';
if ($metodoHttp === 'OPTIONS') { http_response_code(204); exit; }
if ($metodoHttp !== 'POST') {
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    header('Content-Type: text/plain; charset=utf-8');
    echo "Servidor MCP do SF RPG Brasil: envie mensagens JSON-RPC por POST.\nSF RPG Brasil MCP server: send JSON-RPC messages via POST.\nDocs: https://www.sfrpg.com.br/docs\n";
    exit;
}

function responder($corpo, $status = 200)
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($corpo, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function erro($id, $codigo, $mensagem) { return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $codigo, 'message' => $mensagem]]; }

function ferramentas()
{
    $filtros = [
        'name' => ['type' => 'string', 'description' => 'Part of the maneuver name, ignoring case and accents (e.g. "dragon").'],
        'exact' => ['type' => 'boolean', 'description' => 'Require the whole name in "name".'],
        'technique' => ['type' => 'string', 'description' => 'Technique: Soco/Punch, Chute/Kick, Bloqueio/Block, Apresamento/Grab, Esportes/Athletics, Foco/Focus, or a weapon technique. Portuguese unless lang is en-US (then either).'],
        'official' => ['type' => 'boolean', 'description' => 'true: only official White Wolf maneuvers; false: only unofficial ones.'],
        'lang' => ['type' => 'string', 'enum' => ['pt-BR', 'en-US'], 'description' => 'Language of the values (default pt-BR). Field names follow the language (Portuguese by default, English with en-US).'],
        'limit' => ['type' => 'integer', 'minimum' => 1, 'maximum' => LIMITE_MAXIMO, 'description' => 'Page size (default ' . LIMITE_PADRAO . ').'],
        'offset' => ['type' => 'integer', 'minimum' => 0, 'description' => 'Number of results to skip.'],
    ];
    $lista = $filtros;
    unset($lista['limit'], $lista['offset'], $lista['exact']);
    $estilos = ['name' => $filtros['name'], 'exact' => $filtros['exact'], 'official' => $filtros['official'], 'lang' => $filtros['lang']];
    $personagens = [
        'name' => ['type' => 'string', 'description' => 'Part of the character name, ignoring case and accents (e.g. "ryu").'],
        'style' => ['type' => 'string', 'description' => 'Part of the fighting style (e.g. "shotokan").'],
        'country' => ['type' => 'string', 'description' => 'Part of the country, in Portuguese or English (e.g. "japao", "Japan").'],
        'rank' => ['type' => 'integer', 'minimum' => 1, 'maximum' => 10, 'description' => 'Rank (Posto) from 1 to 10.'],
        'official' => ['type' => 'boolean', 'description' => 'true: only official White Wolf characters; false: only unofficial ones. Narrows the search but does not replace the required filters.'],
        'lang' => $filtros['lang'], 'limit' => $filtros['limit'], 'offset' => $filtros['offset'],
    ];
    $leitura = ['readOnlyHint' => true, 'destructiveHint' => false, 'openWorldHint' => false];
    return [
        ['name' => 'search_maneuvers', 'title' => 'Buscar manobras / Search maneuvers',
            'description' => 'Full data of Street Fighter RPG Special Maneuvers (prerequisites, power points, description, system, modifiers, cost, link, image). Paginated; filter by name to get one maneuver.',
            'inputSchema' => ['type' => 'object', 'properties' => $filtros], 'annotations' => $leitura],
        ['name' => 'list_maneuvers', 'title' => 'Listar manobras / List maneuvers',
            'description' => 'Compact list (name, technique, official) of all Special Maneuvers matching the filters.',
            'inputSchema' => ['type' => 'object', 'properties' => $lista], 'annotations' => $leitura],
        ['name' => 'search_styles', 'title' => 'Buscar estilos / Search fighting styles',
            'description' => 'Street Fighter RPG fighting styles (with an official flag): initial Chi and Willpower (FdV) and the list of Special Maneuvers of each style with the cost in Power Points. Filter by name to get one style.',
            'inputSchema' => ['type' => 'object', 'properties' => $estilos], 'annotations' => $leitura],
        ['name' => 'search_characters', 'title' => 'Buscar personagens / Search characters',
            'description' => 'Street Fighter RPG characters (full name, fighting style, country, rank and link to the post). At least one of name, style, country or rank is required. Paginated.',
            'inputSchema' => ['type' => 'object', 'properties' => $personagens], 'annotations' => $leitura],
    ];
}

function chamar($nome, array $args)
{
    $p = [];
    foreach (['name', 'technique', 'lang'] as $k)
        if (isset($args[$k]) && is_string($args[$k])) $p[$k] = $args[$k];
    if (!empty($args['exact'])) $p['exact'] = '1';
    foreach (['style', 'country'] as $k)
        if (isset($args[$k]) && is_string($args[$k])) $p[$k] = $args[$k];
    if (isset($args['rank'])) $p['rank'] = (string)(int)$args['rank'];
    if ($nome === 'search_characters') {
        $r = consultarPersonagens($p);
        if ($r === null || isset($r['erro']))
            return ['content' => [['type' => 'text', 'text' => $r === null ? 'Dados indisponíveis / data unavailable.' : $r['erro']]], 'isError' => true];
        $c = isset($r['characters']) ? 'characters' : 'personagens';
        $limite = isset($args['limit']) ? max(1, min(LIMITE_MAXIMO, (int)$args['limit'])) : LIMITE_PADRAO;
        $inicio = isset($args['offset']) ? max(0, (int)$args['offset']) : 0;
        $r = ['total' => $r['total'], 'offset' => $inicio, $c => array_slice($r[$c], $inicio, $limite)];
        return ['content' => [['type' => 'text', 'text' => json_encode($r, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]]];
    }
    if (isset($args['official'])) $p['official'] = $args['official'] ? '1' : '0';
    if ($nome === 'search_styles') {
        $r = consultarEstilos($p);
        if ($r === null) return ['content' => [['type' => 'text', 'text' => 'Dados indisponíveis / data unavailable.']], 'isError' => true];
        return ['content' => [['type' => 'text', 'text' => json_encode($r, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]]];
    }
    $r = consultarManobras($p);
    if ($r === null) return ['content' => [['type' => 'text', 'text' => 'Dados indisponíveis / data unavailable.']], 'isError' => true];
    if ($nome === 'list_maneuvers') {
        $en = isset($r['maneuvers']);
        $c = $en ? 'maneuvers' : 'manobras';
        $r[$c] = array_map(function ($m) use ($en) {
            return $en ? ['Name' => $m['Name'], 'Technique' => $m['Technique'], 'Official' => $m['Official']]
                : ['Nome' => $m['Nome'], 'Tecnica' => $m['Tecnica'], 'Oficial' => $m['Oficial']];
        }, $r[$c]);
    } else {
        $limite = isset($args['limit']) ? max(1, min(LIMITE_MAXIMO, (int)$args['limit'])) : LIMITE_PADRAO;
        $inicio = isset($args['offset']) ? max(0, (int)$args['offset']) : 0;
        $c = isset($r['maneuvers']) ? 'maneuvers' : 'manobras';
        $r = ['total' => $r['total'], 'offset' => $inicio, $c => array_slice($r[$c], $inicio, $limite)];
    }
    return ['content' => [['type' => 'text', 'text' => json_encode($r, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]]];
}

$corpo = file_get_contents('php://input', false, null, 0, 65536);
$msg = json_decode($corpo, true);
if (!is_array($msg)) responder(erro(null, -32700, 'Parse error'), 400);
if (!isset($msg['method']) || !is_string($msg['method'])) {
    // respostas do cliente (sem method) não pedem resposta; lotes não são aceitos
    if (isset($msg['result']) || isset($msg['error'])) { http_response_code(202); exit; }
    responder(erro(null, -32600, 'Invalid Request'), 400);
}
if (!array_key_exists('id', $msg)) { http_response_code(202); exit; } // notificação

$id = $msg['id'];
$params = isset($msg['params']) && is_array($msg['params']) ? $msg['params'] : [];
switch ($msg['method']) {
    case 'initialize':
        $versao = isset($params['protocolVersion']) && in_array($params['protocolVersion'], VERSOES, true) ? $params['protocolVersion'] : VERSOES[0];
        $resultado = [
            'protocolVersion' => $versao,
            'capabilities' => ['tools' => new stdClass()],
            'serverInfo' => ['name' => 'sfrpg-brasil', 'title' => 'SF RPG Brasil', 'version' => '1.0.0'],
            'instructions' => 'Special Maneuvers of the Street Fighter Storytelling Game, from sfrpg.com.br. Use lang "en-US" for English values.',
        ];
        break;
    case 'ping':
        $resultado = new stdClass();
        break;
    case 'tools/list':
        $resultado = ['tools' => ferramentas()];
        break;
    case 'tools/call':
        $nome = isset($params['name']) ? $params['name'] : '';
        if (!in_array($nome, ['search_maneuvers', 'list_maneuvers', 'search_styles', 'search_characters'], true)) responder(erro($id, -32602, 'Unknown tool'));
        $resultado = chamar($nome, isset($params['arguments']) && is_array($params['arguments']) ? $params['arguments'] : []);
        break;
    default:
        responder(erro($id, -32601, 'Method not found'));
}
responder(['jsonrpc' => '2.0', 'id' => $id, 'result' => $resultado]);
