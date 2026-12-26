function MaherlBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Arena", 6);
    antecedentes[2] = newCaracteristica("Staff", 5);
    antecedentes[3] = newCaracteristica("Apoio", 4);
    antecedentes[4] = newCaracteristica("Aliados", 3);
    antecedentes[5] = newCaracteristica("Contatos", 4);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 4);

    const armas = [];
    armas[0] = "Cimitarra";

    const novosConhecimentos = [];
    novosConhecimentos[0] = newCaracteristica("Finanças", 3);

    return {
        Nome: "Sheik Maherl",
        Estilo: "Baraqah (Kenjutsu)",
        Jogador: "NPC",
        Assinatura: "Barrigudo e barbudo",
        Conceito: "Guerreiro árabe",
        Cronica: "Breakers",
        Forca: 5,
        Destreza: 3,
        Vigor: 6,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 3,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 3,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 3,
        Labia: 4,
        LutaCega: 2,
        Conducao: 4,
        Lideranca: 5,
        Seguranca: 2,
        Furtividade: 1,
        Sobrevivencia: 3,
        Arena: 4,
        Computador: 3,
        Investigacao: 4,
        Medicina: 3,
        Misterios: 5,
        Estilos: 3,
        NovosConhecimentos: novosConhecimentos,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Dashing Blade, Dragon Punch, Face Slam, Foot Sweep, San He, Brain Cracker, Jumping Shoulder Butt, Air Smash, Diving Hawk, Drunken Monkey Roll, Jump, Kippup, Breakfall, Fireball, Yoga Flame, Balance, Levitation, Chi Push, Tumbling Attack, Backflip",
        Combos: "Jumping Shoulder Butt para Short para Jumping Shoulder Butt (Dizzy); Short para Jumping Shoulder Butt para Short (Dizzy); Jumping Roundhouse para Jab para Dashing Blade; Drunken Monkey Roll para Yoga Flame; Levitation para Chi Push; Dragon Punch para Espada Fierce para Dashing Blade (Dizzy)",
        Gloria: 7,
        Honra: 8,
        Chi: 7,
        ForcaVontade: 9,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(MaherlBreakers());
