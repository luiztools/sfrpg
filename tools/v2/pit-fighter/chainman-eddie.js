function ChainmanEddie() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    return {
        Nome: "Chainman Eddie",
        Estilo: "Sanbo",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Sacode as correntes no peito",
        Conceito: "Brutamontes pós-apocalíptico",
        Cronica: "Pit-Fighter",
        Forca: 5,
        Destreza: 2,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 2,
        Inteligencia: 1,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 0,
        Manha: 2,
        Labia: 2,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 1,
        Chute: 1,
        Bloqueio: 1,
        Apresamento: 4,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Head Butt, Hyper Tackle, Bear Hug, Suplex, Jump",
        Combos: "",
        Gloria: 2,
        Honra: 0,
        Chi: 1,
        ForcaVontade: 7,
        Saude: 10,
        Divisao: "Livre",
        Posto: 1
    };
}

const npc = calcPC(ChainmanEddie());
