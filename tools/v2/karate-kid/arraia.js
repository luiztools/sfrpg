function Arraia() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Raymond \"Arraia\" Porter",
        Estilo: "Karatê Rindoukan",
        Escola: "Cobra Kai",
        Jogador: "NPC",
        Assinatura: "Dá uma gargalhada ao acertar o golpe",
        Conceito: "Valentão",
        Cronica: "Cobra Kai",
        Equipe: "Cobra Kai",
        Time: "Cobra Kai",
        Forca: 3,
        Destreza: 2,
        Vigor: 2,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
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
        Soco: 2,
        Chute: 3,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Haymaker, Brain Cracker, Throw",
        Combos: "Haymaker para Brain Cracker",
        Gloria: 2,
        Honra: 1,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 1
    };
}

let npc = Arraia();
npc = calcPC(npc);
