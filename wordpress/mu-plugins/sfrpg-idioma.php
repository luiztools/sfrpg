<?php
/*
Plugin Name: SFRPG - Posts em inglês (?lang=en-US)
Description: Um só post por conteúdo (e menu, barra lateral e tema em inglês): o texto em inglês fica nos campos _en_title e _en_content (caixa "Versão em inglês" no editor) e é exibido com ?lang=en-US; sem ele, sai o português (padrão).
Deploy: enviar por FTP para public/wp-content/mu-plugins/ (mu-plugin, carrega sozinho, sem ativação).
*/

function sfrpg_ingles() {
    return !is_admin() && isset($_GET['lang']) && is_string($_GET['lang']) && stripos($_GET['lang'], 'en') === 0;
}

function sfrpg_campo_en($post_id, $campo) {
    return trim((string) get_post_meta($post_id, $campo, true));
}

// Acrescenta lang=en-US aos links do próprio site (menos arquivos), para a navegação continuar em inglês.
function sfrpg_links_en($html) {
    return preg_replace_callback('#(<a\b[^>]*?\shref=)(["\'])(.*?)\2#is', function ($m) {
        $url = $m[3];
        // links do site: com o domínio, com "/" ou relativos; âncoras, mailto:, outros sites etc. ficam como estão
        if (!preg_match('#^(https?://(www\.)?sfrpg\.com\.br(?=[/?\#]|$)|/(?!/)|(?![a-z][a-z0-9+.-]*:|//|\#|\?|$))#i', $url)) return $m[0];
        if (preg_match('#/(wp-content|wp-admin|wp-includes|feed)\b|wp-login|\.(jpe?g|png|gif|webp|pdf|zip|mp3)([?\#]|$)|[?&](amp;|\#038;)?lang=#i', $url)) return $m[0];
        $partes = explode('#', $url, 2);
        // "&#038;" (esc_url) tem um "#" que não é âncora
        if (preg_match('/&#\d+;/', $url)) $partes = array($url);
        $novo = $partes[0] . (strpos($partes[0], '?') === false ? '?' : '&amp;') . 'lang=en-US' . (isset($partes[1]) ? '#' . $partes[1] : '');
        return $m[1] . $m[2] . $novo . $m[2];
    }, $html);
}

// O WP Super Cache serve o arquivo em cache antes de os mu-plugins carregarem, mesmo com ?lang= na URL. Este arquivo,
// na pasta de plugins dele (lida antes disso), desliga o cache só nesses pedidos; é recriado se uma atualização apagar.
add_action('admin_init', function () {
    $arquivo = WP_PLUGIN_DIR . '/wp-super-cache/plugins/sfrpg-idioma-cache.php';
    if (!file_exists($arquivo) && is_writable(dirname($arquivo)))
        file_put_contents($arquivo, "<?php\n// Criado pelo mu-plugin sfrpg-idioma.php\nif (isset(\$_GET['lang'])) \$GLOBALS['wp_cache_no_cache_for_get'] = 1;\n");
});

// Página em inglês não entra no cache (a em português continua como está).
add_action('init', function () {
    if (sfrpg_ingles() && !defined('DONOTCACHEPAGE')) define('DONOTCACHEPAGE', true);
});

// Prioridade 1: troca o texto antes do wpautop, dos shortcodes etc., que valem também para o inglês.
add_filter('the_content', function ($content) {
    if (!sfrpg_ingles()) return $content;
    $post = get_post();
    if (!$post || post_password_required($post)) return $content;
    $en = sfrpg_campo_en($post->ID, '_en_content');
    return $en !== '' ? $en : $content;
}, 1);

// Na página inteira (menu, barra lateral, navegação, texto): os links do site continuam em inglês.
add_action('template_redirect', function () {
    if (!is_feed()) ob_start('sfrpg_pagina');
}, 0);

function sfrpg_pagina($html) {
    if (sfrpg_ingles()) $html = sfrpg_links_en($html);
    // o seletor entra depois da troca dos links, para o "PT" não ganhar o parâmetro
    return preg_replace_callback('#<body\b[^>]*>#', function ($m) { return $m[0] . sfrpg_seletor(); }, $html, 1);
}

// Seletor PT | EN no cabeçalho: recarrega a mesma página no outro idioma.
function sfrpg_seletor() {
    $pt = remove_query_arg('lang', isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '/');
    $en = add_query_arg('lang', 'en-US', $pt);
    $atual = sfrpg_ingles();
    $item = function ($url, $sigla, $nome, $lang, $ativo) {
        return '<a href="' . esc_url($url) . '" lang="' . $lang . '" hreflang="' . $lang . '" title="' . $nome . '"' . ($ativo ? ' class="ativo" aria-current="true"' : '') . '>' . $sigla . '</a>';
    };
    return '<div id="sfrpg-idioma">' . $item($pt, 'PT', 'Português', 'pt-BR', !$atual) . $item($en, 'EN', 'English', 'en-US', $atual) . '</div>';
}

add_action('wp_head', function () {
    ?>
<style id="sfrpg-idioma-css">
/* canto superior direito do banner (o tema limita a página a 1260px), sem ocupar espaço no cabeçalho */
#sfrpg-idioma { position: absolute; top: 8px; left: calc(min(100%, 1260px) - 90px); display: flex; gap: 4px; z-index: 1000; }
body.admin-bar #sfrpg-idioma { top: 54px; }
#sfrpg-idioma a { color: #fff; background: #000; font-size: 12px; font-weight: 900; line-height: 1; padding: 7px 9px; border: 1px solid #fff; border-radius: 3px; }
#sfrpg-idioma a.ativo { background: #fff; color: #000; }
@media print { #sfrpg-idioma { display: none; } }
</style>
    <?php
});

// Textos do tema e do WordPress: sem a tradução pt_BR, saem no inglês original.
add_filter('locale', function ($locale) {
    return sfrpg_ingles() ? 'en_US' : $locale;
});

add_filter('pre_option_date_format', function ($formato) {
    return sfrpg_ingles() ? 'F j, Y' : $formato;
});

// Textos cadastrados no painel (títulos de widgets, descrição do site, categorias). Os títulos do menu vêm das páginas.
function sfrpg_termo_en($texto) {
    $en = array(
        'Menu principal' => 'Main menu', 'Pesquisar por:' => 'Search for:', 'Nuvem de Tags' => 'Tag Cloud',
        'Sem categoria' => 'Uncategorized', 'Adaptação' => 'Adaptation', 'Armas' => 'Weapons', 'Artigos' => 'Articles',
        'Aventuras' => 'Adventures', 'Características' => 'Traits', 'Cenário' => 'Setting', 'Contos' => 'Short Stories',
        'Dicas' => 'Tips', 'Dúvidas' => 'Questions', 'Entrevistas' => 'Interviews', 'Estilos' => 'Styles',
        'Manobras Especiais' => 'Special Maneuvers', 'Narrador' => 'Narrator', 'Novidades' => 'News',
        'Personagens' => 'Characters', 'Regras' => 'Rules', 'Regras de Combate' => 'Combat Rules', 'Vídeos' => 'Videos',
    );
    return isset($en[$texto]) ? $en[$texto] : $texto;
}

add_filter('widget_title', function ($titulo) {
    return sfrpg_ingles() ? sfrpg_termo_en($titulo) : $titulo;
});

add_filter('option_blogdescription', function ($descricao) {
    return sfrpg_ingles() ? 'The best content about Street Fighter RPG since 2009' : $descricao;
});

// Categorias pela lista acima; tags (e outras exceções) pelo campo _en_name do termo.
add_filter('get_term', function ($termo) {
    if (!sfrpg_ingles() || !isset($termo->term_id)) return $termo;
    $en = (string) get_term_meta($termo->term_id, '_en_name', true);
    if ($en !== '') $termo->name = $en;
    elseif ($termo->taxonomy === 'category') $termo->name = sfrpg_termo_en($termo->name);
    $descricao = (string) get_term_meta($termo->term_id, '_en_description', true);
    if ($descricao !== '') $termo->description = $descricao;
    return $termo;
});

// A busca em inglês procura também no título e no texto em inglês.
add_filter('posts_search', function ($sql, $query) {
    global $wpdb;
    if (!sfrpg_ingles() || !$query->is_main_query() || $sql === '') return $sql;
    $termo = '%' . $wpdb->esc_like($query->get('s')) . '%';
    $em_ingles = $wpdb->prepare("EXISTS(SELECT 1 FROM {$wpdb->postmeta} m WHERE m.post_id={$wpdb->posts}.ID AND m.meta_key IN ('_en_title','_en_content') AND m.meta_value LIKE %s)", $termo);
    return preg_replace('/^\s*AND\s+(.*)$/s', " AND (($1) OR $em_ingles)", $sql, 1);
}, 10, 2);

// Widget "Copyrights" do rodapé.
add_filter('widget_text', function ($texto) {
    if (!sfrpg_ingles() || strpos($texto, 'A franquia Street Fighter') === false) return $texto;
    return 'The Street Fighter franchise is property of Capcom, Street Fighter: The Storytelling Game is property of White Wolf, Street Fighter: O Jogo de RPG is property of Editora Talismã. Unless stated otherwise, everything else was written by Luiz Fernando Duarte Jr. If you copy any material of mine, please link to the original.';
});

// A busca feita numa página em inglês continua em inglês.
add_filter('get_search_form', function ($form) {
    return sfrpg_ingles() ? str_replace('</form>', '<input type="hidden" name="lang" value="en-US"></form>', $form) : $form;
});

add_filter('the_title', function ($title, $post_id = 0) {
    if (!sfrpg_ingles() || !$post_id) return $title;
    $en = sfrpg_campo_en($post_id, '_en_title');
    return $en !== '' ? esc_html($en) : $title;
}, 10, 2);

add_filter('single_post_title', function ($title, $post = null) {
    if (!sfrpg_ingles() || !$post) return $title;
    $en = sfrpg_campo_en($post->ID, '_en_title');
    return $en !== '' ? $en : $title;
}, 10, 2);

add_filter('language_attributes', function ($output) {
    return sfrpg_ingles() ? preg_replace('/lang="[^"]*"/', 'lang="en-US"', $output) : $output;
});

// Editor: caixa com o título e o texto (HTML) em inglês.
add_action('add_meta_boxes', function () {
    add_meta_box('sfrpg_en', 'Versão em inglês (?lang=en-US)', function ($post) {
        wp_nonce_field('sfrpg_en', 'sfrpg_en_nonce');
        echo '<p><label>Título<br><input type="text" name="sfrpg_en_title" style="width:100%" value="' . esc_attr(sfrpg_campo_en($post->ID, '_en_title')) . '"></label></p>';
        echo '<p><label>Texto (HTML)<br><textarea name="sfrpg_en_content" rows="16" style="width:100%">' . esc_textarea(sfrpg_campo_en($post->ID, '_en_content')) . '</textarea></label></p>';
    }, array('post', 'page'), 'normal', 'default');
});

add_action('save_post', function ($post_id) {
    if (!isset($_POST['sfrpg_en_nonce']) || !wp_verify_nonce($_POST['sfrpg_en_nonce'], 'sfrpg_en')) return;
    if ((defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) || wp_is_post_revision($post_id) || !current_user_can('edit_post', $post_id)) return;
    foreach (array('_en_title' => 'sfrpg_en_title', '_en_content' => 'sfrpg_en_content') as $meta => $campo) {
        if (!isset($_POST[$campo])) continue;
        $valor = trim(wp_unslash($_POST[$campo]));
        if ($meta === '_en_title') $valor = sanitize_text_field($valor);
        elseif (!current_user_can('unfiltered_html')) $valor = wp_kses_post($valor);
        if ($valor === '') delete_post_meta($post_id, $meta);
        else update_post_meta($post_id, $meta, wp_slash($valor));
    }
});

// A página de documentação da API/MCP (/docs) não entra no menu de páginas: chega-se a ela por "Livros e Materiais".
add_filter('wp_list_pages_excludes', function ($ids) {
    $docs = get_page_by_path('docs');
    if ($docs) $ids[] = $docs->ID;
    return $ids;
});
