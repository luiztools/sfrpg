function HeavyMetal() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);

    return {
        Nome: "Heavy Metal",
        Estilo: "Boxe",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Faz o sinal dos chifres para a plateia",
        Conceito: "Roqueiro brigão",
        Cronica: "Pit-Fighter",
        Forca: 5,
        Destreza: 3,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 2,
        Labia: 2,
        LutaCega: 1,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 1,
        Bloqueio: 2,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Dashing Uppercut, Brain Cracker, Jumping Shoulder Butt, Power Uppercut, Throw, Jump, Boxing Punches",
        Combos: "Jab para Dashing Uppercut",
        Gloria: 3,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Livre",
        Posto: 2
    };
}

const npc = calcPC(HeavyMetal());
