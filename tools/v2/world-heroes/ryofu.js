function Ryofu() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 2);
    antecedentes[1] = newCaracteristica("Fama", 3);
    antecedentes[2] = newCaracteristica("Recursos", 2);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Lança", 5);
    const armas = [];
    armas[0] = "Glaive";

    return {
        Nome: "Ryofu",
        Estilo: "Sojutsu",
        Jogador: "NPC",
        Assinatura: "Bebe da cabaça antes de atacar",
        Conceito: "Guerreiro mais feroz dos Três Reinos",
        Cronica: "World Heroes",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 3,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 5,
        Perspicacia: 1,
        Manha: 1,
        Labia: 1,
        LutaCega: 2,
        Conducao: 3,
        Lideranca: 3,
        Seguranca: 1,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 0,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 3,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Dive Kick, Fireball, Power Uppercut, Hundred Hand Slap, Jump, Power Up, Throw, Psychokinetic Channeling, Foot Sweep, Yoga Flame",
        Combos: "Power Up para Hundred Hand Slap, Lança Fierce para Yoga Flame (Dizzy), Dive Kick para Lança Strong para Fireball",
        Gloria: 6,
        Honra: 2,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 7
    };
}

const npc = calcPC(Ryofu());
