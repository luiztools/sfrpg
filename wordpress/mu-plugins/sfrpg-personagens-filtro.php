<?php
/*
Plugin Name: SFRPG - Filtros da página Personagens
Description: Na página Personagens (ID 12), filtra a tabela por Posto, Tag e Divisão no navegador (tools/personagens-filtro.js).
Deploy: enviar por FTP para public/wp-content/mu-plugins/ (mu-plugin, carrega sozinho, sem ativação).
*/

add_action('wp_enqueue_scripts', function () {
    if (!is_page(12)) return;
    $anterior = array();
    foreach (array('personagens-filtro-dados', 'personagens-filtro') as $nome) {
        $arquivo = ABSPATH . "tools/$nome.js";
        if (!is_file($arquivo)) return;
        wp_enqueue_script("sfrpg-$nome", site_url("/tools/$nome.js"), $anterior, filemtime($arquivo), true);
        $anterior = array("sfrpg-$nome");
    }
});
