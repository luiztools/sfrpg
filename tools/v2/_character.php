<?php
$name = isset($_GET['name']) ? $_GET['name'] : '';

// Só aceita "arquivo" ou "pasta/arquivo" (sem "..", barras extras ou outros caracteres).
if (!preg_match('#^[a-z0-9_-]+(/[a-z0-9_-]+)?$#i', $name)) {
    http_response_code(404);
    exit('Personagem não encontrado');
}

$file = $name . '.js';

// Links antigos sem pasta (as fichas ficavam na raiz de v2/): procura primeiro em sf/ e depois nas demais pastas.
if (!file_exists($file) && strpos($name, '/') === false) {
    $file = null;
    if (file_exists('sf/' . $name . '.js')) {
        $file = 'sf/' . $name . '.js';
    } else {
        $found = glob('*/' . $name . '.js');
        if ($found) $file = $found[0];
    }
}

if (!$file || !file_exists($file)) {
    http_response_code(404);
    exit('Personagem não encontrado');
}

$homepage = file_get_contents('_framework.html');
$npc = file_get_contents($file);
// lang=en-US: inclui os textos em inglês (manobras-en.js); o padrão é pt-BR
$lang = isset($_GET['lang']) && is_string($_GET['lang']) ? $_GET['lang'] : '';
$english = stripos($lang, 'en') === 0;
$script = $english ? '<script src="/tools/manobras-en.js?date=' . @filemtime(__DIR__ . '/../manobras-en.js') . '" type="text/javascript"></script>' : '';
$homepage = str_replace("[LANGSCRIPT]", $script, $homepage);
if ($english) $homepage = str_replace('<meta charset="utf-8" />', '<meta charset="utf-8" /><meta http-equiv="content-language" content="en-US" />', $homepage);
$homepage = str_replace("[NPCHERE]", $npc, $homepage);
echo $homepage;
?>
