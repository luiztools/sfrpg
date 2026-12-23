function AlsionBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Arena", 5);
    antecedentes[2] = newCaracteristica("Aliados", 3);
    antecedentes[3] = newCaracteristica("Staff", 4);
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
        Interrogacao: 3,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 0,
        Labia: 3,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 4,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 6,
        Estilos: 2,
        NovosConhecimentos: novosConhecimentos,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 3,
        Foco: 6,
        ManobrasEspeciais: "Haymaker, Widowmaker, Triple Strike, Handstand Kick, Double Hit Kick, Flying Knee Thrust, Backflip Kick, Acid Breath, Throw, Air Throw, Claw, Yoga Teleport, Envelop",
        Combos: "Yoga Teleport para Widowmaker; Haymaker para Flying Knee Thrust (Dizzy); Jumping Jab para Backflip Kick; Triple Strike para Double Hit Kick para Backflip Kick (Dizzy)",
        Gloria: 9,
        Honra: 6,
        Chi: 9,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(AlsionBreakers());
