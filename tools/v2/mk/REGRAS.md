# Regras da franquia Mortal Kombat (pasta `v2/mk/`)

Complementa a skill `personagem-sfrpg`: o que estiver lá vale aqui, e estas regras valem só para personagens desta pasta.

- **Tag da franquia (obrigatória em todo personagem desta pasta):** `mortal kombat` (`term_taxonomy_id` 221).
- **Banner da franquia (todo personagem desta pasta):** sempre a versão 1024x576 exibida em 474x267, nunca o original de 1200px: `<a href="https://www.sfrpg.com.br/post/mortal-kombat"><img class="size-large wp-image-8009 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2025/08/mortal-kombat-banner-1024x576.jpg" alt="" width="474" height="267" /></a>`. Banners de clã/grupo seguem o mesmo padrão (ex.: Black Dragon: `wp-image-7957`, `black-dragon-banner-1024x576.jpg`, 474x267).
- **Crédito** (ebook Mortal Kombat da Shotokan RPG): `<em>Adaptação extraída e modificada a partir do ebook Mortal Kombat da Shotokan RPG, créditos aos seus autores.</em>`
- **Versões e botões:** `mk1`, `mk4`, `mka`, `mkx` (botões `planilha-mk1`, `planilha-mk4`, `planilha-mka`, `planilha-mkx`). Valores comuns de `age`: `mk2`, `mk3`, `mk4`, `mkx`.
- **Versão corrompida/desperta:** modelo na seção "Shinnok Corrompido" do post `shinnok` (`age=corrompido`).
- **Slugs:** o Goro de MK é `goro-mk`, o Kai é `kai-mk` e a Jade é `jade-mk` (`goro` e `kai` são outros posts; `jade` é desambiguação com a Jade da Shadaloo, `jade-sf`).
- **Tarkatan, Centaurian e Shokan:** todo personagem com um desses antecedentes (em qualquer versão da ficha) entra na lista de personagens do post do antecedente (`tarkatan`, `centaurian` ou `shokan`), em ordem alfabética, no formato das "Listas cruzadas" da skill `personagem-sfrpg`. Ache-os com `grep -rlE 'newCaracteristica\("(Tarkatan|Centaurian|Shokan)"' v2`.
- **Espectro e Irmão das Sombras:** todo personagem com o antecedente Espectro ou Irmão das Sombras (em qualquer versão da ficha) recebe o banner `espectro.jpg` (anexo 14958) linkando para a seção do antecedente no post `netherrealm`, e a tag correspondente: `espectro` (`term_taxonomy_id` 334) ou `irmao das sombras` (335). Também tem que estar listado na lista do antecedente no post `netherrealm` (ver "Listas cruzadas" na skill `personagem-sfrpg`).
  - Espectro: `<p align="center"><a href="https://www.sfrpg.com.br/post/netherrealm#espectros"><img class="size-full wp-image-14958 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/11/espectro.jpg" alt="Espectro" width="450" height="253" /></a></p>`
  - Irmão das Sombras: `<p align="center"><a href="https://www.sfrpg.com.br/post/netherrealm#irmaos-das-sombras"><img class="size-full wp-image-14958 aligncenter" src="https://www.sfrpg.com.br/wp-content/uploads/2026/11/espectro.jpg" alt="Irmãos das Sombras" width="450" height="253" /></a></p>`
