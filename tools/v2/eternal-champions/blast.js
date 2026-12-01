function Blast() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Apoio", 4);
    antecedentes[2] = newCaracteristica("Arena", 3);
    antecedentes[3] = newCaracteristica("Fama", 1);

    return {
        Nome: "Thomas \"Blast\" Chavez",
        Estilo: "Forças Especiais",
        Escola: "Exército dos Estados Unidos",
        Jogador: "NPC",
        Assinatura: "Aponta e ri",
        Conceito: "Boina Verde",
        Cronica: "Eternal Champions",
        Forca: 5,
        Destreza: 3,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 0,
        Labia: 0,
        LutaCega: 0,
        Conducao: 4,
        Lideranca: 4,
        Seguranca: 4,
        Furtividade: 2,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 4,
        Medicina: 2,
        Misterios: 1,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        ManobrasEspeciais: "Jump, Throw, Slide Kick, Handstand Kick, Sonic Boom, Flying Knee Thrust, Foot Sweep, Brain Cracker, Shockwave",
        Combos: "Shockwave para Slide Kick (Dizzy), Bloqueio para Foot Sweep",
        Gloria: 6,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 20,
        Divisao: "Livre",
        Posto: 6,
        Vitorias: 21,
        Derrotas: 3,
        Empates: 6,
        KOs: 16
    };
}

const npc = calcPC(Blast());
