function JohnnySun() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 1);
    antecedentes[1] = newCaracteristica("Apoio", 2);

    return {
        Nome: "Johnny Sun",
        Estilo: "Kung Fu",
        Jogador: "NPC",
        Cronica: "Dragon",
        Forca: 3,
        Destreza: 4,
        Vigor: 4,
        Carisma: 1,
        Manipulacao: 1,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 3,
        Manha: 0,
        Labia: 0,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 4,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Throw, Neck Choke, Double Hit Kick, Stepping Front Kick",
        Combos: "Jab para Stepping Front Kick",
        Gloria: 3,
        Honra: 0,
        Chi: 4,
        ForcaVontade: 7,
        Saude: 14,
        Divisao: "Livre",
        Posto: 3
    };
}

const npc = calcPC(JohnnySun());
