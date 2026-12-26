function MikeKungFuDoFighting() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Sensei", 1);
    antecedentes[1] = newCaracteristica("Fama", 2);
    antecedentes[2] = newCaracteristica("Empresário", 2);

    const mike = {
        Nome: "Mike",
        Estilo: "Boxe",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Gancho no ar",
        Conceito: "",
        Cronica: "Kung Fu Do Fighting",
        Forca: 4,
        Destreza: 2,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 2,
        Misterios: 0,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 0,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 1,
        Foco: 3,
        ManobrasEspeciais: "Dashing Punch, Sonic Boom, Jump",
        Combos: "",
        Gloria: 3,
        Honra: 0,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };

    return mike;
}

const npc = calcPC(MikeKungFuDoFighting());