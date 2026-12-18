function ConorDay() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Fama", 2);

    return {
        Nome: "Conor Day",
        Estilo: "Karatê Rindoukan",
        Escola: "O'Shea's",
        Jogador: "NPC",
        Assinatura: "Estala os dedos antes de lutar",
        Conceito: "Campeão local de karatê",
        Cronica: "Karatê Kid: Legends",
        Equipe: "O'Shea's",
        Time: "O'Shea's",
        Forca: 3,
        Destreza: 3,
        Vigor: 2,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 2,
        Labia: 1,
        LutaCega: 1,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 1,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Haymaker, Foot Sweep, Double Hit Kick, Power Uppercut, Knife Hand Strike",
        Combos: "Haymaker para Knife Hand Strike (Dizzy)",
        Gloria: 1,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 1
    };
}

let npc = ConorDay();
npc = calcPC(npc);
