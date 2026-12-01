function ShadowYamoto() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 5);
    antecedentes[1] = newCaracteristica("Contatos", 3);
    antecedentes[2] = newCaracteristica("Fama", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Arremesso", 2);

    const armas = [];
    armas[0] = "Shuriken";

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
        Interrogacao: 3,
        Intimidacao: 0,
        Perspicacia: 4,
        Manha: 1,
        Labia: 4,
        LutaCega: 1,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 4,
        Medicina: 0,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Foot Sweep, Spinning Foot Sweep, Throw, Slide Kick, Wall Spring, Backflip, Tumbling Attack, Lunging Punch, Backflip Kick",
        Combos: "Tumbling Attack para Lunging Punch (Dizzy), Bloqueio para Throw para Slide Kick (Dizzy)",
        Gloria: 4,
        Honra: 5,
        Chi: 2,
        ForcaVontade: 6,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 5,
        Vitorias: 22,
        Derrotas: 3,
        Empates: 5,
        KOs: 12
    };
}

const npc = calcPC(ShadowYamoto());
