function JackOXrd() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 2);
    antecedentes[1] = newCaracteristica("Aliados", 5);
    antecedentes[2] = newCaracteristica("Contatos", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 4);

    const armas = [];
    armas[0] = "Bola de Ferro";

    return {
        Nome: "Jack-O' Valentine",
        Estilo: "Soul Power",
        Escola: "Criada por That Man",
        Jogador: "NPC",
        Assinatura: "A máscara de abóbora e os servos",
        Conceito: "Metade da alma de Aria",
        Cronica: "Guilty Gear Xrd",
        Forca: 3,
        Destreza: 5,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 6,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 1,
        Perspicacia: 3,
        Manha: 0,
        Labia: 1,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 2,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 1,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 5,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Double Jump, Kippup, Foot Sweep, Spinning Clothesline, Power Uppercut, Double Hit Kick, Suplex, Throw, Air Throw, Fireball, Improved Fireball, Repeating Fireball, Flying Fireball, Shinkuu Hadouken, Shock Treatment, Missile Reflection, Energy Reflection, Power Up, Condensed Energy",
        Combos: "Foot Sweep para Repeating Fireball (Dizzy), Double Jump para Flying Fireball",
        Gloria: 3,
        Honra: 5,
        Chi: 9,
        ForcaVontade: 7,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 8,
    };
}

const npc = calcPC(JackOXrd());
