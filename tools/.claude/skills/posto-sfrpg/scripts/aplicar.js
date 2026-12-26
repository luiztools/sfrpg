// Aplica Postos novos nas fichas, versão por versão, e confere o resultado.
// Uso (a partir de tools/):
//   node .claude/skills/posto-sfrpg/scripts/aplicar.js alvos.txt            # simulação (não grava)
//   node .claude/skills/posto-sfrpg/scripts/aplicar.js alvos.txt --gravar   # grava
// alvos.txt: uma linha por versão, "<pasta> <arquivo.js> <age> <Posto>" (age "-" = versão padrão), ex.:
//   tekken jack.js tk8 9
//   sf vega.js sf2 9
// Para cada versão, descobre qual linha "Posto: N" ou "x.Posto = N" a define (trocando cada uma por um marcador e
// vendo quais versões mudam) e edita a que afeta menos versões. Depois avalia todas as versões e avisa (!!) quando:
// a versão não tem linha literal (Posto herdado ou calculado, ex.: Math.min(x.Posto + 1, 9): edite à mão);
// o valor final difere do pedido; ou outra versão mudou junto ("colateral": se for só sinônimo, como sf3 = sf5,
// sf4 = sf2, alossauro = padrão, está certo; senão, acrescente um `personagem.Posto = N` na função da versão).
// Preserva BOM e o resto do arquivo.
const vm = require("vm"), fs = require("fs");
const base = fs.readFileSync("manobras.js", "utf8") + ";" + fs.readFileSync("scripts.js", "utf8");
const { agesProtegidas } = require("./protegidas");
const gravar = process.argv.includes("--gravar");
function rodar(src, age) {
    const q = age && age !== "-" ? "?age=" + age : "";
    const loc = { href: "http://x/_character.php" + q, search: q };
    const c = { window: { location: loc }, location: loc, document: { addEventListener() {}, getElementById() { return null; } }, console: { log() {}, warn() {}, error() {} } };
    vm.createContext(c);
    vm.runInContext(base + ";" + src + ";this.n=npc", c);
    return c.n;
}
const alvos = {};
for (const l of fs.readFileSync(process.argv[2], "utf8").split("\n")) {
    if (!l.trim() || l.trim()[0] === "#") continue;
    const [d, f, a, v] = l.trim().split(/\s+/);
    (alvos[`v2/${d}/${f}`] = alvos[`v2/${d}/${f}`] || {})[a] = +v;
}
for (const [arq, tg] of Object.entries(alvos)) {
    const raw = fs.readFileSync(arq), bom = raw[0] === 0xef;
    const src = raw.toString("utf8").replace(/^﻿/, "");
    const ages = ["-", ...new Set([...src.matchAll(/===\s*'([^']+)'/g)].map(m => m[1]))];
    const antes = {};
    for (const a of ages) { try { antes[a] = rodar(src, a).Posto; } catch (e) {} }
    const linhas = src.split("\n"), pl = [];
    linhas.forEach((l, i) => { if (/Posto(\s*:\s*|\s*=\s*)\d+/.test(l)) pl.push(i); });
    const efeito = {};
    for (const i of pl) {
        const L = linhas.slice();
        L[i] = L[i].replace(/(Posto\s*[:=]\s*)\d+/, "$177");
        efeito[i] = [];
        for (const a of ages) { try { if (rodar(L.join("\n"), a).Posto === 77) efeito[i].push(a); } catch (e) {} }
    }
    const L = linhas.slice(), avisos = [];
    for (const [a, v] of Object.entries(tg)) {
        const cand = pl.filter(i => efeito[i].includes(a)).sort((x, y) => efeito[x].length - efeito[y].length);
        if (!cand.length) { avisos.push(`${a}: nenhuma linha literal`); continue; }
        L[cand[0]] = L[cand[0]].replace(/(Posto\s*[:=]\s*)\d+/, "$1" + v);
    }
    const novo = L.join("\n"), depois = {};
    for (const a of ages) { try { depois[a] = rodar(novo, a).Posto; } catch (e) {} }
    for (const [a, v] of Object.entries(tg)) if (depois[a] !== v) avisos.push(`${a}: queria ${v}, ficou ${depois[a]}`);
    for (const a of ages) if (!(a in tg) && depois[a] !== antes[a]) avisos.push(`${a}: colateral ${antes[a]}->${depois[a]}`);
    //oficiais dos livros (protegidas.js) só mudam com permissão do usuário (--autorizado)
    const mudadas = agesProtegidas(arq, src, x => rodar(src, x)).filter(x => depois[x] !== antes[x]);
    let bloqueado = false;
    if (mudadas.length && !process.argv.includes("--autorizado")) { bloqueado = true; avisos.push(`versão oficial protegida (${mudadas}): nada gravado; só com permissão (--autorizado)`); }
    //o Posto de livro da versão SF2 dos 16 de SF2 não muda nem com --autorizado (v2/sf/REGRAS.md)
    if (mudadas.length && /(^|\/)sf\//.test(arq)) { bloqueado = true; avisos.push("Posto do livro dos 16 de SF2 nunca muda, nada gravado"); }
    console.log(`${arq}: ` + Object.entries(tg).map(([a, v]) => `${a} ${antes[a]}->${depois[a]}`).join(", ") + (avisos.length ? "  !! " + avisos.join("; ") : ""));
    if (gravar && !bloqueado && novo !== src) fs.writeFileSync(arq, (bom ? "﻿" : "") + novo);
}
