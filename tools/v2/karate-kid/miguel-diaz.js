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
        Soco: 2,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Haymaker, Foot Sweep, Double Hit Kick, Punch Defense",
        Combos: "Foot Sweep para Double Hit Kick",
        Gloria: 1,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 7,
        Saude: 11,
        Divisao: "Tradicional",
        Posto: 2
    };
}

let npc;
npc = MiguelDiazKarateKid();
npc = calcPC(npc);
