// Analisa as fichas para um rebaixamento de Posto (skill rebaixar-posto-sfrpg). Uso, a partir de tools/:
//   node .claude/skills/rebaixar-posto-sfrpg/scripts/analisar.js v2/<pasta> [ficha.js ...]
//       situação atual de cada versão: PC, Posto, somas, mínimos exigidos pelas manobras e simulação do alvo (Posto - 1)
//   ... --conferir [ref] [--queda N]
//       compara com as fichas do git (ref, padrão HEAD): exige Posto N abaixo (padrão 1), PC na faixa, tetos,
//       mesmas manobras, combos e armas, nenhum pré-requisito novo descumprido e nenhum atributo alterado
const vm = require("vm"), fs = require("fs"), path = require("path"), cp = require("child_process");
const { agesProtegidas } = require("../../posto-sfrpg/scripts/protegidas");
const base = fs.readFileSync("manobras.js", "utf8") + ";" + fs.readFileSync("scripts.js", "utf8");
// faixas de PC por Posto: as mesmas médias da skill posto-sfrpg
const MEDIAS = eval("(" + /const MEDIAS = (\{.*?\});/.exec(fs.readFileSync(".claude/skills/posto-sfrpg/scripts/calcular.js", "utf8"))[1] + ")");
function faixa(posto) {
    const min = posto <= 1 ? 0 : Math.floor((MEDIAS[posto - 1] + MEDIAS[posto]) / 2) + 1;
    const max = posto >= 10 ? 999 : Math.floor((MEDIAS[posto] + MEDIAS[posto + 1]) / 2);
    return [min, max];
}
const TECNICAS = ["Soco", "Chute", "Apresamento", "Bloqueio", "Esportes", "Foco"];
const ATRIBUTOS = ["Forca", "Destreza", "Vigor", "Carisma", "Manipulacao", "Aparencia", "Percepcao", "Inteligencia", "Raciocinio"];
function carregar(src, age) {
    const q = age !== "-" ? "?age=" + age : "";
    const loc = { href: "http://x/_character.php" + q, search: q };
    const c = { window: { location: loc }, location: loc, document: { addEventListener() {}, getElementById() { return null; } }, console: { log() {}, warn() {}, error() {} } };
    vm.createContext(c);
    vm.runInContext(base + ";" + src.replace(/^\uFEFF/, "") + ";this.n=npc", c);
    return c;
}
function versoes(src) {
    const vistos = new Set(), lista = [];
    for (const age of ["-", ...new Set([...src.matchAll(/===\s*'([^']+)'/g)].map(m => m[1]))]) {
        const c = carregar(src, age), chave = JSON.stringify(c.n);
        if (!vistos.has(chave)) { vistos.add(chave); lista.push({ age, c }); }
    }
    return lista;
}
const lista = s => (s || "").split(/[,;]/).map(m => m.trim()).filter(Boolean);
const todasManobras = n => [...lista(n.ManobrasEspeciais), ...Object.values(n.Artefatos || {}).flatMap(lista)];
// requisitos (um a um, campo PR) que a ficha não cumpre; o Cibernético e a Criatura Sobrenatural valem como Foco
function descumpridas(c, npc) {
    c.alvo = JSON.parse(JSON.stringify(npc));
    c.nomes = todasManobras(npc);
    return vm.runInContext(`(() => { const p = prepareNpc(alvo); p.Foco = focoEfetivo(p); const tem = nomes.map(n => n.toLowerCase());
        return nomes.flatMap(n => { const m = manobras[chaveManobra(n)];
            return [].concat((m && m.PR) || []).filter(r => !cumprePreRequisito(p, tem, r)).map(r => n + " " + JSON.stringify(r)); }); })()`, c);
}
const tecnicasDe = n => [...TECNICAS.map(t => [t, n[t] || 0]), ...(n.NovasTecnicas || []).map(t => [t.Nome, t.Valor])];
const definir = (n, nome, v) => {
    const nova = (n.NovasTecnicas || []).find(t => t.Nome === nome);
    if (nova) nova.Valor = v; else n[nome] = v;
};
// menor valor de cada técnica que não descumpre nenhum pré-requisito hoje cumprido
function minimos(c, npc) {
    const hoje = descumpridas(c, npc);
    return tecnicasDe(npc).map(([t, v]) => {
        let min = v;
        while (min > 0) {
            const n = JSON.parse(JSON.stringify(npc));
            definir(n, t, min - 1);
            if (descumpridas(c, n).some(m => !hoje.includes(m))) break;
            min--;
        }
        return [t, v, min];
    });
}
function custos(c, npc) {
    c.nomes = todasManobras(npc);
    return vm.runInContext(`nomes.reduce((r, n) => { const m = manobras[chaveManobra(n)] || {};
        r.Chi = Math.max(r.Chi, parseInt(m.Chi) || 0); r.FdV = Math.max(r.FdV, parseInt(m.FdV) || 0); return r; }, { Chi: 0, FdV: 0 })`, c);
}
const calc = (c, npc) => { c.alvo = JSON.parse(JSON.stringify(npc)); return vm.runInContext("calcPC(alvo).PC", c); };

const args = process.argv.slice(2);
const autorizado = args.includes("--autorizado");
if (autorizado) args.splice(args.indexOf("--autorizado"), 1);
const conferir = args.includes("--conferir");
const opcao = (nome, padrao) => { const i = args.indexOf(nome); if (i < 0) return padrao; const v = args[i + 1]; if (v === undefined || v.startsWith("--") || v.startsWith("v2/")) { args.splice(i, 1); return padrao; } args.splice(i, 2); return v; };
const queda = +opcao("--queda", 1), ref = opcao("--conferir", "HEAD");
const arquivos = args.flatMap(a => fs.statSync(a).isDirectory() ? fs.readdirSync(a).filter(f => f.endsWith(".js")).map(f => path.join(a, f)) : [a]);
let falhas = 0;
for (const arq of arquivos) {
    const atuais = versoes(fs.readFileSync(arq, "utf8"));
    const antigas = conferir ? versoes(cp.execSync(`git show ${ref}:./${arq}`, { encoding: "utf8" })) : [];
    const fonte = fs.readFileSync(arq, "utf8");
    const protegidas = autorizado ? [] : agesProtegidas(arq, fonte, a => carregar(fonte, a).n);
    for (const { age, c } of atuais) {
        const n = c.n, rotulo = `${arq}${age === "-" ? "" : "?age=" + age}`;
        if (!conferir) {
            if (protegidas.includes(age)) { console.log(`\n${rotulo} ${n.Nome}: OFICIAL PROTEGIDA, não alterar sem permissão`); continue; }
            const p = n.Posto - queda, [min, max] = faixa(p), custo = custos(c, n);
            console.log(`\n${rotulo} ${n.Nome} [${n.Estilo}] PC ${n.PC} Posto ${n.Posto} → ${p} (PC ${min}-${max}) | G+H ${n.Gloria}+${n.Honra} Chi+FdV ${n.Chi}+${n.ForcaVontade} (máx ${2 * p}) Saúde ${n.Saude} (máx ${Math.min(11 + p, 20)}) | maior custo Chi ${custo.Chi} FdV ${custo.FdV}`);
            console.log("  técnicas atual/mínimo: " + minimos(c, n).map(([t, v, m]) => `${t} ${v}/${m}`).join(", "));
            const d = descumpridas(c, n);
            if (d.length) console.log("  PR já descumprido hoje: " + d.join(", "));
            continue;
        }
        const antes = antigas.find(v => v.age === age).c, a = antes.n, erros = [];
        if (protegidas.includes(age)) {
            const mudou = JSON.stringify(a) !== JSON.stringify(n);
            if (mudou) falhas++;
            console.log(`${mudou ? "!!" : "OK"} ${rotulo}: oficial protegida${mudou ? " FOI ALTERADA (só com permissão: --autorizado)" : ", sem mudança"}`);
            continue;
        }
        const p = a.Posto - queda, [min, max] = faixa(p);
        if (n.Posto !== p) erros.push(`Posto ${n.Posto}, esperado ${p}`);
        if (n.PC < min || n.PC > max) erros.push(`PC ${n.PC} fora de ${min}-${max}`);
        if (n.Gloria + n.Honra > 2 * p) erros.push("Glória + Honra acima do teto");
        if (n.Chi + n.ForcaVontade > 2 * p) erros.push("Chi + FdV acima do teto");
        if (n.Saude > Math.min(11 + p, 20)) erros.push("Saúde acima do teto");
        const custo = custos(c, n);
        if (n.Chi < custo.Chi || n.ForcaVontade < custo.FdV) erros.push("Chi/FdV abaixo do custo de uma manobra");
        c.alvo = n;
        const estilo = vm.runInContext("chiFdVEstilos[alvo.Estilo] || chiFdVEstilos[alvo.Estilo.replace(/\\s*\\(.*\\)$/, '')]", c);
        if (estilo) console.log(`  (inicial do estilo ${n.Estilo}: ${JSON.stringify(estilo)}; ficha Chi ${n.Chi} FdV ${n.ForcaVontade})`);
        for (const k of ["ManobrasEspeciais", "Combos", "Armas", "Artefatos", "NovasTecnicas"])
            if (k === "NovasTecnicas" ? String((a[k] || []).map(t => t.Nome)) !== String((n[k] || []).map(t => t.Nome)) : JSON.stringify(a[k]) !== JSON.stringify(n[k])) erros.push(k + " mudou");
        for (const k of ATRIBUTOS) if (a[k] !== n[k]) erros.push(`atributo ${k} mudou`);
        const novos = descumpridas(c, n).filter(m => !descumpridas(antes, a).includes(m));
        if (novos.length) erros.push("pré-requisito descumprido: " + novos.join(", "));
        // mudanças, para o relatório
        const mud = [];
        for (const k of Object.keys(n)) if (typeof n[k] !== "object" && n[k] !== a[k]) mud.push(`${k} ${a[k]}→${n[k]}`);
        const tec = Object.fromEntries(tecnicasDe(a));
        for (const [t, v] of tecnicasDe(n)) if ((n.NovasTecnicas || []).some(x => x.Nome === t) && tec[t] !== v) mud.push(`${t} ${tec[t]}→${v}`);
        const ant = x => Object.fromEntries((x.Antecedentes || []).map(y => [y.Nome, y.Valor]));
        const aa = ant(a), an = ant(n);
        for (const k of new Set([...Object.keys(aa), ...Object.keys(an)])) if (aa[k] !== an[k]) mud.push(`[${k}] ${aa[k] || 0}→${an[k] || 0}`);
        falhas += erros.length;
        console.log(`${erros.length ? "!!" : "OK"} ${rotulo}: ${mud.join(", ")}${erros.length ? "\n   ERROS: " + erros.join("; ") : ""}`);
    }
}
if (falhas) process.exitCode = 1;
