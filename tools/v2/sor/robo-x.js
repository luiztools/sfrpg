function RoboX() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Cibernético", 5);
    antecedentes[1] = newCaracteristica("Recursos", 5);
    antecedentes[2] = newCaracteristica("Apoio", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Armas de Fogo", 5);

    const armas = [];
    armas[0] = "Submetralhadora";

    return {
        Nome: "Robô X",
        Estilo: "Forças Especiais",
        Escola: "Laboratórios de Dr. Dahm",
        Jogador: "NPC",
        Assinatura: "Gargalhada",
        Conceito: "Corpo robótico de Mr. X",
        Cronica: "Streets of Rage 3",
        Equipe: "Sindicato",
        Time: "Sindicato",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 5,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 0,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 3,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 0,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 1,
        Bloqueio: 5,
        Apresamento: 3,
        Esportes: 4,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Power Uppercut, Throw, Kippup, Weapon Uppercut, Dashing Clothesline, Hyper Tackle",
        Combos: "Power Uppercut para Hyper Tackle, Weapon Uppercut para Dashing Clothesline",
        Gloria: 4,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 9,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(RoboX());
