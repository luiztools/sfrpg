function JusticeGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 5);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Aliados", 5);
    antecedentes[3] = newCaracteristica("Staff", 5);
    antecedentes[4] = newCaracteristica("Cibernético", 8);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 6);

    return {
        Nome: "Justice",
        Estilo: "Jeet Kune Dô",
        Escola: "Programação",
        Jogador: "NPC",
        Assinatura: "Cara, ele é JUSTICE",
        Conceito: "Gear primogênito",
        Cronica: "Guilty Gear Xrd",
        Forca: 7,
        Destreza: 7,
        Vigor: 8,
        Carisma: 6,
        Manipulacao: 6,
        Aparencia: 0,
        Percepcao: 6,
        Inteligencia: 8,
        Raciocinio: 8,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 8,
        Perspicacia: 5,
        Manha: 5,
        Labia: 5,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 8,
        Seguranca: 4,
        Furtividade: 6,
        Sobrevivencia: 6,
        Arena: 0,
        Computador: 8,
        Investigacao: 6,
        Medicina: 5,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 6,
        Apresamento: 6,
        Esportes: 6,
        Foco: 5,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Backflip Kick, Fireball, Improved Fireball, Stunning Shout, Backflip, Power Uppercut, Throw, Suplex, Repeating Fireball, Upper Tail Strike, Tail Sweep, Deflecting Punch, Punch Defense, Kick Defense, Grappling Defense, Air Throw, Stomach Pump, Power Up, Condensed Energy",
        Combos: "Bloqueio para Repeating Fireball (Dizzy)",
        Gloria: 5,
        Honra: 0,
        Chi: 10,
        ForcaVontade: 10,
        Saude: 20,
        Divisao: "Duelistas",
        Posto: 10
    };
}

function JusticeGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Fama", 5);
    antecedentes[1] = newCaracteristica("Contatos", 5);
    antecedentes[2] = newCaracteristica("Aliados", 5);
    antecedentes[3] = newCaracteristica("Staff", 5);
    antecedentes[4] = newCaracteristica("Cibernético", 6);

    const conhecimentos = [];
    conhecimentos[0] = newCaracteristica("Ciências", 6);

    return {
        Nome: "Justice",
        Estilo: "Jeet Kune Dô",
        Escola: "Programação",
        Jogador: "NPC",
        Assinatura: "Cara, ele é JUSTICE",
        Conceito: "Gear primogênito",
        Cronica: "Guilty Gear",
        Forca: 5,
        Destreza: 5,
        Vigor: 6,
        Carisma: 6,
        Manipulacao: 6,
        Aparencia: 0,
        Percepcao: 6,
        Inteligencia: 6,
        Raciocinio: 6,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 8,
        Perspicacia: 5,
        Manha: 5,
        Labia: 5,
        LutaCega: 4,
        Conducao: 0,
        Lideranca: 8,
        Seguranca: 4,
        Furtividade: 6,
        Sobrevivencia: 6,
        Arena: 0,
        Computador: 8,
        Investigacao: 6,
        Medicina: 5,
        Misterios: 0,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 5,
        Chute: 5,
        Bloqueio: 3,
        Apresamento: 5,
        Esportes: 3,
        Foco: 5,
        NovosConhecimentos: conhecimentos,
        ManobrasEspeciais: "Backflip Kick, Fireball, Improved Fireball, Stunning Shout, Backflip, Power Uppercut, Throw, Suplex, Repeating Fireball, Upper Tail Strike, Tail Sweep, Deflecting Punch, Punch Defense, Kick Defense, Grappling Defense, Air Throw, Stomach Pump, Power Up, Condensed Energy",
        Combos: "Bloqueio para Repeating Fireball (Dizzy)",
        Gloria: 5,
        Honra: 0,
        Chi: 3,
        ForcaVontade: 6,
        Saude: 18,
        Divisao: "Duelistas",
        Posto: 9
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = JusticeGG1();
else npc = JusticeGG();
npc = calcPC(npc);
