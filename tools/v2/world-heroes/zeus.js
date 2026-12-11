function Zeus() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Recursos", 5);

    return {
        Nome: "Zeus",
        Estilo: "Pankration",
        Jogador: "NPC",
        Assinatura: "Cruza os braços e ri do adversário",
        Conceito: "Herdeiro que manipula a história",
        Cronica: "World Heroes",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 3,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 2,
        Labia: 2,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 4,
        Computador: 2,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        ManobrasEspeciais: "Dashing Punch, Back Breaker, Dashing Uppercut, Haymaker, Jump, Power Bomb, Suplex, Throw, Thunderclap, Toughskin",
        Combos: "Dashing Uppercut para Haymaker (Dizzy), Dashing Punch para Haymaker, Fierce para Thunderclap, Jump para Fierce para Power Bomb (Dizzy)",
        Gloria: 7,
        Honra: 0,
        Chi: 5,
        ForcaVontade: 9,
        Saude: 19,
        Divisao: "Livre",
        Posto: 8
    };
}

const npc = calcPC(Zeus());
