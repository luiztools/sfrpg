function ForestTk3() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Contatos", 2);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Recursos", 1);

    const pericias = [];
    pericias[0] = newCaracteristica("Performance", 2);

    return {
        Nome: "Forest Law",
        Estilo: "Kung Fu",
        Escola: "Dojô da família",
        Jogador: "NPC",
        Assinatura: "Grita e contrai os músculos, como o pai",
        Conceito: "Herdeiro do dojô",
        Cronica: "Tekken 3",
        Forca: 5,
        Destreza: 6,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 3,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 3,
        Labia: 3,
        LutaCega: 3,
        Conducao: 2,
        Lideranca: 2,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 0,
        Estilos: 4,
        Antecedentes: antecedentes,
        NovasPericias: pericias,
        Soco: 4,
        Chute: 6,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 2,
        ManobrasEspeciais: "Jump, Kippup, Foot Sweep, Power Uppercut, Throw, Flash Kick, Kick Defense, Punch Defense, Deflecting Punch, Brain Cracker, Knee Basher, Double Hit Punch, Double Hit Kick",
        Combos: "Double Hit Punch para Double Hit Punch para Fierce, Double Hit Kick para Double Hit Kick para Roundhouse, Bloqueio para Brain Cracker para Foot Sweep, Flash Kick para Flash Kick",
        Gloria: 7,
        Honra: 7,
        Chi: 8,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Livre",
        Posto: 7
    };
}

let npc = ForestTk3();
npc = calcPC(npc);
