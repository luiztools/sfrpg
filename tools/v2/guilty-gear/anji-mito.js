function AnjiMitoGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 1);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Aliados", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Leque", 5);

    const armas = [];
    armas[0] = "Leque de Aço";

    return {
        Nome: "Anji Mito",
        Estilo: "Wu Shu",
        Escola: "Colônia japonesa",
        Jogador: "NPC",
        Assinatura: "Dança dos leques",
        Conceito: "Dançarino foragido em busca da verdade",
        Cronica: "Guilty Gear -Strive-",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 6,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 5,
        Manha: 3,
        Labia: 2,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 5,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Fireball, Sonic Boom, Triple Strike, Power Uppercut, Spinning Clothesline, Weapon Defense, Deflecting Weapon, Foot Sweep, Jump, Power Up, Condensed Energy",
        Combos: "Leque Jab para Triple Strike (Dizzy)",
        Gloria: 2,
        Honra: 6,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 7,
    };
}

function AnjiMitoGGGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 1);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Aliados", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Leque", 5);

    const armas = [];
    armas[0] = "Leque de Aço";

    return {
        Nome: "Anji Mito",
        Estilo: "Wu Shu",
        Escola: "Colônia japonesa",
        Jogador: "NPC",
        Assinatura: "Dança dos leques",
        Conceito: "Dançarino foragido em busca da verdade",
        Cronica: "Guilty Gear X",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 6,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 5,
        Manha: 3,
        Labia: 2,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 2,
        Computador: 0,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 5,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Fireball, Sonic Boom, Triple Strike, Power Uppercut, Spinning Clothesline, Weapon Defense, Deflecting Weapon, Foot Sweep, Jump, Power Up, Condensed Energy",
        Combos: "Leque Jab para Triple Strike (Dizzy)",
        Gloria: 2,
        Honra: 6,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 6,
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = AnjiMitoGGGG1();
else npc = AnjiMitoGG();
npc = calcPC(npc);
