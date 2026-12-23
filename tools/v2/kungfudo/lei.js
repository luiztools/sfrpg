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
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 1,
        Manha: 1,
        Labia: 3,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 1,
        Medicina: 0,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 2,
        Foco: 3,
        ManobrasEspeciais: "Energy Ball, Jump",
        Combos: "Bloqueio para Energy Ball, Bloqueio para Fierce, Bloqueio para Roundhouse",
        Gloria: 3,
        Honra: 0,
        Chi: 6,
        ForcaVontade: 6,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };

    return lei;
}

const npc = calcPC(LeiKungFuDoFighting());