// Médias de PC e de XP por Posto, só com as versões OFICIAIS dos livros (protegidas.js), sem capangas (decisão do usuário em 2026-12-23).
// Uso (a partir de tools/): node .claude/skills/posto-sfrpg/scripts/calibrar.js
const cp = require("child_process"), fs = require("fs");
const calc = __dirname + "/calcular.js";
const grupos = {}, gx = {};
for (const d of fs.readdirSync("v2").filter(d => fs.statSync("v2/" + d).isDirectory())) {
    for (const linha of cp.execFileSync("node", [calc, "v2/" + d, "--tsv"], { encoding: "utf8", maxBuffer: 1 << 26 }).split("\n")) {
        const c = linha.split("\t"), marcas = c[9] || "";
        //Balrog (SF2) é Posto 9 no livro e na ficha, mas muito mais fraco que os demais: na calibragem conta como Posto 8 (decisão do usuário em 2026-12-27)
        if (c[0] === "sf" && c[1] === "balrog.js" && c[2] === "-") c[6] = "8";
        //Carta Branca (rpg/agente-especial.js) é Posto 2 do livro com PC de Posto 3: exceção, fora da média (decisão do usuário em 2026-12-27)
        if (c[0] === "rpg" && c[1] === "agente-especial.js" && c[2] === "carta-branca") continue;
        if (marcas.includes("oficial:") && !marcas.includes("[capanga]")) { (grupos[+c[6]] = grupos[+c[6]] || []).push(+c[5]); (gx[+c[6]] = gx[+c[6]] || []).push([+c[8], +c[10], +c[11]]); }
    }
}
const posto = Object.keys(grupos).map(Number).sort((a, b) => a - b);
const medias = posto.map(p => grupos[p].reduce((s, x) => s + x, 0) / grupos[p].length);
posto.forEach((p, i) => console.log(`Posto ${p}: n=${grupos[p].length} média=${medias[i].toFixed(1)}${i && medias[i] < medias[i - 1] ? "  !! inversão" : ""}`));
console.log("\nXP por Posto: total = combate (o que o PC mede) + livre (Sociais, Habilidades, Antecedentes)");
const med = (l, i) => l.reduce((s, v) => s + v[i], 0) / l.length;
posto.forEach(p => console.log(`Posto ${p}: n=${gx[p].length} total=${med(gx[p], 0).toFixed(1)} combate=${med(gx[p], 1).toFixed(1)} livre=${med(gx[p], 2).toFixed(1)}`));
