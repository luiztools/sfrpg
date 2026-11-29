function PyronDS() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Elemental (Fogo)", 8);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Recursos", 5);

    return {
        Nome: "Pyron",
        Estilo: "Jeet Kune Dô",
        Escola: "Desconhecida",
        Jogador: "NPC",
        Assinatura: "Coluna de chamas",
        Conceito: "Imperador do Universo",
        Cronica: "Darkstalkers",
        Forca: 7,
        Destreza: 6,
        Vigor: 8,
        Carisma: 7,
        Manipulacao: 5,
        Aparencia: 7,
        Percepcao: 7,
        Inteligencia: 7,
        Raciocinio: 7,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 7,
        Perspicacia: 7,
        Manha: 0,
        Labia: 0,
        LutaCega: 7,
        Conducao: 0,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 5,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 0,
        Misterios: 7,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 6,
        Bloqueio: 6,
        Apresamento: 7,
        Esportes: 7,
        Foco: 7,
        ManobrasEspeciais: "Jump, Throw, Air Throw, Sonic Boom, Flaming Fist, Fireball, Improved Fireball, Inferno Strike, Flying Fireball, Fire Strike, Spontaneous Combustion, Elemental Skin, Sense Element, Heal, Elemental Stride, Power Uppercut, Dragon Punch, Flying Thrust Kick, Foot Sweep, Grappling Defense, Toughskin, San He, Missile Reflection, Energy Reflection, Hurricane Kick",
        Combos: "",
        Gloria: 10,
        Honra: 2,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

const npc = calcPC(PyronDS());