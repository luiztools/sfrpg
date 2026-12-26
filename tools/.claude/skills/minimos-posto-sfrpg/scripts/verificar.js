// Verifica se cada ficha de v2/ cumpre o mínimo de um personagem de Posto 1 (criação inteira gasta + valores mínimos).
// Uso (a partir de tools/):
//   node .claude/skills/minimos-posto-sfrpg/scripts/verificar.js v2/pit-fighter [v2/sf/ryu.js ...] [--so-falhas] [--exceto-capangas]
// Aceita pastas e arquivos .js; avalia cada versão (age) como o posto-sfrpg/calcular.js. Códigos de saída: 0 sempre.
// Cada problema sai como "ERRO" (viola regra mínima da skill personagem-sfrpg) ou "AVISO" (criação não gasta por inteiro
// ou Posto fora do esperado). Regras: ver SKILL.md desta pasta.
const vm = require("vm"), fs = require("fs"), path = require("path");
const { agesProtegidas, lerCapangas, chaveFicha, ehPatente } = require("../../posto-sfrpg/scripts/protegidas");

const base = fs.readFileSync("manobras.js", "utf8") + ";" + fs.readFileSync("scripts.js", "utf8");
function carregar(arquivo, age) {
    const q = age && age !== "-" ? "?age=" + age : "";
    const loc = { href: "http://x/_character.php" + q, search: q };
    const c = { window: { location: loc }, location: loc, document: { addEventListener() {}, getElementById() { return null; } }, console: { log() {}, warn() {}, error() {} } };
    vm.createContext(c);
    // calcXP preenche BonusAtributo/BonusPoder/PPCriacao...; normalizarNomeManobra etc. vêm de manobras.js/scripts.js
    vm.runInContext(base + ";" + fs.readFileSync(arquivo, "utf8").replace(/^﻿/, "") + ";this.n=calcXP(npc);this.api={criacaoAtributos,priorizaMentais,chiFdVEstilos,temNaturezaAnimal,getPontosPoder,normalizarNomeManobra,maiorSomaAte}", c);
    return { n: c.n, api: c.api };
}

//teto dos capangas: PC do Genin Matador (capanga oficial mais forte) e XP do Guerreiro (o segundo)
const teto = { PC: carregar("v2/rpg/genin-matador.js", "-").n.PC, XPTotal: carregar("v2/rpg/capangas.js", "guerreiro").n.XPTotal };
const args = process.argv.slice(2);
const soFalhas = args.includes("--so-falhas"), semCapangas = args.includes("--exceto-capangas");
const arquivos = [];
for (const a of args.filter(x => !x.startsWith("--"))) {
    if (fs.statSync(a).isDirectory()) for (const f of fs.readdirSync(a).filter(f => f.endsWith(".js"))) arquivos.push(path.join(a, f));
    else arquivos.push(a);
}

const soma = (n, campos) => campos.reduce((t, c) => t + (Number(n[c]) || 0), 0);
function verificar(n, api, temTag) {
    const erros = [], avisos = [];
    const capanga = temTag || Number(n.Saude) < 10;
    const posto = Number(n.Posto) || 0;
    if (posto < 1) erros.push(`Posto ${n.Posto} (mínimo 1)`);
    const c = api.criacaoAtributos(n);
    const extra = n.BonusAtributo || 0;//pontos bônus da criação que viraram atributo (ficam em qualquer grupo)
    const fis = soma(n, ["Forca", "Destreza", "Vigor"]), men = soma(n, ["Percepcao", "Inteligencia", "Raciocinio"]), soc = soma(n, ["Carisma", "Manipulacao", "Aparencia"]);
    const minFis = 3 + c.Fisicos, minMen = 3 + c.Mentais, minSoc = 3 + c.Sociais;
    // atributos: mínimo 1 cada (exceto motivo no post: aviso)
    for (const a of ["Forca", "Destreza", "Vigor", "Carisma", "Manipulacao", "Aparencia", "Percepcao", "Inteligencia", "Raciocinio"])
        if ((Number(n[a]) || 0) < 1) avisos.push(`${a} ${n[a]} (atributo abaixo de 1 só com motivo no post)`);
    // somas mínimas (skill personagem-sfrpg): físicos 10 / mentais 8 (Kabaddi e Soul Power ao contrário)
    const regraFis = api.priorizaMentais(n) ? 8 : 10, regraMen = api.priorizaMentais(n) ? 10 : 8;
    if (!capanga) {
        if (fis < regraFis) erros.push(`Atributos Físicos somam ${fis} (mínimo ${regraFis})`);
        if (men < regraMen) erros.push(`Atributos Mentais somam ${men} (mínimo ${regraMen})`);
    }
    // criação inteira gasta: 3 + pontos da criação em cada grupo (+ pontos bônus de atributo, em qualquer grupo)
    const totalAttr = fis + men + soc, minTotalAttr = minFis + minMen + minSoc + extra;
    if (!capanga && totalAttr < minTotalAttr)
        avisos.push(`Atributos F/M/S ${fis}/${men}/${soc}: criação gasta é ${minFis}/${minMen}/${minSoc}${extra ? ` + ${extra} de bônus` : ""} (total mínimo ${minTotalAttr}, tem ${totalAttr})`);
    // técnicas
    const tecnicas = soma(n, ["Soco", "Chute", "Bloqueio", "Apresamento", "Esportes", "Foco"]) + (n.NovasTecnicas || []).reduce((t, x) => t + (Number(x.Valor) || 0), 0);
    if (!capanga && tecnicas < 8) erros.push(`Técnicas somam ${tecnicas} (mínimo 8)`);
    // habilidades (criação: talentos 9/7, perícias 7, conhecimentos 4/9)
    const m = api.priorizaMentais(n);
    const ha = (campos, novos) => soma(n, campos) + (novos || []).reduce((t, x) => t + (Number(x.Valor) || 0), 0);
    const tal = ha(["Prontidao", "Perspicacia", "Interrogacao", "Intimidacao", "Manha", "Labia"], n.NovosTalentos);
    const per = ha(["LutaCega", "Conducao", "Lideranca", "Seguranca", "Furtividade", "Sobrevivencia"], n.NovasPericias);
    const con = ha(["Arena", "Computador", "Investigacao", "Medicina", "Misterios", "Estilos"], n.NovosConhecimentos);
    if (!capanga) {
        if (tal < (m ? 7 : 9)) avisos.push(`Talentos somam ${tal} (criação dá ${m ? 7 : 9})`);
        if (per < 7) avisos.push(`Perícias somam ${per} (criação dá 7)`);
        if (con < (m ? 9 : 4)) avisos.push(`Conhecimentos somam ${con} (criação dá ${m ? 9 : 4})`);
    }
    // antecedentes: 5 pontos da criação (+ bônus que sobrou)
    const ant = (n.Antecedentes || []).reduce((t, a) => t + (Number(a.Valor) || 0), 0);
    if (!capanga && ant < 5 + (n.BonusAntecedente || 0)) avisos.push(`Antecedentes somam ${ant} (criação dá ${5 + (n.BonusAntecedente || 0)})`);
    // Pontos de Poder da criação
    const espec = (n.ManobrasEspeciais || "").split(/[,;]/).map(s => s.trim()).filter(Boolean);
    const pps = espec.map(s => api.getPontosPoder(api.normalizarNomeManobra(s), n)).filter(v => v > 0);
    const gastos = pps.length ? api.maiorSomaAte(pps, n.PPCriacao) : 0;
    if (!capanga && gastos < n.PPCriacao) avisos.push(`Pontos de Poder: ${gastos} de ${n.PPCriacao} da criação gastos em manobras (${pps.reduce((t, v) => t + v, 0)} PP no total)`);
    if ((n.XPManobrasSemDados || []).length) avisos.push(`manobras sem dados (valem 0 PP): ${n.XPManobrasSemDados.join(", ")}`);
    // Chi, FdV, Saúde, Honra/Glória
    const estilo = String(n.Estilo || "").trim();
    const ini = api.chiFdVEstilos[estilo] || api.chiFdVEstilos[estilo.split("(")[0].trim()];
    if (!ini) avisos.push(`estilo "${estilo}" fora de chiFdVEstilos`);
    else if (!capanga) {
        if (n.Chi < ini.Chi) erros.push(`Chi ${n.Chi} abaixo do inicial do estilo (${ini.Chi})`);
        if (n.ForcaVontade < ini.FdV) erros.push(`Força de Vontade ${n.ForcaVontade} abaixo do inicial do estilo (${ini.FdV})`);
    }
    if (!capanga && n.Saude < 9 + posto) erros.push(`Saúde ${n.Saude} abaixo de 9 + Posto (${9 + posto})`);
    if (capanga && !temTag && n.Saude < 10) avisos.push(`Saúde ${n.Saude} < 10: só vale se for capanga (tag capanga)`);
    if (!capanga && (Number(n.Honra) || 0) + (Number(n.Gloria) || 0) < 3) erros.push(`Honra + Glória somam ${(Number(n.Honra) || 0) + (Number(n.Gloria) || 0)} (mínimo 3)`);
    // XP e PC
    if (temTag && (posto !== 1 || n.PC > teto.PC || n.XPTotal > teto.XPTotal)) erros.push(`capanga é Posto 1, com PC até ${teto.PC} e XP até ${teto.XPTotal}(Genin Matador e Guerreiro; está com Posto ${posto}, PC ${n.PC} e XP ${n.XPTotal})`);
    if (n.XPTotal < 0) erros.push(`XP total negativo (${n.XPTotal})`);
    if (!capanga && posto === 1 && n.XPTotal > 0 && n.PC > 192) avisos.push(`Posto 1, mas PC ${n.PC} passa da faixa (até 192)`);
    if (posto > 1) avisos.push(`Posto ${posto}: não é uma ficha de Posto 1`);
    return { erros, avisos };
}

(async () => {
const capangas = await lerCapangas();
if (!capangas) console.error("!! sem acesso ao blog: capangas só identificados pela Saúde menor que 10");
let total = 0, comErro = 0, comAviso = 0, semPosto1 = [];
const porPersonagem = {};
for (const arq of arquivos) {
    const src = fs.readFileSync(arq, "utf8");
    const ages = ["-", ...new Set([...src.matchAll(/===\s*'([^']+)'/g)].map(m => m[1]))];
    const vistos = new Set();
    const protegidas = agesProtegidas(arq, src, a => npcDe(arq, a));
    for (const age of ages) {
        let r;
        if (protegidas.includes(age)) avisosOficiais.add(`${path.basename(arq)}${age === "-" ? "" : "?age=" + age}`);
        try { r = carregar(arq, age); } catch (e) { console.log(`${path.basename(arq)}?age=${age}: falha ao carregar (${e.message})`); continue; }
        if (!r.n) continue;
        const chave = [r.n.Nome, r.n.Cronica, r.n.PC, r.n.Posto].join("|");
        if (vistos.has(chave)) continue;
        vistos.add(chave);
        const { erros, avisos } = verificar(r.n, r.api, !ehPatente(arq, age) && !!capangas && capangas.has(chaveFicha(arq, age)));
        total++;
        if (erros.length) comErro++;
        if (avisos.length) comAviso++;
        const id = `${path.basename(path.dirname(arq))}/${path.basename(arq)}`;
        (porPersonagem[id] = porPersonagem[id] || []).push(Number(r.n.Posto));
        if (soFalhas && !erros.length && !avisos.length) continue;
        console.log(`${id}${age === "-" ? "" : "?age=" + age}${protegidas.includes(age) ? " [oficial: não alterar sem permissão]" : ""}  ${r.n.Nome}  Posto ${r.n.Posto}  PC ${r.n.PC}  XP ${r.n.XPTotal}`);
        for (const e of erros) console.log("   ERRO  " + e);
        for (const a of avisos) console.log("   AVISO " + a);
    }
}
for (const [id, postos] of Object.entries(porPersonagem)) if (!postos.includes(1)) semPosto1.push(`${id} (Postos ${postos.join(", ")})`);
console.log(`\n${total} ficha(s): ${comErro} com ERRO, ${comAviso} com AVISO.`);
console.log(semPosto1.length ? `Sem nenhuma versão de Posto 1 (${semPosto1.length}): ${semPosto1.join("; ")}` : "Todo personagem tem pelo menos uma versão de Posto 1.");
})();
