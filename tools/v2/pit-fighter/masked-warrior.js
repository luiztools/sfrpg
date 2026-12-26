function MaskedWarrior() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 2);
    antecedentes[1] = newCaracteristica("Recursos", 2);
    antecedentes[2] = newCaracteristica("Contatos", 1);

    return {
        Nome: "Masked Warrior",
        Estilo: "Vale-Tudo",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Ergue os braços diante da plateia enlouquecida",
        Conceito: "Dono do torneio clandestino",
        Cronica: "Pit-Fighter",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 2,
        Labia: 1,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Dashing Uppercut, Head Butt, Neck Choke, Back Breaker, Throw, Jump, Suplex, Foot Sweep",
        Combos: "Throw para Back Breaker, Jab para Dashing Uppercut",
        Gloria: 3,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 11,
        Divisao: "Livre",
        Posto: 2
    };
}

const npc = calcPC(MaskedWarrior());
