function ZappaGGXX() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 1);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Criatura Sobrenatural", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 4);

    const armas = [];
    armas[0] = "Espada";

    return {
        Nome: "Zappa",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Os espíritos que o acompanham",
        Conceito: "Jovem possuído",
        Cronica: "Guilty Gear Xrd",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 2,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 4,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 3,
        Apresamento: 3,
        Esportes: 5,
        Foco: 6,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Air Throw, Foot Sweep, Dashing Blade, Power Uppercut, Dragon Punch, Fireball, Ground Fireball, Repeating Fireball, Telekinesis, Extendible Limbs, Shock Treatment, Power Up, Condensed Energy",
        Combos: "Espada Jab para Dashing Blade, Fireball para Shock Treatment (Dizzy)",
        Gloria: 1,
        Honra: 3,
        Chi: 8,
        ForcaVontade: 7,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 7,
    };
}

function ZappaGGXXGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 1);
    antecedentes[1] = newCaracteristica("Contatos", 1);
    antecedentes[2] = newCaracteristica("Criatura Sobrenatural", 2);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Espada", 4);

    const armas = [];
    armas[0] = "Espada";

    return {
        Nome: "Zappa",
        Estilo: "Jeet Kune Dô",
        Escola: "Autodidata",
        Jogador: "NPC",
        Assinatura: "Os espíritos que o acompanham",
        Conceito: "Jovem possuído",
        Cronica: "Guilty Gear XX",
        Forca: 4,
        Destreza: 5,
        Vigor: 4,
        Carisma: 2,
        Manipulacao: 2,
        Aparencia: 3,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 4,
        Prontidao: 4,
        Interrogacao: 0,
        Intimidacao: 0,
        Perspicacia: 3,
        Manha: 1,
        Labia: 1,
        LutaCega: 4,
        Conducao: 1,
        Lideranca: 0,
        Seguranca: 0,
        Furtividade: 1,
        Sobrevivencia: 4,
        Arena: 0,
        Computador: 2,
        Investigacao: 2,
        Medicina: 1,
        Misterios: 4,
        Estilos: 0,
        Antecedentes: antecedentes,
        Soco: 3,
        Chute: 3,
        Bloqueio: 2,
        Apresamento: 3,
        Esportes: 3,
        Foco: 5,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Jump, Throw, Air Throw, Foot Sweep, Dashing Blade, Power Uppercut, Dragon Punch, Fireball, Ground Fireball, Repeating Fireball, Telekinesis, Extendible Limbs, Shock Treatment, Power Up, Condensed Energy",
        Combos: "Espada Jab para Dashing Blade, Fireball para Shock Treatment (Dizzy)",
        Gloria: 1,
        Honra: 3,
        Chi: 4,
        ForcaVontade: 6,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 6,
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = ZappaGGXXGG1();
else npc = ZappaGGXX();
npc = calcPC(npc);
