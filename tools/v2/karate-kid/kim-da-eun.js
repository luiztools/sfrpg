function KimDaEun() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Sensei", 4);

    return {
        Nome: "Kim Da-Eun",
        Estilo: "Tae Kwon Dô",
        Escola: "Dohk Sa",
        Jogador: "NPC",
        Assinatura: "Faz uma reverência fria",
        Conceito: "Mestra do dojô coreano",
        Cronica: "Cobra Kai",
        Equipe: "Dohk Sa",
        Time: "Dohk Sa",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 4,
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
        Esportes: 4,
        Foco: 1,
        ManobrasEspeciais: "Jump, Double Hit Kick, Ax Kick, Reverse Frontal Kick, Backflip Kick, Slide Kick, Kick Defense, Punch Defense, Double Dread Kick, Foot Sweep",
        Combos: "Kick Defense para Double Dread Kick, Double Hit Kick para Ax Kick (Dizzy), Foot Sweep para Reverse Frontal Kick",
        Gloria: 4,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 13,
        Divisao: "Tradicional",
        Posto: 6
    };
}

let npc = KimDaEun();
npc = calcPC(npc);
