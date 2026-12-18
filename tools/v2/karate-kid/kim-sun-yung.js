function KimSunYung() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Kim Sun-Yung",
        Estilo: "Tae Kwon Dô",
        Escola: "Dohk Sa",
        Jogador: "NPC",
        Assinatura: "Faz uma reverência calma",
        Conceito: "Mestre do dojang Dohk Sa",
        Cronica: "Cobra Kai",
        Equipe: "Dohk Sa",
        Time: "Dohk Sa",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 4,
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
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 2,
        Esportes: 3,
        Foco: 2,
        ManobrasEspeciais: "Jump, Double Hit Kick, Ax Kick, Reverse Frontal Kick, Backflip Kick, Slide Kick, Kick Defense, Punch Defense, Double Dread Kick, Foot Sweep",
        Combos: "Kick Defense para Double Dread Kick, Double Hit Kick para Ax Kick (Dizzy), Foot Sweep para Reverse Frontal Kick",
        Gloria: 5,
        Honra: 5,
        Chi: 5,
        ForcaVontade: 8,
        Saude: 14,
        Divisao: "Tradicional",
        Posto: 6
    };
}

let npc = KimSunYung();
npc = calcPC(npc);
