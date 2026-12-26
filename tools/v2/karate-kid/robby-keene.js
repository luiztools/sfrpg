function RobbyKeeneKarateKid() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Robby Keene",
        Estilo: "Karatê Rindoukan",
        Escola: "Professor particular",
        Jogador: "NPC",
        Assinatura: "Cumprimenta o oponente caído",
        Conceito: "Rebelde",
        Cronica: "Cobra Kai",
        Equipe: "Miyagi-Dô",
        Time: "Miyagi-Dô",
        Forca: 3,
        Destreza: 5,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 2,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 2,
        Manha: 3,
        Labia: 3,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 2,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Punch Defense, Kick Defense, Jump, Kippup, Handstand Kick, Foot Sweep",
        Combos: "Punch Defense para Handstand Kick",
        Gloria: 0,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 2
    };
}

let npc;
npc = RobbyKeeneKarateKid();
npc = calcPC(npc);
