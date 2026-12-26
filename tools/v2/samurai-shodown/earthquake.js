function Earthquake() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Contatos", 2);
    antecedentes[3] = newCaracteristica("Fama", 2);
    antecedentes[4] = newCaracteristica("Recursos", 2);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Chicote", 5);
    const armas = [];
    armas[0] = "Kusarigama";

    return {
        Nome: "Earthquake",
        Estilo: "Ninjitsu (Bukijutsu)",
        Escola: "Autodidata / Dojô do clã",
        Jogador: "NPC",
        Assinatura: "Come Carne, Gargalhando",
        Conceito: "Ninja Mercenário",
        Cronica: "Samurai Shodown",
        Forca: 6,
        Destreza: 4,
        Vigor: 7,
        Carisma: 3,
        Manipulacao: 3,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 3,
        Interrogacao: 0,
        Intimidacao: 4,
        Perspicacia: 3,
        Manha: 3,
        Labia: 3,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 2,
        Seguranca: 4,
        Furtividade: 4,
        Sobrevivencia: 2,
        Arena: 0,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 2,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 5,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Air Smash, Tumbling Attack, Throw, Foot Sweep, Power Uppercut, Face Slam, Neck Choke, Toughskin, Yoga Flame, Acid Breath, Dislocate Limb, Weapon Choke",
        Combos: "Air Smash para Foot Sweep para Air Smash (Dizzy), Chicote Jumping Fierce para Chicote Fierce para Chicote Fierce (Dizzy), Foot Sweep para Chicote Fierce para Tumbling Attack (Dizzy), Jab para Strong para Tumbling Attack, Chicote Jab para Chicote Jumping Strong para Yoga Flame",
        Gloria: 6,
        Honra: 2,
        Chi: 7,
        ForcaVontade: 8,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
npc = Earthquake();
npc = calcPC(npc);
