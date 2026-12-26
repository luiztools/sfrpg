// XP de combate x XP livre de uma ficha (skill posto-sfrpg, seção "XP livre"), usado por calcular.js, reduzir.js e elevar.js.
// XP de combate = o que o PC mede (Técnicas, Físicos, Mentais, Manobras, Combos, Saúde); XP livre = o que o PC ignora
// (Sociais, Habilidades, Antecedentes). O XP não define o Posto: serve para ajustar o que não entra no PC.
// Referência (decisão do usuário em 2026-12-25): XP livre ≈ RAZAO x XP de combate (razão média das oficiais dos livros).
const RAZAO = 0.46;
const SOCIAIS = ["Carisma", "Manipulacao", "Aparencia"];
const HAB_FIXAS = ["Prontidao", "Perspicacia", "Interrogacao", "Intimidacao", "Manha", "Labia", "LutaCega", "Conducao", "Lideranca", "Seguranca", "Furtividade", "Sobrevivencia", "Arena", "Computador", "Investigacao", "Medicina", "Misterios", "Estilos"];
const HAB_NOVAS = ["NovosTalentos", "NovasPericias", "NovosConhecimentos"];
//antecedentes que entram no PC ou nas manobras: não são candidatos
const ANTECEDENTE_DO_PC = /^(Cibern|Elemental|Criatura Sobrenatural|Híbrido Animal|Fúria Assassina|Artefato)/i;

const clone = o => JSON.parse(JSON.stringify(o));
function xp(c, n) { c.alvo = clone(n); return vm_run(c, "calcXP(alvo);alvo"); }
function vm_run(c, code) { return require("vm").runInContext(code, c); }

// divide o XP da ficha (npc já com calcXP feito ou não) em combate e livre
function dividir(c, n) {
    const x = xp(c, n), combate = x.XPTecnicas + x.XPFisicos + x.XPMentais + x.XPManobras + x.XPCombos + x.XPSaude;
    return { combate, livre: x.XPTotal - combate, total: x.XPTotal, ref: Math.round(RAZAO * combate) };
}

// candidatos que o PC ignora, com o custo em XP de mexer 1 ponto (dir = -1 reduz, +1 aumenta; só os que cabem em 0..5)
function candidatos(c, n, dir) {
    const base = xp(c, n).XPTotal, lista = [];
    const tenta = (grupo, nome, valor, aplica) => {
        if (valor + dir < 0 || valor + dir > 5) return;
        const x = clone(n); aplica(x, valor + dir);
        const d = xp(c, x).XPTotal - base;
        if (d) lista.push({ grupo, nome, valor, xp: d });
    };
    for (const k of SOCIAIS) if (n[k] > (dir < 0 ? 1 : 0)) tenta("Social", k, n[k], (x, v) => { x[k] = v; });
    for (const k of HAB_FIXAS) if (n[k] || dir > 0) tenta("Habilidade", k, n[k] || 0, (x, v) => { x[k] = v; });
    for (const g of HAB_NOVAS) (n[g] || []).forEach((h, i) => tenta("Habilidade", h.Nome, h.Valor, (x, v) => { x[g][i].Valor = v; }));
    (n.Antecedentes || []).forEach((a, i) => { if (!ANTECEDENTE_DO_PC.test(a.Nome)) tenta("Antecedente", a.Nome, a.Valor, (x, v) => { x.Antecedentes[i].Valor = v; }); });
    // técnicas de ataque fora das três maiores (o PC só conta as três; empate: a primeira da lista fica)
    const ataque = [["Soco", n.Soco || 0], ["Chute", n.Chute || 0], ["Apresamento", n.Apresamento || 0], ["Foco", n.Foco || 0], ...(n.NovasTecnicas || []).map(t => [t.Nome, t.Valor])];
    const fora = ataque.map((t, i) => ({ t, i })).sort((a, b) => b.t[1] - a.t[1] || a.i - b.i).slice(3).map(o => o.t);
    for (const [nome, v] of fora) if (v > 0 || dir > 0) tenta("Técnica fora do PC", nome, v, (x, val) => {
        const nt = (x.NovasTecnicas || []).find(t => t.Nome === nome);
        if (nt) nt.Valor = val; else x[nome] = val;
    });
    return lista;
}

// linhas de relatório: antes/depois do XP e, se o livre fugir da referência, os candidatos para ajustar
function relatorio(c, antes, depois) {
    const a = dividir(c, antes), d = dividir(c, depois), folga = Math.max(15, Math.round(d.ref * 0.25)), gap = d.livre - d.ref;
    const saida = [`XP de combate ${a.combate}→${d.combate}, livre ${a.livre}→${d.livre} (referência ${a.ref}→${d.ref})`];
    if (Math.abs(gap) > folga) {
        const dir = gap > 0 ? -1 : 1, cand = candidatos(c, depois, dir).sort((x, y) => Math.abs(y.xp) - Math.abs(x.xp));
        saida.push(`!! XP livre ${gap > 0 ? "acima" : "abaixo"} da referência em ${Math.abs(gap)}: ${gap > 0 ? "reduzir" : "aumentar"} pelo lore (mudança de 1 ponto, XP): ` + (cand.length ? cand.map(x => `${x.nome} (${x.grupo}) ${x.valor}→${x.valor + dir} ${x.xp > 0 ? "+" : ""}${x.xp}`).join("; ") : "sem candidatos"));
    }
    return saida;
}
module.exports = { RAZAO, dividir, candidatos, relatorio };
