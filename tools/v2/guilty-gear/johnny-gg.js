function JohnnyGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Staff", 4);
    antecedentes[2] = newCaracteristica("Aliados", 3);
    antecedentes[3] = newCaracteristica("Fama", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Johnny",
        Estilo: "Kenjutsu",
        Escola: "Mestre Hirofumi Unchou",
        Jogador: "NPC",
        Assinatura: "Moedas de ouro",
        Conceito: "Capitão pirata galanteador",
        Cronica: "Guilty Gear -Strive-",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 7,
        Manipulacao: 6,
        Aparencia: 6,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 4,
        Labia: 5,
        LutaCega: 2,
        Conducao: 5,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 4,
        Apresamento: 3,
        Esportes: 5,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Battojutsu, Hirazuki, Dragon Punch, Fireball, Power Uppercut, Jump, Foot Sweep, Power Up, Condensed Energy",
        Combos: "Espada Jab para Hirazuki (Dizzy)",
        Gloria: 4,
        Honra: 6,
        Chi: 8,
        ForcaVontade: 8,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 8,
    };
}

function JohnnyGGGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 4);
    antecedentes[1] = newCaracteristica("Staff", 4);
    antecedentes[2] = newCaracteristica("Aliados", 3);
    antecedentes[3] = newCaracteristica("Fama", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 5);

    const armas = [];
    armas[0] = "Katana";

    return {
        Nome: "Johnny",
        Estilo: "Kenjutsu",
        Escola: "Mestre Hirofumi Unchou",
        Jogador: "NPC",
        Assinatura: "Moedas de ouro",
        Conceito: "Capitão pirata galanteador",
        Cronica: "Guilty Gear X",
        Forca: 5,
        Destreza: 6,
        Vigor: 5,
        Carisma: 7,
        Manipulacao: 6,
        Aparencia: 6,
        Percepcao: 5,
        Inteligencia: 5,
        Raciocinio: 5,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 3,
        Perspicacia: 4,
        Manha: 4,
        Labia: 5,
        LutaCega: 2,
        Conducao: 5,
        Lideranca: 5,
        Seguranca: 0,
        Furtividade: 2,
        Sobrevivencia: 4,
        Arena: 2,
        Computador: 0,
        Investigacao: 2,
        Medicina: 2,
        Misterios: 2,
        Estilos: 4,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 3,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Battojutsu, Hirazuki, Dragon Punch, Fireball, Power Uppercut, Jump, Foot Sweep, Power Up, Condensed Energy",
        Combos: "Espada Jab para Hirazuki (Dizzy)",
        Gloria: 4,
        Honra: 6,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 7,
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = JohnnyGGGG1();
else npc = JohnnyGG();
npc = calcPC(npc);
