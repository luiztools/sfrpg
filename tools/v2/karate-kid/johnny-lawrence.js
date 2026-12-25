function JohnnyLawrenceKarateKid() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 5);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Johnny Lawrence",
        Estilo: "Karatê Rindoukan",
        Escola: "Cobra Kai",
        Jogador: "NPC",
        Assinatura: "Levanta o braço e vibra",
        Conceito: "Bad Boy",
        Cronica: "Karatê Kid (1984)",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 1,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 3,
        Labia: 4,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 1,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Haymaker, Foot Sweep, Double Hit Kick",
        Combos: "Foot Sweep para Double Hit Kick (Dizzy)",
        Gloria: 2,
        Honra: 1,
        Chi: 3,
        ForcaVontade: 5,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 2
    };
}

function JohnnyLawrenceCobraKai() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    antecedentes[3] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Johnny Lawrence",
        Estilo: "Karatê Rindoukan",
        Escola: "Cobra Kai e Eagle Fang",
        Jogador: "NPC",
        Assinatura: "Levanta o braço e vibra",
        Conceito: "Sensei fracassado em busca de redenção",
        Cronica: "Cobra Kai",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 5,
        Destreza: 4,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 1,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 3,
        Labia: 4,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 1,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 2,
        Esportes: 5,
        Foco: 1,
        ManobrasEspeciais: "Jump, Knife Hand Strike, Haymaker, Foot Sweep, Wounded Knee, Double Hit Kick, Power Uppercut, Ax Kick, Spinning Clothesline",
        Combos: "Haymaker para Knife Hand Strike (Dizzy), Wounded Knee para Ax Kick (Dizzy), Double Hit Kick para Foot Sweep",
        Gloria: 4,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 7
    };
}

let npc;
if (getParameterByName('age') === 'ck') npc = JohnnyLawrenceCobraKai();
else npc = JohnnyLawrenceKarateKid();
npc = calcPC(npc);
