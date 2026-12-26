function ChippZanuffGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 2);
    antecedentes[1] = newCaracteristica("Contatos", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Ninjato";

    return {
        Nome: "Chipp Zanuff",
        Estilo: "Ninjitsu Espanhol",
        Escola: "Professor particular (Tsuyoshi)",
        Jogador: "NPC",
        Assinatura: "Velocidade sobrenatural",
        Conceito: "Ninja vingador",
        Cronica: "Guilty Gear -Strive-",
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
        ManobrasEspeciais: "Tumbling Attack, Fireball, Dragon Punch, Ghost Form, Yoga Teleport, Jump, Flying Heel Stomp, Knife Hand Strike, Power Uppercut, Kippup, Backflip, Foot Sweep, Reverse Frontal Kick, Throw, Suplex, Power Up, Condensed Energy",
        Combos: "Espada Jab para Espada Jab para Dragon Punch (Dizzy), Tumbling Attack para Knife Hand Strike para Dragon Punch, Yoga Teleport para Fireball para Espada Fierce, Jumping Short para Reverse Frontal Kick para Suplex",
        Gloria: 3,
        Honra: 6,
        Chi: 9,
        ForcaVontade: 8,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 9
    };
}

function ChippZanuffGGGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 2);
    antecedentes[1] = newCaracteristica("Contatos", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Ninjato";

    return {
        Nome: "Chipp Zanuff",
        Estilo: "Ninjitsu Espanhol",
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
        Bloqueio: 3,
        Apresamento: 4,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Tumbling Attack, Fireball, Dragon Punch, Ghost Form, Yoga Teleport, Jump, Flying Heel Stomp, Knife Hand Strike, Power Uppercut, Kippup, Backflip, Foot Sweep, Reverse Frontal Kick, Throw, Suplex, Power Up, Condensed Energy",
        Combos: "Espada Jab para Espada Jab para Dragon Punch (Dizzy), Tumbling Attack para Knife Hand Strike para Dragon Punch, Yoga Teleport para Fireball para Espada Fierce, Jumping Short para Reverse Frontal Kick para Suplex",
        Gloria: 3,
        Honra: 6,
        Chi: 9,
        ForcaVontade: 7,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = ChippZanuffGGGG1();
else npc = ChippZanuffGG();
npc = calcPC(npc);
