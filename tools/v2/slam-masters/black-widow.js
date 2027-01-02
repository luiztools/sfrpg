function BlackWidow() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Fama", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Staff", 2);

    return {
        Nome: "Black Widow",
        Estilo: "Wrestling",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Agacha-se como uma aranha, com os dedos tocando a lona",
        Conceito: "Mulher disfarçada de homem",
        Cronica: "Slam Masters",
        Equipe: "CWA",
        Forca: 4,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 2,
        Labia: 4,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 4,
        Sobrevivencia: 1,
        Arena: 3,
        Computador: 1,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 1,
        Apresamento: 3,
        Esportes: 3,
        Foco: 3,
        ManobrasEspeciais: "Jump, Power Uppercut, Dragon Punch, Wheel Kick, Drunken Monkey Roll, Telekinesis, Throw, Thigh Press, Suplex, Air Suplex, Flying Body Spear",
        Combos: "Telekinesis para Thigh Press",
        Gloria: 4,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 12,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(BlackWidow());
