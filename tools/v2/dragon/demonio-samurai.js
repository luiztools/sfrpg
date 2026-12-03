function DemonioSamurai() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Espectro", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 5);
    const armas = [];
    armas[0] = "Naginata";

    return {
        Nome: "Demônio Samurai",
        Estilo: "Jeet Kune Dô (Sojutsu)",
        Jogador: "NPC",
        Cronica: "Dragon",
        Forca: 6,
        Destreza: 3,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 1,
        Aparencia: 1,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 2,
        Medicina: 0,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 0,
        Chute: 4,
        Bloqueio: 0,
        Apresamento: 0,
        Esportes: 2,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Yoga Teleport",
        Combos: "Yoga Teleport para Naginata Fierce",
        Gloria: 0,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 15,
        Divisao: "Duelistas",
        Posto: 5
    };
}

const npc = calcPC(DemonioSamurai());
