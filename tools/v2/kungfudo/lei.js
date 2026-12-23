function LeiKungFuDoFighting() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 2);
    antecedentes[1] = newCaracteristica("Sensei", 2);
    antecedentes[2] = newCaracteristica("Recursos", 1);

    const lei = {
        Nome: "Lei",
        Estilo: "Wu Shu",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Vira de costas",
        Conceito: "",
        Cronica: "Kung Fu Do Fighting",
        Forca: 3,
        Destreza: 5,
        Vigor: 2,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 2,
        Prontidao: 1,
        Interrogacao: 1,
        Intimidacao: 1,
        Perspicacia: 1,
        Manha: 2,
        Labia: 3,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 1,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 3,
        Bloqueio: 0,
        Apresamento: 0,
        Esportes: 2,
        Foco: 3,
        ManobrasEspeciais: "Energy Ball, Jump, Flash Kick",
        Combos: "",
        Gloria: 3,
        Honra: 0,
        Chi: 6,
        ForcaVontade: 7,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };

    return lei;
}

const npc = calcPC(LeiKungFuDoFighting());