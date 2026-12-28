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
        Estilo: "Jiu Jitsu",
        Escola: "Dojô Gengorō",
        Jogador: "NPC",
        Assinatura: "Aceno positivo",
        Conceito: "Prodígio",
        Cronica: "Fighter's History",
        Forca: 4,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 5,
        Manha: 1,
        Labia: 1,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 1,
        Arena: 3,
        Computador: 1,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 0,
        Estilos: 5,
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
        ForcaVontade: 7,
        Saude: 17,
        Divisao: "Tradicional",
        Posto: 6
    };
}

const npc = calcPC(RyokoKano());
