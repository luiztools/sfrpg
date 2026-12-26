function AlsionBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 6);
    antecedentes[1] = newCaracteristica("Arena", 5);
    antecedentes[2] = newCaracteristica("Aliados", 5);
    antecedentes[3] = newCaracteristica("Staff", 5);
    antecedentes[4] = newCaracteristica("Criatura Sobrenatural", 4);

    const novosConhecimentos = [];
    novosConhecimentos[0] = newCaracteristica("Linguística", 3);

    return {
        Nome: "Alsion III",
        Estilo: "Kabaddi",
        Jogador: "NPC",
        Assinatura: "Visual egípcio",
        Conceito: "Príncipe ressurgido",
        Cronica: "Breakers",
        Forca: 4,
        Destreza: 4,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 5,
        Aparencia: 2,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 4,
        Intimidacao: 4,
        Perspicacia: 5,
        Manha: 2,
        Labia: 5,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 1,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 6,
        Estilos: 3,
        NovosConhecimentos: novosConhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 5,
        Apresamento: 4,
        Esportes: 4,
        Foco: 6,
        ManobrasEspeciais: "Haymaker, Widowmaker, Triple Strike, Handstand Kick, Double Hit Kick, Flying Knee Thrust, Backflip Kick, Acid Breath, Throw, Air Throw, Claw, Yoga Teleport, Envelop",
        Combos: "Yoga Teleport para Widowmaker; Haymaker para Flying Knee Thrust (Dizzy); Jumping Jab para Backflip Kick; Triple Strike para Double Hit Kick para Backflip Kick (Dizzy)",
        Gloria: 9,
        Honra: 6,
        Chi: 10,
        ForcaVontade: 6,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(AlsionBreakers());
