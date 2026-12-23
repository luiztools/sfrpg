// Recalcula as colunas PC e Manobras da tabela do post Estilos de Luta (/estilos-de-luta, ID 30).
// PC do estilo = soma dos PC das manobras que o citam no PP ("Outros" e "Estilos Armados" não contam).
// Uso, a partir de tools/: node .claude/skills/manobra-sfrpg/scripts/pc-estilos.js <post.html> <saida.html>
// Grava o post com as células atualizadas e imprime só as linhas que mudaram.
const fs = require("fs");
const src = fs.readFileSync("manobras.js", "utf8").replace(/^\uFEFF/, "");
const { manobras, calculaPCManobra } = new Function(src + ";return { manobras, calculaPCManobra }")();
const alias = { "Jeet Kune Do": "Jeet Kune Dô", "Jiu-Jitsu": "Jiu Jitsu" };//nome no post -> chave do PP

function totais(estilo) {
    const lista = Object.values(manobras).filter(m => (m.PP || []).some(p => typeof p[estilo] === "number"));
    if (!lista.length) throw new Error("nenhuma manobra cita o estilo: " + estilo);
    return [lista.reduce((total, m) => total + calculaPCManobra(m), 0), lista.length];
}

const [entrada, saida] = process.argv.slice(2);
let linhas = 0, mudou = 0;
//colunas: Estilo, Chi, FdV, PC, Manobras (quantas entraram no PC), Referência
const html = fs.readFileSync(entrada, "utf8").replace(/(<tr>\r?\n<td>([^\n]*?)<\/td>\r?\n<td>\d+<\/td>\r?\n<td>\d+<\/td>\r?\n<td>)([^<]*)(<\/td>\r?\n<td>)([^<]*)(<\/td>)/g, (m, inicio, celula, pcAtual, meio, qtdAtual, fim) => {
    //"MMA" é só outro nome do Vale-Tudo
    const nomes = [...celula.matchAll(/<a [^>]*>([^<]*)<\/a>/g)].map(x => x[1].replace(/\*/g, "").trim()).filter(x => x !== "MMA").map(x => alias[x] || x);
    if (nomes.length !== 1) throw new Error("linha com mais de um estilo: " + nomes.join(" / "));
    const [pc, qtd] = totais(nomes[0]).map(String);
    linhas++;
    if (pc !== pcAtual || qtd !== qtdAtual) { mudou++; console.log(`${nomes[0]}: PC ${pcAtual} -> ${pc}, manobras ${qtdAtual} -> ${qtd}`); }
    return inicio + pc + meio + qtd + fim;
});
if (!linhas) throw new Error("tabela não encontrada");
console.log(`${linhas} linhas, ${mudou} alteradas`);
fs.writeFileSync(saida, html);
