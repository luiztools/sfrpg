function ChatchaiKungFuDoFighting() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Sensei", 3);
    antecedentes[1] = newCaracteristica("Apoio", 2);

    const chatchai = {
        Nome: "Chatchai",
        Estilo: "Thai Kickboxe",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Salto comemorativo",
        Conceito: "",
        Cronica: "Kung Fu Do Fighting",
        Forca: 3,
        Destreza: 5,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 2,
        Percepcao: 2,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 1,
        Interrogacao: 1,
        Intimidacao: 1,
        Perspicacia: 2,
        Manha: 1,
        Labia: 3,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 3,
        Bloqueio: 1,
        Apresamento: 0,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Elbow Smash, Jump, Kippup, Tiger Knee",
        Combos: "Elbow Smash para Tiger Knee",
        Gloria: 2,
        Honra: 1,
        Chi: 3,
        ForcaVontade: 10,
        Saude: 10,
        Divisao: "Livre",
        Posto: 1
    };
    return chatchai;
}

const npc = calcPC(ChatchaiKungFuDoFighting());