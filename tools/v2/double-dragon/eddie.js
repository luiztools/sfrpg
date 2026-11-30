function Eddie() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Fama", 1);
    antecedentes[4] = newCaracteristica("Staff", 4);

    return {
        Nome: "Eddie",
        Estilo: "Kickboxe",
        Escola: "Exército Venezuelano",
        Jogador: "NPC",
        Assinatura: "Levanta os braços",
        Conceito: "Professor",
        Cronica: "Double Dragon",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 4,
        Manha: 2,
        Labia: 4,
        LutaCega: 3,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 1,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 6,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 4,
        ManobrasEspeciais: "Double Hit Punch, Head Butt, Spinning Back Fist, Power Uppercut, Triple Strike, Double Hit Kick, Double Dread Kick, Double Hit Knee, Wounded Knee, Foot Sweep, Flash Kick, Jump, Throw, Suplex, Sonic Boom",
        Combos: "Bloqueio para Wounded Knee para Double Hit Knee, Double Hit Kick para Double Hit Knee para Flash Kick (Dizzy), Sonic Boom para Power Uppercut para Power Uppercut",
        Gloria: 7,
        Honra: 9,
        Chi: 7,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(Eddie());
