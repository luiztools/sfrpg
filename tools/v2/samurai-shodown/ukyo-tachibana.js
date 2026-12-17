function UkyoTachibana() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Arena", 3);
    antecedentes[2] = newCaracteristica("Fama", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);
    const armas = [];
    armas[0] = "Katana";
    const novasPericias = [];
    novasPericias[0] = newCaracteristica("Etiqueta", 4);

    return {
        Nome: "Ukyo",
        Estilo: "Kenjutsu",
        Escola: "Templo Japonês",
        Jogador: "NPC",
        Assinatura: "Exibição com a espada (Corta uma maçã)",
        Conceito: "Mestre da Espada",
        Cronica: "Samurai Shodown",
        Forca: 5,
        Destreza: 6,
        Vigor: 4,
        Carisma: 4,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 2,
        Labia: 2,
        LutaCega: 5,
        Conducao: 0,
        Lideranca: 3,
        Seguranca: 2,
        Furtividade: 3,
        Sobrevivencia: 2,
        Arena: 3,
        Computador: 0,
        Investigacao: 2,
        Medicina: 3,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        NovasPericias: novasPericias,
        Soco: 3,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Kippup, Slide Kick, Throw, Foot Sweep, Flying Fireball, Fireball, Power Uppercut, Hundred Hand Slap, Missile Reflection, Turn Punch, Elbow Smash, Ducking Fierce, Breakfall, Battojutsu",
        Combos: "Espada Jumping Fierce para Elbow Smash para Hundred Hand Slap (Dizzy), Espada Jumping Fierce para Espada Fierce (Dizzy), Espada Jumping Fierce para Hundred Hand Slap (Dizzy), Movimento para Slide Kick, Aparar para Throw",
        Gloria: 7,
        Honra: 8,
        Chi: 9,
        ForcaVontade: 8,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
npc = UkyoTachibana();
npc = calcPC(npc);
