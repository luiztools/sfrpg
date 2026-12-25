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
        Soco: 4,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 3,
        Foco: 1,
        ManobrasEspeciais: "Jump, Triple Strike, Foot Sweep, Wounded Knee, Ax Kick, Throw, Double Hit Kick, Double Dread Kick, Knee Basher, Elbow Smash",
        Combos: "Foot Sweep para Wounded Knee para Knee Basher, Double Hit Kick para Triple Strike para Elbow Smash (Dizzy), Throw para Knee Basher, Double Dread Kick para Ax Kick (Dizzy)",
        Gloria: 6,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 15,
        Divisao: "Tradicional",
        Posto: 7
    };
}

let npc;
npc = TerrySilverKarateKid();
npc = calcPC(npc);
