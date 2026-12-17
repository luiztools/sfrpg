function HanmaYagyu() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Apoio", 4);
    antecedentes[1] = newCaracteristica("Herança de Clã", 4);
    antecedentes[2] = newCaracteristica("Item de Poder (Canhão de Braço)", 3);
    antecedentes[3] = newCaracteristica("Recursos", 2);
    const armas = [];
    armas[0] = "Cestus";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 2);
    const novosConhecimentos = [];
    novosConhecimentos[0] = newCaracteristica("Ciências", 6);

    return {
        Nome: "Hanma",
        Estilo: "Boxe",
        Escola: "Dojô Yagyu",
        Jogador: "NPC",
        Assinatura: "Grande Sorriso e Grandes Músculos.",
        Conceito: "Ninja Inventor",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 4,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 2,
        Labia: 3,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 1,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 4,
        Medicina: 4,
        Misterios: 2,
        Estilos: 1,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        NovosConhecimentos: novosConhecimentos,
        Soco: 5,
        Chute: 0,
        Bloqueio: 5,
        Apresamento: 5,
        Esportes: 4,
        Foco: 3,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Fist Sweep, Throw, Improved Fireball, Punch Defense, Deflecting Punch, Power Uppercut, Head Butt, Back Breaker, Stomach Pump, Hundred Hand Slap, Air Throw, Jumping Shoulder Butt",
        ItensDePoder: { "Canhão de Braço": "Fireball" },
        Combos: "Bloqueio para Head Butt para Stomach Pump, Jumping Shoulder Butt para Back Breaker para Cestus Fierce (Dizzy), Improved Fireball para Cestus Jab para Hundred Hand Slap, Jumping Jab para Head Butt para Fierce (Dizzy), Bloqueio para Fist Sweep para Stomach Pump",
        Gloria: 8,
        Honra: 5,
        Chi: 7,
        ForcaVontade: 9,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = HanmaYagyu();
npc = calcPC(npc);
