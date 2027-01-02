<?php
/*
Plugin Name: SFRPG - Redirecionamentos para seções
Description: Redireciona (301) endereços /post/<slug> antigos ou sem post próprio para uma seção (âncora) de outro post. O _wp_old_slug do WordPress não leva âncora.
Deploy: enviar por FTP para public/wp-content/mu-plugins/ (mu-plugin, carrega sozinho, sem ativação).
*/

// slug antigo => [slug do post de destino, id da seção no post]
function sfrpg_redirecionamentos_secoes() {
    return array(
        'combate-submarino' => array('homens-ra', 'combate-submarino'),
        // duplas de Slam Masters (campo Time das fichas)
        'hyper-cannons' => array('slam-masters', 'duplas'),
        'exotic-warriors' => array('slam-masters', 'duplas'),
        'deadly-brothers' => array('slam-masters', 'duplas'),
        'knuckle-busters' => array('slam-masters', 'duplas'),
        'silent-assassins' => array('slam-masters', 'duplas'),
    );
}

add_action('init', function () {
    $uri = isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '';
    $path = parse_url($uri, PHP_URL_PATH);
    if (!$path || !preg_match('#^/post/([^/]+)/?$#', $path, $m)) return;
    $mapa = sfrpg_redirecionamentos_secoes();
    if (!isset($mapa[$m[1]])) return;
    $qs = parse_url($uri, PHP_URL_QUERY); // preserva ?lang=en-US
    wp_redirect(home_url('/post/' . $mapa[$m[1]][0]) . ($qs ? '?' . $qs : '') . '#' . $mapa[$m[1]][1], 301);
    exit;
}, 1);
