function TerrySilverKarateKid() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 2);
    const armas = ["Katana"];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 5);
    antecedentes[4] = newCaracteristica("Staff", 5);

    return {
        Nome: "Terry Silver",
        Estilo: "Karatê Rindoukan",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Abre um largo sorriso",
        Conceito: "Vilão megalomaníaco",
        Cronica: "Cobra Kai",
        Equipe: "Cobra Kai",
        Time: "Iron Dragons",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 2,
        Interrogacao: 4,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 0,
        Labia: 4,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 0,
        Estilos: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 1,
        ManobrasEspeciais: "Jump, Punch Defense, Kick Defense, Triple Strike, Foot Sweep, Wounded Knee, Ax Kick, Throw, Double Hit Kick, Double Dread Kick, Knee Basher, Elbow Smash, Maka Wara",
        Combos: "Kick Defense para Wounded Knee para Knee Basher, Punch Defense para Triple Strike para Elbow Smash (Dizzy), Bloqueio para Knee Basher, Double Dread Kick para Ax Kick (Dizzy)",
        Gloria: 6,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 15,
        Divisao: "Tradicional",
        Posto: 7
    };
}

function TerrySilverGame() {
    const antecedentes = [];
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 2);
    const armas = ["Katana"];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Fama", 1);
    antecedentes[3] = newCaracteristica("Recursos", 5);
    antecedentes[4] = newCaracteristica("Staff", 5);

    return {
        Nome: "Terry Silver",
        Estilo: "Karatê Shotokan",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Abre um largo sorriso",
        Conceito: "Vilão megalomaníaco",
        Cronica: "Cobra Kai: The Game",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 2,
        Interrogacao: 4,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 0,
        Labia: 4,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 0,
        Estilos: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 1,
        ManobrasEspeciais: "Jump, Maka Wara, Punch Defense, Kick Defense, Triple Strike, Foot Sweep, Wounded Knee, Ax Kick, Throw, Double Hit Kick, Double Dread Kick, Knee Basher, Elbow Smash, Haymaker, Flash Kick, Spinning Foot Sweep, Drunken Monkey Roll, Shock Treatment",
        Combos: "Kick Defense para Wounded Knee para Knee Basher, Punch Defense para Triple Strike para Elbow Smash (Dizzy), Bloqueio para Knee Basher, Double Dread Kick para Ax Kick (Dizzy), Flash Kick para Haymaker",
        Gloria: 6,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 15,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc;
if (getParameterByName('age') === 'game') npc = TerrySilverGame();
else npc = TerrySilverKarateKid();
npc = calcPC(npc);
