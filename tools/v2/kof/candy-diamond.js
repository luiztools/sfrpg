function CandyDiamond() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Cibernético", 5);
    antecedentes[2] = newCaracteristica("Apoio", 4);

    const talentos = [];
    talentos[0] = newCaracteristica("Procurar", 2);

    const personagem = {
        Nome: "Candy Diamond",
        Estilo: "Jeet Kune Dô",
        Escola: "NESTS",
        Jogador: "NPC",
        Assinatura: "Patinação",
        Conceito: "Androide vigia",
        Cronica: "The King of Fighters",
        Equipe: "NESTS",
        Time: "NESTS Team",
        Forca: 4,
        Destreza: 6,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 2,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 2,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 4,
        Furtividade: 5,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 1,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 6,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 6,
        Foco: 0,
        NovosTalentos: talentos,
        ManobrasEspeciais: "Jump, Light Feet, Slide Kick, Foot Sweep, Hurricane Kick, Flash Kick, Throw, Wall Spring, Spinning Foot Sweep, Ax Kick, Whirlwind Kick",
        Combos: "Slide Kick para Hurricane Kick (Dizzy); Foot Sweep para Whirlwind Kick; Jumping Forward para Flash Kick;",
        Gloria: 3,
        Honra: 2,
        Chi: 3,
        ForcaVontade: 9,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
    return personagem;
}

let npc = CandyDiamond();

npc = calcPC(npc);
