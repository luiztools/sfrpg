function RaxCoswell() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Empresário", 4);
    antecedentes[1] = newCaracteristica("Cibernético", 4);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Fama", 2);

    return {
        Nome: "RAX Coswell",
        Estilo: "Kickboxe",
        Escola: "Nenhuma",
        Jogador: "NPC",
        Assinatura: "Ajoelha e faz reverência",
        Conceito: "Ciborgue",
        Cronica: "Eternal Champions",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 0,
        Manha: 2,
        Labia: 1,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 2,
        Arena: 4,
        Computador: 4,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 2,
        Foco: 4,
        ManobrasEspeciais: "Bear Hug, Double Hit Kick, Elbow Smash, Fireball, Flying Knee Thrust, Head Butt, Jump, Lightning Leg, Power Uppercut, Slide Kick, Spinning Back Fist",
        Combos: "Bloqueio para Roundhouse para Head Butt (Dizzy), Slide Kick para Lightning Leg (Dizzy)",
        Gloria: 4,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 5,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 6,
        Vitorias: 22,
        Derrotas: 4,
        Empates: 7,
        KOs: 18
    };
}

const npc = calcPC(RaxCoswell());
