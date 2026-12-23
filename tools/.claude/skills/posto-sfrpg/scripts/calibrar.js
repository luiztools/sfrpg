// Médias de PC por Posto, só com as versões OFICIAIS dos livros (protegidas.js), sem capangas (decisão do usuário em 2026-12-23).
// Uso (a partir de tools/): node .claude/skills/posto-sfrpg/scripts/calibrar.js
const cp = require("child_process"), fs = require("fs");
const calc = __dirname + "/calcular.js";
const grupos = {};
for (const d of fs.readdirSync("v2").filter(d => fs.statSync("v2/" + d).isDirectory())) {
    for (const linha of cp.execFileSync("node", [calc, "v2/" + d, "--tsv"], { encoding: "utf8", maxBuffer: 1 << 26 }).split("\n")) {
        const c = linha.split("\t"), marcas = c[9] || "";
        if (marcas.includes("oficial:") && !marcas.includes("[capanga]")) (grupos[+c[6]] = grupos[+c[6]] || []).push(+c[5]);
    }
}
const posto = Object.keys(grupos).map(Number).sort((a, b) => a - b);
const medias = posto.map(p => grupos[p].reduce((s, x) => s + x, 0) / grupos[p].length);
posto.forEach((p, i) => console.log(`Posto ${p}: n=${grupos[p].length} média=${medias[i].toFixed(1)}${i && medias[i] < medias[i - 1] ? "  !! inversão" : ""}`));
