function RyokoKano() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Fama", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Sensei", 3);

    const talentos = [];
    talentos[0] = newCaracteristica("Procurar", 3);

    return {
        Nome: "Ryoko Kano",
        Estilo: "Judô (Jiu Jitsu)",
        Escola: "Dojô Gengorō",
        Jogador: "NPC",
        Assinatura: "Aceno positivo",
        Conceito: "Prodígio",
        Cronica: "Fighter's History",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 5,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 2,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 4,
        Foco: 1,
        NovosTalentos: talentos,
        ManobrasEspeciais: "Air Throw, Back Breaker, Backflip, Breakfall, Flying Tackle, Foot Sweep, Jump, Kippup, Pin, Power Uppercut, Throw, Tornado Throw, Tumbling Attack",
        Combos: "Bloqueio para Back Breaker para Pin, Tumbling Attack para Tornado Throw (Dizzy)",
        Gloria: 8,
        Honra: 6,
        Chi: 5,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Tradicional",
        Posto: 7
    };
}

const npc = calcPC(RyokoKano());
