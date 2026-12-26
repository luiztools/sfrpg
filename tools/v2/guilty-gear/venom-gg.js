function VenomGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 2);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Aliados", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 5);

    const armas = [];
    armas[0] = "Bastão Longo";

    return {
        Nome: "Venom",
        Estilo: "Bojutsu",
        Escola: "Guilda dos Assassinos",
        Equipe: "Assassins Guild",
        Time: "Assassins Guild",
        Jogador: "NPC",
        Assinatura: "Bolas de sinuca",
        Conceito: "Assassino leal a Zato-One",
        Cronica: "Guilty Gear -Strive-",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 6,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 3,
        Labia: 1,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 6,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 1,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 4,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Fireball, Repeating Fireball, Yoga Teleport, Double Hit Punch, Triple Strike, Foot Sweep, Power Uppercut, Jump, Power Up, Condensed Energy",
        Combos: "Bastão Jab para Double Hit Punch (Dizzy)",
        Gloria: 2,
        Honra: 3,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8,
    };
}

function VenomGGGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 2);
    antecedentes[1] = newCaracteristica("Contatos", 4);
    antecedentes[2] = newCaracteristica("Aliados", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Bastão", 4);

    const armas = [];
    armas[0] = "Bastão Longo";

    return {
        Nome: "Venom",
        Estilo: "Bojutsu",
        Escola: "Guilda dos Assassinos",
        Equipe: "Assassins Guild",
        Time: "Assassins Guild",
        Jogador: "NPC",
        Assinatura: "Bolas de sinuca",
        Conceito: "Assassino leal a Zato-One",
        Cronica: "Guilty Gear X",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 3,
        Manipulacao: 4,
        Aparencia: 4,
        Percepcao: 6,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 4,
        Interrogacao: 2,
        Intimidacao: 3,
        Perspicacia: 5,
        Manha: 3,
        Labia: 1,
        LutaCega: 3,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 2,
        Furtividade: 6,
        Sobrevivencia: 3,
        Arena: 2,
        Computador: 1,
        Investigacao: 4,
        Medicina: 1,
        Misterios: 1,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Fireball, Repeating Fireball, Yoga Teleport, Double Hit Punch, Triple Strike, Foot Sweep, Power Uppercut, Jump, Power Up, Condensed Energy",
        Combos: "Bastão Jab para Double Hit Punch (Dizzy)",
        Gloria: 2,
        Honra: 3,
        Chi: 5,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 7,
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = VenomGGGG1();
else npc = VenomGG();
npc = calcPC(npc);
