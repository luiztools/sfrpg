function SatoToguchi() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Recursos", 4);
    antecedentes[3] = newCaracteristica("Fama", 1);

    return {
        Nome: "Sato Toguchi",
        Estilo: "Karatê Rindoukan",
        Escola: "Dojô Toguchi",
        Jogador: "NPC",
        Assinatura: "Cruza os braços e fecha o semblante",
        Conceito: "Mestre implacável",
        Cronica: "Karatê Kid II",
        Equipe: "Dojô Toguchi",
        Time: "Dojô Toguchi",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 2,
        Labia: 3,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 2,
        Computador: 1,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 5,
        Foco: 1,
        ManobrasEspeciais: "Jump, Foot Sweep, Power Uppercut, Knife Hand Strike, Throw, Maka Wara, Haymaker, Wounded Knee",
        Combos: "Foot Sweep para Wounded Knee, Haymaker para Knife Hand Strike (Dizzy)",
        Gloria: 4,
        Honra: 2,
        Chi: 4,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 6
    };
}

let npc = SatoToguchi();
npc = calcPC(npc);
