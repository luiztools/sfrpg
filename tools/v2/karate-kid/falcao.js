function HawkKarateKid() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Falcão",
        Estilo: "Karatê Rindoukan",
        Escola: "Cobra Kai",
        Jogador: "NPC",
        Assinatura: "Passa a mão no moicano e grita como um falcão",
        Conceito: "Estudante",
        Cronica: "Cobra Kai",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 4,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 2,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 3,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Haymaker, Foot Sweep, Double Hit Kick, Punch Defense",
        Combos: "Jab para Haymaker",
        Gloria: 2,
        Honra: 1,
        Chi: 3,
        ForcaVontade: 5,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 1
    };
}

let npc;
npc = HawkKarateKid();
npc = calcPC(npc);
