function Crane() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 1);
    antecedentes[1] = newCaracteristica("Arena", 2);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Contatos", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 5);

    const armas = [];
    armas[0] = "Shuriken";

    return {
        Nome: "Crane",
        Estilo: "Majestic Crow Kung Fu",
        Escola: "",
        Jogador: "NPC",
        Assinatura: "Penteia seus longos cabelos",
        Conceito: "Artista marcial chinesa",
        Cronica: "Martial Masters",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 2,
        Aparencia: 5,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 4,
        Manha: 0,
        Labia: 4,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 4,
        Computador: 0,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 5,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Dragon Punch, Hair Throw, Haymaker, Jump, Kippup, Monkey Grab Punch, Power Uppercut, Rekka Ken, Throw, Whirlwind Kick",
        Combos: "Haymaker para Whirlwind Kick para Dragon Punch (Dizzy)",
        Gloria: 8,
        Honra: 9,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(Crane());
