function DemetriKarateKid() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Demetri Alexopoulos",
        Estilo: "Karatê Rindoukan",
        Escola: "Miyagi-Dô",
        Jogador: "NPC",
        Assinatura: "Faz um comentário sarcástico",
        Conceito: "Nerd",
        Cronica: "Cobra Kai",
        Equipe: "Miyagi-Dô",
        Time: "Miyagi-Dô",
        Forca: 1,
        Destreza: 4,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 4,
        Raciocinio: 2,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 2,
        Manha: 1,
        Labia: 3,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 3,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 1,
        Foco: 0,
        ManobrasEspeciais: "Punch Defense, Kick Defense, Jump, Foot Sweep",
        Combos: "Kick Defense para Foot Sweep",
        Gloria: 0,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 1
    };
}

let npc;
npc = DemetriKarateKid();
npc = calcPC(npc);
