// Calcula PC, Posto atual e Posto sugerido (tabela fixa da skill posto-sfrpg) de cada versão das fichas.
// Uso (a partir de tools/):
//   node .claude/skills/posto-sfrpg/scripts/calcular.js v2/kof v2/sf/ryu.js [--diff] [--tsv]
// Aceita pastas e arquivos .js. Cada arquivo é avaliado em todas as versões (age) que ele testa
// (`getParameterByName('age') === 'x'` ou `age === 'x'`); versões repetidas (mesmo Nome, Crônica, PC e Posto) saem uma vez.
// --diff mostra só as versões cujo Posto sugerido difere do atual; --tsv imprime em TSV
// (pasta, arquivo, age, nome, crônica, PC, Posto atual, Posto sugerido), no formato lido por aplicar.js depois de editado.
const vm = require("vm"), fs = require("fs"), path = require("path");

// Tabela calibrada em 2026-12-03 (médias de PC por Posto das fichas de v2/rpg e v2/sf, com os Postos 5 e 6 trocados
// para a progressão ficar crescente). Só recalibre quando o usuário pedir (ver SKILL.md).
const MEDIAS = { 1: 116.5, 2: 156.5, 3: 184.8, 4: 206.1, 5: 231.3, 6: 238.0, 7: 257.3, 8: 279.2, 9: 301.3, 10: 341.2 };

const base = fs.readFileSync("manobras.js", "utf8") + ";" + fs.readFileSync("scripts.js", "utf8");
function carregar(arquivo, age) {
    const q = age && age !== "-" ? "?age=" + age : "";
    const loc = { href: "http://x/_character.php" + q, search: q };
    const c = { window: { location: loc }, location: loc, document: { addEventListener() {}, getElementById() { return null; } }, console: { log() {}, warn() {}, error() {} } };
    vm.createContext(c);
    vm.runInContext(base + ";" + fs.readFileSync(arquivo, "utf8").replace(/^﻿/, "") + ";this.n=npc", c);
    return c.n;
}
function postoSugerido(pc) {
    let melhor = 1;
    for (const k of Object.keys(MEDIAS)) if (Math.abs(MEDIAS[k] - pc) < Math.abs(MEDIAS[melhor] - pc)) melhor = +k;
    return melhor;
}

const args = process.argv.slice(2), so = args.includes("--diff"), tsv = args.includes("--tsv");
const arquivos = [];
for (const a of args.filter(x => !x.startsWith("--"))) {
    if (fs.statSync(a).isDirectory()) for (const f of fs.readdirSync(a).filter(f => f.endsWith(".js"))) arquivos.push(path.join(a, f));
    else arquivos.push(a);
}
for (const arq of arquivos) {
    const src = fs.readFileSync(arq, "utf8");
    const ages = ["-", ...new Set([...src.matchAll(/===\s*'([^']+)'/g)].map(m => m[1]))];
    const vistos = new Set();
    for (const age of ages) {
        let n;
        try { n = carregar(arq, age); } catch (e) { continue; }
        if (!n) continue;
        const chave = [n.Nome, n.Cronica, n.PC, n.Posto].join("|");
        if (vistos.has(chave)) continue;
        vistos.add(chave);
        const sug = postoSugerido(n.PC);
        if (so && sug === +n.Posto) continue;
        const pasta = path.basename(path.dirname(arq)), nome = path.basename(arq);
        if (tsv) console.log([pasta, nome, age, n.Nome, n.Cronica || "", n.PC, n.Posto, sug].join("\t"));
        else console.log(`${pasta}/${nome}${age === "-" ? "" : "?age=" + age}  ${n.Nome} (${n.Cronica || "—"})  PC ${n.PC}  Posto ${n.Posto} → sugerido ${sug}`);
    }
}
