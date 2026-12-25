function AndrewBell() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 3);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 5);
    tecnicas[1] = newCaracteristica("Armas de Fogo", 3);
    const armas = [];
    armas[0] = "Baioneta";
    armas[1] = "Fuzil";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);
    const novosConhecimentos = [];
    novosConhecimentos[0] = newCaracteristica("Ciências", 2);

    return {
        Nome: "Andrew",
        Estilo: "Forças Especiais",
        Escola: "West Point + Técnicas familiares",
        Jogador: "NPC",
        Assinatura: "Presta continência com um sorriso.",
        Conceito: "Soldado",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 2,
        Labia: 3,
        LutaCega: 4,
        Conducao: 4,
        Lideranca: 0,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 4,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        NovosConhecimentos: novosConhecimentos,
        Soco: 3,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Spinning Back Fist, Foot Sweep, Flying Thrust Kick, Air Throw, Throw, Suplex, Lunging Punch, Double Hit Punch, Spinning Knuckle",
        Combos: "Spinning Knuckle para Lança Fierce para Flying Thrust Kick, Lança Jab para Lança Jumping Strong para Lança Fierce (Dizzy), Fuzil Shot para Movimento para Movimento (Dizzy), Spinning Knuckle para Foot Sweep para Lança Fierce, Fuzil Shot para Lunging Punch para Double Hit Punch",
        Gloria: 7,
        Honra: 7,
        Chi: 6,
        ForcaVontade: 10,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
npc = AndrewBell();
npc = calcPC(npc);
