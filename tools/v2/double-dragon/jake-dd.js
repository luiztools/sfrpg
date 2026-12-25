function Jake() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Recursos", 3);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Staff", 3);
    antecedentes[4] = newCaracteristica("Fama", 2);

    return {
        Nome: "Jake",
        Estilo: "Briga",
        Escola: "Ruas da Costa Oeste",
        Jogador: "NPC",
        Assinatura: "Voadora com os dois pés",
        Conceito: "Líder dos Renegades",
        Cronica: "Double Dragon IV (2017)",
        Equipe: "Renegades",
        Time: "Renegades",
        Forca: 6,
        Destreza: 4,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 5,
        Perspicacia: 2,
        Manha: 4,
        Labia: 2,
        LutaCega: 2,
        Conducao: 3,
        Lideranca: 4,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 0,
        ManobrasEspeciais: "Flying Body Spear, Flying Kick, Hyper Tackle, Power Uppercut, Head Butt, Foot Sweep, Throw, Jump",
        Combos: "Jump para Flying Kick, Head Butt para Power Uppercut, Movimento para Hyper Tackle",
        Gloria: 5,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 9,
        Saude: 19,
        Divisao: "Livre",
        Posto: 7
    };
}

const npc = calcPC(Jake());
