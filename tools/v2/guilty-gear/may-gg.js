function MayGG() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 3);
    antecedentes[1] = newCaracteristica("Aliados", 5);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Staff", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Machado", 5);

    const armas = [];
    armas[0] = "Machado Grande";

    return {
        Nome: "May",
        Estilo: "Wu Shu",
        Escola: "Navio de Johnny",
        Jogador: "NPC",
        Assinatura: "Inocência",
        Conceito: "Órfã pirata apaixonada",
        Cronica: "Guilty Gear -Strive-",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 6,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 3,
        Labia: 2,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 4,
        Bloqueio: 4,
        Apresamento: 5,
        Esportes: 5,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Tumbling Attack, Backflip, Pile Driver, Power Uppercut, Hundred Hand Slap, Fireball, Jump, Power Up, Condensed Energy",
        Gloria: 3,
        Honra: 5,
        Chi: 8,
        ForcaVontade: 7,
        Saude: 17,
        Divisao: "Duelistas",
        Posto: 7
    };
}

function MayGGGG1() {
    const antecedentes = [];
    antecedentes[0] = newCaracteristica("Recursos", 3);
    antecedentes[1] = newCaracteristica("Aliados", 5);
    antecedentes[2] = newCaracteristica("Contatos", 3);
    antecedentes[3] = newCaracteristica("Staff", 5);

    const tecnicas = [];
    tecnicas[0] = newCaracteristica("Machado", 4);

    const armas = [];
    armas[0] = "Machado Grande";

    return {
        Nome: "May",
        Estilo: "Wu Shu",
        Escola: "Navio de Johnny",
        Jogador: "NPC",
        Assinatura: "Inocência",
        Conceito: "Órfã pirata apaixonada",
        Cronica: "Guilty Gear",
        Forca: 4,
        Destreza: 6,
        Vigor: 4,
        Carisma: 6,
        Manipulacao: 4,
        Aparencia: 5,
        Percepcao: 3,
        Inteligencia: 4,
        Raciocinio: 5,
        Prontidao: 3,
        Interrogacao: 1,
        Intimidacao: 4,
        Perspicacia: 1,
        Manha: 3,
        Labia: 2,
        LutaCega: 2,
        Conducao: 0,
        Lideranca: 0,
        Seguranca: 1,
        Furtividade: 4,
        Sobrevivencia: 5,
        Arena: 3,
        Computador: 0,
        Investigacao: 3,
        Medicina: 1,
        Misterios: 0,
        Estilos: 2,
        Antecedentes: antecedentes,
        Soco: 2,
        Chute: 4,
        Bloqueio: 3,
        Apresamento: 5,
        Esportes: 5,
        Foco: 4,
        NovasTecnicas: tecnicas,
        Armas: armas,
        ManobrasEspeciais: "Tumbling Attack, Backflip, Pile Driver, Power Uppercut, Hundred Hand Slap, Fireball, Jump, Power Up, Condensed Energy",
        Gloria: 3,
        Honra: 5,
        Chi: 7,
        ForcaVontade: 7,
        Saude: 16,
        Divisao: "Duelistas",
        Posto: 6
    };
}

let npc;
if (getParameterByName('age') === 'gg1') npc = MayGGGG1();
else npc = MayGG();
npc = calcPC(npc);
