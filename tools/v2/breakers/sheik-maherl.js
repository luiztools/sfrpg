function MaherlBreakers() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 5);
    antecedentes[1] = newCaracteristica("Arena", 5);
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
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 2,
        Labia: 4,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 5,
        Seguranca: 2,
        Furtividade: 0,
        Sobrevivencia: 3,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 2,
        Misterios: 4,
        Estilos: 3,
        NovosConhecimentos: novosConhecimentos,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 3,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Dashing Blade, Dragon Punch, Face Slam, Foot Sweep, San He, Brain Cracker, Jumping Shoulder Butt, Air Smash, Diving Hawk, Drunken Monkey Roll, Jump, Kippup, Breakfall, Fireball, Yoga Flame, Balance, Levitation, Chi Push, Tumbling Attack, Backflip",
        Combos: "Jumping Shoulder Butt para Short para Jumping Shoulder Butt (Dizzy); Short para Jumping Shoulder Butt para Short (Dizzy); Jumping Roundhouse para Jab para Dashing Blade; Drunken Monkey Roll para Yoga Flame; Levitation para Chi Push; Dragon Punch para Espada Fierce para Dashing Blade (Dizzy)",
        Gloria: 7,
        Honra: 8,
        Chi: 7,
        ForcaVontade: 9,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8
    };
}

const npc = calcPC(MaherlBreakers());
