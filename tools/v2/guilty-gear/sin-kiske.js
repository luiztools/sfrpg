function SinKiskeGG2() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Sensei", 5);
    antecedentes[1] = newCaracteristica("Elemental (Eletricidade)", 3);
    antecedentes[2] = newCaracteristica("Aliados", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 5);

    const armas = [];
    armas[0] = "Lança";

    return {
        Nome: "Sin Kiske",
        Estilo: "Jeet Kune Dô (Sojutsu)",
        Escola: "Aprendiz de Sol Badguy",
        Jogador: "NPC",
        Assinatura: "A bandeira de guerra",
        Conceito: "Jovem caçador de recompensas",
        Cronica: "Guilty Gear 2: Overture",
        Forca: 6,
        Destreza: 5,
        Vigor: 5,
        Carisma: 5,
        Manipulacao: 3,
        Aparencia: 5,
        Percepcao: 5,
        Inteligencia: 3,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 2,
        Manha: 2,
        Labia: 1,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 0,
        Furtividade: 3,
        Sobrevivencia: 6,
        Arena: 0,
        Computador: 1,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 2,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Power Uppercut, Dashing Blade, Triple Strike, Spinning Clothesline, Weapon Defense, Deflecting Weapon, Foot Sweep, Flying Thrust Kick, Fireball, Improved Fireball, Shock Treatment, Chi Kun Healing, Throw, Power Up, Condensed Energy",
        Combos: "Lança Jab para Dashing Blade (Dizzy), Foot Sweep para Triple Strike",
        Gloria: 3,
        Honra: 5,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 9,
    };
}

const npc = calcPC(SinKiskeGG2());
