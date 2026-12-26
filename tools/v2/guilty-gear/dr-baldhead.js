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
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 1,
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
        Posto: 7
    };
}

function FaustGGX() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Contatos", 4);
    antecedentes[1] = newCaracteristica("Recursos", 3);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 6);

    const armas = [];
    armas[0] = "Naginata";

    return {
        Nome: "Faust",
        Estilo: "Sojutsu",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Itens aleatórios",
        Conceito: "Médico andarilho",
        Cronica: "Guilty Gear X",
        Forca: 6,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 1,
        Percepcao: 6,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 2,
        Labia: 2,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 2,
        Sobrevivencia: 5,
        Arena: 1,
        Computador: 1,
        Investigacao: 2,
        Medicina: 8,
        Misterios: 2,
        Estilos: 1,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Ax Kick, Jump, Foot Sweep, Flying Body Spear, Power Uppercut, Spinning Clothesline, Dashing Blade, Power Up",
        Combos: "Lança Jab para Dashing Blade (Dizzy)",
        Gloria: 3,
        Honra: 4,
        Chi: 6,
        ForcaVontade: 9,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 7,
    };
}

let npc;
if (getParameterByName('age') === 'ggx') npc = FaustGGX();
else npc = DrBaldheadGG();
npc = calcPC(npc);
