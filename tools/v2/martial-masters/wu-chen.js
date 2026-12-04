function WuChen() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 3);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    antecedentes[3] = newCaracteristica("Contatos", 3);

    return {
        Nome: "Wu Chen",
        Estilo: "Kung Fu (Palma de Ferro)",
        Escola: "Templo Shaolin",
        Jogador: "NPC",
        Assinatura: "Cruza os braços com gargalhada",
        Conceito: "Monge musculoso",
        Cronica: "Martial Masters",
        Forca: 6,
        Destreza: 3,
        Vigor: 7,
        Carisma: 5,
        Manipulacao: 2,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 5,
        Perspicacia: 4,
        Manha: 0,
        Labia: 0,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 4,
        Arena: 4,
        Computador: 0,
        Investigacao: 0,
        Medicina: 4,
        Misterios: 5,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 3,
        Foco: 5,
        ManobrasEspeciais: "Air Smash, Bear Hug, Buffalo Punch, Fireball, Foot Sweep, Grappling Defense, Haymaker, Head Butt Hold, Iron Claw, Jump, Repeating Fireball, San He, Shockwave, Toughskin, Zen No Mind",
        Combos: "Air Smash para Haymaker para Shockwave (Dizzy), San He para Repeating Fireball (Dizzy)",
        Gloria: 8,
        Honra: 7,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Livre",
        Posto: 9
    };
}

const npc = calcPC(WuChen());
