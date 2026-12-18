function MiguelDiazKarateKid() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Arena", 2);
    antecedentes[2] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Miguel Diaz",
        Estilo: "Karatê Rindoukan",
        Escola: "Cobra Kai",
        Jogador: "NPC",
        Assinatura: "Levanta o braço",
        Conceito: "Estudante",
        Cronica: "Cobra Kai",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 3,
        Destreza: 4,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 2,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Haymaker, Foot Sweep, Double Hit Kick",
        Combos: "Strong para Haymaker",
        Gloria: 1,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 11,
        Divisao: "Tradicional",
        Posto: 2
    };
}

function MiguelDiazGame() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Arena", 2);
    antecedentes[2] = newCaracteristica("Sensei", 3);
    antecedentes[3] = newCaracteristica("Elemental (Fogo)", 3);

    return {
        Nome: "Miguel Diaz",
        Estilo: "Karatê Shotokan",
        Escola: "Cobra Kai",
        Jogador: "NPC",
        Assinatura: "Levanta o braço",
        Conceito: "Estudante",
        Cronica: "Cobra Kai: The Game",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 3,
        Destreza: 4,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 1,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 3,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 2,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Haymaker, Double Hit Kick, Dragon Punch, Flaming Dragon Punch, Backflip, Tumbling Attack, Fire Strike, Gekiro, Flash Kick, Foot Sweep, Spinning Foot Sweep, Drunken Monkey Roll, Shock Treatment",
        Combos: "Strong para Haymaker, Fire Strike para Flaming Dragon Punch (Dizzy), Foot Sweep para Dragon Punch",
        Gloria: 1,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 11,
        Divisao: "Livre",
        Posto: 4
    };
}

let npc;
if (getParameterByName('age') === 'game') npc = MiguelDiazGame();
else npc = MiguelDiazKarateKid();
npc = calcPC(npc);
