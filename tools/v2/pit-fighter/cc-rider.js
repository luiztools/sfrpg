function CCRider() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 1);

    return {
        Nome: "C.C. Rider",
        Estilo: "Pankration",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Acelera a moto em volta do adversário",
        Conceito: "Motoqueiro fora da lei",
        Cronica: "Pit-Fighter",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 1,
        LutaCega: 0,
        Conducao: 3,
        Lideranca: 2,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 1,
        Bloqueio: 1,
        Apresamento: 2,
        Esportes: 2,
        Foco: 0,
        NovasTecnicas: tecnicas,
        ManobrasEspeciais: "Power Uppercut, Head Butt, Brain Cracker, Throw, Jump, Elbow Smash",
        Combos: "",
        Gloria: 3,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Livre",
        Posto: 2
    };
}

const npc = calcPC(CCRider());
