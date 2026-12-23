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
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 0,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 1,
        Foco: 3,
        ManobrasEspeciais: "Dashing Punch, Jump",
        Combos: "Bloqueio para Dashing Punch, Bloqueio para Fierce",
        Gloria: 3,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };

    return mike;
}

const npc = calcPC(MikeKungFuDoFighting());