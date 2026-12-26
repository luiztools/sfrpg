function RamlethalXrd() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Criatura Sobrenatural", 4);
    antecedentes[1] = newCaracteristica("Aliados", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 4);

    const armas = [];
    armas[0] = "Espada Larga";

    return {
        Nome: "Ramlethal Valentine",
        Estilo: "Soul Power (Kenjutsu)",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "As duas espadas gigantes",
        Conceito: "Valentine que aprende a sentir",
        Cronica: "Guilty Gear Xrd",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 0,
        Labia: 0,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 3,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 1,
        Investigacao: 3,
        Medicina: 0,
        Misterios: 5,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Double Jump, Power Uppercut, Dragon Punch, Double Hit Kick, Lightning Leg, Foot Sweep, Dashing Blade, Spinning Clothesline, Flying Fireball, Fireball, Improved Fireball, Shinkuu Hadouken, Shock Treatment, Flying Tackle, Claw, Power Up, Condensed Energy",
        Combos: "Double Hit Kick para Lightning Leg, Espada Strong para Dashing Blade (Dizzy), Fireball para Shinkuu Hadouken",
        Gloria: 4,
        Honra: 3,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 8,
    };
}

const npc = calcPC(RamlethalXrd());
