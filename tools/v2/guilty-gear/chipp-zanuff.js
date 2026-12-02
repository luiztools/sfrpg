function ChippZanuffGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 2);
    antecedentes[1] = newCaracteristica("Contatos", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Chipp Zanuff",
        Estilo: "Ninjitsu (Kenjutsu)",
        Escola: "Professor particular (Tsuyoshi)",
        Jogador: "NPC",
        Assinatura: "Velocidade sobrenatural",
        Conceito: "Ninja vingador",
        Cronica: "Guilty Gear",
        Forca: 4,
        Destreza: 7,
        Vigor: 5,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 4,
        Inteligencia: 3,
        Raciocinio: 3,
        Prontidao: 6,
        Interrogacao: 1,
        Intimidacao: 3,
        Perspicacia: 3,
        Manha: 4,
        Labia: 3,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 1,
        Seguranca: 3,
        Furtividade: 6,
        Sobrevivencia: 2,
        Arena: 1,
        Computador: 2,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 4,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 4,
        Esportes: 6,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Tumbling Claw, Fireball, Killing Blade, Ghost Form, Yoga Teleport, Jump, Flying Heel Stomp, Knife Hand Strike, Weapon Uppercut, Kippup, Backflip, Foot Sweep, Reverse Frontal Kick, Throw, Suplex, Power Up, Condensed Energy",
        Combos: "Espada Jab para Espada Jab para Killing Blade (Dizzy), Tumbling Claw para Knife Hand Strike para Killing Blade, Yoga Teleport para Fireball para Espada Fierce, Jumping Short para Reverse Frontal Kick para Suplex",
        Gloria: 3,
        Honra: 6,
        Chi: 9,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 9
    };
}

const npc = calcPC(ChippZanuffGG());
