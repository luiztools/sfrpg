function ChrisCobraKai() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Chris",
        Estilo: "Karatê Rindoukan",
        Escola: "Cobra Kai, Miyagi-Dô e Eagle Fang",
        Jogador: "NPC",
        Assinatura: "Ajeita o cabelo depois de vencer",
        Conceito: "Estudante",
        Cronica: "Cobra Kai",
        Equipe: "Miyagi-Dô",
        Time: "Miyagi-Dô",
        Forca: 3,
        Destreza: 3,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 1,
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
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Haymaker, Foot Sweep, Punch Defense",
        Combos: "Punch Defense para Haymaker",
        Gloria: 1,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 4,
        Saude: 10,
        Divisao: "Tradicional",
        Posto: 1
    };
}

let npc = ChrisCobraKai();
npc = calcPC(npc);
