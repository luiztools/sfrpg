function count(str, search) {
    if (!str || !search) return 0;
    return str.split(search).length - 1;//conta ocorrências do texto (antes usava /search/, que procurava a palavra "search")
}

//XP para atributos e técnicas (current x Y)
function getXP(att, mul1, mul2) {
    if (att < 1) return 0;

    let xp = 0, i = 1;
    do {
        if (i <= 5)
            xp += i * mul1;
        else
            xp += i * mul2;
        i++;
    } while (i <= att);

    return xp;
}

//XP para chi e Fdv
function getXP2(att) {
    if (att < 1) return 0;

    let xp = 0, i = 1;
    do {
        xp += i;
        i++;
    } while (i < att);

    return xp;
}

//XP para subir um atributo do valor x para o y, ponto a ponto: cada ponto custa o nível atual x 4XP
//(x 6XP se o nível destino passar de 5, x 8XP se passar de 8); de 0 para 1 não custa XP
//<muls> = [até 5, acima de 5, acima de 8], para as regras que mudam os multiplicadores (ver regraAtributo)
function calcXPAtributo(x, y, muls = [4, 6, 8]) {
    let xp = 0;
    for (let atual = Math.max(x, 0); atual < y; atual++) {
        const destino = atual + 1;
        const mul = destino > 8 ? muls[2] : (destino > 5 ? muls[1] : muls[0]);
        xp += atual * mul;
    }
    return xp;
}

//XP para subir uma técnica do valor x para o y, ponto a ponto: cada ponto custa o nível atual x 3XP
//(x 5XP se o nível destino passar de 5, x 7XP se passar de 8); de 0 para 1 custa 3XP
function calcXPTecnica(x, y) {
    let xp = 0;
    for (let atual = Math.max(x, 0); atual < y; atual++) {
        if (atual === 0) {
            xp += 3;
            continue;
        }
        const destino = atual + 1;
        const mul = destino > 8 ? 7 : (destino > 5 ? 5 : 3);
        xp += atual * mul;
    }
    return xp;
}

//XP para subir uma habilidade do valor x para o y, ponto a ponto: cada ponto custa o nível atual x 2XP (x <base>; Híbrido
//Animal paga x 3XP) (x 4XP se o nível destino passar de 5, x 6XP se passar de 8); de 0 para 1 custa 3XP
function calcXPHabilidade(x, y, base = 2) {
    let xp = 0;
    for (let atual = Math.max(x, 0); atual < y; atual++) {
        if (atual === 0) {
            xp += 3;
            continue;
        }
        const destino = atual + 1;
        const mul = destino > 8 ? 6 : (destino > 5 ? 4 : base);
        xp += atual * mul;
    }
    return xp;
}

//XP para subir Chi ou Força de Vontade do valor x para o y, ponto a ponto: cada ponto custa o nível atual x 1XP
//até 10 (x 2XP se o nível destino passar de 10); o máximo é 20 (ex.: 6 > 7 = 6XP; 5 > 7 = 5 + 6 = 13XP)
function calcXPChiFdV(x, y) {
    let xp = 0;
    for (let atual = Math.max(x, 0); atual < Math.min(y, 20); atual++) {
        const mul = atual + 1 > 10 ? 2 : 1;
        xp += atual * mul;
    }
    return xp;
}

//XP para subir Saúde do valor x para o y, ponto a ponto: cada ponto custa 4XP até 20
//(8XP se o nível destino passar de 20); o máximo é 30 (ex.: 18 > 20 = 8XP; 19 > 22 = 4 + 8 + 8 = 20XP)
function calcXPSaude(x, y) {
    let xp = 0;
    for (let atual = Math.max(x, 0); atual < Math.min(y, 30); atual++)
        xp += atual + 1 > 20 ? 8 : 4;
    return xp;
}

//XP para subir um Antecedente do valor x para o y, ponto a ponto: de 0 para 1 custa 2XP; os demais custam o nível atual
//em XP, ou o nível atual x 2XP se o nível destino passar de 5 (ex.: 2 > 3 = 2XP; 0 > 3 = 2 + 1 + 2 = 5XP; 5 > 6 = 10XP)
function calcXPAntecedente(x, y) {
    let xp = 0;
    for (let atual = Math.max(x, 0); atual < y; atual++)
        xp += atual === 0 ? 2 : (atual + 1 > 5 ? atual * 2 : atual);
    return xp;
}

//XP para comprar uma Manobra Especial: Pontos de Poder da manobra (x) x 4XP
function calcXPManobra(x) {
    if (!x || x < 0) return 0;
    return x * 4;
}

//XP para comprar um Combo (ex.: "Jab para Fireball (Dizzy)"): 4XP por ligação entre manobras (3 manobras = 2 ligações = 8XP), +4XP se for Dizzy
//manobras repetidas com "2x"/"3x" contam 2/3 vezes (ex.: "Elbow Smash 2x para Tiger Knee" = 3 manobras)
function calcXPCombo(combo) {
    if (!combo || !combo.trim()) return 0;
    const texto = combo.trim();
    const manobras = texto.split(/\s+para\s+/i).reduce((total, trecho) => {
        const repeticoes = trecho.match(/\b(\d+)x\b/i);
        return total + (repeticoes ? parseInt(repeticoes[1]) : 1);
    }, 0);
    const dizzy = /\(dizzy\)/i.test(texto) ? 4 : 0;
    return (Math.max(manobras, 1) - 1) * 4 + dizzy;
}

//XP total para comprar todos os combos de uma ficha (campo Combos, separados por vírgula ou ponto e vírgula)
function calcXPCombos(combos) {
    if (!combos) return 0;
    return combos.split(/[,;]/).reduce((total, combo) => total + calcXPCombo(combo), 0);
}

//a chave de Pontos de Poder (campo PP de manobras.js) é um antecedente do personagem? "Elemental (Fogo ou Magma)" e
//"Sub-Elemental (Magma)" valem para qualquer um dos elementos citados; "Elemental" e "Elemental (Qualquer)", para todos
function chavePPAntecedente(chave, char) {
    const antecedentes = char.Antecedentes || [];
    const elemental = chave.match(/^(?:Sub-)?Elemental(?:\s*\((.+)\))?$/i);
    if (!elemental) return antecedentes.some(an => an.Nome === chave);
    const elementos = antecedentes.map(an => an.Nome.match(/^Elemental\s*\((.+)\)/i)).filter(Boolean).map(m => m[1].trim()).concat(Object.values(char.ArtefatosElementais || {}));
    if (!elementos.length) return false;
    if (!elemental[1] || /^qualquer$/i.test(elemental[1].trim())) return true;
    const aceitos = elemental[1].split(/,|\s+ou\s+|\s+e\s+/).map(e => e.trim());
    return elementos.some(e => aceitos.includes(e));
}

//Chi e Força de Vontade iniciais de cada estilo (https://www.sfrpg.com.br/estilos-de-luta); a chave é o nome do estilo
//igual ao título do post e ao Estilo das fichas. Judô segue Jiu Jitsu, Maculelê segue Capoeira; Briga vem do texto da página.
//Especialização entre parênteses não é estilo (ex.: "Kung Fu (Kenpo)", "Kung Fu (Wing Chun)" usam Kung Fu), salvo a que muda
//o Chi e a FdV iniciais, com a chave completa (Wrestling (Glimae), post luta-livre)
const chiFdVEstilos = {
    "Aikidô": { Chi: 5, FdV: 2 },
    "Baraqah": { Chi: 4, FdV: 3 },
    "Bojutsu": { Chi: 1, FdV: 6 },
    "Boxe": { Chi: 1, FdV: 6 },
    "Briga": { Chi: 1, FdV: 6 },
    "Capoeira": { Chi: 2, FdV: 5 },
    "Forças Especiais": { Chi: 1, FdV: 6 },
    "Jeet Kune Dô": { Chi: 1, FdV: 6 },
    "Jiu Jitsu": { Chi: 3, FdV: 4 },
    "Kabaddi": { Chi: 5, FdV: 2 },
    "Kalaripayt": { Chi: 3, FdV: 4 },
    "Karatê Rindoukan": { Chi: 1, FdV: 6 },
    "Karatê Shotokan": { Chi: 3, FdV: 4 },
    "Kenjutsu": { Chi: 3, FdV: 4 },
    "Kickboxe": { Chi: 2, FdV: 5 },
    "Kung Fu": { Chi: 4, FdV: 3 },
    "Kyujutsu": { Chi: 5, FdV: 2 },
    "Ler Drit": { Chi: 5, FdV: 2 },
    "Lua": { Chi: 3, FdV: 4 },
    "Luta-Livre Nativo Americana": { Chi: 3, FdV: 4 },
    "Maculelê": { Chi: 2, FdV: 5 },
    "Majestic Crow Kung Fu": { Chi: 3, FdV: 4 },
    "Medieval Europeu": { Chi: 1, FdV: 6 },
    "Ninjitsu": { Chi: 5, FdV: 2 },
    "Ninjitsu Espanhol": { Chi: 2, FdV: 5 },
    "Pankration": { Chi: 1, FdV: 6 },
    "Sanbo": { Chi: 1, FdV: 6 },
    "Savate": { Chi: 2, FdV: 5 },
    "Silat": { Chi: 4, FdV: 3 },
    "Sojutsu": { Chi: 2, FdV: 5 },
    "Soul Power": { Chi: 5, FdV: 2 },
    "Sumô": { Chi: 2, FdV: 5 },
    "Tae Kwon Dô": { Chi: 2, FdV: 5 },
    "Tai Chi Chuan": { Chi: 6, FdV: 1 },
    "Thai Kickboxe": { Chi: 2, FdV: 5 },
    "Vale-Tudo": { Chi: 1, FdV: 6 },
    "Wrestling": { Chi: 1, FdV: 6 },
    "Wrestling (Glimae)": { Chi: 2, FdV: 5 },
    "Wu Shu": { Chi: 3, FdV: 4 }
};

//Pontos bônus da criação (15) que sobram depois de pagar o Chi e a FdV acima dos iniciais do estilo (chiFdVEstilos):
//x = (chi - Chi inicial) + (fdv - FdV inicial), cada parte no mínimo 0 (abaixo do inicial não gasta nem devolve pontos);
//retorna 15 - x. Usa o estilo completo se estiver na tabela ("Wrestling (Glimae)"), senão o principal (antes dos parênteses:
//"Kung Fu (Kenpo)" = Kung Fu); estilo fora de
//chiFdVEstilos retorna 15
function usaPontosBonusChiFdV(estilo, chi, fdv) {
    const nome = String(estilo || "").trim();
    const iniciais = chiFdVEstilos[nome] || chiFdVEstilos[nome.split("(")[0].trim()];
    if (!iniciais) return 15;
    const x = Math.max(0, (chi || 0) - iniciais.Chi) + Math.max(0, (fdv || 0) - iniciais.FdV);
    return 15 - x;
}

//estilos que a chave "Estilos Armados" dos Pontos de Poder representa (inclua aqui os novos estilos armados)
const estilosArmados = ["Kenjutsu", "Bojutsu", "Sojutsu", "Maculelê", "Medieval Europeu", "Kyujutsu", "Ninjitsu Espanhol", "Ninjitsu", "Kalaripayt"];

//Wing Chun ("Kung Fu (Wing Chun)", post especializacoes-do-kung-fu): além do Kung Fu (sem as manobras de Foco, ver Exceto),
//tem as manobras do estilo armado da arma que treina, deduzido das armas da ficha: Espada = Kenjutsu, Lança = Sojutsu, Bastão = Bojutsu
const estiloArmadoWingChun = { "Espada": "Kenjutsu", "Lança": "Sojutsu", "Bastão": "Bojutsu" };
function estilosArmadosWingChun(char) {
    if (typeof armas === "undefined") return [];
    return [...new Set((char.Armas || []).map(a => armas[a] && estiloArmadoWingChun[armas[a].Tec]).filter(Boolean))];
}

//Pontos de Poder de uma Manobra Especial para o personagem, conforme o campo PP de manobras.js:
//1. antecedente do personagem listado na manobra (Elemental, Híbrido Animal, Paranormal...) tem prioridade (menor custo entre eles);
//2. senão, o menor custo entre os estilos do personagem (o estilo entre parênteses também vale, ex.: "Karatê Shotokan (Kenjutsu)";
//   "Estilos Armados" vale para os estilos de estilosArmados);
//3. senão, o custo de "Outros";
//4. sem "Outros", 1 a mais que o custo mais caro da manobra.
//Manobras sem Pontos de Poder (básicas) valem 0; null = manobra fora de manobras.js
function getPontosPoder(nomeManobra, char) {
    if (typeof manobras === "undefined" || !manobras[nomeManobra]) return null;
    const todos = (manobras[nomeManobra].PP || []).flatMap(pp => Object.entries(pp)).filter(([, custo]) => typeof custo === "number");//ignora Obs e Exceto
    if (!todos.length) return 0;

    const porAntecedente = todos.filter(([chave]) => chavePPAntecedente(chave, char)).map(([, custo]) => custo);
    if (porAntecedente.length) return Math.min(...porAntecedente);

    const estilos = String(char.Estilo || "").split(/[()]/).map(e => e.trim()).filter(Boolean);
    if (estilos.includes("Wing Chun")) estilos.push(...estilosArmadosWingChun(char));
    //Exceto: especializações que perderam a manobra da lista do estilo (ex.: { "Kung Fu": 5, Exceto: ["Tigre"] }); para elas o custo do estilo não vale
    const custos = (manobras[nomeManobra].PP || []).filter(pp => !(Array.isArray(pp.Exceto) && pp.Exceto.some(e => estilos.includes(e))))
        .flatMap(pp => Object.entries(pp)).filter(([, custo]) => typeof custo === "number");
    const armado = estilos.some(e => estilosArmados.includes(e));
    const porEstilo = custos.filter(([chave]) => estilos.includes(chave) || (chave === "Estilos Armados" && armado)).map(([, custo]) => custo);
    if (porEstilo.length) return Math.min(...porEstilo);

    const outros = custos.find(([chave]) => chave === "Outros");
    if (outros) return outros[1];
    return Math.max(...todos.map(([, custo]) => custo)) + 1;
}

//Pontos de Poder que todo lutador recebe na criação para comprar Manobras Especiais
const ppCriacaoManobras = 7;

//maior soma de <valores> (cada um usado no máximo uma vez) que não passa de <limite> (subset sum)
function maiorSomaAte(valores, limite) {
    let possiveis = new Set([0]);
    for (const v of valores)
        possiveis = new Set([...possiveis, ...[...possiveis].map(s => s + v).filter(s => s <= limite)]);
    return Math.max(...possiveis);
}

//XP gasto em Manobras Especiais (Pontos de Poder x 4XP, ver getPontosPoder) e Combos; chamado na renderização da ficha
//(v2/_framework.html), depois do calcPC feito pela ficha. Manobras fora de manobras.js não somam e ficam em XPManobrasSemDados
function calcXP(char) {
    //pontos bônus da criação que sobram depois do Chi e da FdV: a cada 5, 1 ponto de atributo ou de técnica; do resto,
    //4 viram 1 ponto de poder e 3 viram 1 ponto de Saúde; o que ainda sobrar vira ponto de Antecedente
    let bonus = usaPontosBonusChiFdV(char.Estilo, char.Chi, char.ForcaVontade);
    char.BonusAtributo = Math.floor(Math.max(0, bonus) / 5);
    bonus -= char.BonusAtributo * 5;
    char.BonusPoder = bonus >= 4 ? 1 : 0;
    bonus -= char.BonusPoder * 4;
    char.BonusSaude = bonus >= 3 ? 1 : 0;//abate o XP de 1 ponto de Saúde (ainda não calculado)
    bonus -= char.BonusSaude * 3;
    char.BonusAntecedente = Math.max(0, bonus);

    const especiais = (char.ManobrasEspeciais || "").split(/[,;]/).map(m => m.trim()).filter(Boolean);
    char.XPManobrasSemDados = [];
    const centaurian = temUnicoInicial(char, "Centaurian");
    //Criatura Sobrenatural 3 ou 4 ganha 1 manobra básica de Híbrido Animal e Criatura Sobrenatural 5 ganha 2; as demais custam 1 Ponto de Poder cada (post criatura-sobrenatural)
    const criatura = (char.Antecedentes || []).find(an => an.Nome === "Criatura Sobrenatural" || an.Nome.startsWith("Criatura Sobrenatural ("));
    const nivelCriatura = criatura ? Number(criatura.Valor) || 0 : 0;
    const temHibrido = (char.Antecedentes || []).some(an => /^(Híbrido Animal|Tarkatan|Centaurian|Shokan)/.test(an.Nome));
    let basicasCriaturaGratis = temHibrido ? 0 : nivelCriatura >= 5 ? 2 : nivelCriatura >= 3 ? 1 : 0;
    //Pontos de Poder de cada manobra comprada (as grátis ficam de fora)
    const ppManobras = [];
    for (const m of especiais) {
        const nome = normalizarNomeManobra(m);
        if (centaurian && nome === "Double Hit Kick") continue;//Centaurian ganha a manobra na criação
        if (nivelCriatura >= 3 && !temHibrido && typeof isBasicaHibrido === "function" && isBasicaHibrido(nome)) {
            if (basicasCriaturaGratis > 0) basicasCriaturaGratis--;
            else ppManobras.push(1);
            continue;
        }
        let pp = getPontosPoder(nome, char);
        if (nome === "Double Hit Punch" && pp !== null && nivelUnicoInicial(char, "Shokan") >= 4) pp = Math.min(pp, 1);//Shokan 4+ compra por 1
        if (pp === null) {
            char.XPManobrasSemDados.push(m);
            continue;
        }
        if (pp > 0) ppManobras.push(pp);
    }
    //na criação todo lutador tem 7 Pontos de Poder (+ o bônus de poder) para comprar manobras inteiras: usa o conjunto de
    //manobras que aproveita o máximo desses pontos (sobra não vira nada); as demais foram compradas com XP (PP x 4XP)
    char.PPCriacao = ppCriacaoManobras + char.BonusPoder;
    const ppTotal = ppManobras.reduce((t, pp) => t + pp, 0);
    char.XPManobras = calcXPManobra(ppTotal - maiorSomaAte(ppManobras, char.PPCriacao));
    //os Pontos de Poder da criação que sobram das manobras compram combos, 1 cada (cobrem os de maior XP); o resto é XP
    const sobra = char.PPCriacao - maiorSomaAte(ppManobras, char.PPCriacao);
    char.XPCombos = (char.Combos || "").split(/[,;]/).map(calcXPCombo).filter(Boolean).sort((a, b) => b - a)
        .slice(sobra).reduce((t, xp) => t + xp, 0);

    //cada bloco de 5 pontos bônus vale 1 ponto de atributo (físico, mental ou social) ou de técnica (até 5): usa a
    //divisão que dá o menor XP total (no empate, fica no atributo);
    //Cibernético ganha também 1 ponto extra para um atributo físico ou mental (o que der menor XP)
    let melhor = null;
    const extras = ehCibernetico(char) ? [[1, 0], [0, 1]] : [[0, 0]];
    for (let tec = 0; tec <= char.BonusAtributo; tec++) {
        const XPTecnicas = calcXPTecnicas(char, tec), atr = char.BonusAtributo - tec;
        for (const [extraFis, extraMen] of extras)
            for (let fis = 0; fis <= atr; fis++) {
                for (let men = 0; fis + men <= atr; men++) {
                    const xp = {
                        XPTecnicas,
                        XPFisicos: calcXPFisicos(char, fis + extraFis),
                        XPMentais: calcXPMentais(char, men + extraMen),
                        XPSociais: calcXPSociais(char, atr - fis - men)
                    };
                    const total = xp.XPTecnicas + xp.XPFisicos + xp.XPMentais + xp.XPSociais;
                    if (!melhor || total < melhor.total) melhor = { ...xp, total, tec };
                }
            }
    }
    char.XPTecnicas = melhor.XPTecnicas;
    char.XPFisicos = melhor.XPFisicos;
    char.XPMentais = melhor.XPMentais;
    char.XPSociais = melhor.XPSociais;
    char.BonusTecnica = melhor.tec;
    char.BonusAtributo -= melhor.tec;//o que sobrou para atributos

    const habilidades = calcXPHabilidadesCriacao(char);
    char.XPTalentos = habilidades.XPTalentos;
    char.XPPericias = habilidades.XPPericias;
    char.XPConhecimentos = habilidades.XPConhecimentos;

    //Antecedentes começam em 0 (Híbrido Animal ganha 2 pontos grátis em Mascote). Primeiro se gastam os 5 pontos da criação,
    //depois os pontos bônus que sobraram (BonusAntecedente) e só então o XP; em cada fase, como nas habilidades (1º ponto
    //mais caro), 1 ponto em cada antecedente antes de concentrar no maior
    const antecedentes = (char.Antecedentes || []).map(an => an.Valor);
    const hibrido = ehHibrido(char);
    const minimos = (char.Antecedentes || []).map(an => hibrido && an.Nome === "Mascote" ? Math.min(2, Number(an.Valor) || 0) : 0);
    char.XPAntecedentes = calcXPGrupo(antecedentes, minimos, [5, char.BonusAntecedente], calcXPAntecedente, true);

    //Saúde começa em 10 (12 para Cibernético; +1 com o bônus de Saúde); o resto foi comprado com XP
    char.XPSaude = calcXPSaude((ehCibernetico(char) ? saudeInicialCibernetico : saudeInicial) + char.BonusSaude, Number(char.Saude) || 0);

    //total exibido na ficha
    char.XPTotal = char.XPTecnicas + char.XPFisicos + char.XPMentais + char.XPSociais + char.XPTalentos + char.XPPericias
        + char.XPConhecimentos + char.XPAntecedentes + char.XPSaude + char.XPManobras + char.XPCombos;
    return char;
}

//pontos para distribuir na criação e teto da criação de cada grupo de atributos:
//- padrão: físicos 7, sociais 3, mentais 5, teto 5
//- estilos de estilosMentais (Kabaddi, Soul Power): físicos 5, mentais 7
//- antecedentesAnimais (Híbrido Animal, Tarkatan, Centaurian; prevalecem sobre o estilo): físicos 9 (teto 6), sociais 4, mentais 2 (teto 4)
//- campo PriorizaSociais da ficha (quem não usa os mentais, sem manobras de Foco): sociais 5, mentais 3
//- Cibernético: -1 ponto nos sociais (os multiplicadores ficam em regraAtributo); o ponto extra para físico ou mental é
//  tratado no calcXP
function criacaoAtributos(char) {
    let c;
    if (temNaturezaAnimal(char))
        c = { Fisicos: 9, Sociais: 4, Mentais: 2, TetoFisicos: 6, TetoSociais: 5, TetoMentais: 4 };
    else {
        const mentais = priorizaMentais(char);
        c = { Fisicos: mentais ? 5 : 7, Sociais: 3, Mentais: mentais ? 7 : 5, TetoFisicos: 5, TetoSociais: 5, TetoMentais: 5 };
    }
    if (char.PriorizaSociais) { c.Sociais = 5; c.Mentais = 3; }
    if (ehCibernetico(char)) c.Sociais--;
    return c;
}

//o personagem tem o antecedente Cibernético?
function ehCibernetico(char) {
    return temUnicoInicial(char, "Cibernético");
}

//XP gasto em atributos sociais: Carisma, Manipulação e Aparência começam em 1 (grátis) e a criação dá mais 3 pontos
//(ver criacaoAtributos), + bônus de atributo usados neles; o que passar disso foi comprado com XP
function calcXPSociais(char, bonusAtributo = 0) {
    const c = criacaoAtributos(char);
    return calcXPAtributosGrupo(char, ["Carisma", "Manipulacao", "Aparencia"], c.Sociais + bonusAtributo, c.TetoSociais);
}

//antecedente único com que o personagem começou: o primeiro da ficha que está em antecedentesUnicos (manobras.js). Ninguém
//começa com dois; um segundo antecedente único é comprado depois com XP e não dá nenhuma regra de criação
function antecedenteUnicoInicial(char) {
    const unicos = typeof antecedentesUnicos !== "undefined" ? antecedentesUnicos : [];
    return (char.Antecedentes || []).find(an => unicos.some(u => an.Nome === u || an.Nome.startsWith(u + " (")));
}

//nível do antecedente único <nome> se for o inicial do personagem (0 se não tiver ou se foi comprado depois)
function nivelUnicoInicial(char, nome) {
    const an = antecedenteUnicoInicial(char);
    return an && (an.Nome === nome || an.Nome.startsWith(nome + " (")) ? Number(an.Valor) || 0 : 0;
}

//valor inicial grátis e multiplicadores de XP ([até 5, acima de 5, acima de 8]) de um atributo:
//- padrão: começa em 1; x 4 / x 6 / x 8
//- Cibernético: sociais sempre x 6; físicos e mentais x 4 até 8 (sem o custo super-humano) e x 6 acima de 8
//- Shokan 2+: Aparência começa em 0; Shokan 3+: Força começa em 2 e Aparência custa x 5 / x 7; Shokan 4+: Vigor começa em 2
//  e Destreza custa x 5 / x 7; Shokan 5: Força e Vigor acima de 5 custam x 5
const atributosSociais = ["Carisma", "Manipulacao", "Aparencia"];
function regraAtributo(char, atributo) {
    let minimo = 1, muls = [4, 6, 8];
    if (ehCibernetico(char)) muls = atributosSociais.includes(atributo) ? [6, 6, 6] : [4, 4, 6];
    const shokan = nivelUnicoInicial(char, "Shokan");
    if (atributo === "Aparencia" && shokan >= 2) minimo = 0;
    if (atributo === "Aparencia" && shokan >= 3) muls = [5, 7, 7];
    if (atributo === "Forca" && shokan >= 3) minimo = 2;
    if (atributo === "Vigor" && shokan >= 4) minimo = 2;
    if (atributo === "Destreza" && shokan >= 4) muls = [5, 7, 7];
    if ((atributo === "Forca" || atributo === "Vigor") && shokan >= 5) muls = [muls[0], 5, 5];
    return { minimo, muls };
}

//Saúde de todo personagem na criação (Cibernético começa com 12; o bônus de Saúde soma 1)
const saudeInicial = 10;
const saudeInicialCibernetico = 12;

//estilos que priorizam atributos mentais: na criação, 7 pontos para os mentais e 5 para os físicos (os demais, o contrário)
const estilosMentais = ["Kabaddi", "Soul Power"];
function priorizaMentais(char) {
    return estilosMentais.includes(String(char.Estilo || "").split("(")[0].trim());
}

//XP gasto em atributos físicos: Força, Destreza e Vigor começam em 1 (grátis) e a criação dá mais 7 pontos (ver
//criacaoAtributos), + bônus de atributo usados neles; o que passar disso foi comprado com XP
function calcXPFisicos(char, bonusAtributo = 0) {
    const c = criacaoAtributos(char);
    return calcXPAtributosGrupo(char, ["Forca", "Destreza", "Vigor"], c.Fisicos + bonusAtributo, c.TetoFisicos);
}

//XP gasto em atributos mentais: Percepção, Inteligência e Raciocínio começam em 1 (grátis) e a criação dá mais 5 pontos
//(ver criacaoAtributos), + bônus de atributo usados neles; o que passar disso foi comprado com XP
function calcXPMentais(char, bonusAtributo = 0) {
    const c = criacaoAtributos(char);
    return calcXPAtributosGrupo(char, ["Percepcao", "Inteligencia", "Raciocinio"], c.Mentais + bonusAtributo, c.TetoMentais);
}

//XP de um grupo de atributos da ficha, com <pontosCriacao> para distribuir na criação e <teto> como valor máximo na criação;
//cada atributo começa no valor grátis e paga os multiplicadores de regraAtributo (ver calcXPGrupo).
//Ex.: físicos 5/5/5 com 7 pontos = criação Força 5 (+4), Destreza 4 (+3), Vigor 1; XP de Destreza 4 > 5 e Vigor 1 > 5 = 56
function calcXPAtributosGrupo(char, atributos, pontosCriacao, teto = 5) {
    const regras = atributos.map(a => regraAtributo(char, a));
    return calcXPGrupo(atributos.map(a => char[a]), regras.map(r => r.minimo), pontosCriacao,
        regras.map(r => (x, y) => calcXPAtributo(x, y, r.muls)), false, teto);
}

//XP de um grupo de habilidades que começam em 0, com <pontosCriacao> para distribuir na criação; o 1º ponto é o mais caro,
//então a criação compra primeiro 1 ponto de cada habilidade que o personagem tem (ver calcXPGrupo)
function calcXPHabilidadesGrupo(valores, pontosCriacao) {
    return calcXPGrupo(valores, 0, pontosCriacao, calcXPHabilidade, true);
}

//XP de um grupo de características que começam em <minimo> (grátis), com <pontosCriacao> para distribuir na criação; a
//criação vem antes do XP. Distribuição da criação: com <umEmCada>, primeiro 1 ponto em cada característica que o personagem
//tem (das maiores para as menores, enquanto houver pontos); depois, o máximo possível na maior, até o valor da ficha, e o
//que sobrar na seguinte, e assim por diante. Na criação nada passa de <limite> (5 em atributos e antecedentes,
//3 em técnicas e habilidades; acima disso, só com XP). O XP compra o resto: custo(valor da criação, valor da ficha) de cada uma
//<minimo>, <limite> e <custo> podem ser um valor para todas ou um array com o de cada característica.
//<pontosCriacao> pode ser um array de fases gastas em ordem, cada uma com a mesma distribuição (ex.: antecedentes =
//[5 pontos da criação, pontos bônus que sobraram]); o XP só compra o que as fases não cobriram
function calcXPGrupo(valores, minimo, pontosCriacao, custo, umEmCada = false, limite = 5) {
    const min = i => Array.isArray(minimo) ? minimo[i] : minimo;
    const cus = i => Array.isArray(custo) ? custo[i] : custo;
    const ficha = valores.map((v, i) => Math.max(min(i), Number(v) || 0));
    const criacao = distribuiCriacao(ficha, minimo, pontosCriacao, umEmCada, limite);
    return ficha.reduce((total, v, i) => total + cus(i)(criacao[i], v), 0);
}

//valor de cada característica de <ficha> ao fim da criação (distribuição descrita em calcXPGrupo)
function distribuiCriacao(ficha, minimo, pontosCriacao, umEmCada = false, limite = 5) {
    const min = i => Array.isArray(minimo) ? minimo[i] : minimo;
    const lim = i => Array.isArray(limite) ? limite[i] : limite;
    const criacao = ficha.map((_, i) => min(i));
    const ordem = ficha.map((_, i) => i).sort((a, b) => ficha[b] - ficha[a]);//da maior para a menor
    for (let pontos of [].concat(pontosCriacao)) {
        if (umEmCada)
            for (const i of ordem)
                if (pontos > 0 && criacao[i] === min(i) && ficha[i] > criacao[i] && criacao[i] < lim(i)) {//só quem ainda não tem o 1º ponto
                    criacao[i]++;
                    pontos--;
                }
        for (const i of ordem) {
            const gasto = Math.max(0, Math.min(pontos, Math.min(ficha[i], lim(i)) - criacao[i]));
            criacao[i] += gasto;
            pontos -= gasto;
        }
    }
    return criacao;
}

//valores de habilidades da ficha: os campos fixos + as habilidades novas (array de newCaracteristica)
function valoresHabilidades(char, campos, novas) {
    return campos.map(c => char[c]).concat((novas || []).map(n => n.Valor));
}

//XP gasto em Técnicas: começam em 0 e a criação dá 8 pontos, com no máximo 3 em cada técnica; acima disso (ou dos 8),
//cada ponto custa 5 pontos bônus (<bonusTecnicas> = quantos pontos foram comprados assim), até 5; o resto é XP. Inclui as NovasTecnicas (Espada, Bastão...).
//antecedentesAnimais ganham 1 ponto grátis em Esportes, e Tarkatan também 1 em Garra (a lâmina retrátil)
const tetoTecnicasCriacao = 3;
const tetoTecnicasBonus = 5;//com pontos bônus
function calcXPTecnicas(char, bonusTecnicas = 0) {
    const campos = ["Soco", "Chute", "Bloqueio", "Apresamento", "Esportes", "Foco"];
    const nomes = campos.concat((char.NovasTecnicas || []).map(t => t.Nome));
    const valores = valoresHabilidades(char, campos, char.NovasTecnicas);
    const animal = temNaturezaAnimal(char), tarkatan = temUnicoInicial(char, "Tarkatan");
    const minimos = nomes.map((nome, i) =>
        (animal && nome === "Esportes") || (tarkatan && nome === "Garra") ? Math.min(1, Number(valores[i]) || 0) : 0);
    //parte dos 8 pontos da criação (teto 3) e coloca os pontos bônus onde economizam mais XP
    const ficha = valores.map((v, i) => Math.max(minimos[i], Number(v) || 0));
    const criacao = distribuiCriacao(ficha, minimos, 8, false, tetoTecnicasCriacao);
    const memo = new Map();
    const menorXP = (i, pontos) => {
        if (i === ficha.length) return 0;
        const chave = i + ":" + pontos;
        if (!memo.has(chave)) {
            let menor = Infinity;
            const maximo = Math.max(0, Math.min(pontos, Math.min(ficha[i], tetoTecnicasBonus) - criacao[i]));
            for (let n = 0; n <= maximo; n++)
                menor = Math.min(menor, calcXPTecnica(criacao[i] + n, ficha[i]) + menorXP(i + 1, pontos - n));
            memo.set(chave, menor);
        }
        return memo.get(chave);
    };
    return menorXP(0, bonusTecnicas);
}

//o personagem começou com o antecedente único <nome>? (regras de criação só valem para o inicial)
function temUnicoInicial(char, nome) {
    const an = antecedenteUnicoInicial(char);
    return !!an && (an.Nome === nome || an.Nome.startsWith(nome + " ("));//aceita detalhe: "Híbrido Animal (Lagarto)"
}

//o personagem tem o antecedente Híbrido Animal?
function ehHibrido(char) {
    return temUnicoInicial(char, "Híbrido Animal");
}

//antecedentes únicos com as regras de criação do Híbrido Animal (atributos 9/4/2, teto e custo das habilidades,
//1 ponto grátis em Esportes); cada um tem um benefício próprio: Híbrido ganha 2 em Mascote, Tarkatan 1 na técnica Garra
//e Centaurian a manobra Double Hit Kick
const antecedentesAnimais = ["Híbrido Animal", "Tarkatan", "Centaurian"];
function temNaturezaAnimal(char) {
    return antecedentesAnimais.some(nome => temUnicoInicial(char, nome));
}

//teto das habilidades dos antecedentesAnimais (dificuldades culturais); as demais seguem o teto de 5 da criação
const tetoHabilidadesHibrido = { Manha: 1, Labia: 1, Conducao: 1, Seguranca: 1, Computador: 1, Interrogacao: 2, Arena: 2, Investigacao: 2 };

//habilidades grátis do Cibernético (fora dos pontos de criação) e as que ele não começa com mais de 2 (e melhora com XP
//de nível atual x 3)
const habilidadesGratisCibernetico = { Interrogacao: 1, Intimidacao: 2, Computador: 1, Medicina: 1 };
const habilidadesTeto2Cibernetico = ["Manha", "Investigacao"];

//XP de um grupo de habilidades (campos fixos + habilidades novas): começam em 0, com <pontosCriacao> na criação e 1 ponto
//em cada antes (ver calcXPGrupo); na criação, no máximo 3 em cada habilidade (tetoHabilidadesCriacao), o resto com XP.
//- antecedentesAnimais: teto de tetoHabilidadesHibrido e XP de nível atual x 3 em vez de x 2 em todas
//- Cibernético: habilidadesGratisCibernetico já começam com o valor grátis; habilidadesTeto2Cibernetico têm teto 2 na
//  criação e XP de nível atual x 3
const tetoHabilidadesCriacao = 3;
function calcXPHabilidadesFicha(char, campos, novas, pontosCriacao) {
    const valores = valoresHabilidades(char, campos, novas);
    const nomes = campos.concat((novas || []).map(n => n.Nome));
    const animal = temNaturezaAnimal(char), ciborgue = ehCibernetico(char);
    const minimos = nomes.map((n, i) => ciborgue && habilidadesGratisCibernetico[n] ? Math.min(habilidadesGratisCibernetico[n], Number(valores[i]) || 0) : 0);
    const tetos = nomes.map(n => Math.min(animal && tetoHabilidadesHibrido[n] || tetoHabilidadesCriacao,
        ciborgue && habilidadesTeto2Cibernetico.includes(n) ? 2 : tetoHabilidadesCriacao));
    const custos = nomes.map(n => {
        const base = animal || (ciborgue && habilidadesTeto2Cibernetico.includes(n)) ? 3 : 2;
        return (x, y) => calcXPHabilidade(x, y, base);
    });
    return calcXPGrupo(valores, minimos, pontosCriacao, custos, true, tetos);
}

//Pontos de criação das Habilidades: 9/7/4 para distribuir entre Talentos, Perícias e Conhecimentos (7/7/9 nos estilos de
//estilosMentais), em qualquer ordem: o jogador escolhe qual grupo recebe cada quantidade (calcXP usa a ordem de menor XP)
function pontosCriacaoHabilidades(char) {
    return priorizaMentais(char) ? [7, 7, 9] : [9, 7, 4];
}

//XP gasto em Talentos: começam em 0 (pontos da criação: um dos valores de pontosCriacaoHabilidades)
function calcXPTalentos(char, pontos) {
    return calcXPHabilidadesFicha(char, ["Prontidao", "Perspicacia", "Interrogacao", "Intimidacao", "Manha", "Labia"], char.NovosTalentos, pontos);
}

//XP gasto em Perícias: começam em 0 (pontos da criação: um dos valores de pontosCriacaoHabilidades)
function calcXPPericias(char, pontos) {
    return calcXPHabilidadesFicha(char, ["LutaCega", "Conducao", "Lideranca", "Seguranca", "Furtividade", "Sobrevivencia"], char.NovasPericias, pontos);
}

//XP gasto em Conhecimentos: começam em 0 (pontos da criação: um dos valores de pontosCriacaoHabilidades)
function calcXPConhecimentos(char, pontos) {
    return calcXPHabilidadesFicha(char, ["Arena", "Computador", "Investigacao", "Medicina", "Misterios", "Estilos"], char.NovosConhecimentos, pontos);
}

//distribui os pontos de criação das Habilidades entre Talentos, Perícias e Conhecimentos na ordem de menor XP total
//(no empate, a primeira ordem testada: Talentos > Perícias > Conhecimentos)
function calcXPHabilidadesCriacao(char) {
    const [x, y, z] = pontosCriacaoHabilidades(char);
    let melhor = null;
    for (const [t, p, c] of [[x, y, z], [x, z, y], [y, x, z], [y, z, x], [z, x, y], [z, y, x]]) {
        const xp = { XPTalentos: calcXPTalentos(char, t), XPPericias: calcXPPericias(char, p), XPConhecimentos: calcXPConhecimentos(char, c) };
        const total = xp.XPTalentos + xp.XPPericias + xp.XPConhecimentos;
        if (!melhor || total < melhor.total) melhor = { ...xp, total };
    }
    return melhor;
}

//Combos: cada um vale 1 por 'para' e por '2x', 2 por '3x' e 1 pelo dizzy. Como nas manobras (só as 10 maiores), só contam
//combos que somem até 10 manobras executadas (Jab para Jab para Jab = 3; Elbow Smash 2x para Tiger Knee = 3), escolhidos
//pelo maior PC (o dizzy valoriza o combo); passar 1 do limite é aceito (até 11 manobras executadas)
const MAX_MANOBRAS_COMBOS = 10;
function calcComboPC(combos) {
    const lista = (combos || "").split(/[,;]/g).map(c => c.trim()).filter(c => c).map(c => {
        const repeticoes = count(c, "2x") + count(c, "3x") * 2;
        const execucoes = 1 + count(c, " para ") + repeticoes;
        return { execucoes, pc: execucoes - 1 + count(c.toLowerCase(), "(dizzy)") };
    }).sort((a, b) => b.pc - a.pc || a.execucoes - b.execucoes);
    let execucoes = 0, total = 0;
    for (const combo of lista) {
        if (execucoes + combo.execucoes > MAX_MANOBRAS_COMBOS + 1) continue;
        execucoes += combo.execucoes;
        total += combo.pc;
    }
    return total;
}

//Estilos mentais (Kabaddi, Soul Power e variantes, ex.: "Kabaddi (Sojutsu)"): Inteligência e Raciocínio pesam como os físicos no PC
function estiloMental(char) {
    return /^(Kabaddi|Soul Power)\b/i.test((char && char.Estilo) || "");
}

//As 10 manobras de maior PC (um combate tem 10 turnos), com no máximo 10 de Chi e 9 de FdV gastos somando todas elas:
//o conjunto de maior PC dentro desses limites (programação dinâmica por quantidade, Chi e FdV)
const MAX_MANOBRAS_PC = 10, MAX_CHI_MANOBRAS = 10, MAX_FDV_MANOBRAS = 9;
//Buffs e passivas somam o PC sempre, mas o Chi e a FdV delas contam no total (chiBuffs, fdvBuffs): o que sobra vai para as 10
function melhorConjuntoManobras(itens, chiBuffs = 0, fdvBuffs = 0) {
    const maxChi = Math.max(0, MAX_CHI_MANOBRAS - chiBuffs), maxFdv = Math.max(0, MAX_FDV_MANOBRAS - fdvBuffs);
    //dp[n][c][f] = maior PC com n manobras, c de Chi e f de FdV (-1 = impossível)
    const dp = Array.from({ length: MAX_MANOBRAS_PC + 1 }, () => Array.from({ length: maxChi + 1 }, () => new Array(maxFdv + 1).fill(-1)));
    dp[0][0][0] = 0;
    itens.forEach(it => {
        for (let n = MAX_MANOBRAS_PC - 1; n >= 0; n--)
            for (let c = maxChi - it.chi; c >= 0; c--)
                for (let f = maxFdv - it.fdv; f >= 0; f--) {
                    if (dp[n][c][f] < 0) continue;
                    const v = dp[n][c][f] + it.pc;
                    if (v > dp[n + 1][c + it.chi][f + it.fdv]) dp[n + 1][c + it.chi][f + it.fdv] = v;
                }
    });
    return Math.max(0, ...dp.flat(2));
}

function calcPC(char) {
    /**
     * Atributos = Força, Destreza e Vigor peso 3, Inteligência e Raciocínio peso 2, Percepção peso 1;
     *             estilos mentais (Kabaddi, Soul Power): Destreza, Vigor, Inteligência e Raciocínio peso 3, Força 2, Percepção 1
     * Técnicas = peso 3: as três maiores de ataque (Soco, Chute, Apresamento, Foco e Novas Técnicas) + Bloqueio + Esportes;
     *            as demais técnicas de ataque, peso 2
     *            (Elemental ou Cibernético substituem o Foco se forem maiores;
     *            Híbrido Animal ou Criatura Sobrenatural substituem o menor entre Apresamento e Esportes se forem maiores)
     * Manobras = PC de cada manobra especial e de cada manobra básica, desarmada ou com arma (getPCManobra);
     *            só as 10 de maior PC contam (um combate tem 10 turnos), com no máximo 10 de Chi e 9 de FdV gastos
     *            somando as 10 e as buffs/passivas (melhorConjuntoManobras); as demais são ignoradas
     *            Buffs e passivas (isBuffPassiva) somam o PC sempre, fora do limite de 10, mas o Chi e a FdV delas entram no total
     * Combos = soma os 'para', '2x', '3x' (vale 2) e os dizzy (maiúsculo ou minúsculo) dos combos de maior PC
     *          até 10 manobras executadas (11 aceito); os demais são ignorados (calcComboPC)
     * FdV e Chi = soma x1 (peso 1)
     * Artefato = 1 por ponto de cada item (as manobras que só o item dá não contam)
     * Armas = cada arma da ficha (Armas) soma Vel + Dano + Mov (ABS no lugar do Dano em armaduras e escudos), mínimo 1 PC (pcArmasFicha)
     * Saúde = soma x2 (peso 2)
     * */

    //atributos: físicos pesam mais em combate; nos estilos mentais (Kabaddi, Soul Power), Inteligência e Raciocínio pesam como os físicos
    //e a Força pesa menos; Percepção pesa 1 em todos
    const mental = estiloMental(char);
    const pesos = mental ? { Forca: 2, Destreza: 3, Vigor: 3, Percepcao: 1, Inteligencia: 3, Raciocinio: 3 }
        : { Forca: 3, Destreza: 3, Vigor: 3, Percepcao: 1, Inteligencia: 2, Raciocinio: 2 };
    const attrPC = Object.keys(pesos).reduce((t, k) => t + (Number(char[k]) || 0) * pesos[k], 0);

    //Elemental e Cibernético substituem o Foco quando são maiores (não somam)
    const nivelAntecedente = regex => Math.max(0, ...(char.Antecedentes || []).filter(an => regex.test(an.Nome)).map(an => Number(an.Valor) || 0));
    const foco = Math.max(char.Foco || 0, nivelAntecedente(/^Elemental/i), nivelAntecedente(/^Cibernético/i));
    //Híbrido Animal (ou Criatura Sobrenatural, equivalente no PC) substitui Apresamento ou Esportes (o menor dos dois) quando é maior que ele
    const hibrido = Math.max(nivelAntecedente(/^Híbrido Animal/i), nivelAntecedente(/^Criatura Sobrenatural/i));
    let apresamento = char.Apresamento || 0, esportes = char.Esportes || 0;
    if (hibrido > Math.min(apresamento, esportes)) {
        if (apresamento <= esportes) apresamento = hibrido;
        else esportes = hibrido;
    }
    //técnicas (peso 3): as três maiores de ataque (Soco, Chute, Apresamento, Foco e cada Nova Técnica, como Espada ou Garra),
    //mais Bloqueio e Esportes; técnica omitida na ficha vale 0
    const novas = (char.NovasTecnicas || []).map(nt => Number(nt.Valor) || 0);
    //as três maiores de ataque pesam 3; as demais técnicas de ataque pesam 2
    const ataque = [char.Soco || 0, char.Chute || 0, apresamento, foco, ...novas].map(v => Number(v) || 0).sort((a, b) => b - a);
    const soma = lista => lista.reduce((a, b) => a + b, 0);
    const techPC = (soma(ataque.slice(0, 3)) + (Number(char.Bloqueio) || 0) + (Number(esportes) || 0)) * 3 + soma(ataque.slice(3)) * 2;

    const especiais = (char.ManobrasEspeciais || "").split(/[,;]/g).filter(m => m && m.trim()).map(m => normalizarNomeManobra(m));
    //básicas desarmadas, como aparecem na tabela (as que já estão nas especiais não contam duas vezes)
    const basicas = typeof getManobrasBasicas === "function" ? getManobrasBasicas(char).filter(m => !especiais.includes(m)) : [];
    const manobrasComArmas = typeof getManobrasComArmas === "function" ? getManobrasComArmas(char) : [];

    //buffs e passivas não consomem o turno: somam sempre, fora do limite de 10; nas de PCPassiva numérico, só essa parcela
    //(parcelaPassivaPC), e o resto disputa as 10 vagas
    const nomes = especiais.concat(basicas);
    let buffPC = 0, chiBuffs = 0, fdvBuffs = 0;
    const disputam = [];
    nomes.forEach(nome => {
        const pc = getPCManobra(nome, char);
        const passiva = typeof parcelaPassivaPC === "function" && manobras[nome] ? parcelaPassivaPC(manobras[nome], pc) : 0;
        buffPC += passiva;
        const chi = parseInt(manobras[nome] && manobras[nome].Chi) || 0, fdv = parseInt(manobras[nome] && manobras[nome].FdV) || 0;
        if (pc > passiva) disputam.push({ pc: pc - passiva, chi, fdv });//parcial: o custo fica na parte que disputa
        else if (passiva > 0) { chiBuffs += chi; fdvBuffs += fdv; }
    });
    //básicas com arma: o PC da arma já entra uma vez (armasPC), então valem só os modificadores da própria básica
    //(Base); o escudo também já tem o bônus de Aparar no armasPC
    manobrasComArmas.forEach(m => {
        const sem = m.Base ? { ...m, Vel: m.Base.Vel, Dano: m.Base.Dano, Mov: m.Base.Mov, Abs: m.Base.Escudo ? 0 : m.Abs } : m;
        disputam.push({ pc: calculaPCManobra(sem, char), chi: parseInt(m.Chi) || 0, fdv: parseInt(m.FdV) || 0 });
    });
    const manPC = buffPC + melhorConjuntoManobras(disputam, chiBuffs, fdvBuffs);
    const comboPC = calcComboPC(char.Combos);
    const fdvChiPC = (char.ForcaVontade || 0) + (char.Chi || 0);//peso 1
    const saudePC = (char.Saude || 0) * 2;//peso 2

    //só Fúria Assassina soma (1 PC); Elemental, Cibernético, Criatura Sobrenatural e Híbrido Animal entram no lugar
    //de técnicas (acima) e os demais antecedentes não contam
    const backgroundPC = (char.Antecedentes || []).some(an => /Fúria Assassina/i.test(an.Nome)) ? 1 : 0;

    //Artefato: 1 PC por ponto de cada item, independente do efeito; as manobras que só o item dá (campo Artefatos,
    //fora de ManobrasEspeciais) não entram no PC das manobras
    //ArtefatosBonus { "<item>": N }: pontos gastos em bônus que já estão na arma ou armadura da ficha; contam só nela
    const artefatoPC = (char.Antecedentes || []).filter(an => /^Artefato/i.test(an.Nome)).reduce((t, an) => {
        const item = (an.Nome.match(/\((.+)\)/) || [])[1];
        return t + Math.max(0, (Number(an.Valor) || 0) - ((char.ArtefatosBonus || {})[item] || 0));
    }, 0);

    //armas da ficha: Vel + Dano + Mov de cada uma, mínimo 1 (pcArmasFicha, em manobras.js)
    //ArmasSemPC: forma base de uma arma que só conta na forma final (ex.: artefato ativado)
    const armasComPC = (char.Armas || []).filter(a => !(char.ArmasSemPC || []).includes(a));
    const armasPC = typeof pcArmasFicha === "function" ? pcArmasFicha({ ...char, Armas: armasComPC }) : 0;

    char.PC = attrPC + techPC + manPC + comboPC + fdvChiPC + saudePC + backgroundPC + artefatoPC + armasPC;
    return char;
}

function adjustGames(game) {
    if (!game) return "";
    game = game.toUpperCase();
    if (game === "SM1" || game === "SM2") return "SM";
    if (game === "FF1" || game === "SF1") return "SF";
    if (game === "SFZ2" || game === "SFZ") return "SFZ";
    if (game === "FF2" || game === "SFZ3") return "SF2";
    if (game === "FF3") return "SF4";
    return game;
}

function getSeq(game) {
    switch (game) {
        case 'SM': return 1;
        case 'SF': return 2;
        case 'SFZ': return 3;
        case 'SF4': return 6;
        case 'SF5': return 7;
        case 'SF3': return 9;
        case 'SF6': return 10;
        case 'FFSW': return 11;
        default: return 5;//SF2
    }
}

function somaTecnicas(char) {
    let total = char.Soco + char.Chute + char.Bloqueio + char.Apresamento + char.Esportes + char.Foco;

    if (char.NovasTecnicas)
        total += char.NovasTecnicas.map(nt => nt.Valor).reduce((a, b) => a + b);

    return total;
}

function adjustPC(char, from, to) {
    /**
     * Games	            Ano	        Age	        Escala PC Seq
        SM1 / SM2 / SF1	    1981-87 	PASSADO-2	-4          1
        FF1 / SFZ	        1989	    PASSADO-1	-3          2
        SF2 / FF / SF4	    1991-94 	PRESENTE	0           5
        SF5	/ SF3           1996-98	    FUTURO+1	2           7
        SF6	/ FFSW          2000+   	FUTURO+2	5           10
     */

    from = adjustGames(from);
    to = adjustGames(to);

    if (!from || !to || from === to) return calcPC(char);

    const fromSeq = getSeq(from);
    const toSeq = getSeq(to);

    let adjustFactor = 0;
    if (fromSeq < toSeq)
        adjustFactor += toSeq - fromSeq;
    else
        adjustFactor -= toSeq - fromSeq;

    //ajuste tecnicas
    if (somaTecnicas(char) > 8) {//minimo 8 em técnicas
        const techniques = ['Soco', 'Chute', 'Bloqueio', 'Apresamento', 'Esportes', 'Foco'];
        if (char.NovasTecnicas) char.NovasTecnicas.map(nt => techniques.push(nt.Nome));

        if (char.Estilo === "Boxe") techniques.splice(techniques.indexOf("Chute"), 1);//remove chute no boxe

        for (let i = 0; i < Math.abs(adjustFactor); i++) {
            techniques.map(tc => {
                if (char[tc] >= 8)
                    techniques.splice(techniques.findIndex(tc), 1);//remove tecnicas que estão no máximo
                else if (char[tc] <= 0)
                    techniques.splice(techniques.findIndex(tc), 1)//remove tecnicas que estão no mínimo
            })

            //TODO: adicionar exceção de soco no boxe, que o mínimo é 1
            //TODO: ajustar esta função para que seja usada em atributos e habilidades
            //TODO: depois da revisão de técnicas, tem de revisar manobras sem pré-req
            //TODO: depois da revisão de manobras, tem de revisar combos sem manobras
            //TODO: adicionar ajuste de antecedentes


            const techIndex = Math.floor(Math.random() * techniques.length);
            if (adjustFactor > 0)
                char[techniques[techIndex]] += 1;
            else
                char[techniques[techIndex]] -= 1;

            if (somaTecnicas(char) === 8) break;//se chegar no mínimo, cai fora
        }
    }

    //ajuste gloria
    char.Gloria += adjustFactor;
    if (char.Gloria < 1) char.Gloria = 1;
    else if (char.Gloria > 10) char.Gloria = 10;

    //ajuste honra
    if (char.Honra > 0) {//desonrados nunca tiveram ou terão honra
        if (adjustFactor > 0)
            char.Honra += adjustFactor;
        else {
            if (char.Honra - Math.abs(adjustFactor) >= 3)
                char.Honra -= Math.abs(adjustFactor);
        }
        if (char.Honra < 1) char.Honra = 1;
        else if (char.Honra > 10) char.Honra = 10;
    }

    //ajuste posto
    char.Posto += adjustFactor;
    if (char.Posto < 1) char.Posto = 1;
    else if (char.Posto > 10) char.Posto = 10;

    //ajuste de chi
    if (adjustFactor > 0)
        char.Chi += adjustFactor;
    else {
        if (char.Chi - Math.abs(adjustFactor) >= 3)
            char.Chi -= Math.abs(adjustFactor);
    }
    if (char.Chi > 10) char.Chi = 10;

    //ajuste de fdv
    if (adjustFactor > 0)
        char.ForcaVontade += adjustFactor;
    else {
        if (char.ForcaVontade - Math.abs(adjustFactor) >= 3)
            char.ForcaVontade -= Math.abs(adjustFactor);
    }
    if (char.ForcaVontade > 10) char.ForcaVontade = 10;

    //ajuste de saúde
    char.Saude += adjustFactor * 2;
    if (char.Saude > 20) char.Saude = 20;
    else if (char.Saude < 10) char.Saude = 10;
}

function getParameterByName(name) {
    const url = window.location.href;
    name = name.replace(/[\[\]]/g, "\\$&");
    const regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, " "));
}

//Idioma da ficha: lang=en-US exibe em inglês (padrão pt-BR). Os textos traduzidos ficam em manobras-en.js, que o
//v2/_character.php inclui só nesse caso; sem tradução, o texto aparece em português. Os dados e os cálculos continuam
//em português: traduza só na hora de exibir
function emIngles() {
    return typeof MANOBRAS_EN !== "undefined" && /^en/i.test(getParameterByName("lang") || "");
}

//rótulo fixo nos dois idiomas
function L(pt, en) {
    return emIngles() ? en : pt;
}

//texto vindo dos dados (ficha, armas, antecedentes...)
function T(texto) {
    return emIngles() && Object.prototype.hasOwnProperty.call(MANOBRAS_EN.textos, texto) ? MANOBRAS_EN.textos[texto] : texto;
}

//Sis de manobra, arma ou armadura
function TSis(sis) {
    return emIngles() && sis && MANOBRAS_EN.sis[sis] || sis;
}

//combos: "para" vira "to" e nomes de armas e manobras básicas em português são traduzidos
function traduzCombos(combos) {
    if (!emIngles() || !combos) return combos;
    return combos.split(/(\s*[,;]\s*|\s+para\s+)/).map((parte, i) => {
        if (i % 2) return parte.replace("para", "to");
        const palavras = parte.split(" ");
        for (let n = palavras.length; n > 0; n--) {
            const inicio = palavras.slice(0, n).join(" ");
            if (T(inicio) !== inicio) return [T(inicio)].concat(palavras.slice(n).map(T)).join(" ");
        }
        return parte;
    }).join("");
}

//lang=en-US: os links do site na ficha, na tabela e nas cartas levam o parâmetro, para o post abrir em inglês
function linksNoIdioma(elemento) {
    if (!emIngles()) return;
    elemento.querySelectorAll("a[href]").forEach(a => {
        const url = new URL(a.getAttribute("href"), "https://www.sfrpg.com.br/");
        if (!/^(www\.)?sfrpg\.com\.br$/.test(url.hostname) || /\/wp-content\//.test(url.pathname)) return;
        url.searchParams.set("lang", "en-US");
        a.href = url.href;
    });
}

String.prototype.replaceAll = function (search, replacement) {
    const target = this;
    return target.split(search).join(replacement);
};

function FormatarAcentos(texto) {
    texto = texto.replaceAll("&aacute;", "á").replaceAll("&eacute;", "é").replaceAll("&iacute;", "í").replaceAll("&oacute;", "ó").replaceAll("&uacute;", "ú");
    texto = texto.replaceAll("&acirc;", "â").replaceAll("&ecirc;", "ê").replaceAll("&ocirc;", "ô");
    texto = texto.replaceAll("&atilde;", "ã").replaceAll("&otilde;", "õ");
    texto = texto.replaceAll("&ccedil;", "ç");
    return texto;
}

function DesformatarAcentos(texto) {
    texto = texto.replaceAll("á", "&aacute;").replaceAll("é", "&eacute;").replaceAll("í", "&iacute;").replaceAll("ó", "&oacute;").replaceAll("ú", "&uacute;");
    texto = texto.replaceAll("â", "&acirc;").replaceAll("ê", "&ecirc;").replaceAll("ô", "&ocirc;");
    texto = texto.replaceAll("ã", "&atilde;").replaceAll("õ", "&otilde;");
    texto = texto.replaceAll("ç", "&ccedil;");
    return texto;
}

function GeraHtmlLink(titulo, texto) {
    //o link sai do nome em português; só o texto e o title são traduzidos
    if (titulo != null && titulo != '')
        return "<a href=\"" + GeraLinkValido(titulo) + "\" target=\"_blank\" title=\"" + T(titulo) + "\">" + T(texto || titulo) + "</a>";
    else return "";
}

//abreviações do estilo na ficha (só o texto; o link e o title continuam com o nome completo)
const abreviacoesEstiloPrincipal = { "Luta-Livre Nativo Americana": "LLNA", "Majestic Crow Kung Fu": "Majestic Crow", "Medieval Europeu": "HEMA" };
const abreviacoesEstiloSecundario = Object.assign({
    "Jeet Kune Dô": "JKD", "Tae Kown Dô": "TKD", "Jiu Jitsu": "BJJ", "Forças Especiais": "F. Especiais", "Karatê Rindoukan": "K. Rindoukan",
    "Karatê Shotokan": "K. Shotokan", "Majestic Crow Kung Fu": "MCKF", "Ninjitsu Espanhol": "N. Espanhol", "Soul Power": "S. Power",
    "Thai Kickboxe": "T. Kickboxe", "Tai Chi Chuan": "Tai Chi", "Vale-Tudo": "MMA"
}, { "Luta-Livre Nativo Americana": "LLNA", "Medieval Europeu": "HEMA" });

function GerarHtmlManobrasEspeciais(manobras) {
    if (!manobras) return "";

    let retorno = "";
    manobras = manobras.replace(new RegExp("<br\s?/?>", 'g'), "#");

    const linhas = manobras.split('#');
    let colunas = [];

    for (let x = 0; x < linhas.length; x++) {
        const s = linhas[x];
        colunas = s.split(/[,;]/g);
        for (let y = 0; y < colunas.length; y++) {
            const s2 = colunas[y];
            if (s2.trim().length > 0)
                retorno += GeraHtmlLink(s2) + ", ";
        }
        retorno += "<br />";
    }

    return retorno.replace(",,", ",");
}

function GeraLinkValido(titulo) {
    if (!titulo) return "#";
    titulo = titulo + "";

    //minimizando tudo
    titulo = titulo.trim().toLowerCase();
    //as
    titulo = titulo.replace(new RegExp("([àãâá]|&a(acute|tilde|circ);)", 'g'), "a");
    //es
    titulo = titulo.replace(new RegExp("([éê]|&e(acute|circ);)", 'g'), "e");
    //is
    titulo = titulo.replace(new RegExp("í|&eacute;", 'g'), "i");
    //os
    titulo = titulo.replace(new RegExp("([òóõô]|&o(acute|tilde|circ);)", 'g'), "o");
    //us
    titulo = titulo.replace(new RegExp("ú|&uacute;", 'g'), "u");
    //cedilhas
    titulo = titulo.replace(new RegExp("ç|&ccedil;", 'g'), "c");
    //espaços
    titulo = titulo.replace(new RegExp("[\\s\\+]", 'g'), "-");
    //+ , ; . /
    titulo = titulo.replace(new RegExp("[,;\\./:]", 'g'), "");

    //antecedentes sem post próprio, explicados numa seção de outro post
    const secoes = {
        //a equipe S.I.N. ("sin" é a desambiguação)
        "sin": "sin-sf",
        "devil-gene": "furia-assassina#devil-gene",
        //antecedentes de Netherrealm
        "espectro": "netherrealm#espectros",
        "irmao-das-sombras": "netherrealm#irmaos-das-sombras",
        "irmaos-das-sombras": "netherrealm#irmaos-das-sombras",
        //manobras básicas de Híbrido Animal
        "bite": "hibrido-animal#manobras-basicas",
        "claw": "hibrido-animal#manobras-basicas",
        "horn": "hibrido-animal#manobras-basicas",
        "sting": "hibrido-animal#manobras-basicas",
        "web": "hibrido-animal#manobras-basicas",
        "slime": "hibrido-animal#manobras-basicas",
        "tail-slash": "hibrido-animal#manobras-basicas",
        "fin-slash": "hibrido-animal#manobras-basicas",
        "wing-slash": "hibrido-animal#manobras-basicas",
        "quill-sweep": "hibrido-animal#manobras-basicas",
        "tentacle-squeeze": "hibrido-animal#manobras-basicas",
        "tongue-slap": "hibrido-animal#manobras-basicas",
        "tongue-hold": "hibrido-animal#manobras-basicas",
        "tongue-disarm": "hibrido-animal#manobras-basicas",
        //manobras básicas de mascotes
        "mordida-jab": "mascotes-canideos#manobras-basicas",
        "mordida-strong": "mascotes-canideos#manobras-basicas",
        "mordida-fierce": "mascotes-canideos#manobras-basicas",
        "bite-hold": "mascotes-canideos#manobras-basicas",
        "mordida": "mascote"
    };
    if (secoes[titulo]) titulo = secoes[titulo];

    return "http://www.sfrpg.com.br/post/" + titulo;
}

function PintaCaracteristica(maxCaracteristica, caracteristica) {
    if (caracteristica > 0) return "<img alt=\"" + caracteristica + "\" src=\"http://www.sfrpg.com.br/tools/sheet-img/" + caracteristica + "-bluedot.jpg\" />";
    else return "<img alt=\"Vazio\" src=\"http://www.sfrpg.com.br/tools/sheet-img/5-whitedot.jpg\" />";
}

function FontPadrao(s) {
    if (s != null && s != '')
        return "<span class=\"ArialPadrao\">" + s + "</span>";
    return '';
}

function AutoGeradorA(nome, jogador, cronica, estilo, escola, equipe, time, conceito, assinatura, forca, destreza, vigor, carisma, manipulacao,
    aparencia, percepcao, inteligencia, raciocinio, prontidao, interrogacao, intimidacao, perspicacia, manha, labia, lutacega, conducao,
    lideranca, seguranca, furtividade, sobrevivencia, arena, computador, investigacao, medicina, misterios, estilos, nomeAnt1, valorAnt1,
    nomeAnt2, valorAnt2, nomeAnt3, valorAnt3, nomeAnt4, valorAnt4, nomeAnt5, valorAnt5, nomeAnt6, valorAnt6, nomeAnt7, valorAnt7, nomeAnt8,
    valorAnt8, nomeAnt9, valorAnt9, gloria, honra, divisao, posto, vitorias, derrotas, empates, KOs, soco, chute, bloqueio, apresamento
    , esportes, foco, chi, fdv, saude, especiais, combos, divisaoFormal) {
    const antecedentes = [];
    if (nomeAnt1 != '') { antecedentes[0] = newCaracteristica(nomeAnt1, valorAnt1); }
    if (nomeAnt2 != '') { antecedentes[1] = newCaracteristica(nomeAnt2, valorAnt2); }
    if (nomeAnt3 != '') { antecedentes[2] = newCaracteristica(nomeAnt3, valorAnt3); }
    if (nomeAnt4 != '') { antecedentes[3] = newCaracteristica(nomeAnt4, valorAnt4); }
    if (nomeAnt5 != '') { antecedentes[4] = newCaracteristica(nomeAnt5, valorAnt5); }
    if (nomeAnt6 != '') { antecedentes[5] = newCaracteristica(nomeAnt6, valorAnt6); }
    if (nomeAnt7 != '') { antecedentes[6] = newCaracteristica(nomeAnt7, valorAnt7); }
    if (nomeAnt8 != '') { antecedentes[7] = newCaracteristica(nomeAnt8, valorAnt8); }
    if (nomeAnt9 != '') { antecedentes[8] = newCaracteristica(nomeAnt9, valorAnt9); }

    const personagem = {
        Antecedentes: antecedentes,
        NovasTecnicas: [],
        NovosTalentos: [],
        NovosConhecimentos: [],
        NovasPericias: [],
        Gloria: gloria,
        Honra: honra,
        Divisao: divisao,
        Posto: posto,
        Soco: soco,
        Chute: chute,
        Bloqueio: bloqueio,
        Apresamento: apresamento,
        Esportes: esportes,
        Foco: foco,
        Apresamento: apresamento,
        Chi: chi,
        ForcaVontade: fdv,
        Saude: saude,
        ManobrasEspeciais: especiais,
        Combos: combos,
        Nome: nome,
        Jogador: jogador,
        Cronica: cronica,
        Estilo: estilo,
        Escola: escola,
        Equipe: equipe,
        Time: time,
        Conceito: conceito,
        Assinatura: assinatura,
        Forca: forca,
        Destreza: destreza,
        Vigor: vigor,
        Carisma: carisma,
        Manipulacao: manipulacao,
        Aparencia: aparencia,
        Percepcao: percepcao,
        Inteligencia: inteligencia,
        Raciocinio: raciocinio,
        Prontidao: prontidao,
        Interrogacao: interrogacao,
        Intimidacao: intimidacao,
        Perspicacia: perspicacia,
        Manha: manha,
        Labia: labia,
        LutaCega: lutacega,
        Conducao: conducao,
        Lideranca: lideranca,
        Seguranca: seguranca,
        Furtividade: furtividade,
        Sobrevivencia: sobrevivencia,
        Arena: arena,
        Computador: computador,
        Investigacao: investigacao,
        Medicina: medicina,
        Misterios: misterios,
        Estilos: estilos
    };

    return personagem;
}

//manobras exibidas na ficha: as aprendidas e, depois, as que só o Artefato dá (ver artefatosDoNpc em manobras.js)
function manobrasDaFicha(p) {
    const doArtefato = typeof manobrasSoDoArtefato === "function" ? manobrasSoDoArtefato(p) : [];
    if (!doArtefato.length) return p.ManobrasEspeciais;
    return (p.ManobrasEspeciais || "").replace(/[;,\s]+$/, "") + ";" + doArtefato.join(";");
}

function AutoGeradorP(p) {
    return AutoGerador(p.Nome, p.Jogador, p.Cronica, p.Estilo, p.Escola, p.Equipe, p.Time, p.Conceito, p.Assinatura,
        p.Forca, p.Destreza, p.Vigor, p.Carisma, p.Manipulacao, p.Aparencia, p.Percepcao, p.Inteligencia, p.Raciocinio, p.Prontidao, p.Interrogacao,
        p.Intimidacao, p.Perspicacia, p.Manha, p.Labia, p.LutaCega, p.Conducao, p.Lideranca, p.Seguranca, p.Furtividade, p.Sobrevivencia,
        p.Arena, p.Computador, p.Investigacao, p.Medicina, p.Misterios, p.Estilos, p.Antecedentes, p.Gloria, p.Honra,
        p.Divisao, p.Posto || "", p.Soco, p.Chute, p.Bloqueio, p.Apresamento, p.Esportes, p.Foco, p.Chi, p.ForcaVontade, p.Saude,
        manobrasDaFicha(p), p.Combos || "", p.NovasTecnicas, p.NovosTalentos, p.NovasPericias, p.NovosConhecimentos, p.PC, p.XPTotal);
}

function GeraLinkEstilo(estilo) {
    if (estilo == null) return '';
    if (estilo.indexOf("(") == -1)
        return FontPadrao(GeraHtmlLink(estilo, abreviacoesEstiloPrincipal[estilo]));
    else {
        const principal = estilo.split('(')[0].trim();
        const especializacao = estilo.split('(')[1].replace(")", "").trim();
        //especializações de Kung Fu (ex.: "Kung Fu (Kenpo)") levam ao post das especializações;
        //estilos combinados com post próprio (ex.: "Kung Fu (Bojutsu)") mantêm o próprio link
        const estilosComPost = ["bojutsu", "kenjutsu", "sojutsu", "kyujutsu"];
        const textoEspecializacao = T(abreviacoesEstiloSecundario[especializacao] || especializacao);
        let linkEspecializacao = GeraHtmlLink(especializacao, textoEspecializacao);
        if (GeraLinkValido(principal).endsWith("/kung-fu") && estilosComPost.indexOf(GeraLinkValido(especializacao).split("/").pop()) == -1)
            linkEspecializacao = "<a href=\"http://www.sfrpg.com.br/post/especializacoes-do-kung-fu\" target=\"_blank\" title=\"" + T(especializacao) + "\">" + textoEspecializacao + "</a>";
        //especializações de Wrestling (ex.: "Wrestling (Lucha Libre)") levam à seção delas no post Especializações de Luta-Livre
        else if (GeraLinkValido(principal).endsWith("/wrestling"))
            linkEspecializacao = "<a href=\"http://www.sfrpg.com.br/post/luta-livre#" + GeraLinkValido(especializacao).split("/").pop() + "\" target=\"_blank\" title=\"" + T(especializacao) + "\">" + textoEspecializacao + "</a>";
        //Ninjitsu (Bukijutsu), o ninjitsu armado, leva à seção Ninjas Armados do post Ninjitsu
        else if (GeraLinkValido(principal).endsWith("/ninjitsu") && especializacao === "Bukijutsu")
            linkEspecializacao = "<a href=\"http://www.sfrpg.com.br/post/ninjitsu#ninjas-armados\" target=\"_blank\" title=\"" + T(especializacao) + "\">" + textoEspecializacao + "</a>";
        return FontPadrao(GeraHtmlLink(principal, abreviacoesEstiloPrincipal[principal]) + " (" + linkEspecializacao + ")");
    }
}

//mehtodo de verdade que faz o serviço sujo
function AutoGerador(nome, jogador, cronica, estilo, escola, equipe, time, conceito,
    assinatura, forca, destreza, vigor, carisma, manipulacao, aparencia, percepcao, inteligencia, raciocinio,
    prontidao, interrogacao, intimidacao, perspicacia, manha, labia, lutacega, conducao, lideranca, seguranca,
    furtividade, sobrevivencia, arena, computador, investigacao, medicina, misterios, estilos, antecedentes,
    gloria, honra, divisao, posto, soco, chute, bloqueio, apresamento, esportes, foco, chi, fdv, saude, especiais,
    combos, novasTecnicas = [], novosTalentos = [], novasPericias = [], novosConhecimentos = [], pontosCombate = 0, xpTotal = null) {
    let newWindow = "";

    newWindow += "<table width=\"100%\" class=\"topoTitulo\"><tr><td align=\"center\" colspan=\"6\"><img alt=\"Street Fighter RPG\" src=\"http://www.sfrpg.com.br/tools/sheet-img/logo.png\" /></td></tr>"
        + "<tr><td colspan=\"2\"><span class=\"ArialBlackRed\">" + L("Nome: ", "Name: ") + "</span>" + FontPadrao(T(nome)) + "</td>"
        + "<td colspan=\"2\"><a class=\"ArialBlackRed\" href=\"http://www.sfrpg.com.br/estilos-de-luta\" target=\"_blank\">" + L("Estilo: ", "Style: ") + "</a>" + GeraLinkEstilo(estilo) + "</td>"//FontPadrao(GeraHtmlLink(estilo))
        + "<td colspan=\"2\"><a class=\"ArialBlackRed\" href=\"http://www.sfrpg.com.br/post/times\" target=\"_blank\">" + L("Time: ", "Team: ") + "</a>" + FontPadrao(GeraHtmlLink(time)) + "</td></tr>"
        + "<tr><td colspan=\"2\"><span class=\"ArialBlackRed\">" + L("Jogador: ", "Player: ") + "</span>" + FontPadrao(T(jogador)) + "</td>"
        + "<td colspan=\"2\"><span class=\"ArialBlackRed\">" + L("Escola: ", "School: ") + "</span>" + FontPadrao(T(escola)) + "</td>"
        + "<td colspan=\"2\"><a class=\"ArialBlackRed\" href=\"http://www.sfrpg.com.br/post/equipes\" target=\"_blank\">" + L("Equipe: ", "Stable: ") + "</a>" + FontPadrao(GeraHtmlLink(equipe)) + "</td></tr>"
        + "<tr><td colspan=\"2\" valign=\"top\"><span class=\"ArialBlackRed\">" + L("Conceito: ", "Concept: ") + "</span>" + FontPadrao(T(conceito)) + "</td>"
        + "<td colspan=\"2\" valign=\"top\"><a class=\"ArialBlackRed\" href=\"http://www.sfrpg.com.br/post/conceitos-de-cronicas\" target=\"_blank\">" + L("Cr&ocirc;nica: ", "Chronicle: ") + "</a>" + FontPadrao(T(cronica)) + "</td>"
        + "<td colspan=\"2\" valign=\"top\"><span class=\"ArialBlackRed\">" + L("Assinatura: ", "Signature: ") + "</span>" + FontPadrao(T(assinatura)) + "</td></tr>";

    //atributos
    newWindow += "<tr><td colspan=\"6\" align=\"center\" bgcolor=\"Red\"><a href=\"http://www.sfrpg.com.br/post/atributos\" target=\"_blank\">" + tituloSecao(L("Atributos", "Attributes"), "faixa") + "</a></td></tr>"
        + "<tr><td align=\"center\" colspan=\"2\" style=\"padding-top:10px;\"><a href=\"http://www.sfrpg.com.br/post/atributos-fisicos\" target=\"_blank\">" + tituloSecao(L("Físicos", "Physical"), "sub") + "</a></td>"
        + "<td align=\"center\" colspan=\"2\" style=\"padding-top:10px;\"><a href=\"http://www.sfrpg.com.br/post/atributos-sociais\" target=\"_blank\">" + tituloSecao(L("Sociais", "Social"), "sub") + "</a>"
        + "</td><td align=\"center\" colspan=\"2\" style=\"padding-top:10px;\"><a href=\"http://www.sfrpg.com.br/post/atributos-mentais\" target=\"_blank\">" + tituloSecao(L("Mentais", "Mental"), "sub") + "</a></td></tr><tr class=\"ArialBlackBlack\">"
        + "<td><a href=\"http://www.sfrpg.com.br/post/forca\" target=\"_blank\">" + L("For&ccedil;a", "Strength") + "</a></td><td>"
        + PintaCaracteristica(8, forca) //for&ccedil;a
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/carisma\" target=\"_blank\">" + L("Carisma", "Charisma") + "</a></td><td>"
        + PintaCaracteristica(8, carisma) //carisma
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/percepcao\" target=\"_blank\">" + L("Percep&ccedil;&atilde;o", "Perception") + "</a></td><td>"
        + PintaCaracteristica(8, percepcao) //percep&ccedil;&atilde;o
        + "</td></tr><tr class=\"ArialBlackBlack\"><td><a href=\"http://www.sfrpg.com.br/post/destreza\" target=\"_blank\">" + L("Destreza", "Dexterity") + "</a></td><td>"
        + PintaCaracteristica(8, destreza) //destreza
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/manipulacao\" target=\"_blank\">" + L("Manipula&ccedil;&atilde;o", "Manipulation") + "</a></td><td>"
        + PintaCaracteristica(8, manipulacao) //manipula&ccedil;&atilde;o
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/inteligencia\" target=\"_blank\">" + L("Intelig&ecirc;ncia", "Intelligence") + "</a></td><td>"
        + PintaCaracteristica(8, inteligencia) //intelig&ecirc;ncia
        + "</td></tr><tr class=\"ArialBlackBlack\"><td><a href=\"http://www.sfrpg.com.br/post/vigor\" target=\"_blank\">" + L("Vigor", "Stamina") + "</a></td><td>"
        + PintaCaracteristica(8, vigor) //vigor
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/aparencia\" target=\"_blank\">" + L("Apar&ecirc;ncia", "Appearance") + "</a></td><td>"
        + PintaCaracteristica(8, aparencia) //apar&ecirc;ncia
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/raciocinio\" target=\"_blank\">" + L("Racioc&iacute;nio", "Wits") + "</a></td><td>"
        + PintaCaracteristica(8, raciocinio); //racioc&iacute;nio

    //habilidades
    newWindow += "</td></tr><tr><td bgcolor=\"Red\" colspan=\"6\" align=\"center\" ><a href=\"http://www.sfrpg.com.br/post/habilidades\" target=\"_blank\">" + tituloSecao(L("Habilidades", "Abilities"), "faixa") + "</a></td></tr><tr><td align=\"center\" colspan=\"2\" style=\"padding-top:10px;\">"
        + "<a href=\"http://www.sfrpg.com.br/post/talentos\" target=\"_blank\">" + tituloSecao(L("Talentos", "Talents"), "sub") + "</a></td><td align=\"center\" colspan=\"2\" style=\"padding-top:10px;\"><a href=\"http://www.sfrpg.com.br/post/pericias\" target=\"_blank\">" + tituloSecao(L("Perícias", "Skills"), "sub") + "</a></td><td align=\"center\" colspan=\"2\" style=\"padding-top:10px;\">"
        + "<a href=\"http://www.sfrpg.com.br/post/conhecimentos\" target=\"_blank\">" + tituloSecao(L("Conhecimentos", "Knowledges"), "sub") + "</a></td></tr><tr class=\"ArialBlackBlack\"><td><a href=\"http://www.sfrpg.com.br/post/prontidao\" target=\"_blank\">" + L("Prontid&atilde;o", "Alertness") + "</a></td><td>"
        + PintaCaracteristica(8, prontidao) //prontid&atilde;o
        + "</td><td nowrap=\"nowrap\"><a href=\"http://www.sfrpg.com.br/post/luta-as-cegas\" target=\"_blank\">" + L("Luta &aacute;s Cegas", "Blind Fighting") + "</a></td><td>"
        + PintaCaracteristica(8, lutacega) //luta &aacute;s cegas
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/conhecimento-de-arenas\" target=\"_blank\">" + L("Arenas", "Arena") + "</a></td><td>"
        + PintaCaracteristica(8, arena) //arena
        + "</td></tr><tr class=\"ArialBlackBlack\"><td><a href=\"http://www.sfrpg.com.br/post/interrogatorio\" target=\"_blank\">" + L("Interrogat&oacute;rio", "Interrogation") + "</a></td><td>"
        + PintaCaracteristica(8, interrogacao) //interroga&ccedil;&atilde;o
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/conducao\" target=\"_blank\">" + L("Condu&ccedil;&atilde;o", "Drive") + "</a></td><td>"
        + PintaCaracteristica(8, conducao) //condu&ccedil;&atilde;o
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/computador\" target=\"_blank\">" + L("Computador", "Computer") + "</a></td><td>"
        + PintaCaracteristica(8, computador) //computador
        + "</td></tr><tr class=\"ArialBlackBlack\"><td><a href=\"http://www.sfrpg.com.br/post/intimidacao\" target=\"_blank\">" + L("Intimida&ccedil;&atilde;o", "Intimidation") + "</a></td><td>"
        + PintaCaracteristica(8, intimidacao) //intimida&ccedil;&atilde;o
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/lideranca\" target=\"_blank\">" + L("Lideran&ccedil;a", "Leadership") + "</a></td><td>"
        + PintaCaracteristica(8, lideranca) //lideran&ccedil;a
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/investigacao\" target=\"_blank\">" + L("Investiga&ccedil;&atilde;o", "Investigation") + "</a></td><td>"
        + PintaCaracteristica(8, investigacao) //investiga&ccedil;&atilde;o
        + "</td></tr><tr class=\"ArialBlackBlack\"><td><a href=\"http://www.sfrpg.com.br/post/perspicacia\" target=\"_blank\">" + L("Perspic&aacute;cia", "Insight") + "</a></td><td>"
        + PintaCaracteristica(8, perspicacia) //perspic&aacute;cia
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/seguranca\" target=\"_blank\">" + L("Seguran&ccedil;a", "Security") + "</a></td><td>"
        + PintaCaracteristica(8, seguranca) //seguran&ccedil;a
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/medicina\" target=\"_blank\">" + L("Medicina", "Medicine") + "</a></td><td>"
        + PintaCaracteristica(8, medicina) //medicina
        + "</td></tr><tr class=\"ArialBlackBlack\"><td><a href=\"http://www.sfrpg.com.br/post/manha\" target=\"_blank\">" + L("Manha", "Streetwise") + "</a></td><td>"
        + PintaCaracteristica(8, manha) //manha
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/furtividade\" target=\"_blank\">" + L("Furtividade", "Stealth") + "</a></td><td>"
        + PintaCaracteristica(8, furtividade) //furtividade
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/misterios\" target=\"_blank\">" + L("Mist&eacute;rios", "Mysteries") + "</a></td><td>"
        + PintaCaracteristica(8, misterios) //mist&eacute;rios
        + "</td></tr><tr class=\"ArialBlackBlack\"><td><a href=\"http://www.sfrpg.com.br/post/labia\" target=\"_blank\">" + L("L&aacute;bia", "Subterfuge") + "</a></td><td>"
        + PintaCaracteristica(8, labia) //l&aacute;bia
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/sobrevivencia\" target=\"_blank\">" + L("Sobreviv&ecirc;ncia", "Survival") + "</a></td><td>"
        + PintaCaracteristica(8, sobrevivencia) //sobreviv&ecirc;ncia
        + "</td><td><a href=\"http://www.sfrpg.com.br/post/conhecimento-de-estilos\" target=\"_blank\">" + L("Estilos", "Style Lore") + "</a></td><td>"
        + PintaCaracteristica(8, estilos); //estilos

    //novashabilidades
    if (novasPericias != null || novosTalentos != null || novosConhecimentos != null) {
        if (novosTalentos.length >= novosConhecimentos.length && novosTalentos.length >= novasPericias.length) {
            for (let i = 0; i < novosTalentos.length; i++) {
                newWindow += "</td></tr><tr class=\"ArialBlackBlack\"><td>" + GeraHtmlLink(novosTalentos[i].Nome) + "</td><td>"
                    + PintaCaracteristica(8, novosTalentos[i].Valor);

                if (novasPericias.length > i) {
                    newWindow += "</td><td>" + GeraHtmlLink(novasPericias[i].Nome) + "</td><td>"
                        + PintaCaracteristica(8, novasPericias[i].Valor);
                }
                else {
                    newWindow += "</td><td>______________</td><td>"
                        + PintaCaracteristica(8, 0);
                }

                if (novosConhecimentos.length > i) {
                    newWindow += "</td><td>" + GeraHtmlLink(novosConhecimentos[i].Nome) + "</td><td>"
                        + PintaCaracteristica(8, novosConhecimentos[i].Valor);
                }
                else {
                    newWindow += "</td><td>______________</td><td>"
                        + PintaCaracteristica(8, 0);
                }
            }
        }
        else if (novasPericias.length >= novosConhecimentos.length && novasPericias.length >= novosTalentos.length) {
            for (let i = 0; i < novasPericias.length; i++) {
                if (novosTalentos.length > i) {
                    newWindow += "</td></tr><tr class=\"ArialBlackBlack\"><td>" + GeraHtmlLink(novosTalentos[i].Nome) + "</td><td>"
                        + PintaCaracteristica(8, novosTalentos[i].Valor);
                }
                else {
                    newWindow += "</td></tr><tr class=\"ArialBlackBlack\"><td>______________</td><td>"
                        + PintaCaracteristica(8, 0);
                }

                newWindow += "</td><td>" + GeraHtmlLink(novasPericias[i].Nome) + "</td><td>"
                    + PintaCaracteristica(8, novasPericias[i].Valor);

                if (novosConhecimentos.length > i) {
                    newWindow += "</td><td>" + GeraHtmlLink(novosConhecimentos[i].Nome) + "</td><td>"
                        + PintaCaracteristica(8, novosConhecimentos[i].Valor);
                }
                else {
                    newWindow += "</td><td>______________</td><td>"
                        + PintaCaracteristica(8, 0);
                }
            }
        }
        else {
            for (let i = 0; i < novosConhecimentos.length; i++) {
                if (novosTalentos.length > i) {
                    newWindow += "</td></tr><tr class=\"ArialBlackBlack\"><td>" + GeraHtmlLink(novosTalentos[i].Nome) + "</td><td>"
                        + PintaCaracteristica(8, novosTalentos[i].Valor);
                }
                else {
                    newWindow += "</td></tr><tr class=\"ArialBlackBlack\"><td>______________</td><td>"
                        + PintaCaracteristica(8, 0);
                }

                if (novasPericias.length > i) {
                    newWindow += "</td><td>" + GeraHtmlLink(novasPericias[i].Nome) + "</td><td>"
                        + PintaCaracteristica(8, novasPericias[i].Valor);
                }
                else {
                    newWindow += "</td><td>______________</td><td>"
                        + PintaCaracteristica(8, 0);
                }

                newWindow += "</td><td>" + GeraHtmlLink(novosConhecimentos[i].Nome) + "</td><td>"
                    + PintaCaracteristica(8, novosConhecimentos[i].Valor);
            }
        }
    }

    // antecedentes
    newWindow += "</td></tr><tr><td colspan=\"6\" style=\"padding-left:150px;\" bgcolor=\"Red\">" + tituloSecao(L("Vantagens", "Advantages"), "faixa") + "</td>"
        + "</tr><tr><td align=\"center\" colspan=\"2\" valign=\"top\" width=\"33%\" style=\"padding-top:10px;\"><a href=\"http://www.sfrpg.com.br/post/antecedentes\" target=\"_blank\">" + tituloSecao(L("Antecedentes", "Backgrounds"), "sub") + "</a><br />"
        + "<table width=\"100%\" class=\"ArialPadrao\">";//tabela de antecedentes

    if (antecedentes != null) {   //pinta cada antecedente na ficha
        for (let x = 0; x < antecedentes.length; x++) {
            const ant = antecedentes[x];
            //detalhe entre parênteses (ex.: "Elemental (Fogo)") fica fora do link
            const nomeAnt = ant.Nome.split('(');
            const baseAnt = nomeAnt[0].trim();
            //nomes longos abreviados na ficha (o link e o title continuam com o nome completo)
            const abreviados = { "Híbrido Animal": "H. Animal", "Criatura Sobrenatural": "C. Sobrenatural", "Fúria Assassina": "F. Assassina" };
            const textoAnt = abreviados[baseAnt] || baseAnt;
            const htmlBase = "<a href=\"" + GeraLinkValido(baseAnt) + "\" target=\"_blank\" title=\"" + T(baseAnt) + "\">" + T(textoAnt) + "</a>";
            const linkAnt = nomeAnt.length > 1 ? htmlBase + " (" + T(nomeAnt.slice(1).join('(').replace(/\)\s*$/, "")) + ")" : htmlBase;
            newWindow += "<tr><td>" + linkAnt + "</td><td>"
                + PintaCaracteristica(8, ant.Valor) + "</td></tr>";
        }
    }

    // tecnicas
    newWindow += "</table></td><td valign=\"top\" align=\"center\" colspan=\"2\" width=\"33%\" style=\"padding-top:10px;\" ><a href=\"http://www.sfrpg.com.br/post/tecnicas\" target=\"_blank\">" + tituloSecao(L("Técnicas", "Techniques"), "sub") + "</a><br />"
        + "<table width=\"100%\" class=\"ArialBlackBlack\"><tr><td><a href=\"http://www.sfrpg.com.br/post/soco\" target=\"_blank\">" + L("Soco", "Punch") + "</a></td><td>"
        + PintaCaracteristica(8, soco) //soco
        + "</td></tr><tr><td><a href=\"http://www.sfrpg.com.br/post/chute\" target=\"_blank\">" + L("Chute", "Kick") + "</a></td><td>"
        + PintaCaracteristica(8, chute) //chute
        + "</td></tr><tr><td><a href=\"http://www.sfrpg.com.br/post/bloqueio\" target=\"_blank\">" + L("Bloqueio", "Block") + "</a></td><td>"
        + PintaCaracteristica(8, bloqueio) //bloqueio
        + "</td></tr><tr><td><a href=\"http://www.sfrpg.com.br/post/apresamento\" target=\"_blank\">" + L("Apresamento", "Grab") + "</a></td><td>"
        + PintaCaracteristica(8, apresamento) //apresamento
        + "</td></tr><tr><td><a href=\"http://www.sfrpg.com.br/post/esportes\" target=\"_blank\">" + L("Esportes", "Athletics") + "</a></td><td>"
        + PintaCaracteristica(8, esportes) //esportes
        + "</td></tr><tr><td><a href=\"http://www.sfrpg.com.br/post/foco\" target=\"_blank\">" + L("Foco", "Focus") + "</a></td><td>"
        + PintaCaracteristica(8, foco) //foco
        + "</td></tr>";

    if (novasTecnicas != null) {//pintando as técnicas doidas
        for (let x = 0; x < novasTecnicas.length; x++) {
            const tecnica = novasTecnicas[x];
            newWindow += "<tr><td>" + T(tecnica.Nome) + "</td><td>";
            newWindow += PintaCaracteristica(8, tecnica.Valor) + "</td></tr>";
        }
    }

    // manobras especiais e combos
    newWindow += "</table></td><td align=\"left\" valign=\"top\" colspan=\"2\" width=\"33%\" style=\"border-left:solid 20px Red;padding-left:10px;padding-top:10px;\" >"
        + "<div align=\"center\"><a href=\"http://www.sfrpg.com.br/manobras-especiais\" target=\"_blank\">" + tituloSecao(L("Manobras Especiais", "Special Maneuvers"), "sub") + "</a></div>"
        + "<p><span class=\"ArialBlack\">" + GerarHtmlManobrasEspeciais(especiais) + "</span></p></td></tr>"
        + "<tr><td colspan=\"4\" bgcolor=\"Red\" height=\"20px\"></td><td colspan=\"2\" style=\"border-left:solid 20px Red;\"></td></tr><tr><td colspan=\"2\" valign=\"top\" align=\"center\">"
        + "<a href=\"http://www.sfrpg.com.br/post/renome\" target=\"_blank\">" + tituloSecao(L("Renome", "Renown"), "sub") + "</a></td><td colspan=\"2\"></td><td colspan=\"2\" rowspan=\"5\" style=\"border-left:solid 20px Red;border-bottom:solid 20px Red;\">"
        + "<span class=\"ArialBlack\"><b><a href=\"http://www.sfrpg.com.br/post/manobra-combo\" target=\"_blank\">Combos:</a> </b>" + traduzCombos(combos) + "</span></td></tr><tr><td colspan=\"2\" align=\"center\" class=\"ArialBlackBlack\"><a href=\"http://www.sfrpg.com.br/post/gloria\" target=\"_blank\">" + L("Gl&oacute;ria", "Glory") + "</a></td><td colspan=\"2\" align=\"center\">"
        + "<a href=\"http://www.sfrpg.com.br/post/chi\" target=\"_blank\">" + tituloSecao("Chi", "chi") + "</a></td></tr><tr><td colspan=\"2\" align=\"center\"><img src=\"http://www.sfrpg.com.br/tools/sheet-img/" + gloria + "-10bluedot.jpg\" alt=\"" + gloria + "\" /></td>"
        + "<td colspan=\"2\" align=\"center\"><img src=\"http://www.sfrpg.com.br/tools/sheet-img/" + chi + "-10bluedot.jpg\" alt=\"" + chi + "\" /></td></tr><tr><td colspan=\"2\" align=\"center\" style=\"padding-top:10px;\" class=\"ArialBlackBlack\">"
        + "<a href=\"http://www.sfrpg.com.br/post/honra\" target=\"_blank\">" + L("Honra", "Honor") + "</a></td><td colspan=\"2\" align=\"center\" style=\"padding-top:10px;\"><a href=\"http://www.sfrpg.com.br/post/forca-de-vontade\" target=\"_blank\">" + tituloSecao(L("Força de Vontade", "Willpower"), "fdv") + "</a></td></tr><tr><td colspan=\"2\" align=\"center\"><img src=\"http://www.sfrpg.com.br/tools/sheet-img/"
        + honra + "-10bluedot.jpg\" alt=\"" + honra + "\" /></td><td colspan=\"2\" align=\"center\"><img src=\"http://www.sfrpg.com.br/tools/sheet-img/" + fdv + "-10bluedot.jpg\" alt=\"" + fdv + "\" /></td></tr>"
        + "<tr><td class=\"ArialBlack\" colspan=\"2\" nowrap=\"nowrap\" style=\"padding-top:10px;padding-left:50px;\"><b><a href=\"http://www.sfrpg.com.br/post/divisao\" target=\"_blank\">" + L("Divis&atilde;o", "Division") + ": </b></a><u>" + GeraHtmlLink(divisao) + "</u></td><td colspan=\"2\" align=\"center\" style=\"padding-top:10px;\">"
        + "<a href=\"http://www.sfrpg.com.br/post/saude\" target=\"_blank\">" + tituloSecao(L("Saúde", "Health"), "saude") + "</a></td><td colspan=\"2\" align=\"center\" rowspan=\"3\"></td></tr>"
        + "<tr><td class=\"ArialBlack\" colspan=\"2\" valign=\"top\" nowrap=\"nowrap\" style=\"padding-top:10px;padding-left:50px;\"><a href=\"http://www.sfrpg.com.br/post/posto\" target=\"_blank\"><b>" + L("Posto", "Rank") + ": </b></a><u>" + posto + "</u></td>";

    //primeira linha de saúde
    if (saude >= 10)
        newWindow += "<td colspan=\"2\" align=\"center\"><img src=\"http://www.sfrpg.com.br/tools/sheet-img/10-10bluedot.jpg\" alt=\"" + saude + "\" /></td></tr>";
    else
        newWindow += "<td colspan=\"2\" align=\"center\"><img src=\"http://www.sfrpg.com.br/tools/sheet-img/" + saude + "-10bluedot.jpg\" alt=\"" + saude + "\" /></td></tr>";

    newWindow += "<tr><td class=\"ArialBlack\" colspan=\"2\" valign=\"top\" nowrap=\"nowrap\" style=\"padding-top:10px;padding-left:50px;\"><b>" + L("Pontos de Combate", "Combat Points") + ": </b></a><u>" + pontosCombate + "</u></td>";

    //preparando segunda linha de saúde
    //newWindow += "</tr><tr><td colspan=\"2\" align=\"center\" ></td><td colspan=\"2\" align=\"center\">";

    //segunda linha de saúde
    if (saude > 10)
        newWindow += "<td colspan=\"2\" align=\"center\"><img src=\"http://www.sfrpg.com.br/tools/sheet-img/" + (saude - 10) + "-10bluedot.jpg\" alt=\"" + saude + "\" /></td></tr>";
    else
        newWindow += "<td colspan=\"2\" align=\"center\"><img src=\"http://www.sfrpg.com.br/tools/sheet-img/0-10bluedot.jpg\" alt=\"" + saude + "\" /></td></tr>";

    //XP total gasto na ficha (calcXP, chamado pelo v2/_framework.html); sem calcXP, a linha não aparece
    if (xpTotal !== undefined && xpTotal !== null)
        newWindow += "<tr><td class=\"ArialBlack\" colspan=\"2\" valign=\"top\" nowrap=\"nowrap\" style=\"padding-top:10px;padding-left:50px;\"><b>" + L("XP Gasto", "XP Spent") + ": </b><u>" + xpTotal + "</u></td><td colspan=\"4\"></td></tr>";

    return newWindow + "<tr><td colspan=\"6\" style=\"height:25px;\"></td></tr></table>";
}

//título de seção da ficha em texto, com a fonte oficial (Staccato222, classe titulo-secao do StyleSheet.css); cor: faixa, sub, chi, fdv ou saude
function tituloSecao(texto, cor = "sub") {
    return "<span class=\"titulo-secao titulo-" + cor + "\">" + texto + "</span>";
}

function newCaracteristica(nome, valor) {
    return { Nome: nome, Valor: valor };
}

function getCaracteristica(arr, nome) {
    const index = arr.findIndex(x => x.Nome === nome);
    if (index !== -1) return arr[index].Valor;
    return 0;
}

function dom(selector) {
    const element = typeof selector === "string" ? document.querySelector(selector) : selector;

    return {
        val(value) {
            if (arguments.length) element.value = value;
            return element.value;
        },
        text(value) {
            if (arguments.length) element.textContent = value ?? "";
            return element.textContent;
        },
        html(value) {
            if (arguments.length) element.innerHTML = value;
            return element.innerHTML;
        },
        show() {
            element.style.display = "";
        },
        hide() {
            element.style.display = "none";
        },
        click(handler) {
            element.addEventListener("click", handler);
        }
    };
}

function CarregarEdicao(nome) {
    //ler do webservice o json
    const obj = {};

    dom('#divFicha').hide();
    dom('#divNaoEncontrado').hide();
    dom('#divFormulario').show();

    //cabecalho
    dom('#txtNome').text(obj["Nome"]);
    dom('#txtConceito').text(obj["Conceito"]);
    dom('#txtEstilo').text(obj["Estilo"]);
    dom('#txtAssinatura').text(obj["Assinatura"]);
    dom('#txtEscola').text(obj["Escola"]);
    dom('#txtEquipe').text(obj["Equipe"]);
    dom('#txtTime').text(obj["Time"]);
    dom('#txtCronica').text(obj["Cronica"]);
    dom('#txtJogador').text(obj["Jogador"]);

    //atributos
    dom('#ddlForca').val(obj["Forca"]);
    dom('#ddlDestreza').val(obj["Destreza"]);
    dom('#ddlVigor').val(obj["Vigor"]);
    dom('#ddlCarisma').val(obj["Carisma"]);
    dom('#ddlManipulacao').val(obj["Manipulacao"]);
    dom('#ddlAparencia').val(obj["Aparencia"]);
    dom('#ddlPercepcao').val(obj["Percepcao"]);
    dom('#ddlInteligencia').val(obj["Inteligencia"]);
    dom('#ddlRaciocinio').val(obj["Raciocinio"]);

    //talentos
    dom('#ddlProntidao').val(obj["Prontidao"]);
    dom('#ddlPerspicacia').val(obj["Perspicacia"]);
    dom('#ddlInterrogacao').val(obj["Interrogacao"]);
    dom('#ddlManha').val(obj["Manha"]);
    dom('#ddlLabia').val(obj["Labia"]);
    dom('#ddlIntimidacao').val(obj["Intimidacao"]);

    if (obj["NovosTalentos"] && obj["NovosTalentos"] != ",0") {
        let arrTemp = obj["NovosTalentos"].split(';');
        if (arrTemp.Length > 0) {
            dom('#txtTalento1').text(arrTemp[0].split(',')[0]);
            dom('#ddlTalento1').val(arrTemp[0].split(',')[1]);
            if (arrTemp.Length > 1) {
                dom('#txtTalento2').text(arrTemp[1].split(',')[0]);
                dom('#ddlTalento2').val(arrTemp[1].split(',')[1]);

                if (arrTemp.Length > 2) {
                    dom('#txtTalento3').text(arrTemp[2].split(',')[0]);
                    dom('#ddlTalento3').val(arrTemp[2].split(',')[1]);
                }
            }
        }
    }

    //pericias
    dom('#ddlLutaCega').val(obj["LutaCega"]);
    dom('#ddlSobrevivencia').val(obj["Sobrevivencia"]);
    dom('#ddlConducao').val(obj["Conducao"]);
    dom('#ddlLideranca').val(obj["Lideranca"]);
    dom('#ddlFurtividade').val(obj["Furtividade"]);
    dom('#ddlSeguranca').val(obj["Seguranca"]);

    if (obj["NovasPericias"] !== null && obj["NovasPericias"] != ",0") {
        const arrTemp = obj["NovasPericias"].split(';');
        if (arrTemp.length > 0) {
            dom('#txtPericia1').text(arrTemp[0].split(',')[0]);
            dom('#ddlPericia1').val(arrTemp[0].split(',')[1]);
            if (arrTemp.length > 1) {
                dom('#txtPericia2').text(arrTemp[1].split(',')[0]);
                dom('#ddlPericia2').val(arrTemp[1].split(',')[1]);

                if (arrTemp.length > 2) {
                    dom('#txtPericia3').text(arrTemp[2].split(',')[0]);
                    dom('#ddlPericia3').val(arrTemp[2].split(',')[1]);
                }
            }
        }
    }

    //conhecimentos
    dom('#ddlArena').val(obj["Arena"]);
    dom('#ddlMisterios').val(obj["Misterios"]);
    dom('#ddlEstilos').val(obj["Estilos"]);
    dom('#ddlMedicina').val(obj["Medicina"]);
    dom('#ddlComputador').val(obj["Computador"]);
    dom('#ddlInvestigacao').val(obj["Investigacao"]);

    if (obj["NovosConhecimentos"] !== null && obj["NovosConhecimentos"] != ",0") {
        const arrTemp = obj["NovosConhecimentos"].split(';');
        if (arrTemp.length > 0) {
            dom('#txtConhecimento1').text(arrTemp[0].split(',')[0]);
            dom('#ddlConhecimento1').val(arrTemp[0].split(',')[1]);
            if (arrTemp.length > 1) {
                dom('#txtConhecimento2').text(arrTemp[1].split(',')[0]);
                dom('#ddlConhecimento2').val(arrTemp[1].split(',')[1]);

                if (arrTemp.length > 2) {
                    dom('#txtConhecimento3').text(arrTemp[2].split(',')[0]);
                    dom('#ddlConhecimento3').val(arrTemp[2].split(',')[1]);
                }
            }
        }
    }

    //antecedentes
    if (obj["Antecedentes"] !== null && obj["Antecedentes"] != ",0") {
        const arrTemp = obj["Antecedentes"].split(';');
        if (arrTemp.length > 0) {
            dom('#txtAntecedente1').text(arrTemp[0].split(',')[0]);
            dom('#ddlAntecedente1').val(arrTemp[0].split(',')[1]);
            if (arrTemp.length > 1) {
                dom('#txtAntecedente2').text(arrTemp[1].split(',')[0]);
                dom('#ddlAntecedente2').val(arrTemp[1].split(',')[1]);

                if (arrTemp.length > 2) {
                    dom('#txtAntecedente3').text(arrTemp[2].split(',')[0]);
                    dom('#ddlAntecedente3').val(arrTemp[2].split(',')[1]);

                    if (arrTemp.length > 3) {
                        dom('#txtAntecedente4').text(arrTemp[3].split(',')[0]);
                        dom('#ddlAntecedente4').val(arrTemp[3].split(',')[1]);

                        if (arrTemp.length > 4) {
                            dom('#txtAntecedente5').text(arrTemp[4].split(',')[0]);
                            dom('#ddlAntecedente5').val(arrTemp[4].split(',')[1]);

                            if (arrTemp.length > 5) {
                                dom('#txtAntecedente6').text(arrTemp[5].split(',')[0]);
                                dom('#ddlAntecedente6').val(arrTemp[5].split(',')[1]);

                                if (arrTemp.length > 6) {
                                    dom('#txtAntecedente7').text(arrTemp[6].split(',')[0]);
                                    dom('#ddlAntecedente7').val(arrTemp[6].split(',')[1]);

                                    if (arrTemp.length > 7) {
                                        dom('#txtAntecedente8').text(arrTemp[7].split(',')[0]);
                                        dom('#ddlAntecedente8').val(arrTemp[7].split(',')[1]);
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    //tecnicas
    dom('#ddlSoco').val(obj["Soco"]);
    dom('#ddlChute').val(obj["Chute"]);
    dom('#ddlBloqueio').val(obj["Bloqueio"]);
    dom('#ddlApresamento').val(obj["Apresamento"]);
    dom('#ddlEsportes').val(obj["Esportes"]);
    dom('#ddlFoco').val(obj["Foco"]);

    if (obj["NovasTecnicas"] !== null && obj["NovasTecnicas"] != ",0") {
        const arrTemp = obj["NovasTecnicas"].split(';');
        if (arrTemp.length > 0) {
            dom('#txtTecnica1').text(arrTemp[0].split(',')[0]);
            dom('#ddlTecnica1').val(arrTemp[0].split(',')[1]);
            if (arrTemp.length > 1) {
                dom('#txtTecnica2').text(arrTemp[1].split(',')[0]);
                dom('#ddlTecnica2').val(arrTemp[1].split(',')[1]);
            }
        }
    }

    //manobras especiais
    dom('#txtManobrasEspeciais').text(obj["ManobrasEspeciais"]);
    dom('#txtCombos').text(obj["Combos"]);

    //renome
    dom('#ddlDivisao').val(obj["Divisao"]);
    dom('#ddlPosto').val(obj["Posto"]);
    dom('#ddlGloria').val(obj["Gloria"]);
    dom('#ddlHonra').val(obj["Honra"]);
    dom('#ddlSaude').val(obj["Saude"]);
    dom('#ddlChi').val(obj["Chi"]);
    dom('#ddlForcaVontade').val(obj["ForcaVontade"]);
}

function ExcluirPersonagem(nome) {
    alert('não implementado');//excluir via webservice
}

function carregarPersonagem() {
    const personagem = {};
    //cabeçalho
    personagem.Nome = dom('#txtNome').val();
    personagem.Conceito = dom('#txtConceito').val();
    personagem.Time = dom('#txtTime').val();
    personagem.Equipe = dom('#txtEquipe').val();
    personagem.Jogador = dom('#txtJogador').val();
    personagem.Cronica = dom('#txtCronica').val();
    personagem.Assinatura = dom('#txtAssinatura').val();
    personagem.Escola = dom('#txtEscola').val();
    personagem.Estilo = dom('#txtEstilo').val();

    //atributos
    personagem.Forca = parseInt(dom('#ddlForca').val());
    personagem.Destreza = parseInt(dom('#ddlDestreza').val());
    personagem.Vigor = parseInt(dom('#ddlVigor').val());
    personagem.Carisma = parseInt(dom('#ddlCarisma').val());
    personagem.Manipulacao = parseInt(dom('#ddlManipulacao').val());
    personagem.Aparencia = parseInt(dom('#ddlAparencia').val());
    personagem.Percepcao = parseInt(dom('#ddlPercepcao').val());
    personagem.Inteligencia = parseInt(dom('#ddlInteligencia').val());
    personagem.Raciocinio = parseInt(dom('#ddlRaciocinio').val());

    //talentos
    personagem.Prontidao = parseInt(dom('#ddlProntidao').val());
    personagem.Interrogacao = parseInt(dom('#ddlInterrogacao').val());
    personagem.Intimidacao = parseInt(dom('#ddlIntimidacao').val());
    personagem.Perspicacia = parseInt(dom('#ddlPerspicacia').val());
    personagem.Manha = parseInt(dom('#ddlManha').val());
    personagem.Labia = parseInt(dom('#ddlLabia').val());

    //novos talentos
    const talentos = [];
    if (dom('#txtTalento1').val() != '') {
        talentos[0] = newCaracteristica(dom('#txtTalento1').val(), dom('#ddlTalento1').val());

        if (dom('#txtTalento2').val() != '') {
            talentos[1] = newCaracteristica(dom('#txtTalento2').val(), dom('#ddlTalento2').val());

            if (dom('#txtTalento3').val() != '') {
                talentos[2] = newCaracteristica(dom('#txtTalento3').val(), dom('#ddlTalento3').val());
            }
        }
    }
    personagem.NovosTalentos = talentos;

    //perícias
    personagem.LutaCega = parseInt(dom('#ddlLutaCega').val());
    personagem.Conducao = parseInt(dom('#ddlConducao').val());
    personagem.Lideranca = parseInt(dom('#ddlLideranca').val());
    personagem.Seguranca = parseInt(dom('#ddlSeguranca').val());
    personagem.Furtividade = parseInt(dom('#ddlFurtividade').val());
    personagem.Sobrevivencia = parseInt(dom('#ddlSobrevivencia').val());

    //novas perícias
    const pericias = [];
    if (dom('#txtPericia1').val() != '') {
        pericias[0] = newCaracteristica(dom('#txtPericia1').val(), dom('#ddlPericia1').val());

        if (dom('#txtPericia2').val() != '') {
            pericias[1] = newCaracteristica(dom('#txtPericia2').val(), dom('#ddlPericia2').val());

            if (dom('#txtPericia3').val() != '') {
                pericias[2] = newCaracteristica(dom('#txtPericia3').val(), dom('#ddlPericia3').val());
            }
        }
    }
    personagem.NovasPericias = pericias;

    //conhecimentos
    personagem.Arena = parseInt(dom('#ddlArena').val());
    personagem.Computador = parseInt(dom('#ddlComputador').val());
    personagem.Investigacao = parseInt(dom('#ddlInvestigacao').val());
    personagem.Medicina = parseInt(dom('#ddlMedicina').val());
    personagem.Misterios = parseInt(dom('#ddlMisterios').val());
    personagem.Estilos = parseInt(dom('#ddlEstilos').val());

    //novos conhecimentos
    const conhecimentos = [];
    if (dom('#txtConhecimento1').val() != '') {
        conhecimentos[0] = newCaracteristica(dom('#txtConhecimento1').val(), dom('#ddlConhecimento1').val());

        if (dom('#txtConhecimento2').val() != '') {
            conhecimentos[1] = newCaracteristica(dom('#txtConhecimento2').val(), dom('#ddlConhecimento2').val());

            if (dom('#txtConhecimento3').val() != '') {
                conhecimentos[2] = newCaracteristica(dom('#txtConhecimento3').val(), dom('#ddlConhecimento3').val());
            }
        }
    }
    personagem.NovosConhecimentos = conhecimentos;

    //antecedentes
    const antecedentes = [];
    if (dom('#txtAntecedente1').val() != '') {
        antecedentes[0] = newCaracteristica(dom('#txtAntecedente1').val(), dom('#ddlAntecedente1').val());
        if (dom('#txtAntecedente2').val() != '') {
            antecedentes[1] = newCaracteristica(dom('#txtAntecedente2').val(), dom('#ddlAntecedente2').val());
            if (dom('#txtAntecedente3').val() != '') {
                antecedentes[2] = newCaracteristica(dom('#txtAntecedente3').val(), dom('#ddlAntecedente3').val());
                if (dom('#txtAntecedente4').val() != '') {
                    antecedentes[3] = newCaracteristica(dom('#txtAntecedente4').val(), dom('#ddlAntecedente4').val());
                    if (dom('#txtAntecedente5').val() != '') {
                        antecedentes[4] = newCaracteristica(dom('#txtAntecedente5').val(), dom('#ddlAntecedente5').val());
                        if (dom('#txtAntecedente6').val() != '') {
                            antecedentes[5] = newCaracteristica(dom('#txtAntecedente6').val(), dom('#ddlAntecedente6').val());
                            if (dom('#txtAntecedente7').val() != '') {
                                antecedentes[6] = newCaracteristica(dom('#txtAntecedente7').val(), dom('#ddlAntecedente7').val());
                                if (dom('#txtAntecedente8').val() != '') {
                                    antecedentes[7] = newCaracteristica(dom('#txtAntecedente8').val(), dom('#ddlAntecedente8').val());
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    personagem.Antecedentes = antecedentes;

    //técnicas
    personagem.Soco = parseInt(dom('#ddlSoco').val());
    personagem.Chute = parseInt(dom('#ddlChute').val());
    personagem.Bloqueio = parseInt(dom('#ddlBloqueio').val());
    personagem.Apresamento = parseInt(dom('#ddlApresamento').val());
    personagem.Esportes = parseInt(dom('#ddlEsportes').val());
    personagem.Foco = parseInt(dom('#ddlFoco').val());

    //novas técnicas
    const tecnicas = [];
    if (dom('#txtTecnica1').text() != '') {
        tecnicas[0] = newCaracteristica(dom('#txtTecnica1').text(), dom('#ddlTecnica1').val());
        if (dom('#txtTecnica2').text() != '') {
            tecnicas[1] = newCaracteristica(dom('#txtTecnica2').text(), dom('#ddlTecnica2').val());
        }
    }
    personagem.NovasTecnicas = tecnicas;

    //renome
    personagem.Gloria = parseInt(dom('#ddlGloria').val());
    personagem.Honra = parseInt(dom('#ddlHonra').val());
    personagem.Posto = parseInt(dom('#ddlPosto').val());
    personagem.Chi = parseInt(dom('#ddlChi').val());
    personagem.ForcaVontade = parseInt(dom('#ddlForcaVontade').val());
    personagem.Saude = parseInt(dom('#ddlSaude').val());
    personagem.Divisao = dom('#ddlDivisao').val();

    //manobras especiais
    personagem.ManobrasEspeciais = dom('#txtManobrasEspeciais').val();
    personagem.Combos = dom('#txtCombos').val();
    return personagem;
}

document.addEventListener("DOMContentLoaded", function () {
    //o formulário só existe no gerador.html; as fichas também carregam este arquivo
    if (!document.getElementById('btnGerarPlanilha')) return;

    dom('#btnGerarPlanilha').click(function () {
        const personagem = carregarPersonagem();
        dom('#divFicha').html(AutoGeradorP(personagem));
        dom('#divFicha').show();
        dom('#divFormulario').hide();
    });

    dom('#btnGerarJSON').click(function () {
        const personagem = carregarPersonagem();
        dom('#divFicha').html("let personagem = " + JSON.stringify(personagem));
        dom('#divFicha').show();
        dom('#divFormulario').hide();
    });

    dom('#btnGerarManobras').click(function () {
        const personagem = carregarPersonagem();
        dom('#divFicha').html(carregarTabela(personagem));
        dom('#divFicha').show();
        dom('#divFormulario').hide();
    });

    if (getParameterByName("nome") != null) {
        dom('#divFicha').show();
        dom('#divFormulario').hide();
        document.title += ": " + getParameterByName("nome");
        dom('#divFicha').html(VerificaNome(getParameterByName("nome")));
    }
    else if (getParameterByName("arquivo") != null) {
        dom('#divFicha').show();
        dom('#divFormulario').hide();
        document.title += ": " + getParameterByName("arquivo");
        dom('#divFicha').html(CarregaArquivo(getParameterByName("arquivo")));
    }
    else if (getParameterByName("editar") != null) {
        CarregarEdicao(getParameterByName("editar"));
    }
    else if (getParameterByName("excluir") != null) {
        ExcluirPersonagem(getParameterByName("excluir"));
    }
    else {
        dom('#divFicha').hide();
        dom('#divFormulario').show();
    }
})