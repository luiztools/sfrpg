function BridgetGGXX() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Aliados", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 5);

    const armas = [];
    armas[0] = "Kusari";

    return {
        Nome: "Bridget",
        Estilo: "Wu Shu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Ioiô e o urso Roger",
        Conceito: "Caçadora de recompensas",
        Cronica: "Guilty Gear -Strive-",
        Forca: 3,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 3,
        Labia: 2,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 1,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Double Jump, Drunken Monkey Roll, Slide Kick, Foot Sweep, Power Uppercut, Spinning Clothesline, Triple Strike, Hyper Fist, Jumping Shoulder Butt, Throw, Air Throw, Power Up",
        Combos: "Kusari Jab para Triple Strike (Dizzy)",
        Gloria: 2,
        Honra: 5,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8,
    };
}

function BridgetGGXXGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 3);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Aliados", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 5);

    const armas = [];
    armas[0] = "Kusari";

    return {
        Nome: "Bridget",
        Estilo: "Wu Shu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Ioiô e o urso Roger",
        Conceito: "Caçadora de recompensas",
        Cronica: "Guilty Gear XX",
        Forca: 3,
        Destreza: 6,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 3,
        Labia: 2,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 1,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Double Jump, Drunken Monkey Roll, Slide Kick, Foot Sweep, Power Uppercut, Spinning Clothesline, Triple Strike, Hyper Fist, Jumping Shoulder Butt, Throw, Air Throw, Power Up",
        Combos: "Kusari Jab para Triple Strike (Dizzy)",
        Gloria: 2,
        Honra: 5,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 7,
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = BridgetGGXXGG1();
else npc = BridgetGGXX();
npc = calcPC(npc);
