function LeeKungFuDoFighting() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 1);
    antecedentes[1] = newCaracteristica("Arena", 1);
    antecedentes[2] = newCaracteristica("Sensei", 3);

    const lee = {
        Nome: "Lee",
        Estilo: "Tae Kwon Dô",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Chuta o ar",
        Conceito: "",
        Cronica: "Kung Fu Do Fighting",
        Forca: 3,
        Destreza: 5,
        Vigor: 2,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 1,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 3,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 3,
        Foco: 1,
        ManobrasEspeciais: "Double Hit Kick, Double Dread Kick, Jump, Kippup",
        Combos: "Bloqueio para Double Dread Kick, Bloqueio para Roundhouse",
        Gloria: 0,
        Honra: 3,
        Chi: 6,
        ForcaVontade: 7,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };

    return lee;
}

const npc = calcPC(LeeKungFuDoFighting());