function JeffryMcWild() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Aliados", 1);
    antecedentes[2] = newCaracteristica("Apoio", 1);
    antecedentes[3] = newCaracteristica("Arena", 1);

    return {
        Nome: "Jeffry McWild",
        Estilo: "Pankration",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Flexiona os músculos",
        Conceito: "Pescador",
        Cronica: "Virtua Fighter 5R",
        Forca: 6,
        Destreza: 3,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 1,
        Labia: 2,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 5,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Buffalo Punch, Back Breaker, Suplex, Neck Choke, Power Uppercut, Fist Sweep, Pile Driver, Haymaker, Air Smash, Head Butt, Face Slam, Flying Tackle, Esquives",
        Combos: "Bloqueio para Buffalo Punch para Buffalo Punch (Dizzy), Strong para Head Butt para Suplex (Dizzy), Short para Roundhouse para Pile Driver (Dizzy), Head Butt para Fist Sweep para Back Breaker, Esquives para Flying Tackle para Throw",
        Gloria: 6,
        Honra: 3,
        Chi: 1,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc = JeffryMcWild();
npc = calcPC(npc);
