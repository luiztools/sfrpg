function KimKungFuDoFighting() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 1);
    antecedentes[1] = newCaracteristica("Arena", 1);
    antecedentes[2] = newCaracteristica("Sensei", 3);

    const kim = {
        Nome: "Kim",
        Estilo: "Tae Kwon Dô",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Pose de Luta",
        Conceito: "",
        Cronica: "Kung Fu Do Fighting",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 0,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 0,
        Labia: 3,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 1,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 3,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 3,
        Foco: 2,
        ManobrasEspeciais: "Jump, Flash Kick",
        Combos: "Flash Kick para Flash Kick para Flash Kick; Bloqueio para Flash Kick; Bloqueio para Roundhouse",
        Gloria: 2,
        Honra: 1,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };
    return kim;
}

const npc = calcPC(KimKungFuDoFighting());