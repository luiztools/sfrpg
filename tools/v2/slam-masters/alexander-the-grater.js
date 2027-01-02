function AlexanderTheGrater() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 2);
    antecedentes[1] = newCaracteristica("Fama", 4);
    antecedentes[2] = newCaracteristica("Recursos", 3);
    antecedentes[3] = newCaracteristica("Staff", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 3);

    const armas = [];
    armas[0] = "Shuriken";

    return {
        Nome: "Alexander the Grater",
        Estilo: "Wrestling",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Arranca a máscara de metal e atira as correntes para fora do ringue",
        Conceito: "Ex-jogador de futebol americano violento",
        Cronica: "Slam Masters",
        Equipe: "CWA",
        Time: "Knuckle Busters",
        Forca: 5,
        Destreza: 2,
        Vigor: 3,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 1,
        Manha: 3,
        Labia: 0,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 1,
        Seguranca: 1,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 0,
        Bloqueio: 1,
        Apresamento: 5,
        Esportes: 3,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Hundred Hand Slap, Spinning Back Fist, Hyper Tackle, Throw, Back Breaker, Pile Driver, Power Bomb, Tornado Throw",
        Combos: "Jab para Hundred Hand Slap",
        Gloria: 6,
        Honra: 1,
        Chi: 1,
        ForcaVontade: 6,
        Saude: 11,
        Divisao: "Duelistas",
        Posto: 4
    };
}

const npc = calcPC(AlexanderTheGrater());
