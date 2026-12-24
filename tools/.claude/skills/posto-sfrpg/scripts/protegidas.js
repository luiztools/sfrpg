// Fichas protegidas e capangas (decisões do usuário em 2026-12-23), usado pelos scripts de Posto, rebaixamento e mínimos.
// Personagens oficiais dos livros, capangas ou não, não mudam sem permissão na versão SF2 ou, se só têm uma, nessa única
// versão. Arquivos de time/grupo contam como vários personagens (um por `age`).
const fs = require("fs"), path = require("path");

const SF2_16 = "ryu ken chun-li guile blanka zangief e-honda dhalsim balrog vega sagat m-bison cammy fei-long dee-jay t-hawk".split(" ");
const OFICIAIS_RPG = ("capangas a-coisa agente-especial aka-zahn alexander arslan arthur-parkington asseclas-shadaloo brett-e-natalie-hanson "
    + "castor-mitaxis chimu-nihon criatura-de-visoes crusher dhakmar diablo dragon-rising drakis dulcinea dunatis excalibur-producoes "
    + "extreme forca-excessiva gamal-qebesenef genin-matador gibson-girl jackie-quace jacques-desroche jaq jason-carahan jean-lemonte "
    + "kai karen-corr kiritan kraken lady-kahn massacre-anel-triplo matrix mercadores-negros mestre-takashi mestre-xaudo meteora "
    + "midnight mr-ray ninjas o-molusco os-corvos os-pressagios paco-juarez phoenix-bright policial praetorian punhos-de-relampago "
    + "ravana rix robo-de-elite rolling-thunder rosa-radioativa sai samson-jr sarah-lewis shade shadow-fist shan-lung soldados "
    + "ssslussthukha venice war-house yuki-takada").split(" ");
const FIXAS_SF1 = "edu kiet korlov raj".split(" ");//só a ficha de SF1
const FIXAS_SF2 = "naldo ravi ybytu".split(" ");//só a versão SF2

//versões de arquivos oficiais que o usuário disse não serem oficiais (podem ser revisadas)
const NAO_OFICIAIS = { "genin-matador": ["chunin", "jonin"], "ninjas": ["chunin", "shuriken"], "capangas": ["artista-marcial", "motoqueiro"], "rolling-thunder": ["-", "roger-mcree"] };
//patentes ninja: mais fortes que o Genin pela lore, fora do teto dos capangas (o Chunin de ninjas.js fica entre o Genin e o Jonin)
const PATENTES = ["rpg/genin-matador|chunin", "rpg/genin-matador|jonin", "rpg/ninjas|chunin", "rpg/ninjas|jonin"];

// Versões (age) protegidas de uma ficha. rodar(age) devolve o npc dessa versão ("-" = padrão)
function agesProtegidas(arquivo, src, rodar) {
    const pasta = path.basename(path.dirname(path.resolve(arquivo))), nome = path.basename(arquivo, ".js");
    const ages = ["-", ...new Set([...src.matchAll(/===\s*'([^']+)'/g)].map(m => m[1]))];
    const npcs = {};
    for (const a of ages) { try { const n = rodar(a); if (n) npcs[a] = n; } catch (e) {} }
    const chave = a => npcs[a] && JSON.stringify(npcs[a]);
    const iguaisA = ref => Object.keys(npcs).filter(a => chave(a) === chave(ref));
    const sf2 = ages.includes("sf2") ? "sf2" : "-";
    if (pasta === "sf") return SF2_16.includes(nome) ? iguaisA(sf2) : [];
    if (pasta !== "rpg") return [];
    if (FIXAS_SF1.includes(nome)) return iguaisA("sf1");
    if (FIXAS_SF2.includes(nome)) return iguaisA(sf2);
    if (!OFICIAIS_RPG.includes(nome)) return [];
    //cada nome é um personagem: com uma versão só, ela é protegida; com várias, a SF2 (ou a padrão)
    return Object.keys(npcs).filter(a => {
        if ((NAO_OFICIAIS[nome] || []).includes(a)) return false;
        const versoes = new Set(Object.keys(npcs).filter(b => npcs[b].Nome === npcs[a].Nome).map(chave));
        return versoes.size === 1 || chave(a) === chave(sf2);
    });
}

// Capangas = fichas ligadas em posts do blog com a tag "capanga". Devolve um conjunto "pasta/arquivo|age", ou null sem rede
async function lerCapangas() {
    const api = "https://www.sfrpg.com.br/wp-json/wp/v2";
    try {
        const tag = (await (await fetch(`${api}/tags?slug=capanga&_fields=id`)).json())[0].id;
        const fichas = new Set();
        for (let pagina = 1, total = 1; pagina <= total; pagina++) {
            const r = await fetch(`${api}/posts?tags=${tag}&per_page=100&page=${pagina}&_fields=content`);
            total = Number(r.headers.get("x-wp-totalpages")) || 1;
            for (const p of await r.json())
                for (const m of p.content.rendered.matchAll(/_character\.php\?name=([\w\/\-]+)(?:(?:&amp;|&#038;|&)age=([\w\-]+))?/g))
                    fichas.add(m[1] + "|" + (m[2] || "-"));
        }
        return fichas;
    } catch (e) { return null; }
}
const chaveFicha = (arquivo, age) => `${path.basename(path.dirname(path.resolve(arquivo)))}/${path.basename(arquivo, ".js")}|${age}`;

const ehPatente = (arquivo, age) => PATENTES.includes(chaveFicha(arquivo, age));

module.exports = { agesProtegidas, lerCapangas, chaveFicha, ehPatente, SF2_16, OFICIAIS_RPG, FIXAS_SF1, FIXAS_SF2 };
