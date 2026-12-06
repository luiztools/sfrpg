function CCRider() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 1);

    return {
        Nome: "C.C. Rider",
        Estilo: "Briga",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Acelera a moto em volta do adversário",
        Conceito: "Motoqueiro fora da lei",
        Cronica: "Pit-Fighter",
        Forca: 4,
        Destreza: 3,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 1,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 3,
        Labia: 1,
        LutaCega: 0,
        Conducao: 3,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 1,
        Arena: 1,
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
        ManobrasEspeciais: "Power Uppercut, Head Butt, Brain Cracker, Throw, Jump",
        Combos: "",
        Gloria: 2,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "Livre",
        Posto: 1
    };
}

const npc = calcPC(CCRider());
