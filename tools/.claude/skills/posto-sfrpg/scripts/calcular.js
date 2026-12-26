// Calcula PC, Posto atual e Posto sugerido (tabela fixa da skill posto-sfrpg) de cada versão das fichas.
// Uso (a partir de tools/):
//   node .claude/skills/posto-sfrpg/scripts/calcular.js v2/kof v2/sf/ryu.js [--diff] [--tsv]
// Aceita pastas e arquivos .js. Cada arquivo é avaliado em todas as versões (age) que ele testa
// (`getParameterByName('age') === 'x'` ou `age === 'x'`); versões repetidas (mesmo Nome, Crônica, PC e Posto) saem uma vez.
// --diff mostra só as versões cujo Posto sugerido difere do atual; --tsv imprime em TSV
// (pasta, arquivo, age, nome, crônica, PC, Posto atual, Posto sugerido, XP, marcas, XP de combate, XP livre), no formato lido por aplicar.js depois de editado.
const vm = require("vm"), fs = require("fs"), path = require("path");
const { agesProtegidas, lerCapangas, chaveFicha, ehPatente } = require("./protegidas");

// Tabela calibrada em 2026-12-23 (médias de PC por Posto das fichas de v2/rpg e v2/sf). Só recalibre quando o usuário pedir (ver SKILL.md).
const MEDIAS = { 1: 168.4, 2: 216.5, 3: 246.6, 4: 255.8, 5: 271.1, 6: 271.2, 7: 293.6, 8: 333.6, 9: 334.8, 10: 362.0 };

const base = fs.readFileSync("manobras.js", "utf8") + ";" + fs.readFileSync("scripts.js", "utf8");
function carregar(arquivo, age) {
    const q = age && age !== "-" ? "?age=" + age : "";
    const loc = { href: "http://x/_character.php" + q, search: q };
    const c = { window: { location: loc }, location: loc, document: { addEventListener() {}, getElementById() { return null; } }, console: { log() {}, warn() {}, error() {} } };
    vm.createContext(c);
    vm.runInContext(base + ";" + fs.readFileSync(arquivo, "utf8").replace(/^﻿/, "") + ";this.n=npc;if(npc)calcXP(npc)", c);
    return c.n;
}
const { RAZAO: RAZAO_XP_LIVRE } = require("./xplivre");//XP livre de referência = 0,46 x XP de combate (SKILL.md, "XP livre")
//XP zero = personagem recém-criado: Posto 1 com certeza; o PC só decide quando há XP gasto
function postoSugerido(pc, xp) {
    if (xp <= 0) return 1;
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
(async () => {
const capangas = await lerCapangas();
if (!capangas) console.error("!! sem acesso ao blog: capangas NÃO identificados, confira a tag `capanga` de cada um");
//teto dos capangas (decisão do usuário em 2026-12-23): PC do Genin Matador, o capanga oficial mais forte, e XP do
//Guerreiro (capangas.js), o segundo
const teto = { PC: carregar("v2/rpg/genin-matador.js", "-").PC, XPTotal: carregar("v2/rpg/capangas.js", "guerreiro").XPTotal };
for (const arq of arquivos) {
    const src = fs.readFileSync(arq, "utf8");
    const protegidas = agesProtegidas(arq, src, a => carregar(arq, a));
    const ages = ["-", ...new Set([...src.matchAll(/===\s*'([^']+)'/g)].map(m => m[1]))];
    const vistos = new Set();
    for (const age of ages) {
        let n;
        try { n = carregar(arq, age); } catch (e) { continue; }
        if (!n) continue;
        const chave = [n.Nome, n.Cronica, n.PC, n.Posto].join("|");
        if (vistos.has(chave)) continue;
        vistos.add(chave);
        const patente = ehPatente(arq, age), capanga = !patente && !!capangas && capangas.has(chaveFicha(arq, age)), oficial = protegidas.includes(age);
        //oficial protegida fica como está; capanga é sempre Posto 1, com PC até o do Genin Matador e XP até o do Guerreiro
        const sug = oficial || patente ? +n.Posto : capanga ? 1 : postoSugerido(n.PC, n.XPTotal);
        //XP que o PC mede (Técnicas, Físicos, Mentais, Manobras, Combos, Saúde) e XP que ele ignora (Sociais, Habilidades, Antecedentes)
        const xpCombate = n.XPTecnicas + n.XPFisicos + n.XPMentais + n.XPManobras + n.XPCombos + n.XPSaude, xpLivre = n.XPTotal - xpCombate;
        const erroCapanga = capanga && (+n.Posto !== 1 || n.PC > teto.PC || n.XPTotal > teto.XPTotal);
        const marcas = (oficial ? " [oficial: não alterar sem permissão]" : "") + (capanga ? " [capanga]" : "") + (erroCapanga ? ` !! capanga: Posto 1, PC até ${teto.PC} e XP até ${teto.XPTotal}` : "");
        if (so && sug === +n.Posto && !erroCapanga) continue;
        const pasta = path.basename(path.dirname(arq)), nome = path.basename(arq);
        if (tsv) console.log([pasta, nome, age, n.Nome, n.Cronica || "", n.PC, n.Posto, sug, n.XPTotal, marcas.trim(), xpCombate, xpLivre].join("\t"));
        else console.log(`${pasta}/${nome}${age === "-" ? "" : "?age=" + age}  ${n.Nome} (${n.Cronica || "—"})  XP ${n.XPTotal} (combate ${xpCombate} + livre ${xpLivre}, referência ${Math.round(RAZAO_XP_LIVRE * xpCombate)})  PC ${n.PC}  Posto ${n.Posto} → sugerido ${sug}${marcas}`);
    }
}
})();
