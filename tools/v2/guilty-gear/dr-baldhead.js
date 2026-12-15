function DrBaldheadGG() {
    const antecedentes = [];

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 6);

    const armas = [];
    armas[0] = "Naginata";

    return {
        Nome: "Dr. Baldhead",
        Estilo: "Sojutsu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Insanidade total",
        Conceito: "Psicopata",
        Cronica: "Guilty Gear",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 6,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 2,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 1,
        Manha: 1,
        Labia: 3,
        LutaCega: 2,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 4,
        Sobrevivencia: 1,
        Arena: 0,
        Computador: 1,
        Investigacao: 1,
        Medicina: 8,
        Misterios: 1,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 3,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Ax Kick, Jump, Foot Sweep, Flying Body Spear, Power Uppercut, Hundred Hand Slap, Dashing Blade, Power Up",
        Combos: "Lan\u00e7a Jab para Dashing Blade, Bloqueio para Hundred Hand Slap (Dizzy)",
        Gloria: 2,
        Honra: 0,
        Chi: 6,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 9
    };
}

const npc = calcPC(DrBaldheadGG());
