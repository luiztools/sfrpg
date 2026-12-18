function JohnKreeseKarateKid() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 3);

    const armas = ["Faca"];

    return {
        Nome: "John Kreese",
        Estilo: "Karatê Rindoukan",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Cruza os braços",
        Conceito: "Sensei em desgraça",
        Cronica: "Karatê Kid III",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 3,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 4,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 1,
        Estilos: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 1,
        ManobrasEspeciais: "Jump, Foot Sweep, Power Uppercut, Knife Hand Strike, Maka Wara, Ax Kick, Wounded Knee, Throw, Back Roll Throw, Double Hit Kick, Double Dread Kick",
        Combos: "Foot Sweep para Ax Kick (Dizzy), Wounded Knee para Ax Kick (Dizzy), Wounded Knee para Knife Hand Strike (Dizzy), Bloqueio para Back Roll Throw",
        Gloria: 6,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 10,
        Saude: 15,
        Divisao: "Tradicional",
        Posto: 6
    };
}

function JohnKreeseGame() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 3);

    const armas = ["Faca"];

    return {
        Nome: "John Kreese",
        Estilo: "Karatê Shotokan",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Cruza os braços",
        Conceito: "Sensei em desgraça",
        Cronica: "Cobra Kai: The Game",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 2,
        Destreza: 4,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 3,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 4,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 1,
        Estilos: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 1,
        ManobrasEspeciais: "Jump, Foot Sweep, Power Uppercut, Knife Hand Strike, Maka Wara, Ax Kick, Wounded Knee, Throw, Back Roll Throw, Double Hit Kick, Double Dread Kick, Haymaker, Flash Kick, Spinning Foot Sweep, Drunken Monkey Roll, Shock Treatment",
        Combos: "Foot Sweep para Ax Kick (Dizzy), Wounded Knee para Ax Kick (Dizzy), Flash Kick para Knife Hand Strike, Bloqueio para Back Roll Throw, Spinning Foot Sweep para Haymaker",
        Gloria: 6,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 10,
        Saude: 15,
        Divisao: "Livre",
        Posto: 6
    };
}

let npc;
if (getParameterByName('age') === 'game') npc = JohnKreeseGame();
else npc = JohnKreeseKarateKid();
npc = calcPC(npc);
