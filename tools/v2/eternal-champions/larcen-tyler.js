function LarcenTyler() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Fama", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Faca", 2);
    tecnicas[1] = newCaracteristica("Arremesso", 2);
    tecnicas[2] = newCaracteristica("Chicote", 2);

    const armas = [];
    armas[0] = "Cestus";
    armas[1] = "Sai";
    armas[2] = "Sai Arremessada";
    armas[3] = "Kawanaga";

    return {
        Nome: "Larcen Tyler",
        Estilo: "Kung Fu",
        Escola: "Máfia",
        Jogador: "NPC",
        Assinatura: "Faz reverência honrosa",
        Conceito: "Ex-Assaltante",
        Cronica: "Eternal Champions",
        Forca: 5,
        Destreza: 3,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 4,
        Labia: 3,
        LutaCega: 0,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 5,
        Furtividade: 5,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 2,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Backflip Kick, Throw, Power Uppercut, Foot Sweep, Double Hit Kick, Brain Cracker, Flying Knee Thrust, Haymaker, Flash Kick",
        Combos: "Flying Knee Thrust para Backflip Kick (Dizzy), Bloqueio para Throw para Foot Sweep (Dizzy)",
        Gloria: 5,
        Honra: 4,
        Chi: 4,
        ForcaVontade: 5,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 6,
        Vitorias: 21,
        Derrotas: 5,
        Empates: 6,
        KOs: 16
    };
}

const npc = calcPC(LarcenTyler());
