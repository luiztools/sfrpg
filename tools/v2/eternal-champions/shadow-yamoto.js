function ShadowYamoto() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 2);
    tecnicas[1] = newCaracteristica("Leque", 2);

    const armas = [];
    armas[0] = "Shuriken";
    armas[1] = "Leque de Aço";
    armas[2] = "Bomba de Fumaça";

    const pericias = [];
    pericias[0] = newCaracteristica("Disfarce", 4);

    return {
        Nome: "Shadow Yamoto",
        Estilo: "Ninjitsu",
        Escola: "Corporação Orquídea Negra",
        Jogador: "NPC",
        Assinatura: "Ajoelha e faz reverência",
        Conceito: "Assassina de aluguel",
        Cronica: "Eternal Champions",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 1,
        Inteligencia: 1,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 3,
        Labia: 4,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 4,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 2,
        Investigacao: 4,
        Medicina: 0,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        Soco: 3,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 2,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Foot Sweep, Spinning Foot Sweep, Throw, Slide Kick, Wall Spring, Backflip, Tumbling Attack, Lunging Punch, Backflip Kick",
        Combos: "Tumbling Attack para Lunging Punch (Dizzy), Bloqueio para Throw para Slide Kick (Dizzy)",
        Gloria: 4,
        Honra: 4,
        Chi: 5,
        ForcaVontade: 2,
        Saude: 13,
        Divisao: "Duelistas",
        Posto: 4,
        Vitorias: 22,
        Derrotas: 3,
        Empates: 5,
        KOs: 12
    };
}

const npc = calcPC(ShadowYamoto());
