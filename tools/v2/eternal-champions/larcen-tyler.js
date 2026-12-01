function LarcenTyler() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 2);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    antecedentes[3] = newCaracteristica("Staff", 3);

    const armas = [];
    armas[0] = "Cestus";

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
        Interrogacao: 4,
        Intimidacao: 2,
        Perspicacia: 0,
        Manha: 2,
        Labia: 3,
        LutaCega: 0,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 3,
        Arena: 0,
        Computador: 0,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 3,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 2,
        Armas: armas,
        ManobrasEspeciais: "Jump, Backflip Kick, Throw, Power Uppercut, Foot Sweep, Double Hit Kick, Brain Cracker, Flying Knee Thrust, Haymaker, Flash Kick",
        Combos: "Flying Knee Thrust para Backflip Kick (Dizzy), Bloqueio para Throw para Foot Sweep (Dizzy)",
        Gloria: 5,
        Honra: 4,
        Chi: 6,
        ForcaVontade: 5,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 7,
        Vitorias: 21,
        Derrotas: 5,
        Empates: 6,
        KOs: 16
    };
}

const npc = calcPC(LarcenTyler());
