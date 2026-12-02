function SolBadguyGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Fama", 2);
    antecedentes[3] = newCaracteristica("Item de Poder (Fuenken)", 6);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Fuenken";

    return {
        Nome: "Sol Badguy",
        Estilo: "Kung Fu (Kenjutsu)",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Chamas furiosas",
        Conceito: "Primeiro protótipo de Gear",
        Cronica: "Guilty Gear",
        Forca: 5,
        Destreza: 5,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 6,
        Aparencia: 4,
        Percepcao: 6,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 6,
        Interrogacao: 0,
        Intimidacao: 7,
        Perspicacia: 5,
        Manha: 5,
        Labia: 4,
        LutaCega: 1,
        Conducao: 2,
        Lideranca: 4,
        Seguranca: 0,
        Furtividade: 4,
        Sobrevivencia: 7,
        Arena: 4,
        Computador: 2,
        Investigacao: 5,
        Medicina: 2,
        Misterios: 4,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 6,
        Chute: 6,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 4,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Fireball, Improved Fireball, Killing Blade, Battojutsu, Wall Spring, Jump, Weapon Uppercut, Throw, Suplex, Elbow Smash, Foot Sweep, Ax Kick, Power Up, Condensed Energy",
        Combos: "Jumping Short para Short, Battojutsu + Killing Blade para Killing Blade (Dizzy), Improved Fireball para Foot Sweep para Suplex (Dizzy)",
        Gloria: 4,
        Honra: 3,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

const npc = calcPC(SolBadguyGG());
