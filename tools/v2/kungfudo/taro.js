function TaroKungFuDoFighting() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 2);
    antecedentes[1] = newCaracteristica("Sensei", 3);

    const taro = {
        Nome: "Taro",
        Estilo: "Ninjitsu",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Cumprimento Ninja",
        Conceito: "",
        Cronica: "Kung Fu Do Fighting",
        Forca: 3,
        Destreza: 5,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 2,
        Prontidao: 1,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 3,
        Labia: 1,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 2,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 0,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 3,
        Foco: 1,
        ManobrasEspeciais: "Jump, Haymaker, Widowmaker",
        Combos: "Haymaker para Haymaker para Widowmaker (Dizzy), Bloqueio para Widowmaker, Bloqueio para Haymaker, Bloqueio para Fierce",
        Gloria: 1,
        Honra: 2,
        Chi: 6,
        ForcaVontade: 2,
        Saude: 10,
        Divisao: "",
        Posto: 1
    };

    return taro;
}

const npc = calcPC(TaroKungFuDoFighting());