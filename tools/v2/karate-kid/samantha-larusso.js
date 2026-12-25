function SamanthaLaRussoKarateKid() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Samantha LaRusso",
        Estilo: "Karatê Rindoukan",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Sorriso confiante",
        Conceito: "Estudante",
        Cronica: "Cobra Kai",
        Equipe: "Miyagi-Dô",
        Time: "Miyagi-Dô",
        Forca: 2,
        Destreza: 5,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 4,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 1,
        Labia: 2,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 2,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Punch Defense, Deflecting Punch, Kick Defense, Jump, Foot Sweep",
        Combos: "Punch Defense para Foot Sweep",
        Gloria: 0,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 1,
        PriorizaSociais: true
    };
}

let npc;
npc = SamanthaLaRussoKarateKid();
npc = calcPC(npc);
