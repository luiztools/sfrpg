function LiChengLong() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 3);
    antecedentes[1] = newCaracteristica("Aliados", 2);
    antecedentes[2] = newCaracteristica("Apoio", 1);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 2);

    const armas = [];
    armas[0] = "Tonfa";

    return {
        Nome: "Li Cheng-Long",
        Estilo: "Kung Fu (Bojutsu)",
        Escola: "Mestre Shaolin",
        Jogador: "NPC",
        Assinatura: "Imita os gritos do Dragão",
        Conceito: "Mestre de Kung Fu que guarda a primeira Pedra",
        Cronica: "Double Dragon III (1990)",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 4,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 2,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Double Hit Kick, Flying Kick, Spinning Back Fist, Foot Sweep, Jump",
        Combos: "Jump para Flying Kick, Double Hit Kick para Spinning Back Fist, Foot Sweep para Double Hit Kick",
        Gloria: 4,
        Honra: 5,
        Chi: 5,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 6
    };
}

const npc = calcPC(LiChengLong());
