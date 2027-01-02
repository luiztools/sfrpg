function KingRastaMon() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Empresário", 2);
    antecedentes[2] = newCaracteristica("Fama", 3);
    antecedentes[3] = newCaracteristica("Mascote", 3);
    antecedentes[4] = newCaracteristica("Staff", 1);

    return {
        Nome: "King Rasta Mon",
        Estilo: "Wrestling",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Bate no peito como um gorila, enquanto Freak pula ao seu lado",
        Conceito: "Homem criado por macacos",
        Cronica: "Slam Masters",
        Equipe: "CWA",
        Time: "Exotic Warriors",
        Forca: 4,
        Destreza: 3,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 1,
        Raciocinio: 3,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 2,
        Manha: 0,
        Labia: 0,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 5,
        Arena: 2,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 1,
        Apresamento: 4,
        Esportes: 3,
        Foco: 0,
        ManobrasEspeciais: "Jump, Spinning Clothesline, Gekiro, Rolling Attack, Head Bite, Throw, Suplex, Pile Driver, Spinning Pile Driver",
        Combos: "Jab para Spinning Clothesline",
        Gloria: 4,
        Honra: 5,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 13,
        Divisao: "Livre",
        Posto: 4
    };
}

const npc = calcPC(KingRastaMon());
