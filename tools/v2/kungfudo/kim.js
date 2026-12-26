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
        Inteligencia: 3,
        Raciocinio: 2,
        Prontidao: 0,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 0,
        Labia: 3,
        LutaCega: 3,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 0,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 3,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 2,
        Foco: 2,
        ManobrasEspeciais: "Jump, Flash Kick",
        Combos: "Flash Kick para Flash Kick para Flash Kick, Bloqueio para Flash Kick",
        Gloria: 2,
        Honra: 1,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };
    return kim;
}

const npc = calcPC(KimKungFuDoFighting());