function BruceLeeDragon() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 3);
    antecedentes[1] = newCaracteristica("Fama", 1);
    antecedentes[2] = newCaracteristica("Recursos", 1);
    antecedentes[3] = newCaracteristica("Sensei", 3);

    return {
        Nome: "Bruce Lee",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Conceito: "Estudioso de artes marciais",
        Assinatura: "Grito agudo de vitória",
        Cronica: "Dragon",
        Forca: 3,
        Destreza: 4,
        Vigor: 3,
        Carisma: 3,
        Manipulacao: 1,
        Aparencia: 2,
        Percepcao: 3,
        Inteligencia: 2,
        Raciocinio: 4,
        Prontidao: 2,
        Interrogacao: 0,
        Intimidacao: 2,
        Perspicacia: 2,
        Manha: 1,
        Labia: 2,
        LutaCega: 2,
        Conducao: 2,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 0,
        Sobrevivencia: 0,
        Arena: 1,
        Computador: 0,
        Investigacao: 1,
        Medicina: 1,
        Misterios: 1,
        Estilos: 3,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 2,
        Bloqueio: 1,
        Apresamento: 1,
        Esportes: 2,
        Foco: 0,
        ManobrasEspeciais: "Jump, Monkey Grab Punch, Slide Kick",
        Combos: "Slide Kick para Monkey Grab Punch (Dizzy)",
        Gloria: 2,
        Honra: 1,
        Chi: 1,
        ForcaVontade: 8,
        Saude: 10,
        Divisao: "Livre",
        Posto: 1
    };
}

function BruceLeeSensei() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Aliados", 4);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Fama", 5);
    antecedentes[3] = newCaracteristica("Recursos", 4);
    antecedentes[4] = newCaracteristica("Sensei", 3);
    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Mangual", 4);
    const armas = [];
    armas[0] = "Nunchaku";

    return {
        Nome: "Bruce Lee",
        Estilo: "Jeet Kune Dô",
        Escola: "Jun Fan Gung Fu Institute",
        Jogador: "NPC",
        Conceito: "Mestre, filósofo e astro do cinema",
        Assinatura: "Grito agudo de vitória",
        Cronica: "Dragon",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 5,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 5,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 2,
        Labia: 4,
        LutaCega: 4,
        Conducao: 3,
        Lideranca: 4,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 0,
        Arena: 3,
        Computador: 0,
        Investigacao: 1,
        Medicina: 3,
        Misterios: 3,
        Estilos: 5,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 0,
        NovasTecnicas: tecnicas,
        Armas: armas,
        NovosTalentos: [newCaracteristica("Instrução", 5)],
        ManobrasEspeciais: "Jump, Kippup, Deflecting Punch, Monkey Grab Punch, Power Uppercut, Hyper Fist, Slide Kick, Double Hit Kick, Lightning Leg, Flying Kick, Neck Choke",
        Combos: "Slide Kick para Monkey Grab Punch (Dizzy), Deflecting Punch para Hyper Fist, Double Hit Kick para Power Uppercut (Dizzy), Mangual Jab para Neck Choke",
        Gloria: 8,
        Honra: 7,
        Chi: 4,
        ForcaVontade: 10,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 8
    };
}

let npc;
if (getParameterByName('age') === 'sensei') npc = BruceLeeSensei();
else npc = BruceLeeDragon();
npc = calcPC(npc);
