<?php
/*
Plugin Name: SFRPG - Banners lado a lado
Description: Nos posts com a tag "personagem", mostra os banners das listas cruzadas dois por linha.
Deploy: enviar por FTP para public/wp-content/mu-plugins/ (mu-plugin, carrega sozinho, sem ativação).
*/

add_action('wp_head', function () {
    if (!is_singular('post') || !has_tag('personagem')) return;
    // Banner de lista: parágrafo (ou o link solto) cujo conteúdo é uma imagem com link para outro post; o vídeo do YouTube entra junto.
    // Os botões de planilha e as imagens sem link não entram.
    ?>
<style id="sfrpg-banners">
.entry-content > p[align="center"]:has(> a[href*="/post/"] > img:only-child),
.entry-content > p:has(> a[href*="/post/"] > img[width="450"]:only-child):not(:has(> :nth-child(2))),
.entry-content > a[href*="/post/"]:has(> img[width="450"]:only-child),
.entry-content > p:has(> iframe[src*="youtube"]:only-child) {
    display: inline-block;
    width: calc(50% - 4px);
    margin: 0 0 8px;
    vertical-align: middle;
}
.entry-content a[href*="/post/"] > img[width="450"] {
    display: block;
    width: 100%;
    height: auto;
}
.entry-content > p > iframe[src*="youtube"]:only-child {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
}
@media (max-width: 600px) {
    .entry-content > p[align="center"]:has(> a[href*="/post/"] > img:only-child),
    .entry-content > p:has(> a[href*="/post/"] > img[width="450"]:only-child):not(:has(> :nth-child(2))),
    .entry-content > a[href*="/post/"]:has(> img[width="450"]:only-child),
    .entry-content > p:has(> iframe[src*="youtube"]:only-child) {
        display: block;
        width: auto;
        margin-bottom: 24px;
    }
}
</style>
    <?php
});
