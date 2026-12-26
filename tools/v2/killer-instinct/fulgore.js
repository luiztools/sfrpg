function FulgoreKI() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Arena", 2);
    antecedentes[1] = newCaracteristica("Apoio", 5);
    antecedentes[2] = newCaracteristica("Cibernético", 6);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Garra", 5);
    tecnicas[1] = newCaracteristica("Armas de Fogo", 5);

    const armas = [];
    armas[0] = "Garra";
    armas[1] = "Metralhadora Acoplada";
    armas[2] = "Laser";

    const fulgore = {
        Nome: "Fulgore",
        Estilo: "Maculelê",
        Escola: "Banco de dados da Ultratech",
        Jogador: "NPC",
        Assinatura: "Levanta os braços",
        Conceito: "Robô",
        Cronica: "Killer Instinct",
        Equipe: "Ultratech",
        Time: "Ultratech",
        Forca: 5,
        Destreza: 4,
        Vigor: 5,
        Carisma: 1,
        Manipulacao: 1,
        Aparencia: 1,
        Percepcao: 4,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 5,
        Interrogacao: 0,
        Intimidacao: 6,
        Perspicacia: 6,
        Manha: 2,
        Labia: 0,
        LutaCega: 6,
        Conducao: 5,
        Lideranca: 2,
        Seguranca: 6,
        Furtividade: 2,
        Sobrevivencia: 5,
        Arena: 4,
        Computador: 6,
        Investigacao: 2,
        Medicina: 5,
        Misterios: 3,
        Estilos: 6,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 5,
        Apresamento: 0,
        Esportes: 4,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        DuasArmas: true,
        ManobrasEspeciais: "Jump, Power Uppercut, Dragon Punch, Dashing Blade, Fireball, Foot Sweep, Missile Reflection, Energy Reflection, Double Hit Kick, Yoga Teleport, Maka Wara, Slide Kick, Toughskin",
        Combos: "Dashing Blade para Double Hit Kick para Dragon Punch (Dizzy); Fireball para Fireball para Fireball (Dizzy); Dashing Blade para Slide Kick para Dragon Punch (Dizzy)",
        Gloria: 8,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 6,
        Saude: 19,
        Divisao: "Duelistas",
        Posto: 8
    };
    return fulgore;
}

const npc = calcPC(FulgoreKI());