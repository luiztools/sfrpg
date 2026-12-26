function Jeff() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Aliados", 2);
    antecedentes[3] = newCaracteristica("Fama", 2);
    antecedentes[4] = newCaracteristica("Recursos", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 2);

    const armas = [];
    armas[0] = "Faca";

    return {
        Nome: "Jeff",
        Estilo: "Karatê Shotokan",
        Escola: "Dojô clandestino",
        Jogador: "NPC",
        Assinatura: "Cotovelada e chute giratório",
        Conceito: "Lutador de Elite dos Shadow Warriors",
        Cronica: "Double Dragon (1987)",
        Equipe: "Shadow Warriors",
        Time: "Shadow Warriors",
        Forca: 3,
        Destreza: 4,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 1,
        Labia: 1,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 1,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Elbow Smash, Flying Kick, Foot Sweep, Dive Kick, Jump",
        Combos: "Jump para Flying Kick, Elbow Smash para Foot Sweep",
        Gloria: 3,
        Honra: 3,
        Chi: 3,
        ForcaVontade: 5,
        Saude: 13,
        Divisao: "Duelistas",
        Posto: 4
    };
}

const npc = calcPC(Jeff());
